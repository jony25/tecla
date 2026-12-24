/**
 * Valida el curso e imprime su esquema.
 *   node tools/check-course.ts          errores, avisos y esquema
 *   node tools/check-course.ts --text   además, todos los textos con sus teclas en solfeo
 *   node tools/check-course.ts c01 c02  solo esas unidades
 */
import { existsSync } from 'node:fs';
import { midi } from '../src/content/dsl.ts';
import type { Hand, LessonStep, Note, Piece, Unit } from '../src/content/types.ts';

const ALL = Array.from({ length: 14 }, (_, i) => `c${String(i + 1).padStart(2, '0')}`);
const only = process.argv.slice(2).filter((a) => /^c\d\d$/.test(a));
const course: Unit[] = [];
for (const id of only.length ? only : ALL) {
  if (!existsSync(new URL(`../src/content/course/${id}.ts`, import.meta.url))) { console.error(`Falta ${id}.ts`); process.exitCode = 1; continue; }
  course.push((await import(`../src/content/course/${id}.ts`)).unit);
}

/** Notas que el alumno ya conoce al empezar cada unidad. Una pieza solo usa estas y las presentadas en la propia unidad. */
const BLACKS = 'C#4 D#4 F#4 G#4 A#4', FIVE_R = 'C4 D4 E4 F4 G4', FIVE_L = 'C3 D3 E3 F3 G3';
const START: Record<string, string> = {
  c01: '', c02: BLACKS, c03: `${BLACKS} C4 D4 E4`, c04: `${BLACKS} ${FIVE_R}`, c05: `${BLACKS} ${FIVE_R}`, c06: `${BLACKS} ${FIVE_R} ${FIVE_L}`,
  c07: `${BLACKS} ${FIVE_R} ${FIVE_L}`, c08: `${BLACKS} ${FIVE_R} ${FIVE_L}`, c09: `${BLACKS} ${FIVE_R} ${FIVE_L}`,
  c10: `${BLACKS} ${FIVE_R} ${FIVE_L} A2 B2 A3`, c11: `${BLACKS} ${FIVE_R} ${FIVE_L} A2 B2 A3`,
  c12: `${BLACKS} ${FIVE_R} ${FIVE_L} A2 B2 A3 B3 A4 B4 C5`,
};

const LOW = 45; // La2
const HIGH = 84; // Do6
const LIMITS = { unitTitle: 30, summary: 100, lessonTitle: 34, goal: 80, title: 32, learn: 150, body: 110, ok: 60, pieceTitle: 45 };
const DURATIONS = [0.5, 1, 1.5, 2, 2.5, 3, 4];
const NAMES = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];

const verbose = process.argv.includes('--text');
const errors: string[] = [];
const warnings: string[] = [];
const err = (where: string, msg: string) => errors.push(`${where}: ${msg}`);
const warn = (where: string, msg: string) => warnings.push(`${where}: ${msg}`);

const name = (p: number) => `${NAMES[p % 12]}${Math.floor(p / 12) - 1}`;
const names = (ps: number[]) => ps.map(name).join(' ');
const span = (ps: number[]) => Math.max(...ps) - Math.min(...ps);
const near = (a: number, b: number) => Math.abs(a - b) < 0.001;

const ids = new Set<string>();
function uniqueId(id: string, pattern: RegExp, where: string) {
  if (!pattern.test(id)) err(where, `id con formato inesperado "${id}"`);
  if (ids.has(id)) err(where, `id repetido "${id}"`);
  ids.add(id);
}

