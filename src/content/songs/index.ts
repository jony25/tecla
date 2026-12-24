import type { Song } from '../types.ts';
import { cine } from './cine.ts';
import { faciles1, faciles2 } from './faciles.ts';
import { juegos } from './juegos.ts';
import { nivel1 } from './nivel1.ts';
import { nivel2 } from './nivel2.ts';
import { nivel3 } from './nivel3.ts';
import { nivel4 } from './nivel4.ts';
import { nivel5 } from './nivel5.ts';
import { pop } from './pop.ts';

const nuevas = [pop, juegos, cine], base: Song[][] = [[...faciles1, ...nivel1], [...faciles2, ...nivel2], nivel3, nivel4, nivel5];
/** Reparte los estilos para que en cada nivel no salgan todas las del mismo seguidas. */
const mezcla = (l: Song[][]) => { const out: Song[] = [], n = Math.max(...l.map((x) => x.length)); for (let i = 0; i < n; i++) for (const x of l) { const a = Math.round((i * x.length) / n), b = Math.round(((i + 1) * x.length) / n); out.push(...x.slice(a, b)); } return out; };

/** Todas las canciones, de más fácil a más difícil: dominio público en arreglos propios y piezas originales. */
export const songs: Song[] = base.flatMap((l, i) => mezcla([l, ...nuevas.map((x) => x.filter((s) => s.level === i + 1))]));
