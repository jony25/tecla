import type { Hand, Note } from '../content/types.ts';

/** Separación máxima entre dos dedos, en teclas blancas. */
const ABRE: Record<number, number> = { 12: 4.4, 13: 5.4, 14: 6.4, 15: 8, 23: 2.7, 24: 3.8, 25: 5.6, 34: 2.6, 35: 4, 45: 2.8 };
const PASO = [0, 0.45, 1, 1.55, 2, 3, 3.42, 4, 4.5, 5, 5.58, 6];
/** Posición de una tecla en blancas, contando las negras entre medias. */
export const whiteAt = (m: number) => Math.floor(m / 12) * 7 + PASO[m % 12];

/** ¿Caben estos dos dedos a la vez en una postura natural? */
export function fits(side: Hand, a: number, ma: number, b: number, mb: number): boolean {
  if (a === b || ma === mb) return false;
  const [f, g] = a < b ? [a, b] : [b, a], d = (whiteAt(a < b ? mb : ma) - whiteAt(a < b ? ma : mb)) * (side === 'R' ? 1 : -1);
  return d >= 0.36 * (g - f) && d <= ABRE[f * 10 + g];
}

/** Dónde está cada dedo en el momento `t`: manda la nota que toca y las cercanas completan la mano. */
export function handAt(notes: readonly Note[], side: Hand, t: number): Record<number, number> {
  const near = notes.filter((n) => n.h === side && n.f && Math.abs(n.t - t) < 9)
    .map((n) => ({ n, w: n.t >= t - 0.02 ? n.t - t : (t - n.t) * 1.7 })).sort((a, b) => a.w - b.w);
  const out: [number, number][] = [];
  for (const { n } of near) if (out.length < 5 && out.every(([m, f]) => fits(side, f, m, n.f!, n.p))) out.push([n.p, n.f!]);
  return Object.fromEntries(out);
}
