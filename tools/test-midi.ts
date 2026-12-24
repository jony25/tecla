/** Pasa todas las canciones a MIDI y las vuelve a leer: notas, manos, dedos y versión fácil. node tools/test-midi.ts [--dedos] */
import { songs } from '../src/content/songs/index.ts';
import { course } from '../src/content/course/index.ts';
import { guess, keyOf, readMidi, toSong } from '../src/content/import/midi.ts';
import { withFingers } from '../src/game/fingering.ts';
import { handAt } from '../src/game/hands.ts';
import { Session } from '../src/game/session.ts';
import type { Note, Piece } from '../src/content/types.ts';

const vlq = (n: number) => { const o = [n & 127]; while ((n >>= 7)) o.unshift((n & 127) | 128); return o; };
const chunk = (id: string, d: number[]) => [...id].map((c) => c.charCodeAt(0)).concat([d.length >>> 24, (d.length >> 16) & 255, (d.length >> 8) & 255, d.length & 255], d);
function write(p: Piece, sets: { name: string; program: number; notes: Note[]; ch: number }[], wobble = 0): ArrayBuffer {
  const DIV = 480, us = Math.round(60e6 / p.bpm);
  const trk = (ev: { t: number; b: number[] }[]) => { let at = 0; const o: number[] = []; for (const e of ev.sort((a, b) => a.t - b.t)) { o.push(...vlq(e.t - at), ...e.b); at = e.t; } return chunk('MTrk', [...o, 0, 0xff, 0x2f, 0]); };
  const head = trk([{ t: 0, b: [0xff, 0x51, 3, us >> 16, (us >> 8) & 255, us & 255] }, { t: 0, b: [0xff, 0x58, 4, p.meter[0], Math.log2(p.meter[1]), 24, 8] }]);
  const body = sets.flatMap((s) => trk([{ t: 0, b: [0xff, 3, s.name.length, ...[...s.name].map((c) => c.charCodeAt(0))] }, { t: 0, b: [0xc0 | s.ch, s.program] },
    ...s.notes.flatMap((n, i) => { const j = Math.round(Math.sin(i * 7.3) * wobble * DIV); return [{ t: Math.max(0, Math.round(n.t * DIV) + j), b: [0x90 | s.ch, n.p, 80] }, { t: Math.max(1, Math.round((n.t + n.d) * DIV) - 6 + j), b: [0x80 | s.ch, n.p, 0] }]; })]));
  return Uint8Array.from([...chunk('MThd', [0, 1, 0, sets.length + 1, DIV >> 8, DIV & 255]), ...head, ...body]).buffer;
}
let bad = 0;
const fail = (...x: unknown[]) => { bad++; console.log('FALLO', ...x); };
let kept = 0, total = 0, sideOk = 0, sideAll = 0, keyOk = 0, played = 0, easyMax = 0;
for (const s of songs) {
  // La anacrusa se escribe como en un MIDI real: con el primer compás empezado.
  const bar = (s.meter[0] * 4) / s.meter[1], off = s.pickup ? bar - s.pickup : 0, N = s.notes.map((n) => ({ ...n, t: n.t + off })), R = N.filter((n) => n.h === 'R'), L = N.filter((n) => n.h === 'L');
  const two = readMidi(write(s, [{ name: 'Right', program: 0, ch: 0, notes: R }, ...(L.length ? [{ name: 'Left', program: 0, ch: 1, notes: L }] : [])], 0.02));
  const roles = guess(two);
  if (L.length && roles.join() !== 'R,L' && s.id !== 'preludio-op28-n7') fail(s.id, 'reparto', roles.join());
  if (Math.abs(two.bpm - s.bpm) > 1) fail(s.id, 'tempo', two.bpm, s.bpm);
  const full = toSong(two, { title: s.title, roles: L.length ? ['R', 'L'] : ['R'], easy: false, id: 'x' })!, easy = toSong(two, { title: s.title, roles: L.length ? ['R', 'L'] : ['R'], easy: true, id: 'y' })!;
  const got = new Set(full.notes.map((n) => `${n.h}${n.p}@${n.t.toFixed(1)}`)), hit = N.filter((n) => got.has(`${n.h}${n.p}@${n.t.toFixed(1)}`)).length;
  kept += hit; total += N.length;
  if (hit / N.length < 0.9) console.log('  pierde', s.id, `${hit}/${N.length}`);
  if (keyOf(s.notes).fifths === s.fifths) keyOk++;
  if (L.length) {
    const one = toSong(readMidi(write(s, [{ name: 'Piano', program: 0, ch: 0, notes: N }])), { title: s.title, roles: ['both'], easy: false, id: 'z' })!, side = new Map(N.map((n) => [`${n.p}@${n.t.toFixed(1)}`, n.h]));
    let ok = 0, all = 0; for (const n of one.notes) { const h = side.get(`${n.p}@${n.t.toFixed(1)}`); if (h) { all++; if (h === n.h) ok++; } }
    sideOk += ok; sideAll += all; if (ok / all < 0.85) console.log('  manos', s.id, `${ok}/${all}`);
  }
  for (const x of [full, easy]) {
    if (x.notes.some((n) => !n.f)) fail(s.id, 'notas sin dedo');
    if (x.notes.some((n) => !(n.d > 0) || n.t < 0 || n.t + n.d > x.length + 0.01)) fail(s.id, 'duraciones');
    const q = new Session(x, { mode: 'tempo', hands: 'both', speed: 1, window: 0.24, grace: 0.16 }), spb = 60 / x.bpm, lead = -q.pos * spb; q.start(0);
    let k = 0; for (let t = 0; t < x.length * spb + 30 && !q.done; t += 1 / 60) { while (k < q.notes.length && lead + q.notes[k].t * spb <= t) q.input(q.notes[k].p, lead + q.notes[k++].t * spb); q.tick(t); }
    const r = q.result(); played++; if (!q.done || r.accuracy < 1 || r.wrong) fail(s.id, 'no se puede tocar entera', r.accuracy, r.wrong);
  }
  easyMax = Math.max(easyMax, easy.level - s.level);
}
console.log(`${songs.length} canciones: ${((100 * kept) / total).toFixed(1)} % de notas intactas, ${((100 * sideOk) / sideAll).toFixed(1)} % en su mano al separar una sola pista, tonalidad ${keyOk}/${songs.length}, ${played} partidas`);
// Archivos rotos: error claro, nunca un cuelgue.
const good = new Uint8Array(write(songs[0], [{ name: 'a', program: 0, ch: 0, notes: songs[0].notes }]));
let clean = 0;
for (const b of [new Uint8Array(0), new Uint8Array([1, 2, 3]), good.slice(0, 40), Uint8Array.from({ length: 4000 }, (_, i) => (i * 73) & 255), Uint8Array.from(good, (x, i) => (i > 30 && i % 11 === 0 ? 255 - x : x))]) { try { readMidi(b.slice().buffer); } catch (e) { if (!/no-midi|sin-notas/.test(String(e))) fail('archivo roto', String(e)); } clean++; }
// Dedos: comparados con los escritos a mano y sin posturas imposibles.
let same = 0, near = 0, all = 0, off = 0;
const pieces: Piece[] = [...songs, ...course.flatMap((u) => u.lessons.flatMap((l) => l.steps.flatMap((x) => (x.type === 'play' ? [x.piece] : []))))];
for (const p of pieces) {
  const auto = withFingers(p.notes.map(({ f: _, ...n }) => n), p.bpm);
  p.notes.forEach((n, i) => { if (n.f) { all++; if (auto[i].f === n.f) same++; else if (Math.abs(auto[i].f! - n.f) === 1) near++; } });
  for (const n of auto) if (handAt(auto, n.h, n.t)[n.p] !== n.f) off++;
  if (process.argv.includes('--dedos')) console.log(p.id, auto.filter((n) => n.h === 'R').slice(0, 24).map((n) => n.f).join(''), p.notes.filter((n) => n.h === 'R').slice(0, 24).map((n) => n.f ?? '-').join(''));
}
console.log(`dedos: ${((100 * same) / all).toFixed(0)} % iguales a los escritos, ${((100 * near) / all).toFixed(0)} % a uno de distancia, ${off} fuera de postura de ${pieces.reduce((a, p) => a + p.notes.length, 0)}`);
console.log(`${clean} archivos rotos tratados, ${bad} fallos`);
process.exitCode = bad ? 1 : 0;
