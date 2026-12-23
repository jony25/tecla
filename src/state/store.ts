import { signal } from '@preact/signals';
import type { NameStyle } from '../content/names.ts';

export type InputKind = 'mic' | 'midi' | 'touch';

export interface Settings {
  input: InputKind;
  names: NameStyle;
  /** Nombre de la nota dentro de las barras que caen */
  noteLabels: 'name' | 'finger' | 'none';
  keyLabels: 'all' | 'do' | 'none';
  staff: boolean;
  /** Pentagrama con el móvil tumbado, donde la altura escasea */
  staffWide: boolean;
  metronome: number;
  volume: number;
  /** Minutos al día */
  goal: number;
  /** La app toca la mano que no practicas */
  accompany: boolean;
  /** Retardo medido del micrófono, s */
  micDelay: number;
}

export interface SongRecord { best: number; stars: number; plays: number; last: string }

interface Data {
  ready: boolean;
  settings: Settings;
  lessons: Record<string, { stars: number; at: string }>;
  songs: Record<string, SongRecord>;
  days: Record<string, number>;
}

const KEY = 'tecla.v1';
const defaults: Data = {
  ready: false,
  settings: {
    input: 'mic', names: 'solfeo', noteLabels: 'name', keyLabels: 'do', staff: true, staffWide: false,
    metronome: 0.5, volume: 0.9, goal: 15, accompany: false, micDelay: 0.05,
  },
  lessons: {}, songs: {}, days: {},
};

function read(): Data {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { ...defaults, ...d, settings: { ...defaults.settings, ...d.settings } };
  } catch { return defaults; }
}

export const data = signal<Data>(read());

function save(next: Data) {
  data.value = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* sin espacio: seguimos en memoria */ }
}

export const settings = () => data.value.settings;
export const setSettings = (s: Partial<Settings>) => save({ ...data.value, settings: { ...data.value.settings, ...s } });
export const finishSetup = () => save({ ...data.value, ready: true });

export function today(offset = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addPractice(seconds: number) {
  if (seconds < 3) return;
  const k = today();
  save({ ...data.value, days: { ...data.value.days, [k]: (data.value.days[k] ?? 0) + seconds / 60 } });
}

export function recordSong(id: string, accuracy: number, stars: number) {
  const p = data.value.songs[id];
  save({
    ...data.value,
    songs: { ...data.value.songs, [id]: { best: Math.max(p?.best ?? 0, accuracy), stars: Math.max(p?.stars ?? 0, stars), plays: (p?.plays ?? 0) + 1, last: new Date().toISOString() } },
  });
}

export function recordLesson(id: string, stars: number) {
  const p = data.value.lessons[id];
  save({ ...data.value, lessons: { ...data.value.lessons, [id]: { stars: Math.max(p?.stars ?? 0, stars), at: new Date().toISOString() } } });
}

/** Días seguidos con práctica; hoy no rompe la racha si aún no has tocado. */
export function streak(): number {
  let n = 0;
  for (let i = data.value.days[today()] ? 0 : -1; data.value.days[today(i)]; i--) n++;
  return n;
}

export const resetProgress = () => save({ ...data.value, lessons: {}, songs: {}, days: {} });
