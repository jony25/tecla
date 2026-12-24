/**
 * Revisa el cancionero. Uso:
 *   node tools/check-songs.ts                  tabla y errores
 *   node tools/check-songs.ts --canto          además, cada melodía en solfeo compás a compás
 *   node tools/check-songs.ts --canto para-elisa minueto-en-sol
 *   node tools/check-songs.ts --file src/content/songs/pop.ts [--canto]   solo las de un archivo
 */
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Hand, Note, Song } from '../src/content/types.ts';

const fileAt = process.argv.indexOf('--file');
const songs: Song[] = fileAt < 0 ? (await import('../src/content/songs/index.ts')).songs
  : Object.values(await import(pathToFileURL(resolve(process.argv[fileAt + 1])).href)).filter(Array.isArray).flat() as Song[];

const EPS = 0.02;
const LOW = 33, HIGH = 96; // La1 a Do7
/** Notas nuevas por segundo (media de la pieza y máximo en un segundo, contando acordes como un ataque) */
const DENSITY: Record<Song['level'], { avg: number; peak: number }> = {
  1: { avg: 2, peak: 4 }, 2: { avg: 3, peak: 5 }, 3: { avg: 4.5, peak: 7 }, 4: { avg: 5.5, peak: 9 }, 5: { avg: 7, peak: 13 },
};
const SPAN: Record<Song['level'], number> = { 1: 9, 2: 9, 3: 12, 4: 12, 5: 14 };

const SHARP = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
const FLAT = ['Do', 'Reb', 'Re', 'Mib', 'Mi', 'Fa', 'Solb', 'Sol', 'Lab', 'La', 'Sib', 'Si'];
const name = (p: number, fifths = 0) => (fifths < 0 ? FLAT : SHARP)[p % 12] + (Math.floor(p / 12) - 1);
const barLen = (s: Song) => (s.meter[0] * 4) / s.meter[1];
/** Número de compás (0 = anacrusa) y pulso dentro de él */
const place = (s: Song, t: number) => {
  const L = barLen(s);
  if (s.pickup && t < s.pickup - EPS) return { bar: 0, beat: t };
  const bar = Math.floor((t - s.pickup + EPS) / L);
  return { bar: bar + 1, beat: Math.max(0, t - s.pickup - bar * L) };
};
const at = (s: Song, t: number) => { const { bar, beat } = place(s, t); return `c.${bar} t.${beat.toFixed(2)}`; };

/** Agrupa las notas de una mano por ataque simultáneo */
function onsets(notes: Note[]): Note[][] {
  const out: Note[][] = [];
  for (const n of [...notes].sort((a, b) => a.t - b.t || a.p - b.p)) {
    const last = out[out.length - 1];
    if (last && Math.abs(last[0].t - n.t) < EPS) last.push(n); else out.push([n]);
  }
  return out;
}

