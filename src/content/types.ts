/** Modelo de contenido compartido. Tiempos en pulsos de negra (1 = negra). */
export type Hand = 'R' | 'L';

export interface Note {
  /** Nota MIDI (60 = Do central, C4) */
  p: number;
  /** Inicio, en negras desde el comienzo */
  t: number;
  /** Duración, en negras */
  d: number;
  h: Hand;
  /** Dedo 1-5 (1 = pulgar) */
  f?: number;
}

export interface Piece {
  id: string;
  title: string;
  composer: string;
  /** 1 (primer día) a 5 (intermedio) */
  level: 1 | 2 | 3 | 4 | 5;
  /** Negras por minuto */
  bpm: number;
  /** Compás, p. ej. [3,4] o [6,8] */
  meter: [number, number];
  /** Negras de anacrusa antes del primer compás completo (0 si no hay) */
  pickup: number;
  /** Tonalidad en español, p. ej. "Do mayor" */
  key: string;
  /** Alteraciones de armadura: +n sostenidos, -n bemoles */
  fifths: number;
  /** Duración total en negras */
  length: number;
  notes: Note[];
}

/** Fuente legible de una pieza, que `compile()` convierte en Piece. Ver dsl.ts */
export interface PieceSource {
  id: string;
  title: string;
  composer: string;
  level: Piece['level'];
  bpm: number;
  meter: [number, number];
  pickup?: number;
  key: string;
  fifths: number;
  right?: string;
  left?: string;
}

export type SongGenre = 'Clásica' | 'Popular' | 'Infantil' | 'Navidad';

export interface Song extends Piece {
  genre: SongGenre;
  /** Una frase concreta: qué se practica con ella */
  blurb: string;
}

export type LessonStep =
  /** Explicación corta. `keys` ilumina teclas en el teclado; `staff` dibuja notas en pentagrama. */
  | { type: 'learn'; title: string; body: string; keys?: number[]; staff?: number[]; hand?: Hand; fingers?: Record<number, number> }
  /** Tocar cada nota pedida, una tras otra, sin tiempo. `show` decide la pista. */
  | { type: 'find'; title: string; body: string; notes: number[]; show: 'keys' | 'name' | 'staff'; hand?: Hand }
  /** Tocar varias notas a la vez. */
  | { type: 'chord'; title: string; body: string; chords: { name: string; notes: number[] }[]; hand?: Hand }
  /** Ejercicio con notas que caen. mode 'wait' espera a la nota; 'tempo' lleva el pulso. */
  | { type: 'play'; title: string; body: string; piece: Piece; mode: 'wait' | 'tempo'; hand?: Hand };

export interface Lesson {
  id: string;
  title: string;
  /** Qué sabrás hacer al terminar, una frase */
  goal: string;
  minutes: number;
  steps: LessonStep[];
}

export interface Unit {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
}
