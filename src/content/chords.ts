import type { NameStyle } from './names.ts';
import { noteName } from './names.ts';
const KINDS: [number[], string][] = [
  [[0, 4, 7], 'mayor'], [[0, 3, 7], 'menor'], [[0, 4, 7, 10], 'séptima'], [[0, 4, 7, 11], 'mayor séptima'], [[0, 3, 7, 10], 'menor séptima'],
  [[0, 3, 6], 'disminuido'], [[0, 4, 8], 'aumentado'], [[0, 5, 7], 'sus4'], [[0, 2, 7], 'sus2'],
];
/** Nombre del acorde que forman las teclas pulsadas, o null. */
export function chordName(midis: Iterable<number>, style: NameStyle): string | null {
  const all = [...midis].sort((a, b) => a - b);
  const pcs = new Set(all.map((m) => m % 12));
  if (pcs.size < 3) return null;
  const roots = [all[0] % 12, ...pcs];
  for (const root of roots) for (const [iv, name] of KINDS)
    if (iv.length === pcs.size && iv.every((i) => pcs.has((root + i) % 12))) return `${noteName(root, style)} ${name}`;
  return null;
}
