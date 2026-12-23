import type { NameStyle } from '../content/names.ts';
/** Escribe una altura MIDI con la grafía natural de la tonalidad, sobre la línea de quintas. */
export interface Spelled { step: number; alter: -1 | 0 | 1; octave: number; dia: number }
const NAT = [0, 2, 4, 5, 7, 9, 11];
const FIFTH = [0, 2, 4, -1, 1, 3, 5];

export function spell(midi: number, fifths: number): Spelled {
  const center = fifths + 3;
  let best: Spelled | null = null, bd = Infinity;
  for (const alter of [0, 1, -1] as const) {
    const n = midi - alter;
    const step = NAT.indexOf(((n % 12) + 12) % 12);
    if (step < 0) continue;
    const d = Math.abs(FIFTH[step] + alter * 7 - center) - (alter === 1 ? 0.1 : alter === 0 ? 0.2 : 0);
    if (d < bd) { const octave = Math.floor(n / 12) - 1; bd = d; best = { step, alter, octave, dia: octave * 7 + step }; }
  }
  return best!;
}

const SOL = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'], EN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
export function spelledName(midi: number, fifths: number, style: NameStyle): string {
  const s = spell(midi, fifths);
  return (style === 'solfeo' ? SOL : EN)[s.step] + (s.alter === 1 ? '♯' : s.alter === -1 ? '♭' : '');
}

/** Alteración que la armadura da a cada grado */
export function signature(fifths: number): number[] {
  const a = [0, 0, 0, 0, 0, 0, 0];
  const sharps = [3, 0, 4, 1, 5, 2, 6];
  for (let i = 0; i < Math.abs(fifths); i++) a[fifths > 0 ? sharps[i] : sharps[6 - i]] = Math.sign(fifths);
  return a;
}
