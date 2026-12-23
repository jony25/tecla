import { compile, midi } from '../dsl.ts';
import type { Song } from '../types.ts';
import { conVoz, veces } from './voces.ts';

// Nivel 4: piezas originales o casi, con las notas reales.

/* Para Elisa */
const ELISA_1 = 'E5/5:.25 D#5/4 E5/5 B4/2 D5/4 C5/3';
const ELISA_2 = 'A4/1:.5 R:.25 C4/1 E4/2 A4/5';
const ELISA_3 = 'B4/5:.5 R:.25 E4/1 G#4/3 B4/5';
const ELISA_3B = 'B4/5:.5 R:.25 E4/1 C5/3 B4/2';
const LAM = 'A2/5:.25 E3/2 A3/1 R:.75';
const MI = 'E2/5:.25 E3/2 G#3/1 R:.75';

/* Preludio en do: cada compás son cinco notas que se repiten dos veces */
const PRELUDIO = [
  'C4 E4 G4 C5 E5', 'C4 D4 A4 D5 F5', 'B3 D4 G4 D5 F5', 'C4 E4 G4 C5 E5', 'C4 E4 A4 E5 A5', 'C4 D4 F#4 A4 D5', 'B3 D4 G4 D5 G5', 'B3 C4 E4 G4 C5',
  'A3 C4 E4 G4 C5', 'D3 A3 D4 F#4 C5', 'G3 B3 D4 G4 B4', 'G3 Bb3 E4 G4 C#5', 'F3 A3 D4 A4 D5', 'F3 Ab3 D4 F4 B4', 'E3 G3 C4 G4 C5', 'E3 F3 A3 C4 F4',
  'D3 F3 A3 C4 F4', 'G2 D3 G3 B3 F4', 'C3 E3 G3 C4 E4', 'C3 G3 Bb3 C4 E4', 'F2 F3 A3 C4 E4', 'F#2 C3 A3 C4 Eb4', 'Ab2 F3 B3 C4 D4', 'G2 F3 G3 B3 D4',
  'G2 E3 G3 C4 E4', 'G2 D3 G3 C4 F4', 'G2 D3 G3 B3 F4', 'G2 Eb3 A3 C4 F#4', 'G2 E3 G3 C4 G4', 'G2 D3 G3 C4 F4', 'G2 D3 G3 B3 F4', 'C2 C3 G3 Bb3 E4',
].map((x) => x.split(' '));
const salto = (a: string, b: string) => midi(b) - midi(a);
const preludioDer = PRELUDIO.map(([, , x, y, z]) => {
  const medio = salto(x, y) <= 5 ? 2 : 3, agudo = salto(x, z) >= 9 ? 5 : 4;
  return `R:.5 ${x}/1:.25 ${y}/${medio} ${z}/${agudo} ${x} ${y} ${z} R:.5 ${x}/1:.25 ${y}/${medio} ${z}/${agudo} ${x} ${y} ${z}`;
}).join(' | ');
const preludioIzq = PRELUDIO.map(([x, y]) => {
  const s = salto(x, y), grave = s <= 2 ? 2 : s <= 4 ? 3 : s <= 6 ? 4 : 5;
  const mitad = `${x}/${grave}:.25~ [${x} ${y}/1]:1.75`;
  return `${mitad} ${mitad}`;
}).join(' | ');

/* Gymnopédie: bajo en el primer tiempo y acorde sostenido */
const GYM_SOL = 'G2/5:1 [B3/5 D4/3 F#4/1]:2';
const GYM_RE = 'D2/5:1 [A3/5 C#4/3 F#4/1]:2';
const GYM_FRASE = 'R:1 F#5/3 A5/5 | G5/4 F#5/3 C#5/1 | B4/1 C#5/2 D5/3 | A4/1:3';

/* En la gruta del rey de la montaña */
const GRUTA_A = (o: number) =>
  `B${o}/1:.5 C#${o + 1}/2 D${o + 1}/3 E${o + 1}/4 F#${o + 1}/5 D${o + 1}/3 F#${o + 1}/5:1 | E#${o + 1}/4:.5 C#${o + 1}/2 E#${o + 1}/4:1 E${o + 1}/4:.5 C${o + 1}/2 E${o + 1}/4:1 | B${o}/1:.5 C#${o + 1}/2 D${o + 1}/3 E${o + 1}/4 F#${o + 1}/5 D${o + 1}/1 F#${o + 1}/3 B${o + 1}/5`;
