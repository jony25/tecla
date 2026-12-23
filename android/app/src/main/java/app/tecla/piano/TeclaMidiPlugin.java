package app.tecla.piano;

import android.content.Context;
import android.media.midi.MidiDevice;
import android.media.midi.MidiDeviceInfo;
import android.media.midi.MidiManager;
import android.media.midi.MidiOutputPort;
import android.media.midi.MidiReceiver;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Logger;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Digital pianos over USB (or Bluetooth, once connected to the phone as a MIDI device).
 * The Android WebView has no Web MIDI, so notes are read here and sent to the page as events.
 * Interface documented in tools/midi-plugin.md.
 */
@CapacitorPlugin(name = "TeclaMidi")
public class TeclaMidiPlugin extends Plugin {

    private static final String TAG = "TeclaMidi";

    /** A connected instrument. Everything here is only touched on the main thread. */
    private final class Instrument {

        final String name;
        final MidiParser parser = new MidiParser(TeclaMidiPlugin.this::emitNote);
        final List<MidiOutputPort> ports = new ArrayList<>();
        MidiDevice device;

        Instrument(String name) {
            this.name = name;
        }

        void listen(MidiDevice opened) {
            device = opened;
            for (MidiDeviceInfo.PortInfo info : opened.getInfo().getPorts()) {
                if (info.getType() != MidiDeviceInfo.PortInfo.TYPE_OUTPUT) {
                    continue;
                }
                MidiOutputPort port = opened.openOutputPort(info.getPortNumber());
                if (port == null) {
                    continue;
                }
                port.connect(
                    new MidiReceiver() {
                        @Override
                        public void onSend(byte[] message, int offset, int count, long timestamp) {
                            if (visible) {
                                parser.feed(message, offset, count);
                            }
                        }
                    }
                );
                ports.add(port);
            }
        }

        void close() {
            for (MidiOutputPort port : ports) {
                closeQuietly(port);
            }
            ports.clear();
            if (device != null) {
                closeQuietly(device);
                device = null;
            }
            parser.releaseAll();
        }
    }

    private final Handler main = new Handler(Looper.getMainLooper());
    private final Map<Integer, Instrument> instruments = new LinkedHashMap<>();
    private MidiManager manager;
    private boolean started = false;
    private volatile boolean visible = true;

    private final MidiManager.DeviceCallback hotPlug = new MidiManager.DeviceCallback() {
        @Override
        public void onDeviceAdded(MidiDeviceInfo info) {
            main.post(() -> {
                if (started && open(info)) {
                    emitDevices();
                }
            });
        }

        @Override
        public void onDeviceRemoved(MidiDeviceInfo info) {
            main.post(() -> drop(info.getId()));
        }
    };

    @Override
    public void load() {
        manager = (MidiManager) getContext().getSystemService(Context.MIDI_SERVICE); // null if unsupported
    }

    /** Names of the instruments plugged in right now, whether or not start() was called. */
    @PluginMethod
    public void listDevices(PluginCall call) {
        List<String> names = new ArrayList<>();
        for (MidiDeviceInfo info : attached()) {
            if (info.getOutputPortCount() > 0) {
                names.add(nameOf(info));
            }
        }
        call.resolve(devices(names));
    }

    /** Opens every instrument and keeps watching for new ones. Safe to call more than once. */
    @PluginMethod
    public void start(PluginCall call) {
        main.post(() -> {
            if (!started && manager != null) {
                started = true;
                watch();
                for (MidiDeviceInfo info : attached()) {
                    open(info);
                }
            }
            call.resolve(devices(names()));
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> {
            shutDown();
            call.resolve();
        });
    }

    @Override
    protected void handleOnStart() {
        visible = true;
    }

    @Override
    protected void handleOnStop() {
        visible = false; // do not play into a page nobody is looking at
        for (Instrument instrument : instruments.values()) {
            instrument.parser.releaseAll();
        }
    }

    @Override
    protected void handleOnDestroy() {
        shutDown();
    }

    private void shutDown() {
        if (!started) {
            return;
        }
        started = false;
        manager.unregisterDeviceCallback(hotPlug);
        for (Instrument instrument : instruments.values()) {
            instrument.close();
        }
        instruments.clear();
    }

    @SuppressWarnings("deprecation") // the replacements only exist from Android 13
    private void watch() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            manager.registerDeviceCallback(MidiManager.TRANSPORT_MIDI_BYTE_STREAM, main::post, hotPlug);
        } else {
            manager.registerDeviceCallback(hotPlug, main);
        }
    }

    @SuppressWarnings("deprecation")
    private Collection<MidiDeviceInfo> attached() {
        if (manager == null) {
            return Collections.emptyList();
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return manager.getDevicesForTransport(MidiManager.TRANSPORT_MIDI_BYTE_STREAM);
        }
        return Arrays.asList(manager.getDevices());
    }

    /** @return true if this is a new instrument (it is listed at once and starts sounding when opened) */
    private boolean open(MidiDeviceInfo info) {
        int id = info.getId();
        if (info.getOutputPortCount() == 0 || instruments.containsKey(id)) {
            return false;
        }
        Instrument instrument = new Instrument(nameOf(info));
        instruments.put(id, instrument);
        manager.openDevice(
            info,
            (device) -> {
                if (instruments.get(id) != instrument) {
                    closeQuietly(device); // unplugged or stopped while it was opening
                } else if (device == null) {
                    Logger.warn(TAG, "Could not open " + instrument.name);
                    drop(id);
                } else {
                    instrument.listen(device);
                }
            },
            main
        );
        return true;
    }

    private void drop(int id) {
        Instrument instrument = instruments.remove(id);
        if (instrument != null) {
            instrument.close();
            emitDevices();
        }
    }

    private void emitNote(boolean on, int note, int velocity) {
        JSObject event = new JSObject();
        event.put("type", on ? "on" : "off");
        event.put("note", note);
        event.put("velocity", velocity / 127.0);
        // Listeners belong to Capacitor's plugin thread; MIDI arrives on a thread of its own.
        bridge.execute(() -> notifyListeners("midi", event));
    }

    private void emitDevices() {
        JSObject event = devices(names());
        bridge.execute(() -> notifyListeners("devices", event));
    }

    private List<String> names() {
        List<String> names = new ArrayList<>();
        for (Instrument instrument : instruments.values()) {
            names.add(instrument.name);
        }
        return names;
    }

    private static JSObject devices(List<String> names) {
        JSObject result = new JSObject();
        result.put("devices", new JSArray(names));
        return result;
    }

    private static String nameOf(MidiDeviceInfo info) {
        Bundle properties = info.getProperties();
        for (String key : new String[] {
            MidiDeviceInfo.PROPERTY_PRODUCT,
            MidiDeviceInfo.PROPERTY_NAME,
            MidiDeviceInfo.PROPERTY_MANUFACTURER
        }) {
            String value = properties.getString(key);
            if (value != null && !value.trim().isEmpty()) {
                return value.trim();
            }
        }
        return "Piano MIDI";
    }

    private static void closeQuietly(java.io.Closeable closeable) {
        if (closeable == null) {
            return;
        }
        try {
            closeable.close();
        } catch (IOException e) {
            Logger.debug(TAG, "Close failed: " + e.getMessage());
        }
    }
}
