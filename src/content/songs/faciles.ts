import { compile } from '../dsl.ts';
import type { Song } from '../types.ts';

// Canciones cortas para empezar, de más fácil a más difícil dentro de cada nivel.
// Las infantiles se cantan en corcheas: aquí van en negras, con los compases el doble de largos.

const ALOUETTE_A = 'C4/1:3 D4/2:1 | E4/3:2 E4/3';
const LUNA = 'G4/4:2 E4/3:1 A4/5 | G4/4:2 E4/3';
const LLUEVA = 'G4/4:1 G4/4 G4/4 A4/5 | G4/4:2 G4/4:1 E4/3';
const PATIO = 'F4/3:1 F4/3 F4/3 A4/5 | F4/3:2 F4/3';
const LONDRES_A = 'G4/4:1 A4/5 G4/4 F4/3 | E4/2:1 F4/3 G4/4:2';
const GRANJA_A = 'F4/3:1 F4/3 F4/3 C4/1 | D4/2:1 D4/2 C4/1:2 | A4/5:1 A4/5 G4/4 G4/4';
const HANS_A = 'G4/5:1 E4/3 E4/3:2 | F4/4:1 D4/2 D4/2:2';
const ABEJA_A = 'G4/5:2 F4/4 | E4/3:4 | D4/2:1 E4/3 F4/4 D4/2 | C4/1:4';
const ABEJA_B = 'E4/3:1 F4/4 G4/5 E4/3 | D4/2:1 E4/3 F4/4 D4/2';
const MANANA_A = 'G4/4:1 E4/3 D4/2 | C4/1:1 D4/2 E4/3';

