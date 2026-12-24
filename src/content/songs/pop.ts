import type { Song } from '../types.ts';
import { acomp, cancion } from './kit.ts';

const ORIGINAL = 'Original de Tecla';

/* Domingo sin prisa: la izquierda no sale de cinco teclas, de re a la */
const DOMINGO_L = 'A3/1:3 | R:3 | F3/3:3 | E3/4:3 | A3/1:3 | R:3 | E3/4:3 | A3/1:3 | F3/3:3 | A3/1:3 | G3/2:3 | E3/4:3 | F3/3:3 | A3/1:3 | E3/4:3 | A3/1:3';

/* Garaje: todas las quintas con meñique y pulgar */
const quintas = (src: string) => src.replace(/\[(\S+) (\S+)\]/g, '[$1/5 $2/1]');

/* Swing Low: dos notas por acorde, siempre por debajo del do central */
const SWING_F = '[F3 A3]:4', SWING_FD = '[F3 A3]:2 [D3 A3]:2', SWING_C = '[E3 G3]:2 [E3 Bb3]:2', SWING_FC = '[F3 A3]:2 [C3 G3]:2';
const SWING_SUBE = 'F4/1:.5 F4/1 F4/1 F4/1 A4/2 A4/2 C5/4:1', SWING_CIERRA = 'F4/2:.5 F4/2 F4/2 F4/2 A4/4 A4/4 G4/3:1';

/* Lluvia en el flexo: bajo y las dos notas que dan color al acorde */
const RE7 = 'D3:1 [F3 C4]:3', SOL7 = 'G2:1 [F3 B3]:3', DO7 = 'C3:1 [E3 B3]:3', LA7 = 'A2:1 [G3 C4]:3', LA7M = 'A2:1 [G3 C#4]:3';

/* Andén siete: solo cambia la primera nota de cada compás */
const anden = (...bajos: string[]) => bajos.map((b) => `${b}:1 G3/2 A3/1 G3/2`).join(' | ');

/* Hamaca: acordes en los tiempos 2 y 4 */
const HAM_G = 'R:1 [G3 B3]:1 R:1 [G3 B3]:1', HAM_C = 'R:1 [G3 C4]:1 R:1 [G3 C4]:1', HAM_D = 'R:1 [F#3 C4]:1 R:1 [F#3 C4]:1';
const HAMACA_A = 'D5:1.5 B4:.5 G4:2 | E5:1.5 C5:.5 G4:2', HAMACA_FIN = 'A4:1 C5:.5 B4 A4:1 F#4';

/** Los mismos dedos en cada compás que tenga tantas notas como dedos: conDedos('521', acomp('tresillo', 'Gm | Cm')) */
const conDedos = (dedos: string, src: string) => src.split('|').map((bar) => {
  const t = bar.trim().split(/\s+/);
  return t.length === dedos.length ? t.map((x, i) => x.replace(':', `/${dedos[i]}:`)).join(' ') : bar;
}).join(' | ');

/* Jesús, alegría: la segunda vez, bajo y dos notas en cada grupo de tres */
const JESUS_A = (inicio: string) => `
  ${inicio} G4:.5 A4 B4 D5 C5 C5 E5 D5 | D5 G5 F#5 G5 D5 B4 G4 A4 B4 | C5 D5 E5 D5 C5 B4 A4 B4 G4 | F#4 G4 A4 D4 F#4 A4 C5 B4 A4 |
  B4 G4 A4 B4 D5 C5 C5 E5 D5 | D5 G5 F#5 G5 D5 B4 G4 A4 B4 | E4 D5 C5 B4 A4 G4 D4 G4 F#4`;
const JESUS_BAJO = 'G2 [D3 B3], B2 [D3 G3], C3 [G3 C4] | B2 [G3 D4], E3 [G3 B3], G2 [D3 B3] | C3 [G3 C4], B2 [D3 G3], A2 [E3 C4] | D3 [A3 C4], D3 [F#3 C4], D3 [F#3 C4] | G2 [D3 B3], B2 [D3 G3], C3 [G3 C4] | B2 [G3 D4], E3 [G3 B3], G2 [D3 B3] | C3 [E3 G3], D3 [G3 B3], D3 [F#3 C4]';
const JESUS_LARGO = JESUS_BAJO.replace(/ \[[^\]]+\],?/g, ':1.5'), JESUS_VALS = JESUS_BAJO.replace(/([A-G]\d) (\[[^\]]+\]),?/g, '$1:.5 $2:1');

/* Toldo azul: meñique en el bajo, pulgar en la quinta */
const bossa = (acordes: string) => conDedos('5115', acomp('bossa', acordes));

/* Azotea: tres, tres, dos con meñique, índice y pulgar */
const tresillo = (acordes: string) => conDedos('521', acomp('tresillo', acordes, { grave: 'Eb2' }));

