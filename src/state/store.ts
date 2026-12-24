import { signal } from '@preact/signals';
import type { NameStyle } from '../content/names.ts';
import { rename, slot } from './people.ts';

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
  /** Cómo te llamas, para que las clases te hablen a ti. undefined = aún no se ha preguntado */
  name?: string;
  /** Dibuja la mano sobre las teclas en las clases */
  showHands: boolean;
  /** Retardo medido del micrófono, s */
  micDelay: number;
}

export interface SongRecord { best: number; stars: number; plays: number; last: string }

/** Partes de cada canción ya aprendidas (posición en la lista de partes) */
export type Parts = Record<string, number[]>;

interface Data {
  ready: boolean;
  settings: Settings;
  lessons: Record<string, { stars: number; at: string }>;
  songs: Record<string, SongRecord>;
  days: Record<string, number>;
  parts: Parts;
  favs: string[];
  /** Último día en que se hizo el repaso */
  workout?: string;
}

const KEY = 'tecla.v1';
const defaults: Data = {
  ready: false,
  settings: {
    input: 'mic', names: 'solfeo', noteLabels: 'name', keyLabels: 'do', staff: true, staffWide: false,
    metronome: 0.5, volume: 0.9, goal: 15, accompany: false, micDelay: 0.05, showHands: true,
  },
  lessons: {}, songs: {}, days: {}, parts: {}, favs: [],
};

function read(id?: string): Data {
  try {
    const d = JSON.parse(localStorage.getItem(slot(KEY, id)) ?? '{}');
    return { ...defaults, ...d, settings: { ...defaults.settings, ...d.settings } };
  } catch { return defaults; }
}

export const data = signal<Data>(read());
if (data.value.settings.name) rename(data.value.settings.name);

function save(next: Data) {
  data.value = next;
  try { localStorage.setItem(slot(KEY), JSON.stringify(next)); } catch { /* sin espacio: seguimos en memoria */ }
  rename(next.settings.name ?? '');
}

/** Los datos de otra persona, solo para mirarlos */
export const peek = (id: string) => read(id);
/** Carga los datos de la persona que acaba de entrar. */
export function reload(keep: Partial<Settings>) {
  const d = read();
  save({ ...d, settings: { ...d.settings, ...keep } });
}
/** Alguien nuevo: sin progreso y con los ajustes de la casa. */
export const start = (s: Settings) => save({ ...defaults, ready: true, settings: s });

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

export const recordPart = (id: string, part: number) => save({ ...data.value, parts: { ...data.value.parts, [id]: [...new Set([...(data.value.parts[id] ?? []), part])] } });
export const toggleFav = (id: string) => save({ ...data.value, favs: data.value.favs.includes(id) ? data.value.favs.filter((x) => x !== id) : [...data.value.favs, id] });
/** Olvida lo aprendido de una canción que ya no está. */
export function forget(id: string) {
  const { [id]: _a, ...songs } = data.value.songs, { [id]: _b, ...parts } = data.value.parts;
  save({ ...data.value, songs, parts, favs: data.value.favs.filter((x) => x !== id) });
}
export const recordWorkout = () => save({ ...data.value, workout: today() });

/** Días seguidos con práctica; hoy no rompe la racha si aún no has tocado. */
export function streak(): number {
  let n = 0;
  for (let i = data.value.days[today()] ? 0 : -1; data.value.days[today(i)]; i--) n++;
  return n;
}

export const resetProgress = () => save({ ...data.value, lessons: {}, songs: {}, days: {}, parts: {}, workout: undefined });