const GRUTA_FIN_A = (o: number) => `A${o + 1}/5:.5 F#${o + 1}/3 D${o + 1}/1 F#${o + 1}/3 A${o + 1}/5:2`;
const GRUTA_B = (o: number) =>
  `F#${o}/1:.5 G#${o}/2 A#${o}/3 B${o}/4 C#${o + 1}/5 A#${o}/3 C#${o + 1}/5:1 | D${o + 1}/5:.5 A#${o}/3 D${o + 1}/5:1 C#${o + 1}/4:.5 A#${o}/3 C#${o + 1}/4:1 | F#${o}/1:.5 G#${o}/2 A#${o}/3 B${o}/4 C#${o + 1}/5 A#${o}/3 C#${o + 1}/5:1 | D${o + 1}/5:.5 A#${o}/3 D${o + 1}/5:1 C#${o + 1}/4:2`;
const BAJO_SI = 'B2/2:1 F#2/5 B2/2 F#2/5';
const BAJO_RE = 'D3/1:1 A2/4 D3/1 A2/4';
const BAJO_FA = 'F#2/5:1 C#3/1 F#2/5 C#3/1';
const BAJO_FA2 = 'D3/1:1 A#2/3 F#2/5 C#3/1';

/* Musette */
const MUSETTE_R = `
  A5/5:1 G5/4:.25 F#5/3 E5/2 D5/1 | A5/5:1 G5/4:.25 F#5/3 E5/2 D5/1 | F#4/3:.25 G4/4 A4/5:.5 G4/4 F#4/3 | E4/2 A4/5 F#4/3 D4/1 |
  A5/5:1 G5/4:.25 F#5/3 E5/2 D5/1 | A5/5:1 G5/4:.25 F#5/3 E5/2 D5/1 | F#4/3:.25 G4/4 A4/5:.5 G4/4 F#4/3 | E4/2 A4/5 D4/1:1`;
const DRON_RE = 'D2/5:.5 D3/1 D2/5 D3/1', DRON_LA = 'A2/5:.5 A3/1 A2/5 A3/1', DRON_MI = 'E2/5:.5 E3/1 E2/5 E3/1';
const MUSETTE_L = `
  ${DRON_RE} | ${DRON_RE} | F#3/3:.25 G3/2 A3/1:.5 G3/2 F#3/3 | E3/4 A3/1 F#3/3 D3/5 |
  ${DRON_RE} | ${DRON_RE} | F#3/3:.25 G3/2 A3/1:.5 G3/2 F#3/3 | E3/4 A3/1 D3/5:1`;

