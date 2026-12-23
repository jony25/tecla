import { compile, midi } from '../dsl.ts';
import type { Hand, LessonStep, Piece } from '../types.ts';

type Step<T extends LessonStep['type']> = Extract<LessonStep, { type: T }>;
type Fingers = Record<number, number>;

/** "C4/1 D4/2" -> notas y dedos. El dedo es opcional. */
function parseKeys(src: string): { keys: number[]; fingers: Fingers } {
  const keys: number[] = [];
  const fingers: Fingers = {};
  for (const tok of src.trim().split(/\s+/)) {
    const [name, finger] = tok.split('/');
    const p = midi(name);
    keys.push(p);
    if (finger) fingers[p] = Number(finger);
  }
  return { keys, fingers };
}

export function learn(title: string, body: string, opts: { keys?: string; staff?: string; hand?: Hand } = {}): Step<'learn'> {
  const step: Step<'learn'> = { type: 'learn', title, body };
  if (opts.keys) {
    const { keys, fingers } = parseKeys(opts.keys);
    step.keys = keys;
    if (Object.keys(fingers).length) step.fingers = fingers;
  }
  if (opts.staff) step.staff = parseKeys(opts.staff).keys;
  if (opts.hand) step.hand = opts.hand;
  return step;
}

export function find(title: string, body: string, show: Step<'find'>['show'], notes: string, hand?: Hand): Step<'find'> {
  return { type: 'find', title, body, notes: parseKeys(notes).keys, show, ...(hand ? { hand } : {}) };
}

/** Cada acorde: ['Do mayor', 'C4 E4 G4'] */
export function chord(title: string, body: string, chords: [name: string, notes: string][], hand?: Hand): Step<'chord'> {
  return {
    type: 'chord', title, body,
    chords: chords.map(([name, notes]) => ({ name, notes: parseKeys(notes).keys })),
    ...(hand ? { hand } : {}),
  };
}

interface Tune {
  title: string;
  /** Por defecto, "Tecla" (compuesta para el curso) */
  composer?: string;
  level: Piece['level'];
  bpm: number;
  meter?: [number, number];
  pickup?: number;
  key?: string;
  fifths?: number;
  right?: string;
  left?: string;
  /** Dedos por defecto de cada mano: "C4/1 D4/2 ..." Los dedos escritos en la melodía mandan. */
  rf?: string;
  lf?: string;
}

/** Una pieza de lección, que se toca en modo espera y después a tempo. Los ids son únicos por paso. */
export function tune(lesson: string, slug: string, src: Tune) {
  const { rf, lf, ...rest } = src;
  const defaults: Record<Hand, Fingers> = {
    R: rf ? parseKeys(rf).fingers : {},
    L: lf ? parseKeys(lf).fingers : {},
  };
  const build = (id: string): Piece => {
    const piece = compile({ composer: 'Tecla', meter: [4, 4], key: 'Do mayor', fifths: 0, ...rest, id });
    for (const n of piece.notes) {
      const f = n.f ?? defaults[n.h][n.p];
      if (f) n.f = f;
    }
    return piece;
  };
  const hand: Hand | undefined = src.right && src.left ? undefined : src.right ? 'R' : 'L';
  const step = (mode: 'wait' | 'tempo', title: string, body: string): Step<'play'> => ({
    type: 'play', title, body, mode,
    piece: build(`${lesson}-${slug}${mode === 'tempo' ? '-tempo' : ''}`),
    ...(hand ? { hand } : {}),
  });
  return {
    wait: (title: string, body: string) => step('wait', title, body),
    tempo: (title: string, body: string) => step('tempo', title, body),
  };
}

/** Posición de Do: mano derecha desde el Do central, izquierda una octava por debajo. */
export const DO_R = 'C4/1 D4/2 E4/3 F4/4 G4/5';
export const DO_L = 'C3/5 D3/4 E3/3 F3/2 G3/1';

/** Acordes de la izquierda en posición cerrada, para cambiar sin saltos. */
export const L_DO = '[C3/5 E3/3 G3/1]';
export const L_FA = '[C3/5 F3/2 A3/1]';
export const L_SOL = '[B2/5 D3/3 G3/1]';
