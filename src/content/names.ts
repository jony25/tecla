const SOL_SHARP = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
const SOL_FLAT = ['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];
const EN_SHARP = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const EN_FLAT = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

export type NameStyle = 'solfeo' | 'cifrado';

export function noteName(midi: number, style: NameStyle = 'solfeo', flats = false): string {
  const t = style === 'solfeo' ? (flats ? SOL_FLAT : SOL_SHARP) : flats ? EN_FLAT : EN_SHARP;
  return t[((midi % 12) + 12) % 12];
}

export const TEMPO = (bpm: number) =>
  bpm < 60 ? 'Lento' : bpm < 76 ? 'Adagio' : bpm < 100 ? 'Andante' : bpm < 120 ? 'Moderato' : bpm < 160 ? 'Allegro' : 'Presto';

export const LEVELS = ['', 'Primeros días', 'Inicial', 'Medio', 'Avanzado', 'Reto'];
