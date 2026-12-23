import bravura from '../assets/bravura.woff2?url';
import type { Hand, Note, Piece } from '../content/types.ts';
import { signature, spell, type Spelled } from './spell.ts';

/** Grabado de partitura en canvas con glifos SMuFL (Bravura, OFL). Posición horizontal proporcional al tiempo. */
const FONT = 'Bravura';
let loaded: Promise<unknown> | null = null;
export const loadMusicFont = () =>
  (loaded ??= new FontFace(FONT, `url(${bravura})`).load().then((f) => document.fonts.add(f)).catch(() => {}));

const G = {
  g: '\uE050', f: '\uE062', whole: '\uE0A2', half: '\uE0A3', black: '\uE0A4',
  sharp: '\uE262', flat: '\uE260', natural: '\uE261',
  up8: '\uE240', dn8: '\uE241', up16: '\uE242', dn16: '\uE243',
  r1: '\uE4E3', r2: '\uE4E4', r4: '\uE4E5', r8: '\uE4E6', r16: '\uE4E7',
};
const ts = (n: number) => String(n).split('').map((c) => String.fromCharCode(0xe080 + Number(c))).join('');
/** Línea inferior de cada clave en grados diatónicos (Mi4, Sol2) */
const BOTTOM: Record<Hand, number> = { R: 30, L: 18 };
const HEAD_W = 1.18;

type Src = Note & { state?: 'pending' | 'hit' | 'miss'; ghost?: boolean };
interface Head { n: Src; s: Spelled; y: number; acc: string | null; shift: number }
interface Chord { t: number; d: number; hand: Hand; heads: Head[]; up: boolean; kind: 1 | 2 | 4 | 8 | 16; dot: boolean; trip: boolean; stem: number; beamed: boolean }
interface Beam { chords: Chord[]; y: number; up: boolean; trip: boolean }
interface Rest { t: number; hand: Hand; glyph: string; y: number }
export interface Engraved { chords: Chord[]; beams: Beam[]; rests: Rest[]; bars: { t: number; n: number }[]; hands: Hand[]; piece: Piece; units: { top: number; bottom: number } }

function figure(d: number): { kind: Chord['kind']; dot: boolean; trip: boolean } {
  const third = Math.abs(d * 3 - Math.round(d * 3)) < 0.03 && Math.abs(d * 4 - Math.round(d * 4)) > 0.03;
  if (third) return { kind: d < 0.5 ? 8 : 4, dot: false, trip: true };
  const T: [number, Chord['kind'], boolean][] = [[4, 1, false], [3, 2, true], [2, 2, false], [1.5, 4, true], [1, 4, false], [0.75, 8, true], [0.5, 8, false], [0.375, 16, true]];
  for (const [v, kind, dot] of T) if (d >= v - 0.03) return { kind, dot, trip: false };
  return { kind: 16, dot: false, trip: false };
}

