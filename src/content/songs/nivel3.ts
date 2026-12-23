import { compile } from '../dsl.ts';
import type { Song } from '../types.ts';
import { veces } from './voces.ts';

// Nivel 3: manos independientes y acompañamientos partidos sencillos.

/* La cucaracha: bajo y acorde */
const CUCA_G = 'G2/5:1 [D3/2 G3/1] B2/4 [D3/2 G3/1]';
const CUCA_D = 'A2/5:1 [D3/2 F#3/1] A2/5 [C3/4 F#3/1]';
const CUCA_ESTRIBILLO_R = `
  G4/2:1.5 B4/4:1 D4/1:.5 D4 D4 | G4/2:1.5 B4/4:2.5 | R:.5 G4/5:1 G4:.5 F#4/4 F#4 E4/2 E4 | D4/1:2 R:.5 D4 D4 D4 |
  F#4/3:1.5 A4/5:1 D4/1:.5 D4 D4 | F#4/3:1.5 A4/5:2.5 | R:.5 D5/4:1 E5/5:.5 D5/4 C5/3 B4/2 A4/1`;
const CUCA_ESTRIBILLO_L = `${CUCA_G} | ${CUCA_G} | ${CUCA_G} | ${CUCA_D} | ${CUCA_D} | ${CUCA_D} | ${CUCA_D}`;

/* Fa mayor en posición cerrada: I, V7 y IV */
const F_VALS = 'F3/5:1 [A3/3 C4/1] [A3/3 C4/1]';
const C7_VALS = 'E3/5:1 [Bb3/2 C4/1] [Bb3/2 C4/1]';
const BB_VALS = 'F3/5:1 [Bb3/2 D4/1] [Bb3/2 D4/1]';
const F_NANA = 'F3/5:1 C4/1 A3/3';
const C7_NANA = 'E3/5:1 C4/1 Bb3/2';
const BB_NANA = 'F3/5:1 D4/1 Bb3/2';

/* Greensleeves: fundamental, quinta y octava en corcheas */
const am = 'A2/5:.5 E3/2 A3/1', c = 'C3/5:.5 G3/2 C4/1', g = 'G2/5:.5 D3/2 G3/1', em = 'E2/5:.5 B2/2 E3/1', f = 'F2/5:.5 C3/2 F3/1', e = 'E2/5:.5 B2/2 E3/1';

/* Canon: bajo de ocho notas */
const CANON_BAJO = 'D3/1:2 A2/4 | B2/3 F#2/5 | G2/4 D2/5 | G2/2 A2/1';

/* Can-can */
const CANCAN_FRASE = 'A4/2:.5 C5/4 B4/3 A4/2 | D5/5:1 D5 | D5/4:.5 E5/5 B4/2 C5/3 | A4/1:1 A4 | A4/2:.5 C5/4 B4/3 A4/2';
const CANCAN_R = `G4/1:2 | ${CANCAN_FRASE} | G4/1:.5 G5/5 F#5/4 E5/3 | D5/5:.5 C5/4 B4/3 A4/2 | G4/1:2 | ${CANCAN_FRASE} | G4/1:.5 D5/5 A4/2 B4/3`;
const cancanIzq = (i: string, v: string, fin: string) =>
  [i, v, i, i, v, v, i, v, i, v, i, i, v, v, fin].join(' | ');

