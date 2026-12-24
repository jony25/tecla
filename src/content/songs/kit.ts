import { withFingers } from '../../game/fingering.ts';
import { compile, midi } from '../dsl.ts';
import type { PieceSource, Song, SongGenre } from '../types.ts';

/** Una canción a partir de su fuente. Los dedos que no se escriban los pone la digitación automática. */
export function cancion(genre: SongGenre, blurb: string, src: PieceSource): Song {
  const p = compile(src);
  return { ...p, notes: withFingers(p.notes, p.bpm), genre, blurb };
}

/** Patrones de mano izquierda: grados del acorde (r fundamental, 3, 5, 7, 6, 8 octava, 10 décima) y duración. Se repiten hasta llenar el acorde. */
const PATRON = {
  largo: 'r:4', pulso: 'r:1', octavas: 'r:.5 8:.5', galope: 'r:.5 r:.25 r:.25', quinta: 'r+5:4', quintas: 'r+5:2', roca: 'r+5:.5', negras5: 'r+5:1',
  triada: 'r+3+5:4', triadas: 'r+3+5:2', golpes: 'r+3+5:1', septima: 'r+3+7:4', alberti: 'r:.5 5:.5 3:.5 5:.5', sube: 'r:.5 5:.5 8:.5 5:.5', balada: 'r:.5 5:.5 8:.5 10:.5 8:.5 5:.5 8:.5 5:.5',
  vals: 'r:1 3+5:1 3+5:1', boom: 'r:1 3+5:1 5:1 3+5:1', marcha: 'r:.5 3+5:.5', tresillo: 'r:1.5 5:1.5 8:1', bossa: 'r:1.5 5:.5 5:1.5 r:.5', boogie: 'r:.5 r:.5 5:.5 5:.5 6:.5 6:.5 5:.5 5:.5',
  camina: 'r:1 3:1 5:1 6:1', seis: 'r:.5 5:.5 8:.5', mecer: 'r:1.5 5:1.5',
} as const;
export type Patron = keyof typeof PATRON;

const TIPOS: Record<string, number[]> = { '': [4, 7, 10], m: [3, 7, 10], '7': [4, 7, 10], m7: [3, 7, 10], maj7: [4, 7, 11], dim: [3, 6, 9], aug: [4, 8, 10], sus4: [5, 7, 10], sus2: [2, 7, 10], '5': [7, 7, 10] };
const NOTAS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];

/**
 * Mano izquierda a partir de los acordes: `acomp('balada', 'C | G/B | Am7 F | G')`.
 * Varios acordes en un compás se lo reparten a partes iguales. `grave` es la nota más baja permitida para la fundamental (por defecto E2).
 * `compas` son las negras de cada compás; `antes`, las de la anacrusa en silencio; `final`, el último compás escrito a mano.
 */
export function acomp(patron: Patron, acordes: string, o: { compas?: number; grave?: string; antes?: number; final?: string } = {}): string {
  const total = o.compas ?? 4, low = midi(o.grave ?? 'E2'), bars = acordes.split('|').map((b) => b.trim()).filter(Boolean);
  const out = bars.map((bar) => {
    const list = bar.split(/\s+/);
    return list.map((c) => {
      const D = total / list.length;
      if (c === '-') return `R:${D}`;
      const m = /^([A-G][#b]?)(maj7|m7|m|7|dim|aug|sus4|sus2|5)?(?:\/([A-G][#b]?))?$/.exec(c);
      if (!m) throw new Error(`acorde no válido: ${c}`);
      const pc = (n: string) => midi(`${n}4`) % 12, up = (n: number, from: number) => from + ((((n - from) % 12) + 12) % 12);
      const base = up(pc(m[3] ?? m[1]), low), root = up(pc(m[1]), low), [t, q, s] = TIPOS[m[2] ?? ''];
      const deg: Record<string, number> = { r: base, 3: root + t, 5: root + q, 6: root + 9, 7: root + s, 8: base + 12, 10: root + t + 12 };
      // Con bajo cambiado, las notas del acorde se colocan por encima del bajo.
      if (m[3]) for (const k of ['3', '5', '6', '7', '10']) deg[k] = up(deg[k] % 12, base + (k === '10' ? 12 : 1));
      const steps = PATRON[patron].split(' ').map((x) => { const [d, l] = x.split(':'); return { d: d.split('+'), l: Number(l) }; });
      const toks: string[] = [];
      for (let at = 0, i = 0; at < D - 1e-6; i++) {
        const { d, l } = steps[i % steps.length], len = Math.min(l, D - at), ps = [...new Set(d.map((k) => deg[k]))].sort((a, b) => a - b).map((p) => `${NOTAS[p % 12]}${Math.floor(p / 12) - 1}`);
        toks.push(`${ps.length > 1 ? `[${ps.join(' ')}]` : ps[0]}:${len}`);
        at += len;
      }
      return toks.join(' ');
    }).join(' ');
  });
  if (o.antes) out.unshift(`R:${o.antes}`);
  if (o.final) out.push(o.final);
  return out.join(' | ');
}
