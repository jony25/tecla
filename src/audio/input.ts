import { effect, signal } from '@preact/signals';
import { Capacitor } from '@capacitor/core';
import type { MicState } from './detector-types.ts';
import { MicInput } from './mic.ts';
import { startMidi, midiDevices } from './midi.ts';
import { audio, play, setVolumes, wake, type Voice } from './piano.ts';
import { data } from '../state/store.ts';

/** Une micrófono, MIDI, pantalla táctil y teclado del ordenador en un solo flujo de notas. */
export interface Played { midi: number; time: number; velocity: number; source: 'mic' | 'midi' | 'touch'; confidence: number }

export const micState = signal<MicState>('off');
/** Teclas sonando ahora mismo */
export const held = signal<ReadonlySet<number>>(new Set());

const listeners = new Set<(n: Played) => void>();
export function onPlayed(f: (n: Played) => void) { listeners.add(f); return () => { listeners.delete(f); }; }

const down = new Map<number, Voice | null>();
let mic: MicInput | null = null;
let expected: number[] | null = null;
let users = 0;
let raf = 0;

/** Mientras suena la propia app, el micrófono no debe puntuar ese sonido. */
let deafUntil = 0;
export const deafen = (seconds: number) => { deafUntil = Math.max(deafUntil, audio().currentTime + seconds); };

const emit = (n: Played) => listeners.forEach((f) => f(n));

function publish() {
  const next = new Set<number>(down.keys());
  if (mic?.detector && micState.value === 'on') for (const m of mic.detector.active) next.add(m);
  const cur = held.value;
  if (next.size !== cur.size || [...next].some((m) => !cur.has(m))) held.value = next;
}

export function press(midi: number, velocity = 0.7, source: 'touch' | 'midi' = 'touch') {
  if (down.has(midi)) return;
  void wake();
  if (source === 'touch') deafen(0.6);
  // Un piano digital ya suena por sí mismo.
  down.set(midi, source === 'touch' ? play(midi, { vel: velocity }) : null);
  publish();
  emit({ midi, time: audio().currentTime, velocity, source, confidence: 1 });
}

export function release(midi: number) {
  down.get(midi)?.stop();
  down.delete(midi);
  publish();
}

export const micLevel = () => (micState.value === 'on' ? mic?.detector?.level ?? 0 : 0);

export function setExpected(m: number[] | null) {
  const same = m === expected || (m && expected && m.length === expected.length && m.every((x, i) => x === expected![i]));
  if (same) return;
  expected = m;
  mic?.detector?.setExpected(m);
}

/** Abre la entrada elegida mientras haya una pantalla que escuche. Devuelve la función de cierre. */
export function listen(hear = true): () => void {
  users++;
  if (hear) void open();
  void keepAwake();
  if (!raf) {
    const loop = () => { publish(); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  let closed = false;
  return () => {
    if (closed) return;
    closed = true;
    if (--users === 0) {
      void keepAwake();
      cancelAnimationFrame(raf); raf = 0;
      // Margen para no reabrir el micrófono al pasar de un paso a otro.
      setTimeout(() => { if (users === 0) closeMic(); }, 1500);
      [...down.keys()].forEach(release);
      setExpected(null);
    }
  };
}

export async function open(): Promise<void> {
  const kind = data.value.settings.input;
  // Sin esperar: fuera de un gesto, resume() puede quedarse pendiente para siempre.
  void wake();
  // En la web, pedir MIDI saca un aviso de permiso: solo si se ha elegido.
  if (kind === 'midi' || Capacitor.getPlatform() === 'android') void startMidi((type, note, v) => (type === 'on' ? press(note, v, 'midi') : release(note)));
  if (kind !== 'mic') { closeMic(); return; }
  if (mic && (micState.value === 'on' || micState.value === 'starting')) return;
  const m = (mic = new MicInput(audio()));
  m.onState = (s) => { if (mic === m) micState.value = s; };
  m.onNote = (n) => {
    if (mic !== m || data.value.settings.input !== 'mic' || n.time < deafUntil) return;
    emit({ midi: n.midi, time: n.time, velocity: n.velocity, source: 'mic', confidence: n.confidence });
  };
  micState.value = 'starting';
  const st = await m.start();
  // Se salió de la pantalla mientras se pedía permiso: este micrófono ya no es de nadie.
  if (mic !== m) { m.stop(); return; }
  micState.value = st;
  m.detector?.setExpected(expected);
  if (users === 0) closeMic();
}

export function closeMic() {
  mic?.stop();
  mic = null;
  micState.value = 'off';
  publish();
}

export { midiDevices };

let lock: WakeLockSentinel | null = null;
/** Pantalla encendida mientras se practica. El sistema la suelta al ocultar la app, así que se vuelve a pedir. */
async function keepAwake() {
  if (users > 0 && !lock && !document.hidden && navigator.wakeLock) {
    const l = await navigator.wakeLock.request('screen').catch(() => null);
    if (!l) return;
    if (users === 0 || lock) { void l.release(); return; }
    lock = l;
    l.addEventListener('release', () => { if (lock === l) lock = null; });
  } else if (users === 0 && lock) { void lock.release(); lock = null; }
}
// Cualquier gesto despierta el audio, también tras una llamada o al volver a la app.
for (const e of ['pointerup', 'click', 'keydown']) addEventListener(e, () => void wake(), true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { void keepAwake(); if (users) void wake(); } });
effect(() => { const s = data.value.settings; setVolumes(s.volume, s.metronome); });

// Teclado del ordenador: fila central = blancas desde Do central, fila superior = negras.
const PC: Record<string, number> = { KeyA: 60, KeyW: 61, KeyS: 62, KeyE: 63, KeyD: 64, KeyF: 65, KeyT: 66, KeyG: 67, KeyY: 68, KeyH: 69, KeyU: 70, KeyJ: 71, KeyK: 72, KeyO: 73, KeyL: 74 };
addEventListener('keydown', (e) => {
  const m = PC[e.code];
  if (m && users && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target instanceof HTMLInputElement)) press(m);
});
addEventListener('keyup', (e) => { const m = PC[e.code]; if (m) release(m); });
addEventListener('blur', () => [...down.keys()].forEach(release));

// Solo en desarrollo: deja que las pruebas toquen sin ratón.
if (import.meta.env.DEV) Object.assign(window, { __tecla: { press, release, expected: () => expected } });