/* El choclo: bajo de habanera */
const habanera = (bajo: string, quinta: string, arriba: string) => `${bajo}/5:.75 ${quinta}/${arriba[0] === '[' ? 3 : 2}:.25 ${arriba}:.5 ${quinta}/${arriba[0] === '[' ? 3 : 2}:.5`;
const CH_AM = habanera('A2', 'E3', '[A3/2 C4/1]'), CH_E = habanera('E2', 'B2', '[E3/2 G#3/1]'), CH_A7 = habanera('A2', 'E3', '[G3/2 C#4/1]'), CH_DM = habanera('D3', 'A3', 'D4/1'), CH_G = habanera('G2', 'D3', '[F3/2 B3/1]'), CH_C = habanera('C3', 'G3', 'C4/1');
const CHOCLO_1 = 'F4:.25 E4 E4 A4 A4 C5 C5 F5 | F5:.5 E5:.5 R:.25 E5 E5 A5';
const CHOCLO_2 = `${CHOCLO_1} | A5:.25 E5 E5 C#5 C#5 E5 E5 G5 | G5:.5 F5:.5 R:.25 F4 F4 F5 |
  F5:.25 E5 E5 D5 D5 C5 C5 B4 | B4:.5 A4:.25 A4 A4 C5 B4 A4 | A4:.5 G#4:.25 B4 B4 D5 C5 B4`;
const CHOCLO_2L = [CH_AM, CH_AM, CH_A7, CH_DM, CH_DM, CH_AM, CH_E].join(' | ');

/* Autobús nocturno */
const BUS_1 = 'G4:.5 A4 C5 A4 Eb5 E5 C5:1', BUS_2 = '[E5 G5]:.5 R [E5 G5] [Eb5 Gb5] [E5 G5]:1 C5:1', BUS_3 = '[E5 A5]:.5 [E5 G5]:1.5 R:2';

/* Suela de goma: el bajo salta entre los huecos de la derecha */
const SUELA_E = 'E2:.75 E2:.25 R:.5 D3 E3 R B2 D3', SUELA_A = 'A2:.75 A2:.25 R:.5 G3 A3 R E3 G3';
const SUELA_1 = 'R:.5 [G4 B4 D5]:.25 R R:.5 [G4 B4 D5]:.25 R B4:.5 D5:.25', SUELA_2 = 'R:.5 [G4 C#5]:.25 R R:.5 [G4 C#5]:.25 R A4:.5 B4:.25 A4:.5 G4:.25 E4:.5';
const octavas = (n: string, g: number) => { const x = `${n}${g}/5:.75 ${n}${g}/5:.25 ${n}${g + 1}/1:.5 ${n}${g}/5:.5`; return `${x} ${x}`; };
const SUELA_B = 'E5:.75 D5 B4:.5 G4:1 R | F#5:.75 E5 D5:.5 A4:1 R';

/* Luces arriba: estribillo a una voz y luego a dos */
const LUCES_1 = 'Eb5:.75 Eb5 C5:.5 Eb5:.75 F5 G5:.5', LUCES_2 = '[C5 Eb5]:.75 [C5 Eb5] [Ab4 C5]:.5 [C5 Eb5]:.75 [D5 F5] [Eb5 G5]:.5';

/* Marea alta: seis semicorcheas que suben y bajan, dos veces por compás */
const ola = (a: string, b: string, c: string, d: string) => { const x = `${a}/5:.25 ${b}/2 ${c}/1 ${d}/2 ${c}/1 ${b}/2`; return `${x} ${x}`; };
const OLA = { cs: ola('C#3', 'G#3', 'C#4', 'E4'), a: ola('A2', 'E3', 'A3', 'C#4'), fs: ola('F#2', 'C#3', 'F#3', 'A3'), gs: ola('G#2', 'D#3', 'G#3', 'B#3'), b: ola('B2', 'F#3', 'B3', 'D#4'), e: ola('E2', 'B2', 'E3', 'G#3') };
const mar = (...x: (keyof typeof OLA)[]) => x.map((k) => OLA[k]).join(' | ');

