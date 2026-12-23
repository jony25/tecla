import { compile } from '../dsl.ts';
import type { Song } from '../types.ts';
import { conVoz, veces } from './voces.ts';

// Nivel 5: polirritmos, saltos y acordes amplios.

/* Tresillos de corchea */
const tres = (...grupos: string[]) => grupos.map((g) => g.split(' ').map((n) => `${n}:.333333`).join(' ')).join(' ');

/* Marcha turca */
const TURCA_LAM = 'A3/5:.5 [C4/3 E4/1] [C4/3 E4/1] [C4/3 E4/1]';
const TURCA_LAM2 = 'A3/5:.5 [C4/3 E4/1] A3/5 [C4/3 E4/1]';
const TURCA_MIM = 'E3/5:.5 [B3/2 E4/1] [B3/2 E4/1] [B3/2 E4/1]';
const TURCA_1 = 'C5/3:.5 R D5/4:.25 C5/3 B4/2 C5/3 | E5/5:.5 R F5/4:.25 E5/3 D#5/2 E5/3 | B5/4:.25 A5/3 G#5/2 A5/3 B5/4 A5/3 G#5/2 A5/3';

/* The Entertainer */
const RAG_A = 'E4/1:.25 C5/5:.5 E4/1:.25 C5/5:.5 E4/1:.25 C5/5:.25~ | C5:1.25 [E5/1 C6/5]:.25 [F5/1 D6/5] [F#5/1 D#6/5]';
const RAG_B = '[G5/2 E6/5]:.25 [E5/1 C6/4] [F5/1 D6/5] [G5/2 E6/5]:.5 [D5/1 B5/4]:.25 [F5/1 D6/5]:.5';
const BAJO_A = 'C3/5:.5 [E3/5 G3/3 C4/1] G2/5 [G3/3 Bb3/2 C4/1] | F2/5 [A3/3 C4/1] E2/5 [G3/3 C4/1]';
const BAJO_B = 'G2/5:.5 [E3/5 G3/3 C4/1] G2/5 [F3/5 G3/4 B3/1]';

/* Nocturno: bajo, dos notas, dos notas */
const n3 = (bajo: string, a: string, b: string) => `${bajo}/5:.5 [${a}] [${b}]`;
const NOCT_3 = `${n3('Bb2', 'F3/4 D4/1', 'Bb3/4 Ab4/1')} ${n3('B2', 'G3/4 F4/1', 'D4/3 G4/1')} ${n3('C3', 'G3/4 Eb4/1', 'C4/4 G4/1')} ${n3('A2', 'Gb3/4 Eb4/1', 'C4/4 Gb4/1')}`;
const NOCT_4 = `${n3('Bb2', 'F3/4 Eb4/1', 'Bb3/4 Ab4/1')} ${n3('Bb1', 'F3/4 D4/1', 'Bb3/4 Ab4/1')}`;
const mib = (bajo: string) => n3(bajo, 'G3/4 Eb4/1', 'Bb3/4 G4/1');
const do7 = (bajo: string) => `${n3(bajo, 'G3/4 E4/1', 'Bb3/4 G4/1')} ${n3('C3', 'G3/4 E4/1', 'C4/4 Bb4/1')} ${n3('F2', 'F3/5 Db4/1', 'Bb3/3 E4/1')} ${n3('F2', 'F3/5 C4/2', 'Ab3/4 F4/1')}`;
const NOCT_4_R = 'Bb4/1:.5 D6/5 C6/4 Bb5/3:.25 Ab5/2 G5/1 Ab5/2 C5/1 D5/2';

