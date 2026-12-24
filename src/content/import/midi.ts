import { withFingers } from '../../game/fingering.ts';
import type { Hand, Note, Piece, Song } from '../types.ts';

export interface Track { name: string; family: string; notes: { p: number; t: number; d: number }[] }
export interface MidiFile { tracks: Track[]; bpm: number; meter: [number, number]; fifths: number | null; minor: boolean }
export type Role = 'R' | 'L' | 'both' | 'no';

const FAMILIES = ['Piano', 'Percusión afinada', 'Órgano', 'Guitarra', 'Bajo', 'Cuerdas', 'Conjunto', 'Metales', 'Viento', 'Flauta', 'Sintetizador', 'Fondo', 'Efectos', 'Tradicional', 'Percusión', 'Sonidos'];

/** Lee un archivo MIDI estándar. Tiempos en negras. Lanza un Error con el motivo si no se puede. */
export function readMidi(buf: ArrayBuffer): MidiFile {
  const b = new Uint8Array(buf);
  const tag = (i: number) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]);
  // Los .rmi llevan el MIDI dentro de otro contenedor.
  let at = 0;
  while (at < Math.min(b.length - 14, 64) && tag(at) !== 'MThd') at++;
  if (b.length < 22 || tag(at) !== 'MThd') throw new Error('no-midi');
  const v = new DataView(buf), count = v.getUint16(at + 10), div = v.getUint16(at + 12);
  if (div & 0x8000 || !div) throw new Error('no-midi');
  at += 8 + v.getUint32(at + 4);
  const tempos: { t: number; bpm: number }[] = [], parts = new Map<string, Track & { drums: boolean }>();
  let meter: [number, number] | null = null, fifths: number | null = null, minor = false, end = 0;
  for (let k = 0; k < count && at + 8 <= b.length; k++) {
    const size = v.getUint32(at + 4), stop = Math.min(b.length, at + 8 + size), isTrack = tag(at) === 'MTrk';
    let i = at + 8, tick = 0, status = 0, name = '';
    at += 8 + size;
    if (!isTrack) { k--; continue; }
    const program = new Array<number>(16).fill(0), open = new Map<number, { p: number; t: number; d: number }[]>();
    const num = () => { let n = 0, c; do { c = b[i++]; n = n * 128 + (c & 127); } while (c & 128 && i < stop); return n; };
    while (i < stop) {
      tick += num();
      const t = tick / div;
      if (b[i] & 128) status = b[i++];
      if (status === 0xff) {
        const type = b[i++], len = num(), d = b.subarray(i, i + len);
        i += len;
        if (type === 0x2f) break;
        if (type === 0x51 && len >= 3) tempos.push({ t, bpm: 60e6 / ((d[0] << 16) | (d[1] << 8) | d[2] || 5e5) });
        if (type === 0x58 && !meter && d[0]) meter = [d[0], 2 ** d[1]];
        if (type === 0x59 && fifths === null) { fifths = (d[0] << 24) >> 24; minor = d[1] === 1; }
        if (type === 3 && !name) name = new TextDecoder().decode(d).replace(/[^\p{L}\p{N} .,'()&-]/gu, '').trim().slice(0, 40);
        continue;
      }
      if (status === 0xf0 || status === 0xf7) { i += num(); continue; }
      const kind = status >> 4, ch = status & 15, x = b[i++], y = kind === 12 || kind === 13 ? 0 : b[i++];
      if (kind === 12) program[ch] = x;
      if (kind !== 8 && kind !== 9) continue;
      const slot = ch * 128 + x;
      if (kind === 9 && y > 0) {
        const id = `${k}.${ch}`;
        let part = parts.get(id);
        if (!part) parts.set(id, (part = { name, family: FAMILIES[program[ch] >> 3] ?? 'Piano', drums: ch === 9, notes: [] }));
        const n = { p: x, t, d: 0 };
        part.notes.push(n);
        open.set(slot, [...(open.get(slot) ?? []), n]);
      } else { const n = open.get(slot)?.shift(); if (n) { n.d = t - n.t; end = Math.max(end, t); } }
    }
    for (const l of open.values()) for (const n of l) n.d = Math.max(0.25, tick / div - n.t);
  }
  const tracks = [...parts.values()].filter((p) => !p.drums && p.notes.length).map(({ name, family, notes }) => ({ name, family, notes: notes.filter((n) => n.p >= 21 && n.p <= 108) })).filter((p) => p.notes.length);
  if (!tracks.length) throw new Error('sin-notas');
  // Tempo medio, contando lo que dura cada tramo.
  tempos.sort((a, c) => a.t - c.t);
  if (!tempos.length || tempos[0].t > 0) tempos.unshift({ t: 0, bpm: tempos.length ? tempos[0].bpm : 120 });
  let mins = 0;
  tempos.forEach((s, i) => { const to = Math.max(s.t, Math.min(end, tempos[i + 1]?.t ?? end)); mins += (to - s.t) / s.bpm; });
  const m = meter && [2, 4, 8].includes(meter[1]) && meter[0] <= 12 ? meter : ([4, 4] as [number, number]);
  return { tracks, bpm: Math.round(Math.min(230, Math.max(30, mins ? end / mins : tempos[0].bpm))), meter: m, fifths, minor };
}

const mean = (l: { p: number }[]) => l.reduce((a, n) => a + n.p, 0) / l.length;
/** Cuántas notas suenan solas: 1 = una melodía limpia. */
const solo = (l: { t: number }[]) => new Set(l.map((n) => Math.round(n.t * 12))).size / l.length;

/** Reparto que suele acertar: la melodía a la derecha, el bajo o el acompañamiento a la izquierda. */
export function guess(f: MidiFile): Role[] {
  const T = f.tracks, roles = T.map((): Role => 'no');
  if (T.length === 1) return ['both'];
  const pick = (list: number[], score: (i: number) => number) => list.reduce((a, i) => (score(i) > score(a) ? i : a), list[0]);
  const ids = T.map((_, i) => i), most = Math.max(...T.map((t) => t.notes.length));
  const pianos = ids.filter((i) => T[i].family === 'Piano' && T[i].notes.length > most * 0.15);
  // Una partitura de piano: dos pentagramas, uno para cada mano.
  if (pianos.length === 2 && (T.length === 2 || !ids.some((i) => /vo[zc]|vocal|melod|lead|sing|cant/i.test(T[i].name)))) {
    const [a, b] = pianos, up = mean(T[a].notes) >= mean(T[b].notes) ? a : b;
    roles[up] = 'R'; roles[up === a ? b : a] = 'L';
    return roles;
  }
  const sing = (i: number) => (/vo[zc]|vocal|melod|lead|sing|cant|solo/i.test(T[i].name) ? 3 : 0) + solo(T[i].notes) * 1.5 + Math.min(1, (T[i].notes.length / most) * 2) - Math.abs(mean(T[i].notes) - 71) / 14 - (T[i].family === 'Bajo' ? 3 : 0);
  const top = pick(ids, sing), rest = ids.filter((i) => i !== top);
  roles[top] = 'R';
  const low = (i: number) => (T[i].family === 'Bajo' || /bass|bajo/i.test(T[i].name) ? 2.5 : 0) + (T[i].family === 'Piano' ? 1 : 0) + Math.min(1, (T[i].notes.length / most) * 2) - Math.abs(mean(T[i].notes) - 45) / 12;
  roles[pick(rest, low)] = 'L';
  return roles;
}

/** Ajusta al pulso: semicorcheas o tresillos, lo que quede más cerca. */
function snap(t: number): number {
  const a = Math.round(t * 4) / 4, c = Math.round(t * 3) / 3, e = Math.round(t * 8) / 8;
  if (Math.abs(t - a) < 0.07) return a;
  if (Math.abs(t - c) < 0.045) return c;
  return Math.abs(t - e) < 0.05 ? e : a;
}

/** Reparte entre las dos manos lo que venía en una sola pista, buscando que cada mano se mueva poco y abarque lo que puede. */
function split(notes: Note[]): void {
  interface Hyp { cost: number; l: number; r: number; held: { n: Note; h: Hand }[]; from?: Hyp; pick: number }
  const groups: Note[][] = [];
  for (const n of notes) { const g = groups.at(-1); if (g && Math.abs(g[0].t - n.t) < 0.02) g.push(n); else groups.push([n]); }
  // Centro de cada registro: la mitad grave y la aguda de la propia pieza.
  const ps = notes.map((n) => n.p).sort((a, b) => a - b), q = (x: number) => ps[Math.floor((ps.length - 1) * x)], mid = Math.min(64, Math.max(54, (q(0.12) + q(0.88)) / 2));
  const span = (a: { p: number }[], b: { p: number }[]) => { const y = [...a, ...b].map((n) => n.p); return y.length ? Math.max(...y) - Math.min(...y) : 0; };
  let beam: Hyp[] = [{ cost: 0, l: Math.min(52, q(0.12)), r: Math.max(62, q(0.88)), held: [], pick: 0 }];
  for (const g of groups) {
    const next: Hyp[] = [];
    for (const h of beam) {
      const held = h.held.filter((x) => x.n.t + x.n.d > g[0].t + 0.1), side = (s: Hand) => held.filter((x) => x.h === s).map((x) => x.n);
      for (let k = 0; k <= g.length; k++) {
        const L = g.slice(0, k), R = g.slice(k), hl = side('L'), hr = side('R');
        let cost = h.cost;
        for (const [a, b] of [[L, hl], [R, hr]]) if (a.length) { const w = span(a, b); cost += w > 12 ? 5 + (w - 12) : w > 9 ? 0.4 : 0; if (a.length + b.length > 4) cost += 6; }
        const l = L.length ? mean(L) : h.l, r = R.length ? mean(R) : h.r;
        cost += Math.abs(l - h.l) * 0.16 + Math.abs(r - h.r) * 0.16;
        for (const n of L) cost += Math.max(0, n.p - mid) * 0.3;
        for (const n of R) cost += Math.max(0, mid - n.p) * 0.3;
        // Las manos no se cruzan, tampoco con lo que la otra mantiene.
        if (L.length && hr.length && Math.max(...L.map((n) => n.p)) > Math.min(...hr.map((n) => n.p))) cost += 6;
        if (R.length && hl.length && Math.min(...R.map((n) => n.p)) < Math.max(...hl.map((n) => n.p))) cost += 6;
        next.push({ cost, l: l * 0.7 + h.l * 0.3, r: r * 0.7 + h.r * 0.3, from: h, pick: k, held: [...held, ...g.map((n, x) => ({ n, h: (x < k ? 'L' : 'R') as Hand }))] });
      }
    }
    beam = next.sort((a, b) => a.cost - b.cost).slice(0, 24);
  }
  let h: Hyp | undefined = beam[0];
  for (let x = groups.length - 1; x >= 0 && h; x--) { const k = h.pick; groups[x].forEach((n, y) => { n.h = y < k ? 'L' : 'R'; }); h = h.from; }
}

/** Deja en cada mano solo lo que una mano puede tocar: como mucho cuatro notas a la vez y una novena de extensión. */
function playable(notes: Note[], h: Hand): Note[] {
  const out: Note[] = [], mine = notes.filter((n) => n.h === h);
  for (let i = 0; i < mine.length; ) {
    let j = i;
    while (j < mine.length && Math.abs(mine[j].t - mine[i].t) < 0.02) j++;
    const seen = new Set<number>(), g = mine.slice(i, j).sort((a, b) => (h === 'R' ? b.p - a.p : a.p - b.p)).filter((n) => !seen.has(n.p) && !!seen.add(n.p));
    // Manda la voz de fuera: la melodía en la derecha, el bajo en la izquierda.
    const keep = g.filter((n) => Math.abs(n.p - g[0].p) <= 14).slice(0, 4), t = mine[i].t;
    for (const o of out) if (o.t + o.d > t + 0.01 && (keep.some((n) => n.p === o.p || Math.abs(n.p - o.p) > 14) || keep.length > 3)) o.d = t - o.t;
    out.push(...keep);
    i = j;
  }
  return out.filter((n) => n.d > 0.05);
}

/** Versión fácil: la voz de arriba en la derecha y una nota de bajo larga en la izquierda. */
function easier(notes: Note[], bar: number, bpm: number): Note[] {
  const R: Note[] = [], src = notes.filter((n) => n.h === 'R'), step = bpm > 130 ? 1 : 0.5;
  for (const n of src) {
    const last = R.at(-1);
    if (last && Math.abs(last.t - n.t) < 0.02) { if (n.p > last.p) R[R.length - 1] = { ...n }; continue; }
    // Los adornos más rápidos que una corchea se quedan fuera, salvo que caigan en el pulso.
    if (last && n.t - last.t < step - 0.02 && Math.abs(n.t / step - Math.round(n.t / step)) > 0.05) { last.d = Math.max(last.d, n.t + n.d - last.t); continue; }
    if (last && n.t - last.t < step - 0.02) { R.pop(); }
    R.push({ ...n });
  }
  R.forEach((n, i) => { const nx = R[i + 1]; if (nx && n.t + n.d > nx.t) n.d = nx.t - n.t; });
  const L: Note[] = [], half = bar % 2 === 0 ? bar / 2 : bar, end = Math.max(0, ...notes.map((n) => n.t + n.d)), low = notes.filter((n) => n.h === 'L');
  for (let t = 0; t < end; t += half) {
    const g = low.filter((n) => n.t < t + half - 0.02 && n.t + n.d > t + 0.1 && (n.t >= t - 0.02 || n.t + n.d > t + half * 0.5));
    if (!g.length) continue;
    const first = Math.min(...g.map((n) => Math.max(t, n.t))), from = first - t <= half / 2 + 0.02 ? t : first;
    let p = Math.min(...g.filter((n) => Math.max(t, n.t) <= first + 0.02).map((n) => n.p));
    while (p < 40) p += 12;
    while (p > 57) p -= 12;
    const last = L.at(-1);
    if (last && last.p === p && Math.abs(last.t + last.d - from) < 0.02 && last.t % bar === 0 && from % bar !== 0) last.d += t + half - from;
    else L.push({ p, t: from, d: t + half - from, h: 'L' });
  }
  return [...R, ...L];
}

const MAJ = ['Do♭', 'Sol♭', 'Re♭', 'La♭', 'Mi♭', 'Si♭', 'Fa', 'Do', 'Sol', 'Re', 'La', 'Mi', 'Si', 'Fa♯', 'Do♯'], MIN = ['La♭', 'Mi♭', 'Si♭', 'Fa', 'Do', 'Sol', 'Re', 'La', 'Mi', 'Si', 'Fa♯', 'Do♯', 'Sol♯', 'Re♯', 'La♯'];
const PRO_M = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], PRO_m = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
/** Tonalidad más probable según cuánto suena cada nota (Krumhansl). */
export function keyOf(notes: { p: number; d: number }[]): { fifths: number; minor: boolean } {
  const h = new Array<number>(12).fill(0);
  for (const n of notes) h[n.p % 12] += Math.min(2, n.d);
  const corr = (pro: number[], k: number) => { const m = h.reduce((a, x) => a + x, 0) / 12; let s = 0, q = 0, w = 0; for (let i = 0; i < 12; i++) { const x = h[(i + k) % 12] - m, y = pro[i] - 3.48; s += x * y; q += x * x; w += y * y; } return s / Math.sqrt(q * w || 1); };
  let best = { v: -2, k: 0, minor: false };
  for (let k = 0; k < 12; k++) for (const minor of [false, true]) { const v = corr(minor ? PRO_m : PRO_M, k); if (v > best.v) best = { v, k, minor }; }
  const major = (best.k + (best.minor ? 3 : 0)) % 12, f = [0, -5, 2, -3, 4, -1, 6, 1, -4, 3, -2, 5][major];
  return { fifths: f, minor: best.minor };
}

