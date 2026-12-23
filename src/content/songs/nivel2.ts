import { compile } from '../dsl.ts';
import type { Song } from '../types.ts';

// Nivel 2: melodía con una izquierda muy sencilla de redondas y blancas.

const ALEGRIA_R = 'B4/3:1 B4/3 C5/4 D5/5 | D5/5 C5/4 B4/3 A4/2 | G4/1 G4/1 A4/2 B4/3';
const JINGLE_R = `E4/3:1 E4/3 E4/3:2 | E4/3:1 E4/3 E4/3:2 | E4/3:1 G4/5 C4/1:1.5 D4/2:.5 | E4/3:4 |
  F4/4:1 F4/4 F4/4:1.5 F4/4:.5 | F4/4:1 E4/3 E4/3 E4/3:.5 E4/3`;
const JINGLE_L = 'C3/5:2 G3/1 | C3/5 G3/1 | C3/5 E3/3 | C3/5 G3/1 | F3/2 C3/5 | C3/5 E3/3';
const CAMPANA_1 = 'G4/3:1 G4/3:.5 G4/3 G4/3:1 F#4/2:.5 G4/3 | A4/4:1.5 F#4/2:.5 D4/1:2';

export const nivel2: Song[] = [
  {
    ...compile({
      id: 'martinillo', title: 'Martinillo (Frère Jacques)', composer: 'Tradicional', level: 2,
      bpm: 100, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1 D4/2 E4/3 C4/1 | C4/1 D4/2 E4/3 C4/1 | E4/3 F4/4 G4/5:2 | E4/3:1 F4/4 G4/5:2 |
        G4/4:.5 A4/5 G4/4 F4/3 E4/2:1 C4/1 | G4/4:.5 A4/5 G4/4 F4/3 E4/2:1 C4/1 |
        C4/2:1 G3/1 C4/2:2 | C4/2:1 G3/1 C4/2:2`,
      left: `
        C3/2:2 G2/5 | C3/2 G2/5 | C3/2 G2/5 | C3/2 G2/5 | C3/2 G2/5 | C3/2 G2/5 |
        C3/2:1 G2/5 C3/2:2 | C3/2:1 G2/5 C3/2:2`,
    }),
    genre: 'Infantil',
    blurb: 'La izquierda alterna dos notas como una campana mientras canta la derecha.',
  },
  {
    ...compile({
      id: 'himno-a-la-alegria', title: 'Himno a la alegría a dos manos', composer: 'L. van Beethoven', level: 2,
      bpm: 104, meter: [4, 4], key: 'Sol mayor', fifths: 1,
      right: `
        ${ALEGRIA_R} | B4/3:1.5 A4/2:.5 A4/2:2 |
        ${ALEGRIA_R} | A4/2:1.5 G4/1:.5 G4/1:2 |
        A4/3:1 A4/3 B4/4 G4/2 | A4/3 B4/4:.5 C5/5 B4/4:1 G4/2 | A4/3 B4/4:.5 C5/5 B4/4:1 A4/3 | G4/2 A4/3 D4/1:2 |
        ${ALEGRIA_R} | A4/2:1.5 G4/1:.5 G4/1:2`,
      left: `
        G3/2:4 | D3/5 | G3/2 | D3/5 | G3/2 | D3/5 | G3/2:2 E3/4 | D3/5 G3/2 |
        D3/5 G3/2 | D3/5 G3/2 | D3/5 F#3/3 | G3/2:1 F#3/3 D3/5:2 |
        G3/2:4 | D3/5 | G3/2:2 E3/4 | D3/5 G3/2`,
    }),
    genre: 'Clásica',
    blurb: 'Sol mayor con las dos manos y el pulgar que baja a re en la tercera frase.',
  },
  {
    ...compile({
      id: 'when-the-saints', title: 'When the Saints Go Marching In', composer: 'Tradicional', level: 2,
      bpm: 120, meter: [4, 4], pickup: 3, key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1 E4/3 F4/4 | G4/5:4 | R:1 C4/1 E4/3 F4/4 | G4/5:4 | R:1 C4/1 E4/3 F4/4 |
        G4/5:2 E4/3 | C4/1 E4/3 | D4/2:4 | R:1 E4/3 E4/3 D4/2 |
        C4/1:3 C4/1:1 | E4/3:2 G4/5:1 G4/5 | F4/4:4 | R:2 E4/3:1 F4/4 |
        G4/5:2 E4/3 | C4/1 D4/2 | C4/1:4`,
      left: `
        R:3 | C3/5:2 E3/3 | G3/1:4 | C3/5:2 E3/3 | G3/1:4 |
        C3/5 | E3/3 | G3/1 | D3/4 |
        C3/5 | E3/3 | F3/2:2 C3/5 | F3/2:4 |
        [E3/3 G3/1] | [E3/3 G3/1]:2 [F3/2 G3/1] | [C3/5 E3/3 G3/1]:4`,
    }),
    genre: 'Popular',
    blurb: 'Entrar en el segundo tiempo: la izquierda llena los silencios de la derecha.',
  },
  {
    ...compile({
      id: 'cumpleanos-feliz', title: 'Cumpleaños feliz', composer: 'Mildred J. Hill', level: 2,
      bpm: 96, meter: [3, 4], pickup: 1, key: 'Fa mayor', fifths: -1,
      right: `
        C4/1:.75 C4/1:.25 | D4/2:1 C4/1 F4/4 | E4/3:2 C4/1:.75 C4/1:.25 | D4/2:1 C4/1 G4/5 | F4/4:2 C4/1:.75 C4/1:.25 |
        C5/5:1 A4/4 F4/3 | E4/2 D4/1 Bb4/5:.75 Bb4/5:.25 | A4/4:1 F4/2 G4/3 | F4/2:2`,
      left: `
        R:1 | [F3/4 A3/2]:3 | [E3/5 Bb3/1] | [E3/5 Bb3/1] | [F3/4 A3/2] |
        [F3/4 A3/2] | [F3/4 Bb3/1] | [F3/4 A3/2]:2 [E3/5 Bb3/1]:1 | [F3/4 A3/2]:2`,
    }),
    genre: 'Popular',
    blurb: 'Tres acordes de dos notas en la izquierda y puntillos en la derecha.',
  },
  {
    ...compile({
      id: 'jingle-bells', title: 'Jingle Bells', composer: 'J. Pierpont', level: 2,
      bpm: 126, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${JINGLE_R} | E4/3:1 D4/2 D4/2 E4/3 | D4/2:2 G4/5 |
        ${JINGLE_R} | G4/5:1 G4/5 F4/4 D4/2 | C4/1:4`,
      left: `
        ${JINGLE_L} | D3/4:4 | G3/1 |
        ${JINGLE_L} | D3/4:2 G3/1 | [C3/5 G3/1]:4`,
    }),
    genre: 'Navidad',
    blurb: 'Notas repetidas y puntillo sin mover ninguna mano de su sitio.',
  },
  {
    ...compile({
      id: 'campana-sobre-campana', title: 'Campana sobre campana', composer: 'Tradicional', level: 2,
      bpm: 84, meter: [4, 4], key: 'Sol mayor', fifths: 1,
      right: `
        ${CAMPANA_1} | A4/2:1 A4/2:.5 B4/3 C5/4:1 B4/3:.5 A4/2 | B4/3:1.5 A4/2:.5 G4/1:2 |
        ${CAMPANA_1} | A4/2:1 A4/2:.5 B4/3 C5/4:1 B4/3:.5 A4/2 | G4/1:1 R:.5 B4/3 D5/5:1 R:.5 D5/3 |
        E5/4 D5/3 C5/2 E5/4 D5/3:1 R:.5 D5/2 | E5/3 D5/2 E5/3 F#5/4 G5/5 D5/2 B4/1 E5/4 | D5/3 C5/2 B4/1 A4/2 G4/1:2`,
      left: `
        G3/2:2 D3/5 | D3/5 A3/1 | F#3/3 D3/5 | G3/2 D3/5 |
        G3/2 D3/5 | D3/5 A3/1 | F#3/3 D3/5 | G3/2 D3/5 |
        E3/4 G3/2 | E3/4 G3/2 | D3/5 G3/2`,
    }),
    genre: 'Navidad',
    blurb: 'Corcheas en la derecha sobre blancas que suenan como campanas.',
  },
  {
    ...compile({
      id: 'noche-de-paz', title: 'Noche de paz', composer: 'F. X. Gruber', level: 2,
      bpm: 88, meter: [3, 4], key: 'Do mayor', fifths: 0,
      right: `
        G4/3:1.5 A4/4:.5 G4/3:1 | E4/1:3 | G4/3:1.5 A4/4:.5 G4/3:1 | E4/1:3 |
        D5/5:2 D5/5:1 | B4/3:3 | C5/4:2 C5/4:1 | G4/1:3 |
        A4/3:2 A4/3:1 | C5/5:1.5 B4/4:.5 A4/3:1 | G4/2:1.5 A4/3:.5 G4/2:1 | E4/1:3 |
        A4/3:2 A4/3:1 | C5/5:1.5 B4/4:.5 A4/3:1 | G4/2:1.5 A4/3:.5 G4/2:1 | E4/1:3 |
        D5/3:2 D5/3:1 | F5/5:1.5 D5/3:.5 B4/1:1 | C5/2:3 | E5/4:3 |
        C5/5:1 G4/4 E4/2 | G4/4:1.5 F4/3:.5 D4/2:1 | C4/1:3~ | C4:3`,
      left: `
        [C3/5 G3/1]:3 | [C3/5 G3/1] | [C3/5 G3/1] | [C3/5 G3/1] |
        [B2/5 G3/1] | [B2/5 G3/1] | [C3/5 G3/1] | [C3/5 E3/3] |
        [C3/5 F3/2] | [C3/5 F3/2] | [C3/5 G3/1] | [C3/5 E3/3] |
        [C3/5 F3/2] | [C3/5 F3/2] | [C3/5 G3/1] | [C3/5 E3/3] |
        [B2/5 G3/1] | [B2/5 G3/1] | [C3/5 G3/1] | [C3/5 G3/1] |
        [C3/5 G3/1] | [B2/5 F3/2] | [C3/5 E3/3]~ | [C3 E3]`,
    }),
    genre: 'Navidad',
    blurb: 'Compás de tres por cuatro y saltos lentos de la mano derecha.',
  },
];