export function engrave(piece: Piece, notes: Src[] = piece.notes): Engraved {
  const barLen = (piece.meter[0] * 4) / piece.meter[1];
  const beat = piece.meter[1] === 8 ? 1.5 : 1;
  const barStart = (t: number) => (piece.pickup && t < piece.pickup - 0.01 ? 0 : piece.pickup + Math.floor((t - piece.pickup + 0.01) / barLen) * barLen);
  const hands = (['R', 'L'] as Hand[]).filter((h) => notes.some((n) => n.h === h));
  if (!hands.length) hands.push('R');
  const chords: Chord[] = [], beams: Beam[] = [], rests: Rest[] = [];
  const sig = signature(piece.fifths);

  for (const hand of hands) {
    const mine = notes.filter((n) => n.h === hand);
    const acc = new Map<number, number>();
    let bar = -1;
    const list: Chord[] = [];
    for (let i = 0; i < mine.length; ) {
      const t = mine[i].t;
      let j = i;
      while (j < mine.length && Math.abs(mine[j].t - t) < 0.02) j++;
      const at = mine.slice(i, j);
      i = j;
      if (barStart(t) !== bar) { bar = barStart(t); acc.clear(); }
      const byDur = new Map<number, Src[]>();
      for (const n of at) { const k = Math.round(n.d * 100); byDur.set(k, [...(byDur.get(k) ?? []), n]); }
      const voices = [...byDur.values()];
      voices.forEach((v) => {
        const heads: Head[] = v.map((n) => {
          const s = spell(n.p, piece.fifths);
          const cur = acc.get(s.dia) ?? sig[s.step];
          let a: string | null = null;
          if (cur !== s.alter) { a = s.alter === 1 ? G.sharp : s.alter === -1 ? G.flat : G.natural; acc.set(s.dia, s.alter); }
          return { n, s, y: (s.dia - BOTTOM[hand]) / 2, acc: a, shift: 0 };
        }).sort((a, b) => a.y - b.y);
        const lo = heads[0].y, hi = heads[heads.length - 1].y;
        let up = 2 - lo >= hi - 2;
        if (voices.length > 1) up = hi >= Math.max(...at.map((n) => (spell(n.p, piece.fifths).dia - BOTTOM[hand]) / 2)) - 0.01;
        for (let k = 1; k < heads.length; k++) if (heads[k].y - heads[k - 1].y < 0.75 && !heads[k - 1].shift) heads[k].shift = 1;
        list.push({ t, d: v[0].d, hand, heads, up, ...figure(v[0].d), stem: 0, beamed: false });
      });
    }
    // Barrado de corcheas dentro de cada pulso (o media barra en 4/4).
    const span = piece.meter[1] === 4 ? (piece.meter[0] % 2 === 0 && list.every((c) => c.kind !== 16) ? 2 : 1) : beat;
    let run: Chord[] = [];
    const flush = () => {
      if (run.length > 1) {
        const far = run.flatMap((c) => c.heads.map((h) => h.y - 2)).reduce((a, b) => (Math.abs(b) > Math.abs(a) ? b : a), 0);
        const up = far <= 0;
        const y = up ? Math.max(...run.map((c) => c.heads[c.heads.length - 1].y)) + 3 : Math.min(...run.map((c) => c.heads[0].y)) - 3;
        const yb = up ? Math.max(y, 2) : Math.min(y, 2);
        for (const c of run) { c.up = up; c.beamed = true; c.stem = yb; }
        beams.push({ chords: run, y: yb, up, trip: run.length === 3 && run.every((c) => c.trip) });
      }
      run = [];
    };
    const cell = (t: number) => { const b = barStart(t); return b * 1000 + Math.floor((t - b + 0.01) / span); };
    for (const c of list) {
      const p = run[run.length - 1];
      const ok = c.kind >= 8;
      if (p && (!ok || cell(p.t) !== cell(c.t) || Math.abs(p.t + p.d - c.t) > 0.03 || p.trip !== c.trip)) flush();
      if (ok) { if (run.length === 3 && c.trip) flush(); run.push(c); }
    }
    flush();
    for (const c of list) if (!c.beamed) {
      const lo = c.heads[0].y, hi = c.heads[c.heads.length - 1].y;
      c.stem = c.up ? Math.max(hi + 3.5, 2) : Math.min(lo - 3.5, 2);
    }
    chords.push(...list);
    // Silencios
    let end = 0;
    const gap = (a: number, b: number) => {
      while (b - a > 0.2) {
        const bs = barStart(a);
        const be = piece.pickup && a < piece.pickup - 0.01 ? piece.pickup : bs + barLen;
        const seg = Math.min(b, be) - a;
        if (seg >= barLen - 0.02 && Math.abs(a - bs) < 0.02) { rests.push({ t: a + barLen / 2 - 0.3, hand, glyph: G.r1, y: 3 }); a = be; continue; }
        const fits = ([[2, G.r2], [1, G.r4], [0.5, G.r8], [0.25, G.r16]] as [number, string][]).find(([v]) => seg >= v - 0.03);
        if (!fits) { a = Math.min(b, be); continue; }
        rests.push({ t: a, hand, glyph: fits[1], y: 2 });
        a += fits[0];
      }
    };
    for (const c of list) { if (c.t > end + 0.1) gap(end, c.t); end = Math.max(end, c.t + c.d); }
    if (piece.length > end + 0.1) gap(end, piece.length);
  }
  const bars: Engraved['bars'] = [];
  for (let t = piece.pickup || 0, n = 1; t <= piece.length + 0.01; t += barLen, n++) bars.push({ t, n });
  const e = { chords, beams, rests, bars, hands, piece };
  return { ...e, units: measure(e) };
}

export interface Theme { line: string; ink: string; dim: string; R: string; L: string; bg: string; head: string }