/** Nivel aproximado por lo deprisa que hay que tocar y lo que hace cada mano. */
export function levelOf(notes: Note[], bpm: number): Piece['level'] {
  const on = [...new Set(notes.map((n) => Math.round(n.t * 24)))], secs = ((Math.max(...notes.map((n) => n.t + n.d)) - notes[0].t) * 60) / bpm, rate = on.length / Math.max(1, secs);
  const chords = notes.length / on.length, two = new Set(notes.map((n) => n.h)).size > 1, black = notes.filter((n) => [1, 3, 6, 8, 10].includes(n.p % 12)).length / notes.length;
  const x = rate + (chords - 1) * 1.6 + (two ? 0.8 : 0) + black * 1.2;
  return x < 1.7 ? 1 : x < 3 ? 2 : x < 4.4 ? 3 : x < 6.4 ? 4 : 5;
}

export interface Choice { title: string; roles: Role[]; easy: boolean; id: string }
/** Convierte el MIDI en una canción de la app. */
export function toSong(f: MidiFile, { title, roles, easy, id }: Choice): Song | null {
  const bar = (f.meter[0] * 4) / f.meter[1];
  const take = (r: Role): Note[] => f.tracks.flatMap((t, i) => (roles[i] === r ? t.notes : [])).map((n) => ({ p: n.p, t: snap(n.t), d: Math.max(0.25, snap(n.t + n.d) - snap(n.t)), h: (r === 'L' ? 'L' : 'R') as Hand })).sort((a, b) => a.t - b.t || a.p - b.p);
  const both = take('both');
  if (both.length) split(both);
  let notes = [...take('R'), ...take('L'), ...both].sort((a, b) => a.t - b.t || a.p - b.p);
  if (!notes.length) return null;
  const from = Math.floor(notes[0].t / bar + 1e-6) * bar;
  for (const n of notes) n.t -= from;
  if (easy) notes = easier(notes, bar, f.bpm);
  notes = [...playable(notes, 'R'), ...playable(notes, 'L')].sort((a, b) => a.t - b.t || a.p - b.p);
  // Una tecla no puede estar en las dos manos a la vez: se la queda la que llega antes.
  const down = new Map<number, Note>(), clean: Note[] = [];
  for (const n of notes) {
    const o = down.get(n.p);
    if (o && Math.abs(o.t - n.t) < 0.02) continue;
    if (o && o.t + o.d > n.t) o.d = n.t - o.t;
    down.set(n.p, n); clean.push(n);
  }
  const ends = Math.max(...clean.map((n) => n.t + n.d)), k = f.fifths || f.minor ? { fifths: f.fifths ?? 0, minor: f.minor } : keyOf(clean);
  const fifths = Math.max(-7, Math.min(7, k.fifths));
  return {
    id, title, composer: 'Añadida por ti', genre: 'Mías', level: levelOf(clean, f.bpm), bpm: f.bpm, meter: f.meter, pickup: 0,
    key: `${(k.minor ? MIN : MAJ)[fifths + 7]} ${k.minor ? 'menor' : 'mayor'}`, fifths, length: Math.ceil(ends / bar - 1e-6) * bar,
    blurb: easy ? 'Versión fácil: la melodía y una nota de bajo.' : 'Versión completa, ajustada a lo que abarca cada mano.', notes: withFingers(clean, f.bpm),
  };
}
