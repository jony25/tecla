/** Geometría del teclado en unidades de tecla blanca. */
const BLACK = new Set([1, 3, 6, 8, 10]);
/** Las negras no van centradas entre blancas: Do# y Fa# caen algo a la izquierda, Re# y La# a la derecha. */
const SHIFT: Record<number, number> = { 1: -0.09, 3: 0.09, 6: -0.12, 8: 0, 10: 0.12 };
export const BLACK_W = 0.58;

export const isBlack = (m: number) => BLACK.has(((m % 12) + 12) % 12);

export interface Key { midi: number; x: number; w: number; black: boolean }
export interface KeyLayout { lo: number; hi: number; whites: number; keys: Key[]; at: Map<number, Key> }

export function layout(lo: number, hi: number): KeyLayout {
  while (isBlack(lo)) lo--;
  while (isBlack(hi)) hi++;
  const keys: Key[] = [];
  let w = 0;
  for (let m = lo; m <= hi; m++) {
    if (isBlack(m)) keys.push({ midi: m, x: w - BLACK_W / 2 + SHIFT[m % 12] * 1, w: BLACK_W, black: true });
    else keys.push({ midi: m, x: w++, w: 1, black: false });
  }
  return { lo, hi, whites: w, keys, at: new Map(keys.map((k) => [k.midi, k])) };
}

/** Rango de teclado que contiene las notas, con aire y un mínimo de teclas blancas. */
export function rangeFor(midis: number[], minWhites: number): KeyLayout {
  if (!midis.length) midis = [60, 72];
  let lo = Math.max(21, Math.min(...midis) - 1), hi = Math.min(108, Math.max(...midis) + 1);
  let l = layout(lo, hi);
  let side = 0;
  while (l.whites < minWhites && (lo > 21 || hi < 108)) {
    if ((side++ % 2 === 0 && hi < 108) || lo <= 21) hi = l.hi + 1; else lo = l.lo - 1;
    l = layout(Math.max(21, lo), Math.min(108, hi));
    lo = l.lo; hi = l.hi;
  }
  return l;
}
