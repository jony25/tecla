package app.tecla.piano;

/**
 * Incremental MIDI 1.0 byte-stream parser that only cares about notes.
 *
 * Android may split or join messages arbitrarily between calls, so all state (running status,
 * half-received message, SysEx) survives from one {@link #feed} to the next.
 */
final class MidiParser {

    interface Listener {
        void onNote(boolean on, int note, int velocity);
    }

    private final Listener listener;

    /** One bit per channel holding the note: pianos in dual/layer mode send each key twice. */
    private final int[] held = new int[128];

    private int status; // current (running) status byte, 0 = none, ignore data bytes
    private int first = -1; // first data byte of a two-byte message, -1 = not received yet

    MidiParser(Listener listener) {
        this.listener = listener;
    }

    synchronized void feed(byte[] data, int offset, int count) {
        for (int i = offset; i < offset + count; i++) {
            int b = data[i] & 0xFF;
            if (b >= 0xF8) {
                continue; // real-time bytes may appear anywhere and never affect running status
            }
            if (b >= 0x80) {
                // System common and SysEx (0xF0-0xF7) cancel running status: their data is skipped.
                status = b < 0xF0 ? b : 0;
                first = -1;
                continue;
            }
            if (status == 0) {
                continue;
            }
            int command = status & 0xF0;
            if (command == 0xC0 || command == 0xD0) {
                continue; // one data byte, not a note
            }
            if (first < 0) {
                first = b;
                continue;
            }
            int data1 = first;
            first = -1; // the next data byte starts a new message with the same status
            handle(command, status & 0x0F, data1, b);
        }
    }

    /** Releases every sounding note, e.g. when the cable is unplugged mid-chord. */
    synchronized void releaseAll() {
        for (int note = 0; note < held.length; note++) {
            if (held[note] != 0) {
                held[note] = 0;
                listener.onNote(false, note, 0);
            }
        }
    }

    private void handle(int command, int channel, int data1, int data2) {
        int bit = 1 << channel;
        if (command == 0x90 && data2 > 0) {
            boolean repeated = held[data1] != 0 && (held[data1] & bit) == 0;
            held[data1] |= bit;
            if (!repeated) {
                listener.onNote(true, data1, data2);
            }
        } else if (command == 0x80 || command == 0x90) {
            if ((held[data1] & bit) != 0) {
                held[data1] &= ~bit;
                if (held[data1] == 0) {
                    listener.onNote(false, data1, 0);
                }
            }
        } else if (command == 0xB0 && (data1 == 120 || data1 >= 123)) {
            // All sound off / all notes off (and the mode changes that imply it) on this channel.
            for (int note = 0; note < held.length; note++) {
                if ((held[note] & bit) != 0) {
                    held[note] &= ~bit;
                    if (held[note] == 0) {
                        listener.onNote(false, note, 0);
                    }
                }
            }
        }
    }
}
