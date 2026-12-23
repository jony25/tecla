import { signal } from '@preact/signals';

/** Sonido de piano muestreado (Salamander Grand Piano, Alexander Holm, CC BY 3.0) y metrónomo. */
const FILES: [number, string][] = [];
{
  const step: [string, number][] = [['C', 0], ['Ds', 3], ['Fs', 6], ['A', 9]];
  FILES.push([21, 'A0']);
  for (let o = 1; o <= 7; o++) for (const [n, s] of step) FILES.push([12 * (o + 1) + s, n + o]);
  FILES.push([108, 'C8']);
}

let ctx: AudioContext | null = null;
let out: GainNode, clicks: GainNode;
const volume = { piano: 0.9, metronome: 0.5 };
const buffers = new Map<number, AudioBuffer>();
export const pianoReady = signal(false);

export function audio(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: 'interactive' });
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.2;
    out = ctx.createGain(); out.gain.value = volume.piano;
    clicks = ctx.createGain(); clicks.gain.value = volume.metronome;
    out.connect(comp); clicks.connect(comp); comp.connect(ctx.destination);
    void load(ctx);
  }
  return ctx;
}

/** Llamar dentro de un gesto del usuario. */
export async function wake(): Promise<AudioContext> {
  const c = audio();
  if (c.state !== 'running') await c.resume().catch(() => {});
  return c;
}

async function load(c: AudioContext) {
  // Primero el centro del teclado, que es lo que suena en casi todo.
  const order = [...FILES].sort((a, b) => Math.abs(a[0] - 62) - Math.abs(b[0] - 62));
  const one = async ([m, name]: [number, string]) => {
    try {
      const r = await fetch(`${import.meta.env.BASE_URL}samples/piano/${name}.mp3`);
      buffers.set(m, await c.decodeAudioData(await r.arrayBuffer()));
    } catch { /* se usa la muestra vecina */ }
  };
  for (let i = 0; i < order.length; i += 5) {
    await Promise.all(order.slice(i, i + 5).map(one));
    if (buffers.size >= 5) pianoReady.value = true;
  }
}

export interface Voice { stop(at?: number): void }

export function play(midi: number, opt: { when?: number; dur?: number; vel?: number } = {}): Voice {
  const c = audio();
  const when = Math.max(c.currentTime, opt.when ?? 0);
  let best = -1;
  for (const m of buffers.keys()) if (best < 0 || Math.abs(m - midi) < Math.abs(best - midi)) best = m;
  if (best < 0) return { stop() {} };
  const src = c.createBufferSource();
  src.buffer = buffers.get(best)!;
  src.playbackRate.value = 2 ** ((midi - best) / 12);
  const g = c.createGain();
  g.gain.value = 0.25 + 0.75 * (opt.vel ?? 0.7);
  src.connect(g); g.connect(out);
  src.start(when);
  let stopped = false;
  const stop = (at?: number) => {
    if (stopped) return;
    stopped = true;
    const t = Math.max(c.currentTime, at ?? 0);
    g.gain.setTargetAtTime(0, t, 0.09);
    src.stop(t + 0.7);
  };
  if (opt.dur) stop(when + Math.max(0.12, opt.dur));
  return { stop };
}

export function click(when: number, accent: boolean) {
  const c = audio();
  const o = c.createOscillator(), g = c.createGain();
  o.type = 'triangle';
  o.frequency.value = accent ? 2100 : 1500;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(accent ? 0.9 : 0.5, when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, when + 0.045);
  o.connect(g); g.connect(clicks);
  o.start(when); o.stop(when + 0.06);
}

export function setVolumes(piano: number, metronome: number) {
  volume.piano = piano; volume.metronome = metronome;
  if (!ctx) return;
  out.gain.value = piano;
  clicks.gain.value = metronome;
}

/** Corta lo que esté sonando o programado. */
export function hush() {
  if (!ctx) return;
  const old = out;
  old.gain.setTargetAtTime(0, ctx.currentTime, 0.04);
  const next = ctx.createGain();
  next.gain.value = volume.piano;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 3;
  next.connect(comp); comp.connect(ctx.destination);
  out = next;
  setTimeout(() => old.disconnect(), 400);
}
