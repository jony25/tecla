import { compile } from '../dsl.ts';
import type { Song } from '../types.ts';

// Nivel 1: una sola mano, posición de cinco dedos, negras y blancas.

const ALEGRIA_A = 'E4/3:1 E4/3 F4/4 G4/5 | G4/5 F4/4 E4/3 D4/2 | C4/1 C4/1 D4/2 E4/3';
const ESTRELLA_A = 'C4/1:1 C4/1 G4/4 G4/4 | A4/5 A4/5 G4/4:2 | F4/4:1 F4/4 E4/3 E4/3 | D4/2 D4/2 C4/1:2';
const CLARO_A = 'C4/1:1 C4/1 C4/1 D4/2 | E4/3:2 D4/2 | C4/1:1 E4/3 D4/2 D4/2 | C4/1:4';

export const nivel1: Song[] = [
  {
    ...compile({
      id: 'hot-cross-buns', title: 'Hot Cross Buns', composer: 'Tradicional', level: 1,
      bpm: 88, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        E4/3:2 D4/2 | C4/1:4 | E4/3:2 D4/2 | C4/1:4 |
        C4/1:1 C4/1 C4/1 C4/1 | D4/2 D4/2 D4/2 D4/2 | E4/3:2 D4/2 | C4/1:4`,
    }),
    genre: 'Infantil',
    blurb: 'Tres notas y tres dedos: pulgar, índice y corazón de la derecha.',
  },
  {
    ...compile({
      id: 'maria-tenia-un-corderito', title: 'María tenía un corderito', composer: 'Tradicional', level: 1,
      bpm: 96, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        E4/3:1 D4/2 C4/1 D4/2 | E4/3 E4/3 E4/3:2 | D4/2:1 D4/2 D4/2:2 | E4/3:1 G4/5 G4/5:2 |
        E4/3:1 D4/2 C4/1 D4/2 | E4/3 E4/3 E4/3 E4/3 | D4/2 D4/2 E4/3 D4/2 | C4/1:4 |
        R:4 | R | R | R | R | R | R | R`,
      left: `
        R:4 | R | R | R | R | R | R | R |
        E3/3:1 D3/4 C3/5 D3/4 | E3/3 E3/3 E3/3:2 | D3/4:1 D3/4 D3/4:2 | E3/3:1 G3/1 G3/1:2 |
        E3/3:1 D3/4 C3/5 D3/4 | E3/3 E3/3 E3/3 E3/3 | D3/4 D3/4 E3/3 D3/4 | C3/5:4`,
    }),
    genre: 'Infantil',
    blurb: 'La misma melodía primero con la derecha y después con la izquierda.',
  },
  {
    ...compile({
      id: 'himno-a-la-alegria-melodia', title: 'Himno a la alegría (melodía)', composer: 'L. van Beethoven', level: 1,
      bpm: 100, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${ALEGRIA_A} | E4/3:1.5 D4/2:.5 D4/2:2 |
        ${ALEGRIA_A} | D4/2:1.5 C4/1:.5 C4/1:2 |
        D4/2:1 D4/2 E4/3 C4/1 | D4/2 E4/3:.5 F4/4 E4/3:1 C4/1 | D4/2 E4/3:.5 F4/4 E4/3:1 D4/2 | C4/1 D4/2 R:2 |
        ${ALEGRIA_A} | D4/2:1.5 C4/1:.5 C4/1:2`,
      left: `
        R:4 | R | R | R | R | R | R | R |
        R | R | R | R:2 G3/1:2 |
        R:4 | R | R | R`,
    }),
    genre: 'Clásica',
    blurb: 'Notas vecinas sin mover la mano; la izquierda solo toca un sol.',
  },
  {
    ...compile({
      id: 'estrellita', title: 'Estrellita, ¿dónde estás?', composer: 'Tradicional', level: 1,
      bpm: 100, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${ESTRELLA_A} |
        G4/5:1 G4/5 F4/4 F4/4 | E4/3 E4/3 D4/2:2 | G4/5:1 G4/5 F4/4 F4/4 | E4/3 E4/3 D4/2:2 |
        ${ESTRELLA_A}`,
    }),
    genre: 'Infantil',
    blurb: 'El primer salto: de do a sol, y el meñique que se estira hasta la.',
  },
  {
    ...compile({
      id: 'al-claro-de-la-luna', title: 'Al claro de la luna', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${CLARO_A} | ${CLARO_A} |
        D4/5:1 D4/5 D4/5 D4/5 | A3/2:2 A3/2 | D4/5:1 C4/4 B3/3 A3/2 | G3/1:4 |
        ${CLARO_A}`,
    }),
    genre: 'Infantil',
    blurb: 'Un único cambio de posición: la mano baja en la tercera frase y vuelve.',
  },
];