/** Nivel 1: solo la derecha, casi siempre sin mover la mano. */
export const faciles1: Song[] = [
  {
    ...compile({
      id: 'vamos-remando', title: 'Vamos remando (Merrily We Roll Along)', composer: 'Tradicional', level: 1,
      bpm: 84, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        E4/3:1 D4/2 C4/1 D4/2 | E4/3 E4/3 E4/3:2 | D4/2:1 D4/2 D4/2:2 | E4/3:1 E4/3 E4/3:2 |
        E4/3:1 D4/2 C4/1 D4/2 | E4/3 E4/3 E4/3:2 | D4/2:1 D4/2 E4/3 D4/2 | C4/1:4`,
    }),
    genre: 'Popular',
    blurb: 'Solo do, re y mi: un dedo para cada tecla y la mano quieta.',
  },
  {
    ...compile({
      id: 'alouette', title: 'Alouette', composer: 'Tradicional', level: 1,
      bpm: 100, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${ALOUETTE_A} | D4/2:1 C4/1 D4/2 E4/3 | C4/1:2 C4/1 |
        ${ALOUETTE_A} | D4/2:1 C4/1 D4/2 E4/3 | C4/1:4`,
    }),
    genre: 'Popular',
    blurb: 'Do, re y mi con notas largas de tres tiempos: cuenta antes de cambiar.',
  },
  {
    ...compile({
      id: 'campanas-del-big-ben', title: 'Las campanas del Big Ben', composer: 'Tradicional', level: 1,
      bpm: 80, meter: [3, 4], key: 'Do mayor', fifths: 0,
      right: `
        C4/2:1 E4/4 D4/3 | G3/1:3 | C4/2:1 D4/3 E4/4 | C4/2:3 |
        E4/4:1 C4/2 D4/3 | G3/1:3 | G3/1:1 D4/3 E4/4 | C4/2:3`,
    }),
    genre: 'Popular',
    blurb: 'Do, re, mi y un sol grave para el pulgar, con saltos de campana.',
  },
  {
    ...compile({
      id: 'luna-lunera', title: 'Luna, lunera', composer: 'Tradicional', level: 1,
      bpm: 92, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${LUNA} | G4/4:2 E4/3:1 A4/5 | G4/4:2 E4/3:1 E4/3 |
        G4/4:1 G4/4 E4/3 A4/5 | G4/4:2 E4/3 | ${LUNA}`,
    }),
    genre: 'Infantil',
    blurb: 'Tres notas, sol, mi y la, para despertar el anular y el meñique.',
  },
  {
    ...compile({
      id: 'que-llueva', title: 'Que llueva, que llueva', composer: 'Tradicional', level: 1,
      bpm: 108, meter: [4, 4], pickup: 1, key: 'Do mayor', fifths: 0,
      right: `
        E4/3:1 | G4/4:2 G4/4:1 A4/5 | G4/4:2 G4/4:1 E4/3 | ${LLUEVA} | ${LLUEVA} | ${LLUEVA} |
        G4/4:3 E4/3:1 | G4/4:3 E4/3:1 | G4/4:1 G4/4 G4/4 A4/5 | G4/4:3`,
    }),
    genre: 'Infantil',
    blurb: 'Empezar antes del primer tiempo y repetir sol sin perder el pulso.',
  },
  {
    ...compile({
      id: 'el-pequeno-hans', title: 'El pequeño Hans', composer: 'Tradicional', level: 1,
      bpm: 96, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${HANS_A} | C4/1:1 D4/2 E4/3 F4/4 | G4/5 G4/5 G4/5:2 |
        ${HANS_A} | C4/1:1 E4/3 G4/5 G4/5 | C4/1:4`,
    }),
    genre: 'Infantil',
    blurb: 'De do a sol sin mover la mano: saltos de tercera y una subida entera.',
  },
  {
    ...compile({
      id: 'la-abejita', title: 'La abejita (Summ, summ, summ)', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `${ABEJA_A} | ${ABEJA_B} | ${ABEJA_B} | ${ABEJA_A}`,
    }),
    genre: 'Infantil',
    blurb: 'Bajar de sol a do y girar entre notas vecinas con los cinco dedos.',
  },
  {
    ...compile({
      id: 'la-manana', title: 'La mañana, de Peer Gynt (tema)', composer: 'E. Grieg', level: 1,
      bpm: 96, meter: [3, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${MANANA_A} | ${MANANA_A} |
        G4/4:1 E4/3 G4/4 | A4/5:1 E4/3 A4/5 | G4/4:1 E4/3 D4/2 | C4/1:3`,
    }),
    genre: 'Clásica',
    blurb: 'Cinco teclas, un dedo para cada una, en compás de tres.',
  },
  {
    ...compile({
      id: 'pase-misi', title: 'Pase misí, pase misá', composer: 'Tradicional', level: 1,
      bpm: 100, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        A4/5:1 A4/5 A4/5 G4/4 | A4/5:1 A4/5 A4/5 G4/4 | A4/5:1 A4/5 G4/4 G4/4 | A4/5:1 A4/5 G4/4:2 |
        E4/2:1 F4/3 G4/4 G4/4 | E4/2:1 A4/5 G4/4 G4/4 | E4/2:1 F4/3 G4/4 G4/4 | E4/2:1 A4/5 G4/4:2`,
    }),
    genre: 'Infantil',
    blurb: 'La mano una tecla más arriba: meñique en la y trabajo de cuarto y quinto.',
  },
  {
    ...compile({
      id: 'el-patio-de-mi-casa', title: 'El patio de mi casa', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], pickup: 1, key: 'Fa mayor', fifths: -1,
      right: `
        C4/1:1 | ${PATIO} | A4/5:1 F4/3 A4/5 F4/3 | C4/1:3 C4/1:1 |
        ${PATIO} | C4/1:1 C4/1 D4/2 E4/3 | F4/4:3`,
    }),
    genre: 'Infantil',
    blurb: 'Saltos de fa a la y de fa a do, y una escalera de vuelta a casa.',
  },
  {
    ...compile({
      id: 'el-viejo-macdonald', title: 'El viejo MacDonald', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], key: 'Fa mayor', fifths: -1,
      right: `
        ${GRANJA_A} | F4/3:3 C4/1:1 |
        ${GRANJA_A} | F4/3:4`,
    }),
    genre: 'Infantil',
    blurb: 'Cinco dedos de do a la, con notas repetidas de dos en dos.',
  },
  {
    ...compile({
      id: 'debajo-un-boton', title: 'Debajo un botón', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1 D4/2 E4/3 F4/4 | G4/5 G4/5 G4/5:2 | A4/5:1 A4/5 A4/5 A4/5 | G4/4 G4/4 G4/4:2 |
        F4/3:1 G4/4 A4/5 F4/3 | E4/2 E4/2 E4/2:2 | D4/1:1 E4/2 F4/3 D4/1 | C4/1 C4/1 C4/1:2`,
    }),
    genre: 'Infantil',
    blurb: 'Subir de do a la y bajar por escalones; al final el pulgar vuelve a do.',
  },
  {
    ...compile({
      id: 'el-puente-de-londres', title: 'El puente de Londres', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        ${LONDRES_A} | D4/1:1 E4/2 F4/3:2 | E4/2:1 F4/3 G4/4:2 |
        ${LONDRES_A} | D4/1:2 G4/4 | E4/2:1 C4/1:3`,
    }),
    genre: 'Infantil',
    blurb: 'Grupos de tres notas que suben, y un salto de re a sol antes del final.',
  },
  {
    ...compile({
      id: 'tengo-una-muneca', title: 'Tengo una muñeca vestida de azul', composer: 'Tradicional', level: 1,
      bpm: 104, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        G4/4:1 G4/4 G4/4 A4/5 | G4/4:1 E4/3 C4/1 E4/3 | G4/4:2 A4/5 | G4/4:4 |
        F4/4:1 F4/4 F4/4 G4/5 | F4/4:1 E4/3 D4/2 E4/3 | F4/4:2 D4/2 | C4/1:4`,
    }),
    genre: 'Infantil',
    blurb: 'El acorde de do nota a nota y una bajada suave hasta el pulgar.',
  },
];

const VALS_DO = 'R:2 [E3/3 G3/1]:1 | [E3/3 G3/1]:1 R:1';
const VALS_LA = 'R:2 [F3/3 A3/1]:1 | [F3/3 A3/1]:1 R:1';
const REMO = 'C3/5:1.5 G3/1:1.5';
const LAM = 'A3/2:2 E3/5';
const MI7 = 'E3/5:2 B3/1';
const CISNE = `E5/5:2 A4/1:.5 B4/2 C5/3 D5/4 | E5/5:1.5 C5/3:.5 E5/5:1.5 C5/3:.5 |
  E5/5:1.5 A4/2:.5 C5/4 A4/2 F4/1 C5/4`;
const CISNE_L = '[A2/5 E3/1]:4 | [A2/5 E3/1] | [A2/5 E3/1]:2 [A2/5 F3/1] | [A2/5 E3/1]:4';
const SUSANA_A = 'E4/3:1 G4/4 G4/4 A4/5 | G4/4:1 E4/3 C4/1 D4/2';
const SUSANA_FIN = 'E4/3:1 E4/3 D4/2 D4/2';
const PRIMAVERA_A = 'E4/3:1 E4/3 E4/3 D4/2:.5 C4/1 | G4/5:3 G4/5:.5 F4/4';
const PRIMAVERA_B = 'G4/4:1 F4/3:.5 E4/2 F4/3:1 G4/4 | A4/5:1 G4/4:2 C4/1:1';
const DO5 = '[C3/5 G3/1]:4';

/** Nivel 2: la izquierda acompaña con una o dos notas por compás. */
export const faciles2: Song[] = [
  {
    ...compile({
      id: 'pin-pon', title: 'Pin Pon', composer: 'Tradicional', level: 2,
      bpm: 104, meter: [4, 4], pickup: 1, key: 'Do mayor', fifths: 0,
      right: `
        G4/3:1 | C5/5:1 G4/3 E4/1 F4/2 | G4/3:2 G4/3:1 G4/3 | C5/5:1 G4/3 E4/1 F4/2 | G4/3:3 G4/3:1 |
        C4/1:1 C4/1 E4/2 F4/3 | G4/4:2 G4/4:1 A4/5 | G4/4:1 F4/3 E4/2 D4/1 | C4/1:3`,
      left: `
        R:1 | C3/5:4 | C3/5 | C3/5 | G3/1 |
        C3/5 | C3/5 | G3/1 | C3/5:3`,
    }),
    genre: 'Infantil',
    blurb: 'Una sola nota larga en la izquierda mientras la derecha baja desde do.',
  },
  {
    ...compile({
      id: 'los-pollitos-dicen', title: 'Los pollitos dicen', composer: 'I. Parraguez', level: 2,
      bpm: 100, meter: [4, 4], key: 'Fa mayor', fifths: -1,
      right: `
        F4/2:1 C4/1 F4/2 G4/3 | A4/4:2 A4/4 | G4/3:1 Bb4/5 A4/4 G4/3 | F4/2:2 F4/2 |
        F4/4:1 E4/3 D4/2 C4/1 | G4/5:2 G4/5 | C4/1:1 C4/1 D4/2 E4/3 | F4/4:2 F4/4`,
      left: `
        F3/2:4 | F3/2 | C3/5 | F3/2 |
        F3/2 | C3/5 | C3/5 | F3/2`,
    }),
    genre: 'Infantil',
    blurb: 'El si bemol con el meñique y dos notas graves que se turnan.',
  },
  {
    ...compile({
      id: 'cucu-cantaba-la-rana', title: 'Cucú, cantaba la rana', composer: 'Tradicional', level: 2,
      bpm: 116, meter: [3, 4], pickup: 1, key: 'Do mayor', fifths: 0,
      right: `
        G4/3:1 | C5/5:2 G4/3:1 | C5/5:2 E4/2:1 | F4/3:1 E4/2 D4/1 | E4/2:1 C4/1 G4/3 |
        C5/5:2 G4/3:1 | C5/5:2 E4/2:1 | F4/3:1 E4/2 D4/1 | C4/1:2`,
      left: `
        R:1 | C3/5:3 | C3/5 | G3/1 | C3/5 |
        C3/5 | C3/5 | G3/1 | C3/5:2`,
    }),
    genre: 'Infantil',
    blurb: 'La llamada del cuco, de sol a do agudo, en compás de tres.',
  },
  {
    ...compile({
      id: 'al-pasar-la-barca', title: 'Al pasar la barca', composer: 'Tradicional', level: 2,
      bpm: 112, meter: [4, 4], pickup: 2, key: 'Do mayor', fifths: 0,
      right: `
        E4/1:1 F4/2 | G4/3:2 C5/5 | A4/4:1 A4/4 D4/1 E4/2 | F4/3:2 A4/5 | G4/4:1 G4/4 E4/1 F4/2 |
        G4/3:2 C5/5 | B4/3:1 B4/3 D5/5 D5/5 | C5/4:2 B4/3 | C5/4:1 C5/4`,
      left: `
        R:2 | C3/5:4 | F3/2 | D3/4 | C3/5 |
        C3/5 | G3/1 | C3/5:2 G3/1 | C3/5:2`,
    }),
    genre: 'Infantil',
    blurb: 'La derecha sube hasta re agudo y la izquierda cambia de nota cada compás.',
  },
  {
    ...compile({
      id: 'arroz-con-leche', title: 'Arroz con leche', composer: 'Tradicional', level: 2,
      bpm: 116, meter: [4, 4], pickup: 1, key: 'Fa mayor', fifths: -1,
      right: `
        C4/1:1 | F4/3:3 A4/5:1 | F4/3:2 F4/3:1 C4/1 | F4/3:2 F4/3:1 A4/5 | G4/3:3 A4/4:1 |
        Bb4/5:1 A4/4 G4/3 F4/2 | E4/1:2 E4/1:1 C4/1 | D4/2:2 E4/3:1 E4/3 | F4/4:3`,
      left: `
        R:1 | F3/2:2 C3/5 | F3/2 C3/5 | F3/2 C3/5 | C3/5 G3/1 |
        C3/5 G3/1 | C3/5 G3/1 | C3/5 G3/1 | F3/2:3`,
    }),
    genre: 'Infantil',
    blurb: 'Dos notas por compás en la izquierda, como un paso de baile.',
  },
  {
    ...compile({
      id: 'un-elefante', title: 'Un elefante se balanceaba', composer: 'Tradicional', level: 2,
      bpm: 80, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        G4/5:1 G4/5:.5 F4/4 E4/3:1 E4/3 | G4/5:.5 G4/5 G4/5 F4/4 E4/3:1 E4/3 |
        G4/4:1 G4/4:.5 G4/4 A4/5 G4/4 F4/3 E4/2 | F4/3:2 D4/1 |
        F4/3:1 F4/3:.5 E4/2 D4/1:1 D4/1 | F4/3:.5 F4/3 F4/3 E4/2 D4/1:1 D4/1 |
        G4/4:1 G4/4:.5 G4/4 G4/4 F4/3 E4/2 D4/1 | E4/2:2 C4/1`,
      left: `
        [C3/5 E3/3]:4 | [C3/5 E3/3] | [C3/5 E3/3] | [D3/4 G3/1] |
        [D3/4 G3/1] | [D3/4 G3/1] | [D3/4 G3/1] | [C3/5 E3/3]`,
    }),
    genre: 'Infantil',
    blurb: 'Corcheas repetidas en la derecha sobre dos acordes de dos notas.',
  },
  {
    ...compile({
      id: 'oh-susanna', title: 'Oh, Susanna', composer: 'S. Foster', level: 2,
      bpm: 116, meter: [4, 4], pickup: 1, key: 'Do mayor', fifths: 0,
      right: `
        C4/1:.5 D4/2 | ${SUSANA_A} | E4/3:1 E4/3 D4/2 C4/1 | D4/2:3 C4/1:.5 D4/2 |
        ${SUSANA_A} | ${SUSANA_FIN} | C4/1:4 |
        F4/3:2 F4/3 | A4/5:1 A4/5:2 A4/5:1 | G4/4:1 G4/4 E4/3 C4/1 | D4/2:3 C4/1:.5 D4/2 |
        ${SUSANA_A} | ${SUSANA_FIN} | C4/1:3`,
      left: `
        R:1 | C3/5:4 | C3/5 | C3/5 | G3/1 |
        C3/5 | C3/5 | C3/5:2 G3/1 | C3/5:4 |
        F3/2 | F3/2 | C3/5 | G3/1 |
        C3/5 | C3/5 | C3/5:2 G3/1 | C3/5:3`,
    }),
    genre: 'Popular',
    blurb: 'Un dedo por tecla en la derecha y tres notas largas en la izquierda.',
  },
  {
    ...compile({
      id: 'rema-rema', title: 'Rema en tu bote (Row, Row, Row Your Boat)', composer: 'Tradicional', level: 2,
      bpm: 84, meter: [6, 8], key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1.5 C4/1 | C4/1:1 D4/2:.5 E4/3:1.5 | E4/3:1 D4/2:.5 E4/3:1 F4/4:.5 | G4/5:3 |
        C5/5:.5 C5/5 C5/5 G4/3 G4/3 G4/3 | E4/2:.5 E4/2 E4/2 C4/1 C4/1 C4/1 |
        G4/5:1 F4/4:.5 E4/3:1 D4/2:.5 | C4/1:3`,
      left: `
        ${REMO} | ${REMO} | ${REMO} | ${REMO} |
        ${REMO} | ${REMO} | G3/1:3 | C3/5`,
    }),
    genre: 'Infantil',
    blurb: 'Compás de seis por ocho: la izquierda se mece y la derecha salta una octava.',
  },
  {
    ...compile({
      id: 'sinfonia-sorpresa', title: 'Sinfonía Sorpresa (tema)', composer: 'J. Haydn', level: 2,
      bpm: 104, meter: [4, 4], key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1 C4/1 E4/3 E4/3 | G4/5:1 G4/5 E4/3:2 | F4/5:1 F4/5 D4/3 D4/3 | B3/2:1 B3/2 G3/1:2 |
        C4/1:1 C4/1 E4/3 E4/3 | G4/5:1 G4/5 E4/3:2 | C5/5:1 C5/5 F#4/2 F#4/2 | G4/3:2 [G4/1 B4/3]:2`,
      left: `
        C3/2:4 | C3/2 | G2/5 | G2/5 |
        C3/2 | C3/2 | D3/1 | G2/5:2 [G2/5 D3/1]`,
    }),
    genre: 'Clásica',
    blurb: 'Notas de dos en dos, muy suaves, hasta el acorde fuerte del final.',
  },
  {
    ...compile({
      id: 'danubio-azul', title: 'El Danubio azul (tema)', composer: 'J. Strauss II', level: 2,
      bpm: 132, meter: [3, 4], pickup: 1, key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1 | C4/1:1 E4/3 G4/5 | G4/5:3~ | G4:3 | R:2 C4/1:1 |
        C4/1:1 E4/3 G4/5 | G4/5:3~ | G4:3 | R:2 B3/1:1 |
        B3/1:1 D4/2 A4/5 | A4/5:3~ | A4:3 | R:2 B3/1:1 |
        B3/1:1 D4/2 A4/5 | A4/5:3~ | A4:2 E4/3:1 | E4/3:2`,
      left: `
        R:1 | R:3 | ${VALS_DO} [C3/5 E3/3]:1 | [C3/5 E3/3]:1 R:2 |
        R:3 | ${VALS_DO} [D3/4 F3/2]:1 | [D3/4 F3/2]:1 R:2 |
        R:3 | ${VALS_LA} [D3/4 F3/2]:1 | [D3/4 F3/2]:1 R:2 |
        R:3 | ${VALS_LA} [C3/5 E3/3]:1 | [C3/5 E3/3]:2`,
    }),
    genre: 'Clásica',
    blurb: 'La derecha canta y la izquierda le contesta con dos toques cortos.',
  },
  {
    ...compile({
      id: 'la-primavera', title: 'La primavera (tema)', composer: 'A. Vivaldi', level: 2,
      bpm: 100, meter: [4, 4], pickup: 1, key: 'Do mayor', fifths: 0,
      right: `
        C4/1:1 | ${PRIMAVERA_A} | ${PRIMAVERA_A} | E4/3:1 F4/4:.5 G4/5 F4/4:1 E4/3 | D4/2:3 C4/1:1 |
        ${PRIMAVERA_B} | ${PRIMAVERA_B} | A4/5:1 G4/4:2 F4/4:1 | E4/3:1 D4/2:.5 C4/1 D4/2:2 | C4/1:3`,
      left: `
        R:1 | ${DO5} | ${DO5} | ${DO5} | ${DO5} | ${DO5} | [D3/4 G3/1] |
        ${DO5} | ${DO5} | ${DO5} | ${DO5} | ${DO5} | [D3/4 G3/1] | [C3/5 G3/1]:3`,
    }),
    genre: 'Clásica',
    blurb: 'Parejas de corcheas ligeras sobre un acorde de dos notas que no se mueve.',
  },
  {
    ...compile({
      id: 'amazing-grace', title: 'Amazing Grace', composer: 'Tradicional', level: 2,
      bpm: 84, meter: [3, 4], pickup: 1, key: 'Sol mayor', fifths: 1,
      right: `
        D4/1:1 | G4/2:2 B4/4:.5 G4/2 | B4/4:2 A4/3:1 | G4/2:2 E4/1:1 | D4/1:2 D4/1:1 |
        G4/2:2 B4/4:.5 G4/2 | B4/4:2 A4/3:1 | D5/5:3~ | D5:2 B4/3:1 |
        D5/5:2 D5/5:.5 B4/3 | G4/2:2 D4/1:1 | E4/2:2 G4/4:.5 E4/2 | D4/1:2 D4/1:1 |
        G4/2:2 B4/4:.5 G4/2 | B4/4:2 A4/3:1 | G4/2:3~ | G4:2`,
      left: `
        R:1 | G3/1:3 | G3/1 | C3/5 | G3/1 |
        G3/1 | G3/1:2 D3/4:1 | D3/4:3~ | D3:3 |
        G3/1 | G3/1 | C3/5 | G3/1 |
        G3/1 | G3/1:2 D3/4:1 | G3/1:3~ | G3:2`,
    }),
    genre: 'Popular',
    blurb: 'Melodía lenta que salta y se sostiene; la izquierda, una nota por compás.',
  },
  {
    ...compile({
      id: 'los-peces-en-el-rio', title: 'Los peces en el río', composer: 'Tradicional', level: 2,
      bpm: 116, meter: [4, 4], key: 'La menor', fifths: 0,
      right: `
        C5/4:2 C5/4:1 C5/4 | C5/4:2 B4/3:1 A4/2 | B4/3:1 A4/2 B4/3 G#4/1 | E4/1:4 |
        D5/5:2 D5/5:1 D5/5 | D5/5:2 C5/4:1 B4/3 | C5/4:1 B4/3 C5/4 B4/3 | A4/2:3 A4/2:.5 B4/3 |
        C5/4:1 B4/3 C5/4 B4/3 | C5/4:1 C5/4:2 C5/4:1 | D5/5:1 C5/4 D5/5 C5/4 | B4/3:1 B4/3:2 B4/3:.5 C5/4 |
        D5/5:1 C5/4 D5/5 C5/4 | B4/3:1 B4/3:2 A4/2:1 | G#4/1:1 A4/2 B4/3 C5/4 | A4/2:1 A4/2:3`,
      left: `
        ${LAM} | ${LAM} | ${MI7} | ${MI7} |
        ${MI7} | ${MI7} | ${MI7} | ${LAM} |
        ${LAM} | ${LAM} | ${MI7} | ${MI7} |
        ${MI7} | ${MI7} | ${MI7} | A3/2:4`,
    }),
    genre: 'Navidad',
    blurb: 'La menor con sol sostenido para el pulgar y dos acordes en la izquierda.',
  },
  {
    ...compile({
      id: 'el-lago-de-los-cisnes', title: 'El lago de los cisnes (tema)', composer: 'P. I. Chaikovski', level: 2,
      bpm: 76, meter: [4, 4], key: 'La menor', fifths: 0,
      right: `
        ${CISNE} | A4/2:2.5 D5/5:.5 C5/4 B4/3 |
        ${CISNE} | A4/2:4`,
      left: `
        ${CISNE_L} |
        ${CISNE_L}`,
    }),
    genre: 'Clásica',
    blurb: 'Frase larga con puntillos; en la izquierda solo se mueve el pulgar.',
  },
];