/** Pop, rock, baladas y lo-fi: temas tradicionales que el pop hizo suyos y piezas originales de Tecla. */
export const pop: Song[] = [
  // Nivel 1
  cancion('Pop', 'La melodía de Love Me Tender, escrita en 1861: calma y notas repetidas.', {
    id: 'aura-lee', title: 'Aura Lee', composer: 'G. R. Poulton', level: 1,
    bpm: 92, meter: [4, 4], key: 'Do mayor', fifths: 0,
    right: `
      G3/1:1 C4/3 B3/2 C4/3 | D4/4:1 A3/1 D4/4:2 | C4/3:1 B3/2 A3/1 B3/2 | C4/3:4 |
      E4/3:1.5 E4/3:.5 E4/3:2 | E4/3:1.5 E4/3:.5 E4/3:2 | E4/3:1 D4/2 C4/1 D4/2 | E4/3:4 |
      E4/3:1 E4/3 F4/4 E4/3 | D4/4:1 A3/1 D4/4:1.5 C4/3:.5 | C4/3:1 B3/2 E4/5:1.5 D4/4:.5 | C4/3:4`,
  }),
  cancion('Pop', 'Pop alegre en cinco teclas blancas, con un estribillo de notas repetidas.', {
    id: 'ventanas-abiertas', title: 'Ventanas abiertas', composer: ORIGINAL, level: 1,
    bpm: 108, meter: [4, 4], key: 'Sol mayor', fifths: 1,
    right: `
      G4/1:1 B4/3 D5/5:2 | R:1 D5/5 C5/4 B4/3 | C5/4:2 A4/2:1 C5/4 | B4/3:3 R:1 |
      G4/1:1 B4/3 D5/5:2 | R:1 D5/5 C5/4 B4/3 | A4/2:1 B4/3 C5/4 B4/3 | A4/2:3 R:1 |
      D5/5:1 D5/5:.5 D5/5 B4/3:2 | C5/4:1 C5/4:.5 C5/4 A4/2:2 | B4/3:1 D5/5 C5/4 A4/2 | G4/1:4`,
  }),
  cancion('Pop', 'Vals de cantautor: la izquierda deja caer una nota larga por compás.', {
    id: 'domingo-sin-prisa', title: 'Domingo sin prisa', composer: ORIGINAL, level: 1,
    bpm: 104, meter: [3, 4], key: 'La menor', fifths: 0,
    right: `
      E5/5:2 C5/3:1 | E5/5:2 C5/3:1 | D5/4:1 C5/3 A4/1 | B4/2:3 |
      E5/5:2 C5/3:1 | E5/5:2 D5/4:1 | B4/2:1 C5/3 D5/4 | C5/3:3 |
      C5/3:1 C5/3 D5/4 | E5/5:2 C5/3:1 | D5/4:1 D5/4 C5/3 | B4/2:3 |
      C5/3:1 C5/3 D5/4 | E5/5:2 C5/3:1 | B4/2:1 D5/4 B4/2 | A4/1:3`,
    left: DOMINGO_L,
  }),
  cancion('Pop', 'Un paso, un silencio: aprende a levantar la mano sin perder el pulso.', {
    id: 'paso-de-cebra', title: 'Paso de cebra', composer: ORIGINAL, level: 1,
    bpm: 112, meter: [4, 4], key: 'Re menor', fifths: -1,
    right: `
      D4/1:1 R D4/1 F4/3 | G4/4:2 F4/3:1 R | D4/1:1 R D4/1 F4/3 | E4/2:3 R:1 |
      D4/1:1 R D4/1 F4/3 | G4/4:2 A4/5:1 R | A4/5:1 G4/4 F4/3 E4/2 | D4/1:3 R:1 |
      A4/5:1 A4/5:.5 A4/5 G4/4:1 F4/3 | G4/4:1 G4/4:.5 G4/4 F4/3:1 E4/2 | F4/3:1 G4/4 A4/5 E4/2 | D4/1:4`,
  }),

  // Nivel 2
  cancion('Pop', "La canción de 1784 en la que se basa Can't Help Falling in Love.", {
    id: 'plaisir-damour', title: "Plaisir d'amour", composer: 'J. P. É. Martini', level: 2,
    bpm: 120, meter: [3, 4], pickup: 0.5, key: 'Fa mayor', fifths: -1,
    right: `
      C4:.5 | F4:3 | G4:3 | A4:3~ | A4:2.5 A4:.5 | Bb4:2 Bb4:1 | A4:1.5 F4:.5 A4:1 | G4:3~ | G4:2.5 C4:.5 |
      D4:3 | E4:3 | F4:2 G4:.5 A4 | D4:1 G4:1.5 Bb4:.5 | A4:3 | G4:3 | F4:3~ | F4:2.5`,
    left: `
      R:.5 | F3:1 [A3 C4]:2 | E3:1 [Bb3 C4]:2 | F3:1 [A3 C4]:2 | F3:1 [A3 C4]:2 |
      F3:1 [Bb3 D4]:2 | F3:1 [A3 C4]:2 | E3:1 [Bb3 C4]:2 | E3:1 [G3 Bb3]:2 |
      B2:1 G3:2 | Bb2:1 [G3 C4]:2 | A2:1 [F3 C4]:2 | Bb2:1 [G3 Bb3]:2 |
      C3:1 [A3 C4]:2 | C3:1 [G3 Bb3]:2 | F3:1 [A3 C4]:2 | [F3 A3]:2.5`,
  }),
  cancion('Pop', 'Rock de acordes de quinta: la izquierda golpea y la derecha contesta.', {
    id: 'garaje', title: 'Garaje', composer: ORIGINAL, level: 2,
    bpm: 116, meter: [4, 4], key: 'Mi menor', fifths: 1,
    right: `
      E4:.5 E4 G4:1 A4:.5 G4:1.5 | B4:1 A4:.5 G4:1.5 R:1 | E4:.5 E4 G4:1 B4:.5 A4:1.5 | G4:1 E4 F#4 D4 |
      E4:.5 E4 G4:1 A4:.5 G4:1.5 | B4:1 A4:.5 G4:1.5 R:1 | G4:.5 G4 E4:1 F#4:.5 F#4:1 D4:.5 | E4:3 R:1 |
      G4:1 C5:1.5 B4:.5 C5:1 | D5:2 B4:1 G4 | A4:1 D5:1.5 C5:.5 A4:1 | B4:3 R:1 |
      G4:1 C5:1.5 B4:.5 C5:1 | D5:2 B4:1 G4 | F#4:1 A4 G4 F#4 | E4:4`,
    left: `
      ${quintas(acomp('quinta', 'E5 | G5 | A5 | C5 D5 | E5 | G5 | C5 D5 | E5', { grave: 'G2' }))} |
      ${quintas(acomp('quintas', 'C5 | G5 | D5 | E5 | C5 | G5 | D5', { grave: 'G2', final: '[E3 B3]:4' }))}`,
  }),
  cancion('Pop', 'Espiritual que hoy suena en los estadios de rugby: corcheas muy cantadas.', {
    id: 'swing-low', title: 'Swing Low, Sweet Chariot', composer: 'Tradicional', level: 2,
    bpm: 80, meter: [4, 4], key: 'Fa mayor', fifths: -1,
    right: `
      A4/5:1 F4/3:2 A4/5:1 | F4/3:2 F4/3:.5 D4/2 C4/1:1 | ${SWING_SUBE} | C5/4:4 |
      D5/5:.5 C5/4 A4/2:2 C5/4:1 | F4/3:2 F4/3:.5 D4/2 C4/1:1 | ${SWING_CIERRA} | F4:3 A4:1 |
      C5:1 F4:.5 D4:1 F4:.5 F4 F4 | F4:.5 F4 F4:1 D4:.5 C4:1.5 | ${SWING_SUBE} | C5/4:3 C5/4:1 |
      D5/5:.5 C5/4 A4/2:1 A4/2 F4/1 | F4/3:.5 F4/3 F4/3 F4/3 D4/2 C4/1:1.5 | ${SWING_CIERRA} | F4:4`,
    left: `
      ${SWING_F} | ${SWING_FD} | ${SWING_F} | ${SWING_C} | ${SWING_F} | ${SWING_FD} | ${SWING_FC} | ${SWING_F} |
      [F3 A3]:2 [F3 Bb3]:2 | ${SWING_FD} | ${SWING_F} | ${SWING_C} | ${SWING_F} | ${SWING_FD} | ${SWING_FC} | [F3 A3]:4`,
  }),
  cancion('Pop', 'Balada lenta: dos notas graves por compás y un estribillo que se abre.', {
    id: 'luz-de-pasillo', title: 'Luz de pasillo', composer: ORIGINAL, level: 2,
    bpm: 76, meter: [4, 4], key: 'Re mayor', fifths: 2,
    right: `
      R:1 F#4 F#4:.5 E4 D4:1 | E4:.5 D4:1.5 R:1 D4 | A4:1 F#4 F#4:.5 E4 D4:1 | E4:3 R:1 |
      R:1 F#4 F#4:.5 E4 D4:1 | G4:1.5 F#4:.5 D4:2 | A4:1 F#4 E4 C#4 | D4:3 R:1 |
      B4:1.5 A4:.5 B4:1 D5 | C#5:1.5 A4:.5 A4:2 | B4:1.5 A4:.5 F#4:1 D4 | G4:1.5 F#4:.5 E4:1 D4 |
      B4:1.5 A4:.5 B4:1 D5 | C#5:1.5 A4:.5 A4:1 G4 | F#4:1.5 D4:.5 E4:1 C#4 | D4:4`,
    left: `
      B2:2 F#3 | G2:2 D3 | D3:2 A3 | A2:2 E3 | B2:2 F#3 | G2:2 D3 | D3:2 A2 | D3:2 A3 |
      G2:2 D3 | A2:2 E3 | B2:2 F#3 | G2:2 D3 | G2:2 D3 | A2:2 E3 | D3:2 A2 | [D3 A3]:4`,
  }),
  cancion('Pop', 'Lo-fi para tocar bajito: acordes de séptima y notas que llegan tarde.', {
    id: 'lluvia-en-el-flexo', title: 'Lluvia en el flexo', composer: ORIGINAL, level: 2,
    bpm: 74, meter: [4, 4], key: 'Do mayor', fifths: 0,
    right: `
      R:1 F4:.5 A4:1 G4:.5 F4:1 | E4:.5 D4:2.5 R:1 | R:1 E4:.5 G4:1 A4:.5 G4:1 | E4:3 R:1 |
      R:1 F4:.5 A4:1 G4:.5 A4:1 | B4:1.5 A4:.5 G4:1 R:1 | R:1 G4:.5 D5:1 B4:.5 A4:1 | G4:3 R:1 |
      A4:.5 C5:1 A4:.5 G4:1 F4 | E4:.5 D4:2.5 R:1 | G4:.5 B4:1 G4:.5 E4:1 D4 | E4:3 R:1 |
      R:1 F4:.5 A4:1 G4:.5 F4:1 | D4:.5 F4:1 A4:.5 G4:2 | E4:1.5 D4:.5 E4:1 G4 | E4:4`,
    left: `
      ${RE7} | ${SOL7} | ${DO7} | ${LA7} | ${RE7} | ${SOL7} | ${DO7} | ${LA7M} |
      ${RE7} | ${SOL7} | ${DO7} | ${LA7} | ${RE7} | ${SOL7} | ${DO7} | ${DO7}`,
  }),
  cancion('Pop', 'Reggae tranquilo: la izquierda calla en el uno y suena en el dos.', {
    id: 'hamaca', title: 'Hamaca', composer: ORIGINAL, level: 2,
    bpm: 88, meter: [4, 4], key: 'Sol mayor', fifths: 1,
    right: `
      ${HAMACA_A} | D5:1 D5:.5 B4 G4:1 A4 | A4:3 R:1 |
      ${HAMACA_A} | ${HAMACA_FIN} | G4:3 R:1 |
      R:.5 E5 E5 E5 D5:1 C5 | D5:1.5 B4:.5 B4:2 | R:.5 E5 E5 E5 D5:1 C5 | A4:3 R:1 |
      ${HAMACA_A} | ${HAMACA_FIN} | G4:4`,
    left: `
      ${HAM_G} | ${HAM_C} | ${HAM_G} | ${HAM_D} | ${HAM_G} | ${HAM_C} | ${HAM_D} | ${HAM_G} |
      ${HAM_C} | ${HAM_G} | ${HAM_C} | ${HAM_D} | ${HAM_G} | ${HAM_C} | ${HAM_D} | R:1 [G3 B3]:1 [G3 B3]:2`,
  }),
  cancion('Pop', 'La izquierda repite el mismo dibujo y solo mueve la primera nota.', {
    id: 'anden-siete', title: 'Andén siete', composer: ORIGINAL, level: 2,
    bpm: 116, meter: [4, 4], key: 'Do mayor', fifths: 0,
    right: `
      E4:1.5 G4:2.5 | E4:1.5 D4:2.5 | E4:1.5 G4:1.5 A4:1 | G4:3 R:1 |
      E4:1.5 G4:2.5 | E4:1.5 D4:2.5 | C4:1.5 D4:1.5 E4:1 | D4:3 R:1 |
      C5:1 C5:.5 B4 G4:2 | A4:1 A4:.5 G4 D4:2 | G4:1 G4:.5 A4 B4:2 | C5:1.5 A4:2.5 |
      C5:1 C5:.5 B4 G4:2 | A4:1 A4:.5 G4 D4:2 | A4:1.5 G4:1.5 E4:1 | C4:4`,
    left: `
      ${anden('C3/5', 'C3/5', 'C3/5', 'C3/5', 'C3/5', 'C3/5', 'C3/5', 'D3/4')} |
      ${anden('C3/5', 'D3/4', 'E3/3', 'F3/3', 'C3/5', 'D3/4', 'F3/3')} | C3/5:1 G3/1 [C3/5 G3/1]:2`,
  }),

  // Nivel 3
  cancion('Pop', 'La melodía de Danny Boy: frases largas que suben hasta un la agudo.', {
    id: 'londonderry-air', title: 'Londonderry Air (Danny Boy)', composer: 'Tradicional', level: 3,
    bpm: 72, meter: [4, 4], pickup: 1.5, key: 'Fa mayor', fifths: -1,
    right: `
      E4:.5 F4 G4 | A4:1.5 G4:.5 A4 D5 C5 A4 | G4:.5 F4 D4:1.5 F4:.5 A4 Bb4 | C5:1.5 D5:.5 C5 A4 F4 A4 | G4:2.5 E4:.5 F4 G4 |
      A4:1.5 G4:.5 A4 D5 C5 A4 | G4:.5 F4 D4:1.5 E4:.5 F4 G4 | A4:1.5 Bb4:.5 A4 G4 F4 G4 | F4:2.5 C5:.5 D5 E5 |
      F5:1.5 E5:.5 E5 D5 C5 D5 | C5:.5 A4 F4:1.5 C5:.5 D5 E5 | F5:1.5 E5:.5 E5 D5 C5 A4 | G4/3:2.5 C5/1:.5 C5/1 C5/1 |
      A5:1.5 G5:.5 G5 F5 D5 F5 | C5:.5 A4 F4:1.5 E4:.5 F4 G4 | A4:.5 D5 C5 A4 G4 F4 D4 E4 | F4:2.5`,
    left: conDedos('52125212', acomp('sube', 'F | Bb | F Dm | Gm C7 | F | Bb C7 | F C7 | F | Bb C7 | F Dm | Dm Am | Gm C7 | F Bb | F Dm | F C7', { antes: 1.5, final: 'F2/5:.5 C3/2 F3/1:1.5' })),
  }),
  cancion('Pop', 'Synthwave de los 80: bajo de octavas y notas largas que se cruzan con él.', {
    id: 'faros-de-madrugada', title: 'Faros de madrugada', composer: ORIGINAL, level: 3,
    bpm: 104, meter: [4, 4], key: 'La menor', fifths: 0,
    right: `
      E5:1.5 D5 C5:1 | C5:1.5 A4:2.5 | E5:1.5 D5 C5:1 | D5:1.5 B4:2.5 |
      E5:1.5 D5 C5:1 | A4:1.5 C5 F5:1 | E5:1.5 C5 D5:1 | B4:3 R:1 |
      A4:.5 C5 F5 E5 C5:1 A4 | B4:.5 D5 G5 F5 D5:1 B4 | C5:.5 E5 A5 G5 E5:2 | G5:1 E5 D5:.5 C5:1.5 |
      A4:.5 C5 F5 E5 C5:1 A4 | B4:.5 D5 G5 F5 D5:1 B4 | G#4:.5 B4 E5 D5 B4:1 G#4 | A4:4`,
    left: conDedos('51515151', acomp('octavas', 'Am | F | C | G | Am | F | C | E | F | G | Am | C | F | G | E', { final: 'A2/5:.5 A3/1 A2/5 A3/1 [A2/5 E3/1]:2' })),
  }),
  cancion('Clásica', 'Grupos de tres sin parar; en 1972 fue un éxito pop con el título de Joy.', {
    id: 'jesus-alegria', title: 'Jesús, alegría de los hombres', composer: 'J. S. Bach', level: 3,
    bpm: 96, meter: [9, 8], key: 'Sol mayor', fifths: 1,
    right: `${JESUS_A('R:.5')} | G4 B4 D5 G5 D5 B4 G4:1.5 | ${JESUS_A('B4:.5')} | G4 B4 D5 G5:3`,
    left: `${JESUS_LARGO} | G2:3 D3:1.5 | ${JESUS_VALS} | G2:.5 [D3 B3]:1 [G2 D3]:3`,
  }),
  cancion('Pop', 'Bossa suave: el bajo va recto y la melodía se queda en notas de color.', {
    id: 'toldo-azul', title: 'Toldo azul', composer: ORIGINAL, level: 3,
    bpm: 120, meter: [4, 4], key: 'Sol mayor', fifths: 1,
    right: `
      B4:1.5 B4:.5 A4:1 F#4 | G#4:2.5 R:.5 B4 D5 | C5:1.5 C5:.5 B4:1 G4 | F#4:2.5 R:.5 A4 C5 |
      B4:1.5 B4:.5 A4:1 D5 | D5:.5 B4:1 G#4:2.5 | C5:1 E5 D5:.5 C5 A4:1 | B4:3 R:1 |
      E5:1.5 E5:.5 D5:1 B4 | Eb5:1.5 Eb5:.5 D5:1 A4 | D5:1.5 A4:.5 F#4:2 | G#4:.5 B4 D5:3 |
      C5:1.5 C5:.5 B4:1 G4 | F#4:.5 A4 C5:1 E5:.5 D5:1.5 | B4:1.5 A4:.5 B4:1 D5 | [F#4 B4 D5]:4`,
    left: `${bossa('Gmaj7 | E7 | Am7 | D7 | Gmaj7 | E7')} | A2/5:1.5 E3/2:.5 D3/3:1.5 A3/1:.5 | ${bossa('Gmaj7 | Cmaj7 | Cm | Bm7 | E7 | Am7 | D7 | Gmaj7')} | G2/5:1.5 D3/1:2.5`,
  }),
  cancion('Pop', 'R&B lento de seis por ocho, con adornos cortos y un do sostenido que tira.', {
    id: 'ultima-ronda', title: 'Última ronda', composer: ORIGINAL, level: 3,
    bpm: 76, meter: [6, 8], key: 'Re menor', fifths: -1,
    right: `
      A4:1 C5:.5 A4 G4 F4 | G4:.5 Bb4:1 A4:.25 G4 F4:1 | E4:.5 G4:1 Bb4:.5 A4 G4 | A4:2 R:.5 C5 |
      D5:1 C5:.5 A4:1 F4:.5 | Bb4:1 A4:.5 G4:1 F4:.5 | E4:.5 A4 C#5 E5:1 D5:.25 C#5 | D5:2 R:.5 A4 |
      D5:1.5 C5:.5 D5 F5 | E5:1.5 D5:.5 C5 Bb4 | C5:1.5 A4:.5 G4 E4 | F4:2 R:.5 A4 |
      D5:1.5 C5:.5 D5 F5 | E5:1.5 C#5:.5 A4 G4 | Bb4:.5 A4 G4 E4 G4 C#5 | [F4 A4 D5]:3`,
    left: conDedos('521521', acomp('seis', 'Dm7 | Gm7 | C7 | Fmaj7 | Bbmaj7 | Gm7 | A7 | Dm | Bbmaj7 | C7 | Am7 | Dm7 | Bbmaj7 | A7 | Gm7 A7', { compas: 3, grave: 'F2', final: 'D3/5:.5 A3/2 D4/1:2' })),
  }),
  cancion('Pop', 'Ritmo de reguetón: la izquierda marca el tres, tres, dos y tú te apoyas.', {
    id: 'azotea', title: 'Azotea', composer: ORIGINAL, level: 3,
    bpm: 92, meter: [4, 4], key: 'Sol menor', fifths: -2,
    right: `
      R:.5 G4 G4 A4 Bb4 A4 G4:1 | G4:.5 G4 Bb4 C5:1 Bb4:.5 G4:1 | R:.5 G4 G4 A4 Bb4 A4 G4:1 | F#4:1.5 A4 C5:1 |
      R:.5 G4 G4 A4 Bb4 A4 G4:1 | G4:.5 G4 Bb4 C5:1 D5:.5 C5:1 | Bb4:1 G4 A4 F#4 | G4:3 R:1 |
      D5:.75 D5 C5:.5 Bb4:1 D5 | Bb4:.75 Bb4 A4:.5 G4:2 | D5:.75 D5 C5:.5 Bb4:1 F5 | C5:2 A4:1 R |
      D5:.75 D5 C5:.5 Bb4:1 D5 | G5:.75 F5 Eb5:.5 D5:1 Bb4 | C5:.75 A4 F#4:.5 A4:1 C5 | Bb4:.5 A4 G4:3`,
    left: `${tresillo('Gm | Cm | Eb | D7 | Gm | Cm')} | Eb2/5:1.5 Bb2/2:.5 D3/4:1.5 A3/1:.5 | ${tresillo('Gm | Gm | Eb | Bb | F | Gm | Eb | D7 | Gm')}`,
  }),

  // Nivel 4
  cancion('Pop', 'Tango de 1903: semicorcheas a contratiempo sobre un bajo de habanera.', {
    id: 'el-choclo', title: 'El choclo', composer: 'Á. Villoldo', level: 4,
    bpm: 58, meter: [2, 4], pickup: 0.75, key: 'La menor', fifths: 0,
    right: `
      E4:.25 E4 F4 | ${CHOCLO_1} | A5:.25 E5 E5 C5 C5 D5 D5 C5 | C5:.5 B4 R:.25 E4 E4 F4 |
      F4:.25 E4 E4 G#4 G#4 B4 B4 F5 | F5:.5 E5 R:.25 E5 D#5 E5 | B5:.25 G#5 G#5 E5 E5 D5 D5 C5 | B4:.5 A4 R:.25 E4 E4 F4 |
      ${CHOCLO_2} | A4:1.25 G4:.25 F#4 G4 |
      F5:.25 F5:.5 F5:.25 G5 F5 E5 D#5 | F5:.25 E5:.5 B4:.25 D5 C5 B4 A4 | C5:.25 B4:.5 F4:.25 B4 A4 G4 F#4 | A4:.5 G4 R:.25 E4 D#4 E4 |
      D5:.25 D5:.5 D5:.25 E5 D5 C5 B4 | D5:.5 C5 R:.25 C5 D5 C5 | B4:.25 A4 G#4 A4 B4 C5 D5 D#5 | E5:1.25 E4:.25 E4 F4 |
      ${CHOCLO_2} | A4:.5 R [E4 G#4 D5] [E4 A4 C5]`,
    left: `
      R:.75 | ${CH_AM} | ${CH_AM} | ${CH_AM} | ${CH_E} | ${CH_E} | ${CH_E} | ${CH_E} | ${CH_AM} |
      ${CHOCLO_2L} | A2/5:.75 E3/3:.25 [A3/2 C4/1]:1 |
      ${CH_G} | ${CH_C} | ${CH_G} | ${CH_C} | ${CH_E} | ${CH_AM} | ${CH_DM} | E2/5:.75 B2/3:.25 [E3/2 G#3/1]:1 |
      ${CHOCLO_2L} | A2:.5 R [E2 E3] [A2 E3]`,
  }),
  cancion('Pop', 'Boogie de doce compases: la izquierda no para y la derecha hace preguntas.', {
    id: 'autobus-nocturno', title: 'Autobús nocturno', composer: ORIGINAL, level: 4,
    bpm: 132, meter: [4, 4], key: 'Do mayor', fifths: 0,
    right: `
      ${BUS_1} | A4:.5 C5:1.5 R:2 | ${BUS_1} | C5:.5 Bb4 G4:1 R:2 |
      A4:.5 C5 Eb5 C5 F5 Eb5 C5:1 | A4:.5 C5:1.5 R:2 | ${BUS_1} | A4:.5 G4:1.5 R:2 |
      B4:.5 D5 F5 D5 G5:1 F5:.5 D5 | A4:.5 C5 Eb5 C5 F5:1 Eb5:.5 C5 | E5:.5 C5 A4 G4 E4:1 G4 | [F4 B4]:1 R:.5 [F4 B4]:.5 R:2 |
      ${BUS_2} | ${BUS_3} | ${BUS_2} | [E5 Bb5]:1.5 [E5 G5]:.5 R:2 |
      [Eb5 A5]:.5 R [Eb5 A5] [D5 G#5] [Eb5 A5]:1 F5 | [Eb5 A5]:.5 [C5 F5]:1.5 R:2 | ${BUS_2} | ${BUS_3} |
      [B4 F5]:.5 D5 [B4 F5] D5 G5:1 D5 | [A4 Eb5]:.5 C5 [A4 Eb5] C5 F5:1 C5 | C5:.5 E5 G5 E5 A5 G5 E5:1 | [E4 G4 C5]:1 R [E4 Bb4 D5]:2`,
    left: conDedos('55221122', acomp('boogie', 'C | C | C | C | F | F | C | C | G | F | C | G | C | C | C | C | F | F | C | C | G | F | C', { grave: 'F2', final: 'C3/1:1 R [C2/5 C3/1]:2' })),
  }),
  cancion('Pop', 'Funk sencillo: golpes muy cortos en los huecos que deja el bajo.', {
    id: 'suela-de-goma', title: 'Suela de goma', composer: ORIGINAL, level: 4,
    bpm: 88, meter: [4, 4], key: 'Mi menor', fifths: 1,
    right: `
      ${SUELA_1} E5:.5 B4:.25 A4 G4 | ${SUELA_2} | ${SUELA_1} E5:.25 G5:.5 E5 | C#5:.25 B4 A4 G4 E4:1 R:2 |
      ${SUELA_1} E5:.5 B4:.25 A4 G4 | ${SUELA_2} | ${SUELA_1} E5:.25 G5:.5 E5 | E4:.5 G4:.25 A4 Bb4 A4 G4:.5 E4:1 R |
      ${SUELA_B} | G5:.75 F#5 E5:.5 B4 D5 E5:1 | R:.5 [G4 B4 D5] R [G4 B4 D5] R:1 B4:.5 D5 |
      ${SUELA_B} | [A4 D#5]:.75 [A4 D#5] [A4 D#5]:.5 F#5:1 D#5 | [D#5 A5]:1 R B4:.25 C5 C#5 D#5 R:1 |
      ${SUELA_1} E5:.5 B4:.25 A4 G4 | ${SUELA_2} | ${SUELA_1} E5:.25 G5:.5 E5 | E5:.25 D5 B4 A4 G4:.5 E4 R:1 [G4 B4 E5]`,
    left: `
      ${SUELA_E} | ${SUELA_A} | ${SUELA_E} | A2:.75 A2:.25 R:.5 A2 B2 C#3 D3 D#3 |
      ${SUELA_E} | ${SUELA_A} | ${SUELA_E} | ${SUELA_E} |
      ${octavas('C', 3)} | ${octavas('D', 3)} | ${octavas('E', 2)} | ${octavas('E', 2)} |
      ${octavas('C', 3)} | ${octavas('D', 3)} | ${octavas('B', 2)} | B2:1 R B2:.25 C3 C#3 D#3 R:1 |
      ${SUELA_E} | ${SUELA_A} | ${SUELA_E} | E2:.75 E2:.25 R:.5 D3 R:1 [E2 E3]`,
  }),
  cancion('Pop', 'Electrónica de festival: subida, un silencio y el estribillo a dos voces.', {
    id: 'luces-arriba', title: 'Luces arriba', composer: ORIGINAL, level: 4,
    bpm: 120, meter: [4, 4], key: 'Do menor', fifths: -3,
    right: `
      G4:.5 C5 Eb5 G4 C5 Eb5 D5 C5 | Ab4 C5 Eb5 Ab4 C5 Eb5 D5 C5 | G4 Bb4 Eb5 G4 Bb4 Eb5 F5 Eb5 | F4 Bb4 D5 F4 Bb4 D5 C5 Bb4 |
      Eb5:1.5 D5 C5:1 | C5:1.5 Eb5:2.5 | G5:1.5 F5 Eb5:1 | D5:1.5 F5:2.5 |
      [C5 Eb5]:1 [C5 Eb5] [C5 Eb5] [C5 Eb5] | [D5 F5]:1 [D5 F5] [D5 F5] [D5 F5] | [Eb5 G5]:.5 [Eb5 G5] [Eb5 G5] [Eb5 G5] [Eb5 G5] [Eb5 G5] [Eb5 G5] [Eb5 G5] | G4:.5 B4 D5 F5 G5:.25 F5 D5 B4 R:1 |
      ${LUCES_1} | F5:.75 F5 D5:.5 F5:1 Bb4 | ${LUCES_1} | Bb5:1.5 G5 Eb5:1 |
      ${LUCES_1} | F5:.75 F5 D5:.5 F5:.75 G5 Ab5:.5 | G5:.75 Eb5 C5:.5 D5:1 Eb5 | C5:3 R:1 |
      ${LUCES_2} | [D5 F5]:.75 [D5 F5] [Bb4 D5]:.5 [D5 F5]:1 [F4 Bb4] | ${LUCES_2} | [G5 Bb5]:1.5 [Eb5 G5] [Bb4 Eb5]:1 |
      ${LUCES_2} | [D5 F5]:.75 [D5 F5] [Bb4 D5]:.5 [D5 F5]:.75 [Eb5 G5] [F5 Ab5]:.5 | [Eb5 G5]:.75 [C5 Eb5] [G4 C5]:.5 [G4 D5]:1 [G4 B4] | [Eb4 G4 C5]:4`,
    left: `
      ${acomp('triada', 'Cm | Ab | Eb | Bb', { grave: 'G2' })} | ${conDedos('52125212', acomp('sube', 'Cm | Ab | Eb | Bb', { grave: 'Eb2' }))} |
      ${conDedos('51515151', acomp('octavas', 'Ab | Bb | Cm', { grave: 'Eb2' }))} | G2/5:.5 G3/1 G2/5 G3/1 G2/5:1 R |
      ${conDedos('51515151', acomp('octavas', 'Ab | Bb | Cm | Eb | Ab | Bb | Cm | Cm | Ab | Bb | Cm | Eb | Ab | Bb | Cm G', { grave: 'Eb2', final: '[C2/5 C3/1]:4' }))}`,
  }),

  // Nivel 5
  cancion('Pop', 'Piano de cine moderno: olas de semicorcheas bajo una melodía en octavas.', {
    id: 'marea-alta', title: 'Marea alta', composer: ORIGINAL, level: 5,
    bpm: 80, meter: [3, 4], key: 'Do sostenido menor', fifths: 4,
    right: `
      R:3 | R | R | R:2 G#4:1 |
      E5:2 D#5:1 | C#5:2 G#4:1 | E5:2 D#5:1 | C#5:3 | A4:1 C#5 F#5 | E5:2 C#5:1 | D#5:2 B#4:1 | G#4:3 |
      [G#4 E5]:2 [F#4 D#5]:1 | [G#4 C#5]:1 D#5:.5 E5 G#5:1 | [C#5 A5]:2 [B4 G#5]:1 | [A4 E5]:2 C#5:1 |
      [A4 F#5]:1 G#5:.5 A5 C#6:1 | [E5 B5]:1 A5 F#5 | [D#5 G#5]:2 F#5:1 | [B#4 D#5]:3 |
      [E5 E6]:1.5 [D#5 D#6]:.5 [C#5 C#6]:1 | [D#5 D#6]:2 [B4 B5]:1 | [C#5 C#6]:1.5 [B4 B5]:.5 [G#4 G#5]:1 | [B4 B5]:3 |
      [E5 E6]:1.5 [F#5 F#6]:.5 [E5 E6]:1 | [D#5 D#6]:1 [F#5 F#6]:2 | [D#5 D#6]:1.5 [C#5 C#6]:.5 [B#4 B#5]:1 | [G#4 G#5]:3 |
      E5:2 D#5:1 | C#5:2 G#4:1 | A4:2 G#4:1 | [G#4 C#5 E5]:3`,
    left: `
      ${mar('cs', 'cs', 'a', 'a', 'cs', 'cs', 'a', 'a', 'fs', 'fs', 'gs', 'gs', 'cs', 'cs', 'a', 'a', 'fs', 'fs', 'gs', 'gs')} |
      ${mar('a', 'b', 'cs', 'e', 'a', 'b', 'gs', 'gs', 'cs', 'a', 'fs')} | C#3:.25 G#3 C#4 E4:2.25`,
  }),
];
