import type { Hand, Note } from '../content/types.ts';
import { isBlack } from './layout.ts';

/**
 * Digitación automática: el reparto de dedos con menos esfuerzo de principio a fin (programación dinámica).
 * Las distancias cómodas entre dedos siguen el modelo de Parncutt y otros (1997), en semitonos: [mín. posible, mín. cómoda, relajada desde, relajada hasta, máx. cómoda, máx. posible].
 */
const SPAN: Record<number, [number, number, number, number, number, number]> = {
  12: [-5, -3, 1, 5, 8, 10], 13: [-4, -2, 3, 7, 10, 12], 14: [-3, -1, 5, 9, 12, 14], 15: [-1, 1, 7, 10, 13, 15],
  23: [1, 1, 1, 2, 3, 5], 24: [1, 1, 3, 4, 5, 7], 25: [2, 2, 5, 6, 8, 10], 34: [1, 1, 1, 2, 2, 4], 35: [1, 1, 3, 4, 5, 7], 45: [1, 1, 1, 2, 3, 5],
};
const FLOJO = [0, 0.1, 0, 0, 0.7, 0.4];

/** Esfuerzo de poner el dedo g en y teniendo el f en x. Las alturas van en el sentido de la mano: del pulgar al meñique. */
function reach(f: number, x: number, g: number, y: number): number {
  if (f === g) return x === y ? 0 : 7 + Math.abs(y - x) * 0.6;
  if (x === y) return 4;
  const [a, b, d] = f < g ? [f, g, y - x] : [g, f, x - y], [p0, c0, r0, r1, c1, p1] = SPAN[a * 10 + b];
  const out = (v: number, lo: number, hi: number) => (v < lo ? lo - v : v > hi ? v - hi : 0);
  return out(d, r0, r1) + out(d, c0, c1) * 1.5 + out(d, p0, p1) * 8 + (d < 0 ? 1.2 : 0);
}

const combos: number[][][] = [[], [], [], [], [], []];
for (let m = 1; m < 32; m++) { const c = [1, 2, 3, 4, 5].filter((f) => m & (1 << (f - 1))); combos[c.length].push(c); }

function one(notes: Note[], side: Hand, spb: number): Map<Note, number> {
  const sign = side === 'R' ? 1 : -1, groups: Note[][] = [];
  for (const n of [...notes].sort((a, b) => a.t - b.t || (a.p - b.p) * sign)) { const g = groups.at(-1); if (g && Math.abs(g[0].t - n.t) < 0.02) g.push(n); else groups.push([n]); }
  let prev: { c: number[]; cost: number; from: number }[] = [];
  const trail: { c: number[]; from: number }[][] = [];
  groups.forEach((g, i) => {
    const x = g.slice(0, 5).map((n) => n.p * sign), all = combos[x.length];
    const kept = all.filter((c) => c.every((f, k) => !g[k].f || g[k].f === f)), use = kept.length ? kept : all;
    const before = groups[i - 1]?.slice(0, 5), y = before?.map((n) => n.p * sign);
    const gap = before ? Math.max(0, g[0].t - Math.max(...before.map((n) => n.t + n.d))) * spb : 0, w = Math.max(0.15, 1 - gap / 0.7);
    const now = use.map((c) => {
      let own = 0;
      c.forEach((f, k) => { own += FLOJO[f] + (isBlack(g[k].p) ? (f === 1 ? 2.2 : f === 5 ? 1 : 0) : 0); if (k) own += reach(c[k - 1], x[k - 1], f, x[k]) * 1.6; });
      if (c.length > 2) own += reach(c[0], x[0], c.at(-1)!, x.at(-1)!);
      if (!prev.length || !y) return { c, cost: own, from: -1 };
      let best = Infinity, from = -1;
      prev.forEach((p, k) => {
        let move = 0;
        p.c.forEach((f, a) => c.forEach((h, b) => { move += reach(f, y[a], h, x[b]) + (before![a].t + before![a].d > g[0].t + 0.05 && f === h && y[a] !== x[b] ? 9 : 0); }));
        const cost = p.cost + (move / (p.c.length * c.length)) * w;
        if (cost < best) { best = cost; from = k; }
      });
      return { c, cost: best + own, from };
    });
    trail.push(now); prev = now;
  });
  const out = new Map<Note, number>();
  let k = prev.reduce((b, p, i) => (p.cost < prev[b].cost ? i : b), 0);
  for (let i = groups.length - 1; i >= 0; i--) { const s = trail[i][k]; s.c.forEach((f, j) => out.set(groups[i][j], f)); k = s.from; }
  return out;
}

/** Completa los dedos que falten, respetando los escritos. */
export function withFingers(notes: Note[], bpm: number): Note[] {
  if (notes.every((n) => n.f)) return notes;
  const f = new Map([...one(notes.filter((n) => n.h === 'R'), 'R', 60 / bpm), ...one(notes.filter((n) => n.h === 'L'), 'L', 60 / bpm)]);
  return notes.map((n) => (n.f || !f.has(n) ? n : { ...n, f: f.get(n) }));
}
