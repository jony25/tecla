import { signal } from '@preact/signals';
import { songs } from '../content/songs/index.ts';
import type { Hand, Song } from '../content/types.ts';
import { withFingers } from '../game/fingering.ts';
import { slot } from './people.ts';

/** Canciones que has añadido tú. Se guardan solo en este móvil, con las notas en listas para que ocupen poco. */
const KEY = 'tecla.mias';
type Packed = Omit<Song, 'notes'> & { n: [number, number, number, 0 | 1, number][] };

const pack = ({ notes, ...s }: Song): Packed => ({ ...s, n: notes.map((x) => [x.p, +x.t.toFixed(3), +x.d.toFixed(3), x.h === 'R' ? 1 : 0, x.f ?? 0]) });
const open = ({ n, ...s }: Packed): Song => ({ ...s, notes: n.map(([p, t, d, h, f]) => ({ p, t, d, h: (h ? 'R' : 'L') as Hand, ...(f ? { f } : {}) })) });

function read(): Song[] {
  try { return (JSON.parse(localStorage.getItem(slot(KEY)) ?? '[]') as Packed[]).map(open); } catch { return []; }
}
export const mine = signal<Song[]>(read());
/** Otra persona ha entrado: sus canciones. */
export const reloadMine = () => { mine.value = read(); };

/** Devuelve false si el móvil no tiene sitio. */
export function keep(list: Song[]): boolean {
  try { localStorage.setItem(slot(KEY), JSON.stringify(list.map(pack))); } catch { return false; }
  mine.value = list;
  return true;
}
export const addSong = (s: Song) => keep([s, ...mine.value]);
export const dropSong = (id: string) => keep(mine.value.filter((s) => s.id !== id));

/** Todas las canciones: las de la app y las tuyas. */
export const catalog = () => [...mine.value, ...songs];
const ready = new Map<string, Song>();
/** Una canción por su id, con todos los dedos puestos aunque el arreglo no los traiga. */
export function findSong(id: string): Song | undefined {
  const s = songs.find((x) => x.id === id);
  if (!s) return mine.value.find((x) => x.id === id);
  if (!ready.has(id)) ready.set(id, { ...s, notes: withFingers(s.notes, s.bpm) });
  return ready.get(id);
}