function check(s: Song) {
  const err: string[] = [], warn: string[] = [];
  const secs = (s.length * 60) / s.bpm, bars = Math.round((s.length - s.pickup) / barLen(s) + 0.49);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id)) err.push('id no está en kebab-case');
  if (s.blurb.length > 80) err.push(`blurb de ${s.blurb.length} caracteres`);
  if (/[—–]/.test(s.blurb + s.title)) err.push('raya en el texto');
  if (bars < 8 || bars > 40) err.push(`${bars} compases (se piden de 8 a 40)`);
  if (!s.notes.length) err.push('sin notas');

  for (const n of s.notes) {
    if (n.p < LOW || n.p > HIGH) err.push(`${name(n.p)} fuera de registro en ${at(s, n.t)}`);
    if (n.d <= 0) err.push(`duración ${n.d} en ${at(s, n.t)}`);
    if (n.t + n.d > s.length + EPS) err.push(`${name(n.p)} acaba después del final`);
    if (n.f !== undefined && (!Number.isInteger(n.f) || n.f < 1 || n.f > 5)) err.push(`dedo ${n.f} en ${at(s, n.t)}`);
    if (s.level <= 2 && n.f === undefined) err.push(`${name(n.p)} sin dedo en ${at(s, n.t)}`);
  }

  // Misma tecla pulsada dos veces a la vez, en una mano o entre las dos
  const byPitch = new Map<number, Note[]>();
  for (const n of s.notes) byPitch.set(n.p, [...(byPitch.get(n.p) ?? []), n]);
  for (const list of byPitch.values()) {
    list.sort((a, b) => a.t - b.t);
    for (let i = 1; i < list.length; i++)
      if (list[i].t < list[i - 1].t + list[i - 1].d - EPS)
        err.push(`${name(list[i].p)} (${list[i - 1].h}${list[i].h}) se solapa en ${at(s, list[i].t)}`);
  }

  // Extensión y digitación de lo que suena a la vez en cada mano
  for (const h of ['R', 'L'] as Hand[]) {
    const hand = s.notes.filter((n) => n.h === h);
    for (const group of onsets(hand)) {
      const t = group[0].t;
      const held = hand.filter((n) => n.t <= t + EPS && n.t + n.d > t + EPS).sort((a, b) => a.p - b.p);
      const span = held[held.length - 1].p - held[0].p;
      if (span > SPAN[s.level]) err.push(`mano ${h} abarca ${span} semitonos en ${at(s, t)}`);
      const fingered = group.filter((n) => n.f !== undefined).sort((a, b) => a.p - b.p);
      for (let i = 1; i < fingered.length; i++) {
        const up = fingered[i].f! - fingered[i - 1].f!;
        if (h === 'R' ? up <= 0 : up >= 0) err.push(`dedos ${h} ${fingered.map((n) => n.f).join('-')} imposibles en ${at(s, t)}`);
      }
      if (held.length > 5) err.push(`mano ${h} con ${held.length} notas en ${at(s, t)}`);
    }
  }

  // Manos cruzadas (aviso: a veces es lo que escribió el autor)
  const crossed = new Set<number>();
  for (const l of s.notes.filter((n) => n.h === 'L'))
    for (const r of s.notes.filter((n) => n.h === 'R'))
      if (r.p < l.p && r.t < l.t + l.d - EPS && l.t < r.t + r.d - EPS) crossed.add(place(s, Math.max(l.t, r.t)).bar);
  if (crossed.size) warn.push(`manos entrelazadas en c. ${[...crossed].sort((a, b) => a - b).join(', ')}`);

  // Choques: semitono o séptima mayor entre las manos que dura medio pulso o más (a veces es intención, casi siempre un despiste)
  const clash: string[] = [];
  for (const l of s.notes.filter((n) => n.h === 'L')) for (const r of s.notes.filter((n) => n.h === 'R')) {
    const from = Math.max(l.t, r.t), dur = Math.min(l.t + l.d, r.t + r.d) - from, gap = (((r.p - l.p) % 12) + 12) % 12;
    if (dur >= 0.5 - EPS && (gap === 1 || gap === 11)) clash.push(`${name(l.p, s.fifths)}/${name(r.p, s.fifths)} ${at(s, from)}`);
  }
  if (clash.length) warn.push(`choques entre manos: ${clash.slice(0, 12).join('; ')}${clash.length > 12 ? ` y ${clash.length - 12} más` : ''}`);

  const hits = onsets(s.notes).map((g) => (g[0].t * 60) / s.bpm);
  const avg = hits.length / secs;
  const peak = Math.max(...hits.map((x) => hits.filter((y) => y >= x - 1e-6 && y < x + 1 - 1e-6).length));
  const max = DENSITY[s.level];
  if (avg > max.avg) err.push(`densidad media ${avg.toFixed(1)}/s (máx. ${max.avg})`);
  if (peak > max.peak) err.push(`densidad máxima ${peak}/s (máx. ${max.peak})`);

  // La pieza acaba sonando, sin compás final vacío
  if (Math.max(...s.notes.map((n) => n.t + n.d)) < s.length - EPS) err.push('acaba en silencio');
  // Las dos manos terminan juntas o la izquierda no participa al final
  const ends = (['R', 'L'] as Hand[]).map((h) => Math.max(0, ...s.notes.filter((n) => n.h === h).map((n) => n.t + n.d)));
  if (s.level >= 2 && Math.abs(ends[0] - ends[1]) > EPS) err.push(`las manos no acaban a la vez (${ends.join(' / ')})`);

  const ps = s.notes.map((n) => n.p);
  return { err, warn, bars, secs, avg, peak, range: `${name(Math.min(...ps), s.fifths)}-${name(Math.max(...ps), s.fifths)}` };
}