export const nivel3: Song[] = [
  {
    ...compile({
      id: 'la-cucaracha', title: 'La cucaracha', composer: 'Tradicional', level: 3,
      bpm: 116, meter: [4, 4], pickup: 1.5, key: 'Sol mayor', fifths: 1,
      right: `
        D4/1:.5 D4 D4 | ${CUCA_ESTRIBILLO_R} | G4/1:2 R:2 |
        R:.5 D4/1:1 D4:.5 G4/2 G4 B4/4 B4 | D5/5:1.5 B4/3:2.5 | R:.5 D5/4 D5 E5/5 D5/4 C5/3 B4/2 D5/4 | C5/3:1.5 A4/1:2.5 |
        R:.5 D4/1:1 D4:.5 F#4/2 F#4 A4/4 A4 | C5/5:1.5 A4/3:2.5 | R:.5 D5/4:1 E5/5:.5 D5/4 C5/3 B4/2 A4/1 | B4/3:1.5 G4/1:1 D4/1:.5 D4 D4 |
        ${CUCA_ESTRIBILLO_R} | G4/1:2.5`,
      left: `
        R:1.5 | ${CUCA_ESTRIBILLO_L} | ${CUCA_G} |
        ${CUCA_G} | ${CUCA_G} | ${CUCA_G} | ${CUCA_D} |
        ${CUCA_D} | ${CUCA_D} | ${CUCA_D} | ${CUCA_G} |
        ${CUCA_ESTRIBILLO_L} | G2/5:1 [D3/2 G3/1]:1.5`,
    }),
    genre: 'Popular',
    blurb: 'Bajo y acorde a pulso firme mientras la melodía entra a contratiempo.',
  },
  {
    ...compile({
      id: 'las-mananitas', title: 'Las mañanitas', composer: 'Tradicional', level: 3,
      bpm: 100, meter: [3, 4], pickup: 1, key: 'Fa mayor', fifths: -1,
      right: `
        C4/1:.5 C4 | F4/3:1.5 F4:.5 E4/2 F4/3 | G4/4:1.5 E4/1:.5 F4/2 G4/3 | A4/4:1.5 F4/1:.5 G4/2 A4/3 | Bb4/4:2 Bb4:.5 Bb4 |
        A4/3:1.5 G4/2:.5 F4/1 E4/2 | G4/4:1 F4/3:.5 E4/2 F4/1 G4/2 | A4/3:1 Bb4/4 G4/2 | F4/1:2 A4/3:1 |
        G4/4:1 E4/2:.5 E4 F4/3 G4/4 | A4/5:1 F4/3 A4/5 | G4/4:1 E4/2:.5 E4 F4/3 G4/4 | A4/5:2 F4/1:.5 F4 |
        Bb4/4:1.5 Bb4:.5 C5/5 Bb4/4 | A4/3:1 F4/1:.5 E4/2 F4/1 G4/2 | A4/3:1 Bb4/4 G4/2 | F4/1:2`,
      left: `
        R:1 | ${F_VALS} | ${C7_VALS} | ${F_VALS} | ${BB_VALS} |
        ${F_VALS} | ${C7_VALS} | [F3/5 A3/3 C4/1] [F3/5 Bb3/2 D4/1] [E3/5 Bb3/2 C4/1] | ${F_VALS} |
        ${C7_VALS} | ${F_VALS} | ${C7_VALS} | ${F_VALS} |
        ${BB_VALS} | ${F_VALS} | [F3/5 A3/3 C4/1] [F3/5 Bb3/2 D4/1] [E3/5 Bb3/2 C4/1] | [F3/5 A3/3 C4/1]:2`,
    }),
    genre: 'Popular',
    blurb: 'Acompañamiento de vals con los tres acordes básicos de fa mayor.',
  },
  {
    ...compile({
      id: 'nana-de-brahms', title: 'Canción de cuna', composer: 'J. Brahms', level: 3,
      bpm: 80, meter: [3, 4], pickup: 1, key: 'Fa mayor', fifths: -1,
      right: `
        A4/1:.5 A4 | C5/3:1.5 A4/1:.5 A4:1 | C5/3:1 R A4/1:.5 C5/2 | F5/5:1 E5/4:1.5 D5/3:.5 | D5/3:1 C5/2 G4/1:.5 A4/2 |
        Bb4/3:1 G4/1 G4:.5 A4/2 | Bb4/3:1 R G4/1:.5 Bb4/2 | E5/5:.5 D5/4 C5/3:1 E5/4 | F5/5:1 R F4/1:.5 F4 |
        F5/5:2 D5/3:.5 Bb4/1 | C5/4:2 A4/2:.5 F4/1 | Bb4/2:1 C5/3 D5/4 | C5/3:2 F4/1:.5 F4 |
        F5/5:2 D5/3:.5 Bb4/1 | C5/4:2 A4/2:.5 F4/1 | Bb4/4:1 A4/3 G4/2 | F4/1:2`,
      left: `
        R:1 | ${F_NANA} | ${F_NANA} | ${F_NANA} | ${C7_NANA} |
        ${C7_NANA} | ${C7_NANA} | ${C7_NANA} | ${F_NANA} |
        ${BB_NANA} | ${F_NANA} | ${C7_NANA} | ${F_NANA} |
        ${BB_NANA} | ${F_NANA} | ${C7_NANA} | [F3/5 A3/3 C4/1]:2`,
    }),
    genre: 'Clásica',
    blurb: 'Acordes partidos muy suaves y el salto de octava en la melodía.',
  },
  {
    ...compile({
      id: 'largo-nuevo-mundo', title: 'Largo de la Sinfonía del Nuevo Mundo', composer: 'A. Dvořák', level: 3,
      bpm: 60, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        E4/3:.75 G4/5:.25 G4:1 E4/3:.75 D4/2:.25 C4/1:1 | D4/2:.75 E4/3:.25 G4/5:.75 E4/3:.25 D4/2:2 |
        E4/3:.75 G4/5:.25 G4:1 E4/3:.75 D4/2:.25 C4/1:1 | D4/2:.5 E4/3 D4/2:.75 C4/1:.25 C4:2 |
        A4/2:.75 C5/4:.25 C5:1 B4/3:.5 G4/1 A4/2:1 | A4/2:.5 C5/4 B4/3 G4/1 A4/2:2 |
        A4/2:.75 C5/4:.25 C5:1 B4/3:.5 G4/1 A4/2:1 | A4/2:.5 C5/4 B4/3 G4/1 A4/2:2 |
        E4/3:.75 G4/5:.25 G4:1 E4/3:.75 D4/2:.25 C4/1:1 | D4/2:.75 E4/3:.25 G4/5:.75 E4/3:.25 D4/2:2 |
        E4/1:.75 G4/2:.25 G4:1 C5/3:.75 D5/4:.25 E5/5:1 | D5/4:.75 C5/3:.25 D5/4:.5 A4/1 C5/3:2`,
      left: `
        C3/5:1 G3/1 E3/3 G3/1 | B2/5 G3/1 F3/2 G3/1 | C3/5 G3/1 E3/3 G3/1 | [F3/5 A3/3] [G3/4 B3/2] [C3/5 G3/1]:2 |
        F3/5:1 C4/1 A3/3 C4/1 | F3/5 C4/1 A3/3 C4/1 | F3/5 C4/1 A3/3 C4/1 | F3/5 C4/1 A3/3 C4/1 |
        C3/5 G3/1 E3/3 G3/1 | B2/5 G3/1 F3/2 G3/1 |
        [C3/3 G3/1] [B2/4 G3/1] [A2/5 E3/2] [G2/5 E3/1] | [G2/5 D3/2] [G2/5 F3/1] [C3/5 E3/3 G3/1]:2`,
    }),
    genre: 'Clásica',
    blurb: 'Melodía lenta y muy ligada sobre acordes partidos en negras.',
  },
  {
    ...compile({
      id: 'canon-de-pachelbel', title: 'Canon en re', composer: 'J. Pachelbel', level: 3,
      bpm: 92, meter: [4, 4], key: 'Re mayor', fifths: 2,
      right: `
        F#5/5:2 E5/4 | D5/3 C#5/2 | B4/1 A4/2 | B4/1 C#5/2 |
        D5/5 C#5/4 | B4/3 A4/2 | G4/1 F#4/2 | G4/3 E4/1 |
        D4/1:1 F#4/3 A4/5 G4/4 | F#4/3 D4/1 F#4/3 E4/2 | D4/2 B3/1 D4/2 A4/5 | G4/4 B4/5 A4/4 G4/3 |
        F#4/3 D4/1 E4/2 C#5/5 | D5/3 F#5/5 A5/5 A4/1 | B4/3 G4/1 A4/3 F#4/2 | D4/1 D5/4 D5:1.5 C#5/3:.5 |
        D5/4:.5 C#5/3 D5/4 D4/1 C#4/2 A4/5 E4/2 F#4/3 | D4/1 D5/4 C#5/3 B4/2 C#5/3 F#5/2 A5/4 B5/5 |
        G5/3 F#5/2 E5/1 G5/3 F#5/2 E5/1 D5/2 C#5/1 | B4/3 A4/2 G4/1 F#4/4 E4/3 G4/5 F#4/4 E4/3 | D4/2:4`,
      left: `
        ${CANON_BAJO} |
        D3/5:1 A3/1 A2/5 E3/1 | B2/5 F#3/1 F#2/5 C#3/1 | G2/5 D3/1 D2/5 A2/1 | G2/5 D3/1 A2/5 E3/1 |
        ${CANON_BAJO} | ${CANON_BAJO} | ${CANON_BAJO} | [D2/5 A2/2 D3/1]:4`,
    }),
    genre: 'Clásica',
    blurb: 'Un bajo de ocho notas que no cambia y una derecha cada vez más rápida.',
  },
  {
    ...compile({
      id: 'minueto-en-sol', title: 'Minueto en sol mayor, BWV Anh. 114', composer: 'C. Petzold', level: 3,
      bpm: 104, meter: [3, 4], key: 'Sol mayor', fifths: 1,
      right: `
        D5/5:1 G4/1:.5 A4/2 B4/3 C5/4 | D5/5:1 G4/1 G4 | E5/3:1 C5/1:.5 D5/2 E5/3 F#5/4 | G5/5:1 G4/1 G4 |
        C5/4:1 D5/5:.5 C5/4 B4/3 A4/2 | B4/3:1 C5/4:.5 B4/3 A4/2 G4/1 | F#4/2:1 G4/1:.5 A4/2 B4/3 G4/1 | A4/2:3 |
        D5/5:1 G4/1:.5 A4/2 B4/3 C5/4 | D5/5:1 G4/1 G4 | E5/3:1 C5/1:.5 D5/2 E5/3 F#5/4 | G5/5:1 G4/1 G4 |
        C5/4:1 D5/5:.5 C5/4 B4/3 A4/2 | B4/3:1 C5/4:.5 B4/3 A4/2 G4/1 | A4/2:1 B4/3:.5 A4/2 G4/1 F#4/2 | G4/1:3 |
        B5/5:1 G5/2:.5 A5/3 B5/4 G5/2 | A5/5:1 D5/1:.5 E5/2 F#5/3 D5/1 | G5/4:1 E5/2:.5 F#5/3 G5/4 D5/1 | C#5/3:1 B4/2:.5 C#5/3 A4/1:1 |
        A4/1:.5 B4/2 C#5/3 D5/1 E5/2 F#5/3 | G5/4:1 F#5/3 E5/2 | F#5/3 A4/1 C#5/2 | D5/3:3 |
        D5/5:1 G4/2:.5 F#4/1 G4/2:1 | E5/5:1 G4/2:.5 F#4/1 G4/2:1 | D5/5:1 C5/4 B4/3 | A4/2:.5 G4/1 F#4/2 G4/1 A4/2:1 |
        D4/1:.5 E4/2 F#4/3 G4/1 A4/2 B4/3 | C5/4:1 B4/3 A4/2 | B4/3:.5 D5/5 G4/2:1 F#4/1 | [B3/1 D4/2 G4/5]:3`,
      left: `
        [G3/5 B3/3 D4/1]:2 A3/4:1 | B3/3:3 | C4/2 | B3/3 | A3/4 | G3/5 | D4/1:1 B3/2 G3/5 | D4/1 D3/5:.5 C4/1 B3/2 A3/3 |
        B3/2:2 A3/3:1 | G3/5 B3/2 G3/5 | C4/1:3 | B3/2:1 C4/1:.5 B3/2 A3/3 G3/4 |
        A3/3:2 F#3/5:1 | G3/4:2 B3/2:1 | C4/1 D4/1 D3/5 | G3/1:2 G2/5:1 |
        G3/2:3 | F#3/3 | E3/4:1 G3/2 E3/4 | A3/1:2 A2/5:1 |
        A3/2:3 | B3/3:1 D4/1 C#4/2 | D4/1 F#3/4 A3/2 | D4/1 D3/5 C4/1 |
        B3/2 D4/1 B3/2 | C4/3 E4/1 C4/3 | B3/2 A3/3 G3/4 | D4/1:2 R:1 |
        D3/5:2 F#3/3:1 | E3/4 G3/2 F#3/3 | G3/1 B2/4 D3/2 | G3/1 D3/2 G2/5`,
    }),
    genre: 'Clásica',
    blurb: 'Dos manos que dialogan: la izquierda responde cuando la derecha se detiene.',
  },
  {
    ...compile({
      id: 'greensleeves', title: 'Greensleeves', composer: 'Tradicional', level: 3,
      bpm: 72, meter: [6, 8], pickup: 0.5, key: 'La menor', fifths: 0,
      right: `
        A4/1:.5 | C5/3:1 D5/4:.5 E5/5:.75 F5/5:.25 E5/4:.5 | D5/3:1 B4/1:.5 G4/1:.75 A4/2:.25 B4/3:.5 | C5/4:1 A4/2:.5 A4:.75 G#4/1:.25 A4/2:.5 | B4/3:1 G#4/2:.5 E4/1:1 A4/2:.5 |
        C5/3:1 D5/4:.5 E5/5:.75 F5/5:.25 E5/4:.5 | D5/3:1 B4/1:.5 G4/1:.75 A4/2:.25 B4/3:.5 | C5/4:.75 B4/3:.25 A4/2:.5 G#4/3:.75 F#4/2:.25 G#4/3:.5 | A4/4:3 |
        G5/5:1.5 G5:.75 F5/4:.25 E5/3:.5 | D5/3:1 B4/1:.5 G4/1:.75 A4/2:.25 B4/3:.5 | C5/4:1 A4/2:.5 A4:.75 G#4/1:.25 A4/2:.5 | B4/3:1 G#4/2:.5 E4/1:1.5 |
        G5/5:1.5 G5:.75 F5/4:.25 E5/3:.5 | D5/3:1 B4/1:.5 G4/1:.75 A4/2:.25 B4/3:.5 | C5/4:.75 B4/3:.25 A4/2:.5 G#4/3:.75 F#4/2:.25 G#4/3:.5 | A4/4:2.5`,
      left: `
        R:.5 | ${am} ${c} | ${g} ${em} | ${am} ${f} | ${e} ${e} |
        ${am} ${c} | ${g} ${em} | ${am} ${e} | ${am} A2/5:1.5 |
        ${c} ${c} | ${g} ${em} | ${am} ${f} | ${e} ${e} |
        ${c} ${c} | ${g} ${em} | ${am} ${e} | A2/5:.5 E3/2 A3/1:1.5`,
    }),
    genre: 'Popular',
    blurb: 'Compás de seis por ocho con acordes abiertos en corcheas.',
  },
  {
    ...compile({
      id: 'can-can', title: 'Can-can', composer: 'J. Offenbach', level: 3,
      bpm: 120, meter: [2, 4], key: 'Sol mayor', fifths: 1,
      right: `${CANCAN_R} | G4/1:2 | ${CANCAN_R} | G4/1:2`,
      left: `
        ${cancanIzq('G3/5:1 [B3/3 D4/1]', 'F#3/5:1 [C4/2 D4/1]', 'G3/5:1 [F#3/5 C4/2 D4/1]')} | G3/5:1 [B3/3 D4/1] |
        ${cancanIzq(veces(2, 'G3/5:.5 [B3/3 D4/1]').replace(' | ', ' '), veces(2, 'F#3/5:.5 [C4/2 D4/1]').replace(' | ', ' '), 'G3/5:.5 [B3/3 D4/1] F#3/5 [C4/2 D4/1]')} | [G3/5 B3/3 D4/1]:2`,
    }),
    genre: 'Clásica',
    blurb: 'Corcheas rápidas en la derecha; en la repetición la izquierda dobla el paso.',
  },
];