export const nivel5: Song[] = [
  {
    ...conVoz(compile({
      id: 'claro-de-luna', title: 'Claro de luna, op. 27 n.º 2 (comienzo)', composer: 'L. van Beethoven', level: 5,
      bpm: 54, meter: [4, 4], key: 'Do sostenido menor', fifths: 4,
      right: `
        ${tres('G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4')} |
        ${tres('G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4')} |
        ${tres('A3/1 C#4/2 E4/4', 'A3/1 C#4/2 E4/4', 'A3/1 D4/2 F#4/4', 'A3/1 D4/2 F#4/4')} |
        ${tres('G#3/1 B#3/2 F#4/5', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/3 D#4/4', 'F#3/1 B#3/3 D#4/4')} |
        ${tres('E3/1 G#3/2 C#4/5', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/4', 'G#3/1 C#4/2 E4/3')} |
        ${tres('G#3/1 D#4/2 F#4/3', 'G#3/1 D#4/2 F#4/3', 'G#3/1 D#4/2 F#4/3', 'G#3/1 D#4/2 F#4/3')} |
        ${tres('G#3/1 C#4/2 E4/3', 'G#3/1 C#4/2 E4/3', 'A3/1 C#4/2 F#4/3', 'A3/1 C#4/2 F#4/3')} |
        ${tres('G#3/1 B3/2 E4/3', 'G#3/1 B3/2 E4/3', 'A3/1 B3/2 D#4/3', 'A3/1 B3/2 D#4/3')} |
        ${tres('G#3/1 B3/2 R', 'G#3/1 B3/2 E4/4', 'G#3/1 B3/2 E4/4', 'G#3/1 B3/2 E4/4')} |
        [G#3/1 B3/2 E4/4]:4`,
      left: `
        [C#2/5 C#3/1]:4 | [B1/5 B2/1] | [A1/5 A2/1]:2 F#2/5 | G#2/4 G#2/4 |
        [C#2/5 G#2/2 C#3/1]:4 | [B#1/5 G#2/2 B#2/1] | [C#2/5 C#3/1]:2 F#2/5 | [B1/5 B2/1] [B1/5 B2/1] |
        [E2/5 E3/1]:4 | [E2/5 B2/2 E3/1]`,
    }), 'R', `
        ${veces(4, 'R:4')} | R:3 G#4/5:.75 G#4:.25 | G#4/5:3 G#4:.75 G#4:.25 | G#4/5:2 A4/5 | G#4/5 F#4/4:1 B4/5 | E4/4 R:3 | R:4`),
    genre: 'Clásica',
    blurb: 'Tresillos constantes por debajo de una melodía con puntillo en la misma mano.',
  },
  {
    ...compile({
      id: 'nocturno-op9-n2', title: 'Nocturno op. 9 n.º 2 (comienzo)', composer: 'F. Chopin', level: 5,
      bpm: 60, meter: [12, 8], pickup: 0.5, key: 'Mi bemol mayor', fifths: -3,
      right: `
        Bb4/1:.5 |
        G5/5:2 F5/4:.5 G5/5 F5/4:1.5 Eb5/3:1 Bb4/1:.5 |
        G5/4:1 C5/1:.5 C6/5:1 G5/2:.5 Bb5/4:1.5 Ab5/3:1 G5/2:.5 |
        F5/1:1.5 G5/3:1 D5/1:.5 Eb5/2:1.5 C5/1 |
        ${NOCT_4_R} Eb5/3:1.5 R:1 Bb4/1:.5 |
        G5/5:1.5 F5/4:.25 G5/5 F5/4 E5/3 F5/4 G5/5 F5/4:.5 Eb5/3:1.25 F5/4:.25 Eb5/3 D5/2 Eb5/3 F5/4 |
        G5/5 B4/1 C5/2 C#5/3 C5/2 F5/5 E5/4 Ab5/5 G5/4 Db6/5 C6/4 G5/2 Bb5/4:1.5 Ab5/3:1 G5/2:.5 |
        F5/1:1.5 G5/3:.5 G5/3 D5/1 Eb5/2:1.5 C5/1 |
        ${NOCT_4_R} Eb5/3:3`,
      left: `
        R:.5 |
        ${mib('Eb2')} ${n3('Eb3', 'Ab3/4 D4/1', 'Cb4/3 Ab4/1')} ${mib('Eb2')} ${mib('D2')} |
        ${do7('C2')} |
        ${NOCT_3} |
        ${NOCT_4} ${mib('Eb2')} ${mib('Eb3')} |
        ${mib('Eb3')} ${n3('Eb3', 'Ab3/4 D4/1', 'Cb4/3 Ab4/1')} ${mib('Eb3')} ${mib('D3')} |
        ${do7('C3')} |
        ${NOCT_3} |
        ${NOCT_4} ${mib('Eb2')} [Eb3/5 Bb3/2 Eb4/1]:1.5`,
    }),
    genre: 'Clásica',
    blurb: 'Melodía cantada con saltos amplios sobre un bajo que nunca para de moverse.',
  },
  {
    ...compile({
      id: 'preludio-op28-n7', title: 'Preludio op. 28 n.º 7', composer: 'F. Chopin', level: 5,
      bpm: 66, meter: [3, 4], pickup: 1, key: 'La mayor', fifths: 3,
      right: `
        E4/1:1 |
        C#5/4:.75 D5/5:.25 [D4/1 G#4/3 B4/5]:1 [D4/1 G#4/3 B4/5] | [D4/1 G#4/3 B4/5]:2 [D5/2 F#5/4]:1 |
        [B#4/1 D#5/3]:.75 [C#5/2 E5/4]:.25 [C#5/1 A5/5]:1 [C#5/1 A5/5] | [C#5/1 A5/5]:2 [E4/1 C#5/5]:1 |
        [C#4/1 A#4/5]:.75 [D4/2 B4/5]:.25 [F#4/1 D5/5]:1 [F#4/1 D5/5] | [F#4/1 D5/5]:2 [D4/1 G#4/4]:1 |
        [D4/1 G#4/4]:.75 [C#4/1 A4/5]:.25 [C#4/1 C#5/5]:1 [C#4/1 C#5/5] | [C#4/1 C#5/5]:2 E4/1:1 |
        [G#4/2 C#5/4]:.75~ [G#4 D5/5]:.25 [D4/1 G#4/3 B4/5]:1 [D4/1 G#4/3 B4/5] | [D4/1 G#4/3 B4/5]:2 [D5/2 F#5/4]:1 |
        [B#4/1 D#5/2]:.75 [C#5/1 E5/2]:.25~ [C#5 E5 A5/4 C#6/5]:1 [A5/4 C#6/5] | [C#5/1 E5/2 A#5/4 C#6/5]:2 [A#4/1 C#5/3]:1 |
        [A#4/1 C#5/3]:.75 [B4/2 D5/4]:.25 [B4/1 F#5/5]:1 [A4/1 F#5/5] | [G#4/1 F#5/5]:2 [D4/1 G#4/3]:1 |
        [D4/1 B4/5]:.75 [C#4/1 A4/5]:.25 [A4/1 C#5/2 A5/5]:1 [C#5/2 A5/5] | [A4/1 C#5/2 A5/5]:2`,
      left: `
        R:1 |
        E2/5:1 [E3/5 E4/1] [E3/5 E4/1] | [E3/5 E4/1]:2 R:1 | A2/5 [A3/5 E4/1] [A3/5 E4/1] | [A3/5 E4/1]:2 R:1 |
        E2/5 [E3/5 B3/1] [E3/5 B3/1] | [E3/5 B3/1]:2 R:1 | A1/5 [E3/5 A3/2 E4/1] [E3/5 A3/2 E4/1] | [E3/5 A3/2 E4/1]:2 R:1 |
        E2/5 [E3/5 E4/1] [E3/5 E4/1] | [E3/5 E4/1]:2 R:1 | A2/5 [A3/5 E4/2 A4/1] [A3/5 E4/2 A4/1] | [F#3/5 C#4/3 E4/2 F#4/1]:2 R:1 |
        B1/5 [F#3/5 D4/1] [F#3/5 B3/2 D4/1] | [E3/5 B3/2 D4/1]:2 R:1 | A1/5 [E3/5 A3/2 E4/1] [A3/5 E4/1] | [A3/5 E4/1]:2`,
    }),
    genre: 'Clásica',
    blurb: 'Pieza completa: el mismo ritmo en cada frase y acordes de hasta una octava.',
  },
  {
    ...compile({
      id: 'marcha-turca', title: 'Marcha turca (tema)', composer: 'W. A. Mozart', level: 5,
      bpm: 96, meter: [2, 4], pickup: 1, key: 'La menor', fifths: 0,
      right: `
        B4/4:.25 A4/3 G#4/2 A4/3 |
        ${TURCA_1} | C6/5:1 A5/3:.5 C6/5 |
        B5/5:.5 [F#5/2 A5/4] [E5/1 G5/3] [F#5/2 A5/4] | B5/5 [F#5/2 A5/4] [E5/1 G5/3] [F#5/2 A5/4] | B5/5 [F#5/2 A5/4] [E5/1 G5/3] [D#5/1 F#5/3] | E5/2:1 [C5/1 E5/3]:.5 [D5/2 F5/4] |
        [E5/3 G5/5]:.5 [E5/3 G5/5] A5/5:.25 G5/4 F5/3 E5/2 | [B4/1 D5/3]:.5~ [G4/1 D5] [C5/1 E5/3] [D5/2 F5/4] | [E5/3 G5/5] [E5/3 G5/5] A5/5:.25 G5/4 F5/3 E5/2 | [B4/1 D5/3]:1 [A4/1 C5/3]:.5 [B4/2 D5/4] |
        [C5/3 E5/5]:.5 [C5/3 E5/5] F5/5:.25 E5/4 D5/3 C5/2 | [G#4/2 B4/3]:.5~ [E4/1 B4] [A4/1 C5/3] [B4/2 D5/4] | [C5/3 E5/5] [C5/3 E5/5] F5/5:.25 E5/4 D5/3 C5/2 | [G#4/2 B4/4]:1 B4/4:.25 A4/3 G#4/2 A4/3 |
        ${TURCA_1} | C6/5:.5 R A5/3 B5/4 |
        C6/5 B5/4 A5/3 G#5/2 | A5/3 E5/1 F5/3 D5/2 | C5/1:1 B4/3:.75 A4/2:.125 B4/3 | A4/2:1`,
      left: `
        R:1 |
        ${TURCA_LAM} | ${TURCA_LAM} | ${TURCA_LAM2} | ${TURCA_LAM} |
        ${TURCA_MIM} | ${TURCA_MIM} | E3/5 [B3/2 E4/1] B2/5 B3/1 | E3/3:1 R |
        C3/5:.5 C4/1 E3/5 E4/1 | G3/3:1 R | C3/5:.5 C4/1 E3/5 E4/1 | G3/3:1 R |
        A2/5:.5 A3/1 C3/5 C4/1 | E3/3:1 R | A2/5:.5 A3/1 C3/5 C4/1 | E3/3:1 R |
        ${TURCA_LAM} | ${TURCA_LAM} | ${TURCA_LAM2} | F3/5:.5 [A3/3 D#4/1] [A3/3 D#4/1] [A3/3 D#4/1] |
        E3/5 [A3/2 E4/1] D3/5 [F3/3 B3/1] | C3/5 [E3/3 A3/1] D3/5 [F3/3 B3/1] | [E3/2 A3/1] [E3/2 A3/1] [E3/3 G#3/1] [E3/3 G#3/1] | [A2/5 A3/1]:1`,
    }),
    genre: 'Clásica',
    blurb: 'Grupos de cuatro semicorcheas muy iguales sobre acordes repetidos.',
  },
  {
    ...compile({
      id: 'the-entertainer', title: 'The Entertainer (tema)', composer: 'S. Joplin', level: 5,
      bpm: 66, meter: [2, 4], key: 'Do mayor', fifths: 0,
      right: `
        D6/3:.25 E6/4 C6/2 A5/1:.5 B5/3:.25 G5/1:.5 | D5/3:.25 E5/4 C5/2 A4/1:.5 B4/3:.25 G4/1:.5 | D4/3:.25 E4/4 C4/2 A3/1:.5 B3/3:.25 A3/2 G#3/1 | G3/1:.5 R [B4/1 D5/2 G5/5] D4/1:.25 D#4/2 |
        ${RAG_A} | ${RAG_B} | [E5/1 C6/5]:1.5 D4/1:.25 D#4/2 |
        E4/1:.25 C5/5:.5 E4/1:.25 C5/5:.5 E4/1:.25 C5/5:.25~ | C5:1.5 A5/4:.25 G5/3 | F#5/2 A5/3 C6/4 E6/5:.5 D6/4:.25 C6/3 A5/2 | [F5/1 D6/5]:1.5 D4/1:.25 D#4/2 |
        ${RAG_A} | ${RAG_B} | [E5/1 C6/5]:1.5 C6/2:.25 D6/3 |
        E6/4 C6/2 D6/3 E6/4:.5 C6/2:.25 D6/3 C6/2 | E6/4 C6/2 D6/3 E6/4:.5 C6/2:.25 D6/3 C6/2 | ${RAG_B} | [E5/1 C6/5]:1 [E5/1 G5/2 C6/5]:.5`,
      left: `
        D5/2:.25 E5/1 C5/3 A4/5:.5 B4/4:.25 G4/5:.5 | D4/2:.25 E4/1 C4/3 A3/5:.5 B3/4:.25 G3/5:.5 | D3/2:.25 E3/1 C3/3 A2/5:.5 B2/4:.25 A2/5 G#2/5 | G2/5:.5 R G2/5 [G3/3 B3/1] |
        ${BAJO_A} | ${BAJO_B} | C3/5 [E3/5 G3/3 C4/1] [E3/5 G3/3 C4/1] [G3/3 B3/1] |
        C3/5:.5 [E3/5 G3/3 C4/1] G2/5 [G3/3 Bb3/2 C4/1] | F2/5 [A3/3 C4/1] E2/5 Eb2/5 | D2/5 [F#3/5 A3/3 C4/1] D3/5 [F#3/4 A3/2 C4/1] | [G3/3 B3/1] G2/5 A2/4 B2/3 |
        ${BAJO_A} | ${BAJO_B} | C3/5 [E3/5 G3/3 C4/1] [G3/4 C4/2 E4/1] R |
        C3/5 [G3/4 C4/2 E4/1] Bb2/5 [G3/4 C4/2 E4/1] | A2/5 [A3/4 C4/2 F4/1] Ab2/5 [Ab3/4 C4/2 F4/1] | G2/5 [G3/4 C4/2 E4/1] G2/5 [G3/3 B3/1] | C3/5 G2/5 C2/5`,
    }),
    genre: 'Popular',
    blurb: 'Síncopas en la derecha contra un bajo que salta a ritmo de marcha.',
  },
];
