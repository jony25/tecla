package app.tecla.piano;

import static org.junit.Assert.assertEquals;

import java.util.ArrayList;
import java.util.List;
import org.junit.Test;

public class MidiParserTest {

    private final List<String> events = new ArrayList<>();
    private final MidiParser parser = new MidiParser((on, note, velocity) -> events.add((on ? "+" : "-") + note + "@" + velocity));

    private void feed(int... bytes) {
        byte[] data = new byte[bytes.length + 2]; // padded to check that offset and count are respected
        data[0] = (byte) 0x90;
        data[data.length - 1] = (byte) 0x90;
        for (int i = 0; i < bytes.length; i++) {
            data[i + 1] = (byte) bytes[i];
        }
        parser.feed(data, 1, bytes.length);
    }

    private void expect(String... expected) {
        assertEquals(List.of(expected), events);
    }

    @Test
    public void plainOnAndOff() {
        feed(0x90, 60, 100, 0x80, 60, 64);
        expect("+60@100", "-60@0");
    }

    @Test
    public void runningStatusWithZeroVelocityAsOff() {
        feed(0x90, 60, 100, 64, 90, 60, 0, 64, 0);
        expect("+60@100", "+64@90", "-60@0", "-64@0");
    }

    @Test
    public void messageSplitAcrossPackets() {
        feed(0x90);
        feed(60);
        feed(100, 60);
        feed(0);
        expect("+60@100", "-60@0");
    }

    @Test
    public void realTimeBytesInsideAMessage() {
        feed(0xFE, 0x90, 0xF8, 60, 0xFE, 100, 0xF8, 62, 80);
        expect("+60@100", "+62@80");
    }

    @Test
    public void otherMessagesAreSkipped() {
        feed(0xF0, 0x7E, 60, 100, 0xF7, 60, 100); // SysEx cancels running status
        feed(0xC0, 5, 7, 0xD0, 60, 0xE0, 0, 64, 0xB0, 64, 127, 0xF2, 1, 2);
        feed(0x91, 72, 1);
        expect("+72@1");
    }

    @Test
    public void layeredChannelsSoundAsOneKey() {
        feed(0x90, 60, 100, 0x91, 60, 100, 0x80, 60, 0, 0x81, 60, 0);
        expect("+60@100", "-60@0");
    }

    @Test
    public void repeatedOnWithoutOffIsANewAttack() {
        feed(0x90, 60, 100, 60, 90, 60, 0);
        expect("+60@100", "+60@90", "-60@0");
    }

    @Test
    public void allNotesOffAndUnplugRelease() {
        feed(0x90, 60, 100, 64, 100, 0xB0, 123, 0);
        feed(0x90, 67, 100);
        parser.releaseAll();
        expect("+60@100", "+64@100", "-60@0", "-64@0", "+67@100", "-67@0");
    }
}
