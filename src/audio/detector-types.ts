export interface NoteOn {
  midi: number;
  /** Momento del ataque, en segundos, en la misma base de tiempo que se pasa a process() */
  time: number;
  /** 0-1 */
  confidence: number;
  /** 0-1, intensidad aproximada */
  velocity: number;
}

export interface INoteDetector {
  /** Notas que la partitura espera ahora (más las que aún pueden sonar). null = escucha libre. */
  setExpected(midis: number[] | null): void;
  /** Mete audio mono de cualquier longitud. `time` = instante de la primera muestra. Devuelve ataques nuevos. */
  process(block: Float32Array, time: number): NoteOn[];
  /** Notas sonando ahora mismo */
  readonly active: ReadonlySet<number>;
  /** Nivel de entrada 0-1 suavizado, para el medidor */
  readonly level: number;
  /** Desviación de afinación estimada del piano, en cents */
  readonly tuningCents: number;
  reset(): void;
}

export type MicState = 'off' | 'starting' | 'on' | 'denied' | 'unavailable';