export const nivel4: Song[] = [
  {
    ...compile({
      id: 'para-elisa', title: 'Para Elisa (tema)', composer: 'L. van Beethoven', level: 4,
      bpm: 60, meter: [3, 8], pickup: 0.5, key: 'La menor', fifths: 0,
      right: `
        E5/5:.25 D#5/4 |
        ${ELISA_1} | ${ELISA_2} | ${ELISA_3} | C5/5:.5 R:.25 E4/1 E5/5 D#5/4 |
        ${ELISA_1} | ${ELISA_2} | ${ELISA_3B} | A4/1:.5 R:.25 B4/2 C5/3 D5/4 |
        E5/5:.75 G4/1:.25 F5/5 E5/4 | D5/4:.75 F4/1:.25 E5/5 D5/4 | C5/4:.75 E4/1:.25 D5/5 C5/4 | B4/3:.5 R:.25 E4/1 E5/5 R |
        R E5/1 E6/5 R R D#5/4 | E5/5 R:.5 D#5/4:.25 E5/5 D#5/4 |
        ${ELISA_1} | ${ELISA_2} | ${ELISA_3} | C5/5:.5 R:.25 E4/1 E5/5 D#5/4 |
        ${ELISA_1} | ${ELISA_2} | ${ELISA_3B} | A4/1:1`,
      left: `
        R:.5 |
        R:1.5 | ${LAM} | ${MI} | ${LAM} |
        R:1.5 | ${LAM} | ${MI} | ${LAM} |
        C3/5:.25 G3/2 C4/1 R:.75 | G2/5:.25 G3/2 B3/1 R:.75 | ${LAM} | E2/5:.25 E3/2 E4/1 R:.5 E4/2:.25 |
        E5/1 R:.5 D#5/2:.25 E5/1 R | R D#5/2 E5/1 R:.75 |
        R:1.5 | ${LAM} | ${MI} | ${LAM} |
        R:1.5 | ${LAM} | ${MI} | A2/5:.25 E3/2 A3/1:.5`,
    }),
    genre: 'Clásica',
    blurb: 'Una sola línea que pasa de una mano a la otra sin que se note el corte.',
  },
  {
    ...compile({
      id: 'preludio-en-do', title: 'Preludio en do mayor, BWV 846', composer: 'J. S. Bach', level: 4,
      bpm: 66, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${preludioDer} |
        R:.5 F3/1:.25 A3/2 C4/3 F4/5 C4/3 A3/2 C4/3 A3/2 F3/1 A3/3 F3/2 D3/1 F3/2 D3/1 |
        R:.5 G4/1:.25 B4/2 D5/3 F5/5 D5/3 B4/2 D5/3 B4/2 G4/1 B4/4 D4/1 F4/3 E4/2 D4/1 |
        [E4/1 G4/2 C5/5]:4`,
      left: `${preludioIzq} | C2/5:.25~ [C2 C3/1]:3.75 | C2/5:.25~ [C2 B2/1]:3.75 | [C2/5 C3/1]:4`,
    }),
    genre: 'Clásica',
    blurb: 'Un único patrón de acordes partidos: la izquierda sostiene, la derecha fluye.',
  },
  {
    ...conVoz(compile({
      id: 'gymnopedie-1', title: 'Gymnopédie n.º 1 (primera parte)', composer: 'E. Satie', level: 4,
      bpm: 72, meter: [3, 4], key: 'Re mayor', fifths: 2,
      right: `
        R:3 | R | R | R | ${GYM_FRASE} |
        F#4/1:1 R:2 | R:3 | R | R | ${GYM_FRASE} |
        C#5/2:3 | F#5/5 | E4/1:3~ | E4~ | E4 |
        A4/1:1 B4/2 C5/3 | E5/5 D5/4 B4/2 | D5/4 C5/3 B4/2 | D5/4:3~ | D5:2 D5/2:1 |
        E5/3 F5/4 G5/5 | A5/5 C5/1 D5/2 | E5/3 D5/2 B4/1 | D5/3:3~ | D5:2 D5/2:1 |
        G5/5:3 | F#5/4 | B4/2:1 A4/1 B4/2 | C#5/3 D5/4 E5/5 | C#5/3 D5/4 E5/5 | F#4/2:3 |
        [C4/1 E4/2 A4/4 C5/5] | [D4/1 F#4/2 A4/3 D5/5]`,
      left: `
        ${veces(4, `${GYM_SOL} | ${GYM_RE}`)} |
        ${veces(4, `${GYM_SOL} | ${GYM_RE}`)} |
        F#2/5:1 [A3/5 C#4/3 F#4/1]:2 | B1/5:1 [B3/5 D4/3 F#4/1]:2 | E2/5:1 [G3/3 B3/1]:2 | E2/5:1 [B3/3 D4/1]:2 | D2/5:1 [F3/5 A3/3 D4/1]:2 |
        A1/5:1 [A3/5 C4/3 E4/1]:2 | D2/5:1 [G3/5 B3/3 E4/1]:2 | D2/5:1 [G3/5 B3/3 E4/1]:2 | D2/5:1 [E3/5 A3/2 D4/1]:2 | D2/5:1 [F#3/5 A3/3 D4/1]:2 |
        D2/5:1 [A3/5 C4/3 F4/1]:2 | D2/5:1 [A3/5 C4/3 E4/1]:2 | D2/5:1 [G3/5 B3/3 E4/1]:2 | D2/5:1 [E3/5 A3/2 D4/1]:2 | D2/5:1 [F#3/5 A3/3 D4/1]:2 |
        E2/5:1 [B3/5 E4/2 G4/1]:2 | F#2/5:1 [A3/5 C#4/3 F#4/1]:2 | B1/5:1 [B3/5 D4/3 F#4/1]:2 | E2/5:1 [C#4/5 E4/3 A4/1]:2 | E2/5:1 [A3/5 C#4/3 F#4/1]:2 | E2/5:1 [B2/3 A3/1] [E3/4 B3/1] |
        [A2/5 G3/1]:3 | [D2/5 A2/2 D3/1]`,
    }), 'R', `
        ${veces(19, 'R:3')} | R:1 G4/3:2 | ${veces(16, 'R:3')} | R:1 D4/1 [D4/1 G4/3] | R:3 | R:3`),
    genre: 'Clásica',
    blurb: 'Saltos tranquilos del bajo al acorde bajo una melodía muy sostenida.',
  },
  {
    ...compile({
      id: 'gruta-del-rey-de-la-montana', title: 'En la gruta del rey de la montaña', composer: 'E. Grieg', level: 4,
      bpm: 112, meter: [4, 4], key: 'Si menor', fifths: 2,
      right: `
        ${GRUTA_A(3)} | ${GRUTA_FIN_A(3)} | ${GRUTA_A(4)} | ${GRUTA_FIN_A(4)} |
        ${GRUTA_B(4)} | ${GRUTA_B(5)} |
        ${GRUTA_A(3)} | ${GRUTA_FIN_A(3)} | ${GRUTA_A(4)} | F#5/4:.5 D5/2 F#5/3 B5/5 B4/1:2`,
      left: `
        ${BAJO_SI} | ${BAJO_SI} | ${BAJO_SI} | ${BAJO_RE} | ${BAJO_SI} | ${BAJO_SI} | ${BAJO_SI} | ${BAJO_RE} |
        ${veces(4, `${BAJO_FA} | ${BAJO_FA2}`)} |
        ${BAJO_SI} | ${BAJO_SI} | ${BAJO_SI} | ${BAJO_RE} |
        B2/5:1 [D3/3 F#3/1] B2/5 [D3/3 F#3/1] | B2/5 F#3/1 B2/5 F#3/1 | B2/5 [D3/3 F#3/1] B2/5 [D3/3 F#3/1] | B2/5 [D3/3 F#3/1] [B2/5 F#3/1]:2`,
    }),
    genre: 'Clásica',
    blurb: 'Corcheas sueltas y secas que cambian de octava sobre un bajo de marcha.',
  },
  {
    ...compile({
      id: 'musette-en-re', title: 'Musette en re mayor, BWV Anh. 126', composer: 'Cuaderno de Anna Magdalena Bach', level: 4,
      bpm: 76, meter: [2, 4], key: 'Re mayor', fifths: 2,
      right: `
        ${MUSETTE_R} |
        C#5/3:.25 D5/4 E5/5:.5 C#5/3:.25 D5/4 E5/5:.5 | A5/5 E5/2 E5/2:1 | A5/5:.5 E5/2 A5/5 E5/2 | D5/4:.25 C#5/3 B4/2 A4/1 B4/3:.5 E4/1 |
        E5/5 D#5/4 E4/1 D5/4~ | D5 C#5/3 A5/5 G#5/4 | E5/5 D#5/4 E4/1 D5/4~ | D5 C#5/3 A5/5 G#5/4 |
        E5/4:.25 D#5/3 C#5/2 D#5/3 E5/4 D#5/3 C#5/2 D#5/3 | E5/4:.5 G#4/1 A4/2 D5/5 | C#5/3:.25 D5/4 E5/5:.5 A4/2 D4/1 | C#4/2:.25 D4/3 E4/4:.5 A3/1:1 |
        ${MUSETTE_R}`,
      left: `
        ${MUSETTE_L} |
        ${DRON_LA} | ${DRON_LA} | ${DRON_LA} | A2/5:.5 A3/1 E2/5 E3/1 |
        ${DRON_MI} | ${DRON_MI} | ${DRON_MI} | ${DRON_MI} |
        ${DRON_MI} | E2/5:.5 D3/1 C#3/2 D3/1 | E3/1:1 A2/5:.5 D3/2 | C#3/3:.25 D3/2 E3/1:.5 A2/5:1 |
        ${MUSETTE_L}`,
    }),
    genre: 'Clásica',
    blurb: 'Bordón de octavas en la izquierda, como una gaita, y pasajes al unísono.',
  },
];
