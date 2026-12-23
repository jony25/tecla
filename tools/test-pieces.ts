import { songs } from '../src/content/songs/index.ts';
import { course } from '../src/content/course/index.ts';
import type { Piece } from '../src/content/types.ts';
import { Session, type Hands, type Mode } from '../src/game/session.ts';
import { rangeFor } from '../src/game/layout.ts';
const pieces: Piece[] = [...songs, ...course.flatMap((u) => u.lessons.flatMap((l) => l.steps.flatMap((s) => (s.type === 'play' ? [s.piece] : []))))];
let bad = 0;
for (const p of pieces) for (const mode of ['wait', 'tempo', 'listen'] as Mode[]) for (const hands of ['both', 'R', 'L'] as Hands[]) {
  if (hands !== 'both' && !p.notes.some((n) => n.h === hands)) continue;
  const s = new Session(p, { mode, hands, speed: 1, window: 0.24, grace: 0.16 });
  const spb = 60 / p.bpm, end = (p.length + 20) * spb * 3; let t = 0, k = 0;
  const lead = -s.pos * spb, you = s.notes.filter((n) => n.you);
  s.start(0);
  for (; t < end && !s.done; t += 1 / 60) {
    if (mode === 'wait' && s.waiting) for (const m of s.expected()) s.input(m, t);
    if (mode === 'tempo') while (k < you.length && lead + you[k].t * spb <= t) s.input(you[k].p, lead + you[k++].t * spb);
    s.tick(t);
  }
  const r = s.result();
  if (!s.done || (mode !== 'listen' && (r.accuracy < 1 || r.wrong))) { bad++; console.log('FALLO', p.id, mode, hands, 'fin', s.done, 'acierto', r.accuracy.toFixed(3), 'de más', r.wrong, 'total', r.total); }
}
for (const s of songs) { const k = rangeFor(s.notes.map((n) => n.p), 10).whites; if (k > 30) console.log('ancho', s.id, k, 'blancas'); }
console.log(pieces.length, 'piezas,', bad, 'fallos');
