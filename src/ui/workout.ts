import type { Lesson, LessonStep } from '../content/types.ts';
import { data, today } from '../state/store.ts';
import { allLessons } from './Screens.tsx';

const secs = (s: LessonStep) => (s.type === 'play' ? (s.piece.length / s.piece.bpm) * 60 * (s.mode === 'wait' ? 1.4 : 1) + 12 : s.type === 'find' ? s.notes.length * 1.5 + 10 : 14);

/** Repaso de unos cinco minutos con ejercicios de lecciones ya hechas. Cambia cada día y vuelve más a lo que peor salió. */
export function workout(): Lesson {
  let seed = [...today()].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  const done = allLessons.filter((x) => data.value.lessons[x.lesson.id]);
  // Pesan más las lecciones recientes y las de menos estrellas.
  const pool = done.map((x, i) => ({ x, w: (0.4 + (i + 1) / done.length) * (4 - (data.value.lessons[x.lesson.id]?.stars ?? 1)) * (0.4 + rnd()) })).sort((a, b) => b.w - a.w).map((e) => e.x);
  const warm: LessonStep[] = [], play: LessonStep[] = [];
  let left = 300;
  for (const { lesson } of pool) {
    const drill = lesson.steps.filter((s) => s.type === 'find' || s.type === 'chord').at(-1);
    const song = lesson.steps.filter((s) => s.type === 'play').at(-1);
    if (drill && warm.length < 3 && left > 60) { warm.push(drill); left -= secs(drill); }
    if (song && play.length < 4 && (left > secs(song) || !play.length)) { play.push(song); left -= secs(song); }
    if (left < 25) break;
  }
  return { id: 'repaso', title: 'Repaso de hoy', goal: 'Repasar', minutes: 5, steps: [...warm, ...play] };
}
