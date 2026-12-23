import { signal } from '@preact/signals';
import { registerPlugin, Capacitor } from '@capacitor/core';

/** MIDI por USB o Bluetooth: Web MIDI en el navegador, plugin propio en Android. */
interface TeclaMidi {
  start(): Promise<{ devices?: string[] }>;
  stop(): Promise<void>;
  addListener(e: 'midi', f: (m: { type: 'on' | 'off'; note: number; velocity: number }) => void): Promise<{ remove(): void }>;
  addListener(e: 'devices', f: (d: { devices: string[] }) => void): Promise<{ remove(): void }>;
}

export const midiDevices = signal<string[]>([]);
/** El plugin solo existe en Android; en iPhone no hay MIDI. */
const plugged = Capacitor.getPlatform() === 'android';
export const midiSupported = plugged || 'requestMIDIAccess' in navigator;

type Handler = (type: 'on' | 'off', note: number, velocity: number) => void;
let handler: Handler = () => {};
let started: Promise<void> | null = null;

export function startMidi(h: Handler): Promise<void> {
  handler = h;
  return (started ??= boot().catch(() => { started = null; }));
}

async function boot() {
  if (plugged) {
    const plugin = registerPlugin<TeclaMidi>('TeclaMidi');
    await plugin.addListener('midi', (m) => handler(m.type, m.note, m.velocity > 1 ? m.velocity / 127 : m.velocity));
    await plugin.addListener('devices', (d) => { midiDevices.value = d.devices ?? []; });
    const r = await plugin.start();
    if (r?.devices) midiDevices.value = r.devices;
    return;
  }
  if (!('requestMIDIAccess' in navigator)) return;
  const access = await navigator.requestMIDIAccess();
  const bind = () => {
    const inputs = [...access.inputs.values()].filter((i) => i.state === 'connected');
    midiDevices.value = inputs.map((i) => i.name ?? 'Piano MIDI');
    for (const i of inputs) i.onmidimessage = (e) => {
      const d = e.data;
      if (!d) return;
      const cmd = d[0] & 0xf0;
      if (cmd === 0x90 && d[2] > 0) handler('on', d[1], d[2] / 127);
      else if (cmd === 0x80 || cmd === 0x90) handler('off', d[1], 0);
    };
  };
  access.onstatechange = bind;
  bind();
}
