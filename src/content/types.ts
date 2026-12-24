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

export type SongGenre = 'Pop' | 'Juegos' | 'Cine' | 'Popular' | 'Infantil' | 'Clásica' | 'Navidad' | 'Mías';

export interface Song extends Piece {
  genre: SongGenre;
  /** Una frase concreta: qué se practica con ella */
  blurb: string;
}

/** Láminas disponibles para los pasos `learn` (se dibujan en ui/Figures.tsx). */
export type FigureId =
  // El cuerpo y las manos
  | 'postura' | 'distancia' | 'movil' | 'manoCurva' | 'muneca' | 'yemas' | 'pulgarLado' | 'peso' | 'dedosDerecha' | 'dedosIzquierda' | 'espejo'
  | 'derechaEnDo' | 'izquierdaEnDo' | 'dosManosEnDo' | 'gruposNegras' | 'dondeEstaDo'
  // El ritmo
  | 'pulso' | 'negra' | 'blanca' | 'redonda' | 'silencios' | 'compas4' | 'compas3' | 'blancaPuntillo' | 'corcheas' | 'negraPuntillo' | 'anacrusa' | 'perdido'
  // Las dos manos, los acordes y el camino por el teclado
  | 'turnos' | 'sostieneCanta' | 'acorde' | 'mayorMenor' | 'pulgarQuieto' | 'inversion' | 'reparto' | 'arpegio' | 'grados' | 'pasoDerecha' | 'pasoIzquierda' | 'armadura'
  // Expresión y estudio
  | 'fuerteSuave' | 'ligado' | 'picado' | 'pedal' | 'metodo' | 'bucle';

interface StepBase {
  title: string;
  body: string;
  hand?: Hand;
  /** Las teclas negras se nombran con bemol */
  flats?: boolean;
  /** Lo que dice el profesor al conseguirlo, antes de pasar solo al paso siguiente */
  ok?: string;
}

/** Ningún paso pide tocar la pantalla: se avanza siempre tocando el piano. */
export type LessonStep =
  /**
   * Explicación corta. `keys` ilumina teclas; con `fingers` y `hand` se dibuja la mano puesta sobre ellas; `staff` dibuja notas.
   * Se pasa tocando las notas de `play` en orden o, si está vacío, cualquier tecla. Sin `play`: las teclas de `keys` si son tres o menos.
   */
  | StepBase & { type: 'learn'; keys?: number[]; staff?: number[]; fingers?: Record<number, number>; play?: number[]; fig?: FigureId }
  /**
   * Tocar cada nota pedida, una tras otra, sin tiempo. `show` decide la pista. Con `fingers`, la mano se dibuja sobre las teclas.
   * `listen`: la app toca antes la frase y tú la repites. `by: 'finger'` pide dedos en lugar de nombres de notas.
   */
  | StepBase & { type: 'find'; notes: number[]; show: 'keys' | 'name' | 'staff'; fingers?: Record<number, number>; listen?: boolean; by?: 'finger' }
  /** Tocar varias notas a la vez. */
  | StepBase & { type: 'chord'; chords: { name: string; notes: number[]; fingers?: Record<number, number> }[] }
  /** Ejercicio con notas que caen. mode 'wait' espera a la nota; 'tempo' lleva el pulso. */
  | StepBase & { type: 'play'; piece: Piece; mode: 'wait' | 'tempo'; by?: 'finger'; /** Mano que tocas tú; la otra la pone la app */ you?: Hand };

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