/** Altura necesaria en espacios de pentagrama */
function measure(e: Omit<Engraved, 'units'>): { top: number; bottom: number } {
  const ys = (h: Hand) => e.chords.filter((c) => c.hand === h).flatMap((c) => [...c.heads.map((x) => x.y), c.stem]);
  const top = Math.max(5.4, ...ys(e.hands[0])) + 0.6;
  const last = e.hands[e.hands.length - 1];
  const low = Math.min(-1.6, ...ys(last)) - 0.6;
  return { top, bottom: (e.hands.length === 2 ? 10 : 0) - low };
}

export function drawScore(
  c: CanvasRenderingContext2D, e: Engraved, w: number, h: number,
  o: { pos: number; ppb: number; theme: Theme; playhead: boolean; now: number[] | null; /** Las notas posteriores a este instante no se colorean */ until?: number; sp?: number; time?: boolean },
) {
  const { theme } = o;
  const u = e.units;
  const sp = o.sp ?? Math.min(11, h / (u.top + u.bottom));
  const y0 = (h - (u.top + u.bottom) * sp) / 2 + u.top * sp;
  const base = (hand: Hand) => y0 + (hand === 'L' && e.hands.length === 2 ? 10 * sp : 0);
  const font = `${4 * sp}px ${FONT}`;
  c.textBaseline = 'alphabetic';
  c.textAlign = 'left';
  const fifths = e.piece.fifths;
  const sigW = Math.abs(fifths) * sp;
  const headX = 1.2 * sp + 3.2 * sp + sigW + (o.time === false ? 0 : 2.4 * sp);
  const origin = headX + (o.playhead ? 3.2 * sp : 2.2 * sp);
  const X = (t: number) => origin + (t - o.pos) * o.ppb;

  c.strokeStyle = theme.line; c.lineWidth = Math.max(1, sp * 0.13);
  const x0 = 0.6 * sp;
  c.beginPath();
  for (const hd of e.hands) for (let i = 0; i < 5; i++) { const y = Math.round(base(hd) - i * sp) + 0.5; c.moveTo(x0, y); c.lineTo(w, y); }
  c.stroke();

  c.save();
  c.beginPath(); c.rect(o.playhead ? headX : 0, 0, w, h); c.clip();
  const topY = base(e.hands[0]) - 4 * sp, botY = base(e.hands[e.hands.length - 1]);
  c.beginPath();
  for (const b of e.bars) {
    const x = Math.round(X(b.t) - 1.6 * sp) + 0.5;
    if (b.t < 0.01 || x < headX - sp || x > w) continue;
    c.moveTo(x, topY); c.lineTo(x, botY);
  }
  c.stroke();
  if (o.playhead) {
    c.fillStyle = theme.head;
    c.fillRect(origin + HEAD_W * sp * 0.5 - 1, topY - 1.6 * sp, 2, botY - topY + 3.2 * sp);
  }
  c.font = font;
  c.fillStyle = theme.dim;
  for (const r of e.rests) { const x = X(r.t); if (x > -30 && x < w + 10) c.fillText(r.glyph, x, base(r.hand) - r.y * sp); }

  const active = o.now ? new Set(o.now) : null;
  const color = (n: Src) =>
    n.state === 'hit' ? theme.dim : n.state === 'miss' ? theme.dim : n.ghost ? theme.dim
      : active && active.has(n.p) && Math.abs(n.t - o.pos) * o.ppb < 120 && n.t <= (o.until ?? Infinity) + 0.02 ? theme[n.h] : theme.ink;
  const stemX = (k: Chord) => X(k.t) + (k.up ? HEAD_W * sp - sp * 0.06 : sp * 0.06);
  for (const k of e.chords) {
    const x = X(k.t);
    if (x < -60 || x > w + 40) continue;
    const yb = base(k.hand);
    const main = color(k.heads[0].n);
    c.strokeStyle = theme.line; c.lineWidth = Math.max(1, sp * 0.16);
    c.beginPath();
    for (const hd of k.heads) {
      for (let l = -1; l >= Math.ceil(hd.y); l--) { c.moveTo(x - 0.35 * sp, yb - l * sp); c.lineTo(x + (HEAD_W + 0.35) * sp, yb - l * sp); }
      for (let l = 5; l <= Math.floor(hd.y); l++) { c.moveTo(x - 0.35 * sp, yb - l * sp); c.lineTo(x + (HEAD_W + 0.35) * sp, yb - l * sp); }
    }
    c.stroke();
    let ax = 0;
    for (const hd of k.heads) {
      const y = yb - hd.y * sp;
      c.fillStyle = color(hd.n);
      const hx = x + (hd.shift ? (k.up ? HEAD_W : -HEAD_W) * sp * 0.96 : 0);
      c.fillText(k.kind === 1 ? G.whole : k.kind === 2 ? G.half : G.black, hx, y);
      if (hd.acc) { c.fillText(hd.acc, x - (1.25 + ax) * sp, y); ax = ax ? 0 : 1; }
      if (k.dot) { c.beginPath(); c.arc(hx + (HEAD_W + 0.55) * sp, y - (Number.isInteger(hd.y) ? 0.5 * sp : 0), sp * 0.21, 0, 7); c.fill(); }
    }
    if (k.kind !== 1) {
      const sx = stemX(k);
      c.strokeStyle = main; c.lineWidth = Math.max(1, sp * 0.13);
      c.beginPath();
      c.moveTo(sx, yb - (k.up ? k.heads[0].y + 0.17 : k.heads[k.heads.length - 1].y - 0.17) * sp);
      c.lineTo(sx, yb - k.stem * sp);
      c.stroke();
      if (!k.beamed && k.kind >= 8) {
        c.fillStyle = main;
        c.fillText(k.kind === 8 ? (k.up ? G.up8 : G.dn8) : k.up ? G.up16 : G.dn16, sx - sp * 0.06, yb - k.stem * sp);
      }
    }
  }
  for (const b of e.beams) {
    const a = stemX(b.chords[0]), z = stemX(b.chords[b.chords.length - 1]);
    if (z < -20 || a > w + 20) continue;
    const y = base(b.chords[0].hand) - b.y * sp, th = sp * 0.5, dir = b.up ? 1 : -1;
    c.fillStyle = color(b.chords[0].heads[0].n);
    c.fillRect(a - 0.5, b.up ? y : y - th, z - a + 1, th);
    for (let i = 0; i < b.chords.length; i++) {
      if (b.chords[i].kind !== 16) continue;
      const x = stemX(b.chords[i]);
      const nx = b.chords[i + 1]?.kind === 16 ? stemX(b.chords[i + 1]) : i > 0 ? (b.chords[i - 1].kind === 16 ? null : x - sp) : x + sp;
      if (nx === null) continue;
      const yy = y + dir * 0.75 * sp;
      c.fillRect(Math.min(x, nx) - 0.5, b.up ? yy : yy - th, Math.abs(nx - x) + 1, th);
    }
    if (b.trip) {
      c.font = `italic 600 ${1.5 * sp}px 'Mona Sans Variable', sans-serif`;
      c.textAlign = 'center';
      c.fillText('3', (a + z) / 2, b.up ? y - 0.5 * sp : y + 1.6 * sp);
      c.textAlign = 'left'; c.font = font;
    }
  }
  c.restore();

  // Clave, armadura y compás fijos a la izquierda
  c.font = font; c.fillStyle = theme.ink;
  const SH: Record<Hand, number[]> = { R: [4, 2.5, 4.5, 3, 1.5, 3.5, 2], L: [3, 1.5, 3.5, 2, 0.5, 2.5, 1] };
  const FL: Record<Hand, number[]> = { R: [2, 3.5, 1.5, 3, 1, 2.5, 0.5], L: [1, 2.5, 0.5, 2, 0, 1.5, -0.5] };
  for (const hd of e.hands) {
    const y = base(hd);
    if (hd === 'R') c.fillText(G.g, 1.1 * sp, y - sp); else c.fillText(G.f, 1.1 * sp, y - 3 * sp);
    for (let i = 0; i < Math.abs(fifths); i++) c.fillText(fifths > 0 ? G.sharp : G.flat, (4.3 + i) * sp, y - (fifths > 0 ? SH : FL)[hd][i] * sp);
    if (o.time !== false) {
      c.textAlign = 'center';
      const tx = 4.4 * sp + sigW + 0.9 * sp;
      c.fillText(ts(e.piece.meter[0]), tx, y - 3 * sp); c.fillText(ts(e.piece.meter[1]), tx, y - sp);
      c.textAlign = 'left';
    }
  }
  if (e.hands.length === 2) {
    c.strokeStyle = theme.line; c.lineWidth = Math.max(1.5, sp * 0.18);
    c.beginPath(); c.moveTo(x0, topY); c.lineTo(x0, botY); c.stroke();
  }
}