function text(where: string, value: string, max: number, sentence = false) {
  if (!value.trim() || value !== value.trim()) err(where, 'texto vacío o con espacios sobrantes');
  if (value.length > max) err(where, `${value.length} caracteres (máximo ${max}): "${value}"`);
  if (/[¡!]/.test(value)) err(where, `signo de exclamación: "${value}"`);
  if (/[—–]/.test(value)) err(where, `raya: "${value}"`);
  if (/\p{Extended_Pictographic}/u.test(value)) err(where, `emoji: "${value}"`);
  if (/ {2}|\.\.\./.test(value)) err(where, `doble espacio o puntos suspensivos: "${value}"`);
  if (/\bno (es|son)\b[^.]*[,;:.] (es|son|sino)\b|\bsino\b/i.test(value)) err(where, `construcción "no es X, es Y": "${value}"`);
  if (/\b[A-G][#b]?\d\b/.test(value)) err(where, `cifrado en el texto: "${value}"`);
  if (sentence && !/[.?»]$/.test(value)) err(where, `falta el punto final: "${value}"`);
  if (!sentence && /\.$/.test(value)) err(where, `sobra el punto final: "${value}"`);
}

function range(where: string, ps: number[]) {
  for (const p of ps) if (p < LOW || p > HIGH) err(where, `${name(p)} fuera del rango del micrófono`);
}

/** Orden de dedos en un acorde: suben con la altura en la derecha y bajan en la izquierda. */
function chordFingers(where: string, notes: Note[], hand: Hand) {
  const f = [...notes].sort((a, b) => a.p - b.p).map((n) => n.f ?? 0);
  for (let i = 1; i < f.length; i++)
    if (hand === 'R' ? f[i] <= f[i - 1] : f[i] >= f[i - 1]) err(where, `digitación imposible en acorde ${names(notes.map((n) => n.p))}: ${f.join('-')}`);
}

function checkPiece(where: string, piece: Piece, hand: Hand | undefined, maxBars: number) {
  const { notes, meter, pickup, length } = piece;
  const bar = (meter[0] * 4) / meter[1];
  const bars = (length - pickup) / bar;
  if (!near(bars, Math.round(bars))) err(where, `el último compás está incompleto (${bars} compases)`);
  if (bars < 2 || bars > maxBars) err(where, `${bars} compases (se esperan de 2 a ${maxBars})`);
  if (piece.bpm < 46 || piece.bpm > 100) err(where, `tempo ${piece.bpm} fuera de lo previsto`);
  range(where, notes.map((n) => n.p));

  for (const n of notes) {
    const at = `${where} [${name(n.p)} en t=${n.t}]`;
    if (!n.f || !Number.isInteger(n.f) || n.f < 1 || n.f > 5) err(at, `dedo no válido: ${n.f}`);
    if (!DURATIONS.some((d) => near(d, n.d))) err(at, `duración inesperada ${n.d}`);
    if (n.t < 0 || n.t + n.d > length + 0.001) err(at, 'la nota se sale de la pieza');
  }

  const byPitch = Map.groupBy(notes, (n) => n.p);
  for (const list of byPitch.values()) {
    list.sort((a, b) => a.t - b.t);
    for (let i = 1; i < list.length; i++)
      if (list[i - 1].t + list[i - 1].d > list[i].t + 0.001) err(where, `${name(list[i].p)} se solapa consigo misma en t=${list[i].t}`);
  }

  const used = [...new Set(notes.map((n) => n.h))];
  if (hand && (used.length !== 1 || used[0] !== hand)) err(where, `hand=${hand}, pero la pieza usa ${used.join('+')}`);
  if (!hand && used.length !== 2) err(where, 'sin hand, pero la pieza usa una sola mano');

  for (const h of used) {
    const groups = [...Map.groupBy(notes.filter((n) => n.h === h), (n) => n.t).values()].sort((a, b) => a[0].t - b[0].t);
    for (const g of groups) {
      if (span(g.map((n) => n.p)) > 12) err(where, `acorde de más de una octava en t=${g[0].t}`);
      if (new Set(g.map((n) => n.d)).size > 1) err(where, `duraciones distintas en un acorde, t=${g[0].t}`);
      chordFingers(where, g, h);
    }
    for (let i = 1; i < groups.length; i++) {
      const [a, b] = [groups[i - 1], groups[i]];
      if (a[0].t + a[0].d > b[0].t + 0.001) err(where, `la mano ${h} solapa notas en t=${b[0].t}`);
      if (a.length > 1 || b.length > 1) continue;
      const [x, y] = [a[0], b[0]];
      const at = `${where} ${h} t=${y.t}: ${name(x.p)}/${x.f} a ${name(y.p)}/${y.f}`;
      if (x.p === y.p) { if (x.f !== y.f) warn(at, 'cambio de dedo en nota repetida'); continue; }
      if (x.t + x.d < y.t - 0.001) continue; // con un silencio en medio la mano puede moverse
      if (x.f === y.f) { warn(at, 'mismo dedo en notas distintas'); continue; }
      const up = (y.p > x.p) === (h === 'R'); // hacia el meñique
      if (up !== (y.f! > x.f!) && x.f !== 1 && y.f !== 1) warn(at, 'cruce de dedos sin pulgar');
    }
  }
}

function checkStep(where: string, step: LessonStep, maxBars: number) {
  text(`${where} título`, step.title, LIMITS.title);
  text(`${where} texto`, step.body, step.type === 'learn' ? LIMITS.learn : LIMITS.body, true);
  if ((step.body.match(/[.?]( |$)/g) ?? []).length > 3) err(where, `más de tres frases: "${step.body}"`);
  if (step.ok) text(`${where} ok`, step.ok, LIMITS.ok, true);
  else if (step.type !== 'learn') err(where, 'falta ok: lo que dice el profesor al conseguirlo');
  if (/\b(Siguiente|Continuar|Empezar|pulsa el botón|toca la pantalla|en la pantalla)\b/i.test(step.body)) err(where, `manda a la pantalla: "${step.body}"`);
  if (step.type === 'learn') {
    const keys = step.keys ?? [];
    range(where, keys);
    range(where, step.play ?? []);
    if ((step.play?.length ?? 0) > 6) err(where, 'demasiadas notas para pasar de una explicación');
    if (new Set(keys).size !== keys.length) err(where, 'teclas repetidas');
    for (const s of step.staff ?? []) if (!keys.includes(s)) err(where, `${name(s)} está en el pentagrama y no en el teclado`);
    if (step.staff && !step.hand) err(where, 'hay pentagrama y falta hand, que decide la clave');
    const fingers = Object.entries(step.fingers ?? {});
    for (const [p, f] of fingers) {
      if (!keys.includes(Number(p))) err(where, `dedo en ${name(Number(p))}, que no está iluminada`);
      if (f < 1 || f > 5) err(where, `dedo no válido ${f}`);
    }
    if (fingers.length && fingers.length !== keys.length) err(where, 'solo algunas teclas llevan dedo');
    if (fingers.length && !step.hand && !(Math.min(...keys) < 60 && Math.max(...keys) >= 60)) err(where, 'hay dedos y falta hand');
  } else if (step.type === 'find') {
    range(where, step.notes);
    if (step.notes.length < 2 || step.notes.length > 10) err(where, `${step.notes.length} notas`);
    if (step.fingers && !step.hand) err(where, 'hay dedos y falta hand');
    if (step.listen && step.notes.length > 6) err(where, 'demasiado larga para repetirla de oído');
    if (step.by === 'finger' && !step.fingers) err(where, 'by finger sin dedos');
    if (step.show === 'staff' && !step.hand) err(where, 'show=staff sin hand, que decide la clave');
  } else if (step.type === 'chord') {
    if (!step.chords.length) err(where, 'sin acordes');
    for (const c of step.chords) {
      text(`${where} acorde`, c.name, 24);
      range(where, c.notes);
      if (c.notes.length < 2 || new Set(c.notes).size !== c.notes.length) err(where, `acorde mal formado ${c.name}`);
      const cf = Object.entries(c.fingers ?? {});
      for (const [, f] of cf) if (f < 1 || f > 5) err(where, `dedo no válido ${f} en ${c.name}`);
      if (cf.length && cf.length !== c.notes.length) err(where, `solo algunas notas de ${c.name} llevan dedo`);
      const perHand = step.hand ? [c.notes] : [c.notes.filter((p) => p < 60), c.notes.filter((p) => p >= 60)];
      for (const ps of perHand) if (ps.length && span(ps) > 12) err(where, `${c.name} abarca más de una octava`);
      checkChordName(where, c.name, c.notes);
    }
  } else {
    const { piece } = step;
    if (step.you && new Set(piece.notes.map((n) => n.h)).size < 2) err(where, 'you sin una segunda mano que ponga la app');
    text(`${where} pieza`, piece.title, LIMITS.pieceTitle);
    checkPiece(`${where} ${piece.id}`, piece, step.hand, maxBars);
  }
}

const TRIADS: Record<string, number[]> = { 'Do mayor': [0, 4, 7], 'Fa mayor': [5, 9, 0], 'Sol mayor': [7, 11, 2], 'La menor': [9, 0, 4], 'Re menor': [2, 5, 9], 'Mi menor': [4, 7, 11], 'Re mayor': [2, 6, 9] };
function checkChordName(where: string, label: string, notes: number[]) {
  const got = [...new Set(notes.map((p) => p % 12))].sort().join();
  const want = TRIADS[label] ?? label.replace(/^.*: /, '').split(/, | y /).map((n) => NAMES.indexOf(n));
  if (got !== [...new Set(want)].sort().join()) err(where, `"${label}" no corresponde a ${names(notes)}`);
}

const HELP = { keys: 0, name: 1, staff: 2 };
const out: string[] = [];
let lessons = 0, minutes = 0, pieces = 0;
const types = new Map<string, number>();

for (const unit of course) {
  const no = Number(unit.id.slice(1)), maxBars = no <= 3 ? 8 : no <= 8 ? 12 : 16;
  const known = new Set((START[unit.id] ?? '').split(' ').filter(Boolean).map(midi));
  const free = !(unit.id in START); // de c13 en adelante ya se conoce todo el teclado central
  uniqueId(unit.id, /^c\d\d$/, unit.id);
  text(`${unit.id} título`, unit.title, LIMITS.unitTitle);
  text(`${unit.id} resumen`, unit.summary, LIMITS.summary, true);
  if (unit.lessons.length < 5 || unit.lessons.length > 8) err(unit.id, `${unit.lessons.length} lecciones`);
  out.push('', `${unit.id.toUpperCase()} ${unit.title}: ${unit.summary}`);

  for (const lesson of unit.lessons) {
    const { steps } = lesson;
    lessons++; minutes += lesson.minutes;
    uniqueId(lesson.id, new RegExp(`^${unit.id}-\\d$`), lesson.id);
    text(`${lesson.id} título`, lesson.title, LIMITS.lessonTitle);
    text(`${lesson.id} objetivo`, lesson.goal, LIMITS.goal);
    if (lesson.minutes < 2 || lesson.minutes > 6) err(lesson.id, `${lesson.minutes} minutos`);
    if (steps.length < 5 || steps.length > 10) err(lesson.id, `${steps.length} pasos`);
    if (steps.at(-1)?.type !== 'play') err(lesson.id, 'tiene que terminar tocando una pieza');
    if (steps.filter((s) => s.type === 'learn').length > steps.length / 2) err(lesson.id, 'más explicar que tocar');
    const before = new Set(known);
    if (steps.filter((s) => s.type !== 'learn').length < 2) err(lesson.id, 'menos de dos pasos de tocar');

    const waited = new Set<string>();
    const used: number[] = [];
    let help = -1;
    steps.forEach((step, i) => {
      const where = `${lesson.id} paso ${i + 1} (${step.type})`;
      types.set(step.type, (types.get(step.type) ?? 0) + 1);
      checkStep(where, step, maxBars);
      const shown = step.type === 'learn' ? [...(step.keys ?? []), ...(step.staff ?? []), ...(step.play ?? [])] : step.type === 'find' ? step.notes : step.type === 'chord' ? step.chords.flatMap((c) => c.notes) : [];
      for (const p of shown) known.add(p);
      if (step.type === 'play' && !free) for (const p of new Set(step.piece.notes.map((n) => n.p))) if (!known.has(p)) err(where, `${name(p)} aparece en la pieza sin haberse presentado antes`);
      if (step.type === 'learn' && (!steps[i + 1] || steps[i + 1].type === 'learn')) err(where, 'no va seguido de algo que tocar');
      if (step.type === 'learn') { used.push(...(step.keys ?? [])); help = -1; }
      if (step.type === 'find') {
        used.push(...step.notes);
        if (HELP[step.show] < help) err(where, 'da más ayuda que el ejercicio anterior');
        help = HELP[step.show];
      }
      if (step.type === 'chord') used.push(...step.chords.flatMap((c) => c.notes));
      if (step.type === 'play') {
        pieces++;
        used.push(...step.piece.notes.map((n) => n.p));
        uniqueId(step.piece.id, new RegExp(`^${lesson.id}-[a-z0-9-]+$`), where);
        if (step.mode === 'wait') waited.add(step.piece.id);
        else if (!waited.size) err(where, 'a tempo sin haber pasado antes por el modo espera');
      }
    });
    const fresh = [...known].filter((p) => !before.has(p));
    if (!free && no <= 8 && fresh.length > 5) err(lesson.id, `${fresh.length} notas nuevas en una lección: ${names(fresh)}`);
    if (span(used) > 24) warn(lesson.id, `usa ${span(used)} semitonos (${name(Math.min(...used))} a ${name(Math.max(...used))})`);

    const shape = steps.map((s) => (s.type === 'play' ? s.mode : s.type === 'find' ? `find:${s.show}` : s.type)).join(' > ');
    out.push(`  ${lesson.id} ${lesson.title} (${lesson.minutes} min, ${name(Math.min(...used))}-${name(Math.max(...used))})`, `      ${lesson.goal}`, `      ${shape}`);
    if (verbose) for (const s of steps) {
      const detail = s.type === 'learn'
        ? [(s.keys ?? []).map((p) => `${name(p)}${s.fingers?.[p] ? `/${s.fingers[p]}` : ''}`).join(' '), s.staff ? `pentagrama ${names(s.staff)}` : ''].filter(Boolean).join(' | ')
        : s.type === 'find' ? `${s.show}: ${names(s.notes)}`
          : s.type === 'chord' ? s.chords.map((c) => `${c.name} = ${names(c.notes)}`).join('; ')
            : `${s.piece.title} (${s.piece.meter.join('/')}, ${s.piece.bpm} bpm, ${(s.piece.length - s.piece.pickup) / ((s.piece.meter[0] * 4) / s.piece.meter[1])} compases)`;
      out.push(`      - [${s.type}${s.type === 'play' ? ` ${s.mode}` : ''}${s.hand ? ` ${s.hand}` : ''}] ${s.title}. ${s.body}${s.ok ? ` (Bien: ${s.ok})` : ''}${detail ? `\n          ${detail}` : ''}`);
    }
  }
}
if (!only.length && course.length !== ALL.length) err('curso', `${course.length} unidades`);

console.log(out.join('\n'));
console.log(`\n${course.length} unidades, ${lessons} lecciones, ${minutes} minutos, ${pieces} piezas. Pasos: ${[...types].map(([t, n]) => `${t} ${n}`).join(', ')}`);
if (warnings.length) console.log(`\nAvisos (${warnings.length}):\n  ${warnings.join('\n  ')}`);
if (errors.length) {
  console.error(`\nErrores (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exitCode = 1;
} else console.log('\nSin errores.');