/** Voz superior de la derecha y todo lo de la izquierda, por compases: Nota(duración en negras), - silencio */
function sing(s: Song): string {
  const line = onsets(s.notes.filter((n) => n.h === 'R')).map((g) => g[g.length - 1]);
  const lower = onsets(s.notes.filter((n) => n.h === 'L'));
  const bars = new Map<number, { r: string[]; l: string[] }>();
  const ends = { r: 0, l: 0 };
  const slot = (b: number) => bars.get(b) ?? bars.set(b, { r: [], l: [] }).get(b)!;
  const len = (d: number) => (Number.isInteger(d * 4) ? String(d) : d.toFixed(2)).replace(/^0/, '');
  const put = (h: 'r' | 'l', t: number, d: number, text: string) => {
    if (t > ends[h] + EPS && place(s, t).bar === place(s, Math.max(ends[h], t - place(s, t).beat)).bar) {
      const from = Math.max(ends[h], t - place(s, t).beat);
      if (t > from + EPS) slot(place(s, t).bar)[h].push(`-(${len(t - from)})`);
    }
    slot(place(s, t).bar)[h].push(`${text}(${len(d)})`);
    ends[h] = t + d;
  };
  for (const n of line) put('r', n.t, n.d, name(n.p, s.fifths));
  for (const g of lower) put('l', g[0].t, Math.max(...g.map((n) => n.d)), g.map((n) => name(n.p, s.fifths)).join('+'));
  return [...bars].sort((a, b) => a[0] - b[0])
    .map(([b, { r, l }]) => `  ${String(b).padStart(2)}  ${r.join(' ') || '·'}\n        izq: ${l.join(' ') || '·'}`).join('\n');
}

const args = process.argv.slice(2), canto = args.includes('--canto'), only = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--file');
let bad = 0;
const ids = new Set<string>();
const rows = songs.map((s) => {
  const r = check(s);
  if (ids.has(s.id)) r.err.push('id repetido');
  ids.add(s.id);
  if (r.err.length) bad++;
  return { s, r };
});
const cols = ['id', 'niv', 'comp', 'notas', 'seg', 'n/s', 'máx', 'registro', ''];
const table = rows.map(({ s, r }) => [s.id, String(s.level), String(r.bars), String(s.notes.length), r.secs.toFixed(0), r.avg.toFixed(1), String(r.peak), r.range, r.err.length ? 'ERROR' : 'ok']);
const w = cols.map((c, i) => Math.max(c.length, ...table.map((row) => row[i].length)));
for (const row of [cols, ...table]) console.log(row.map((c, i) => c.padEnd(w[i])).join('  '));
console.log();
for (const { s, r } of rows) {
  for (const e of r.err) console.log(`ERROR  ${s.id}: ${e}`);
  for (const a of r.warn) console.log(`aviso  ${s.id}: ${a}`);
}
if (canto || only.length)
  for (const { s } of rows) if (!only.length || only.includes(s.id))
    console.log(`\n${s.title} (${s.composer}), ${s.key}, ${s.meter.join('/')}, negra=${s.bpm}\n${sing(s)}`);
console.log(`\n${songs.length} canciones, ${bad} con errores.`);
process.exitCode = bad ? 1 : 0;
