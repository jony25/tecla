import type { Song } from '../types.ts';
import { acomp, cancion } from './kit.ts';
import { veces } from './voces.ts';

const G = 'Juegos' as const;

/** Reparte una digitación fija (p. ej. '521') entre las notas de un patrón de izquierda, empezando de nuevo en cada compás. */
const dedos = (patron: string, src: string) => src.split('|').map((bar) => { let i = 0; return bar.replace(/[A-G][#b]?\d(?=[:\s]|$)/g, (n) => `${n}/${patron[i++ % patron.length]}`); }).join('|');

/* Korobéiniki, en la menor: dos frases de cuatro compases */
const KORO_A = 'E4:1.5 G#4:.5 B4:1 G#4:.5 E4 | A4:1.5 C5:.5 E5:1 D5:.5 C5 | B4:1.5 C5:.5 D5:1 E5 | C5:1 A4 A4:2';
const KORO_B = 'D5:1.5 F5:.5 A5:1 G5:.5 F5 | E5:1.5 C5:.5 E5:1 D5:.5 C5 | B4:1.5 C5:.5 D5:1 E5 | C5:1 A4 A4:2';

/* Kalinka: bajo y acorde en corcheas */
const paso = (bajo: string, acorde: string, bajo2 = bajo) => `${bajo}:.5 [${acorde}] ${bajo2} [${acorde}]`;
const K_SI7 = paso('B2', 'F#3 A3'), K_MIM = paso('E3', 'G3 B3', 'B2'), K_SOL = paso('G2', 'G3 B3', 'D3'), K_RE = paso('D3', 'F#3 C4');
const K_DO = paso('C3', 'E3 G3'), K_LA7 = paso('C#3', 'G3 A3'), K_SOLRE = 'G2:.5 [G3 B3] D3 [F#3 C4]';
const KALINKA_R = 'A4:1 F#4:.5 G4 | A4:1 F#4:.5 G4 | A4:1 G4:.5 F#4 | E4:1 B4:.5 B4 | A4:.75 G4:.25 F#4:.5 G4 | A4:1 F#4:.5 G4 | A4:1 G4:.5 F#4';
const KALINKA_L = `${K_SI7} | ${K_SI7} | ${K_SI7} | ${K_MIM} | ${K_SI7} | ${K_SI7} | ${K_SI7}`;
const PINO_R = 'B4:.5 D5 C5 B4:.25 A4 | G4:1 D4 | B4:.5 D5 C5 B4:.25 A4 | G4:1 D4 | E4:1 E4:.5 F#4 | A4:.5 G4 F#4 E4';
const PINO_L = `${K_SOLRE} | ${K_SOL} | ${K_SOLRE} | ${K_SOL} | ${K_DO} | ${K_LA7}`;

/* Marcha de los toreadores */
const TORO_FA = 'F3:1 [A3 C4] C3 [A3 C4]', TORO_DO7 = 'C3:1 [G3 Bb3] E3 [G3 Bb3]';

/* Bazar del desierto: ritmo de tambor en la izquierda */
const tambor = (grave: string, agudo: string) => `${grave}:.5 ${grave} R ${agudo} ${grave}:1 ${agudo}`;
const BAZAR = 'D5:1 Eb5:.5 D5 C5 Bb4 A4:1 | Bb4:.5 A4 G4 F#4 A4:2';

/* Créditos: arpegio de balada, con los acordes invertidos escritos a mano */
const credito = (acordes: string) => dedos('52121212', acomp('balada', acordes, { grave: 'Eb2' }));
const CREDITOS_FA = dedos('5212', acomp('balada', 'Cm F', { grave: 'Eb2' }));
const CREDITOS_LA = dedos('52121212', 'A2:.5 F3 A3 C4 A3 F3 A3 F3'), CREDITOS_RE = dedos('53121313', 'D3:.5 F3 Bb3 D4 Bb3 F3 Bb3 F3');

/* Korobéiniki completa, en sol menor */
const KG_A = (o: number) => `D${o}:1.5 F#${o}:.5 A${o}:1 F#${o}:.5 D${o} | G${o}:1.5 Bb${o}:.5 D${o + 1}:1 C${o + 1}:.5 Bb${o} | A${o}:1.5 Bb${o}:.5 C${o + 1}:1 D${o + 1}`;
const KG_B = 'C5:1.5 Eb5:.5 G5:1 F5:.5 Eb5 | D5:1.5 Bb4:.5 D5:1 C5:.5 Bb4 | A4:1.5 Bb4:.5 C5:1 D5 | Bb4:1 G4 G4:2';
const KG_B8 = 'C6:1.5 Eb6:.5 G6:1 F6:.5 Eb6 | D6:1.5 Bb5:.5 D6:1 C6:.5 Bb5 | A5:1.5 Bb5:.5 C6:1 D6 | Bb5:1 G5 G5:2';
const KG_B3 = '[G4 C5]:1.5 [G4 Eb5]:.5 [Bb4 G5]:1 F5:.5 [G4 Eb5] | [G4 D5]:1.5 [D4 Bb4]:.5 [G4 D5]:1 C5:.5 [D4 Bb4] | [F#4 A4]:1.5 [G4 Bb4]:.5 [A4 C5]:1 [C5 D5]';
const dosPorTres = (a: string, b: string, c: string) => `${a}:.5 [${c}] ${b} [${c}] ${a} [${c}] ${b} [${c}]`;
const KG_RE = dosPorTres('D3', 'A2', 'F#3 C4'), KG_SOL = dosPorTres('G2', 'D3', 'G3 Bb3'), KG_DO = dosPorTres('C3', 'G2', 'G3 Eb4');
const rueda = (x: string) => Array.from({ length: 4 }, () => x.replace(' ', ':.25 ')).join(' ');
const KR_RE = rueda('D3/5 A3/2 C4/1 A3/2'), KR_SOL = rueda('G2/5 D3/2 Bb3/1 D3/2'), KR_DO = rueda('C3/5 G3/2 Eb4/1 G3/2');
const golpe = (bajo: string, acorde: string) => `[${bajo}]:1 [${acorde}] [${bajo}] [${acorde}]`;

/* Toccata: las dos manos tocan lo mismo a una octava. Cada grupo son tres semicorcheas de tresillo */
const baja = (src: string) => src.replace(/(?<=[A-G][#b]?)\d(?![\d.])/g, (n) => String(Number(n) - 1));
const tri = (...g: string[]) => g.map((x) => x.replace(' ', ':.166667 ')).join(' ');
const TOC_GIRO = (o: number, re = `D${o} E${o} C#${o}`, fa = `F${o} G${o} E${o}`) => `${tri(re, re, re)} D${o}:.25 E${o} ${tri(fa, fa, fa)} F${o}:.25 G${o}`;
const TOC_LA = (o: number, sig: string, la = `A${o} Bb${o} G${o}`) => `${tri(la, la, la)} A${o}:1 R:1.25 ${sig}:.25`;
const par = (d: string, ...g: string[]) => g.map((x) => dedos(d, tri(x, x))).join(' ');
const TOC_1 = 'A5:.125 G5 A5:1.25 G5:.125 F5 E5 D5 C#5:.5 D5:1.5';
const TOC_BAJADA = (d: string) => `${par(d, 'G5 Bb5 E5', 'F5 A5 D5', 'E5 G5 C5', 'D5 F5 Bb4')} | ${par(d, 'C5 E5 A4', 'Bb4 D5 G4', 'A4 C5 F4', 'G4 Bb4 E4')} | ${par(d, 'F4 A4 D4', 'E4 G4 C#4')}`;
const TOC_CUERPO = (d: string) => `${TOC_GIRO(4)} | ${TOC_LA(4, 'C#5')} | ${TOC_GIRO(5)} | ${TOC_LA(5, 'A5')} | ${TOC_BAJADA(d)}`;

/* Danza del hada de azúcar */
const HADA_1 = 'R:.5 G5:.25 E5 G5:.5 F#5 | D#5:.5 E5 D5:.25 D5 D5:.5 | C#5:.25 C#5 C#5:.5 C5:.25 C5 C5:.5 | B4:.25 E5 C5 E5 B4:.5 R';
const HADA_L = '[G3 B3] E3 [A3 C4] | E3:.5 [A#3 C#4] E3 [B3 D4] | E3:.5 [C#4 E4] E3 [D#4 F#4] | [E4 G4]:.5 [F#4 A4] [E4 G4]';
const HADA_INTRO = 'R:.5 [G3 B3 E4] R [A3 C4 F#4] | R:.5 [A#3 C#4 G4] R [A3 C4 D#4]';

/* El último guardián */
const octavas = (n: string, o: number) => Array.from({ length: 4 }, () => `${n}${o}/5:.5 ${n}${o + 1}/1`).join(' ');
const ACECHO = 'C2/5:.5 C3/1 C2/5 C3/1 Eb2/5 Eb3/1 F#2/4 G2/3', J_SOL = 'G2/5:.5 G3/1 G2/5 G3/1 B2/5 B3/1 D3/3 B2/5';
const sube8 = (x: string) => `${x.replace(' ', ':.25 ')} ${x}`;

/* El vuelo del moscardón: semicorcheas seguidas */
const zum = (x: string) => x.replace(' ', ':.25 ');
const M_LAM = 'A2:.5 [E3 C4] A2 [E3 C4]', M_REM = 'D3:.5 [A3 F4] D3 [A3 F4]', M_MI7 = 'E2:.5 [E3 D4] E2 [E3 D4]';
const M_BAJA = (o: number) => zum(`E${o} D#${o} D${o} C#${o} C${o} F${o} E${o} D#${o}`), M_SUBE = (o: number) => zum(`E${o} D#${o} D${o} C#${o} C${o} C#${o} D${o} D#${o}`);
const M_REM_1 = zum('A5 G#5 G5 F#5 F5 A#5 A5 G#5'), M_REM_2 = zum('A5 G#5 G5 F#5 F5 F#5 G5 G#5');
const M_ESPERA = (alto: string, o: number) => `${alto}:.5 G#${o}:.25 A${o} A#${o} B${o} C${o + 1} C#${o + 1} | ${zum(`D${o + 1} C#${o + 1} C${o + 1} B${o} C${o + 1} B${o} A#${o} A${o}`)} | ${zum(`G#${o} A${o} A#${o} B${o} C${o + 1} C#${o + 1} D${o + 1} D#${o + 1}`)}`;

/** Videojuegos: música libre que suena en juegos famosos y piezas originales de Tecla. */
export const juegos: Song[] = [
  // Nivel 1
  cancion(G, 'La izquierda mete una nota justo en el hueco que deja la derecha.', {
    id: 'pulsa-para-empezar', title: 'Pulsa para empezar', composer: 'Original de Tecla', level: 1,
    bpm: 116, meter: [4, 4], key: 'Do mayor', fifths: 0,
    right: `
      E4:1 G4 R C4 | D4:1 E4 G4:2 | E4:1 G4 R C4 | D4:1 C4 D4:2 |
      A4:1 A4 R A4 | G4:1 G4 R E4 | F4:1 E4 D4 F4 | G4:4 |
      E4:1 G4 R C4 | D4:1 E4 A4:2 | G4:1 E4 D4:2 | C4:4`,
    left: `
      R:2 G3:1 R | R:4 | R:2 G3:1 R | R:4 |
      R:2 F3:1 R | R:2 G3:1 R | R:4 | R:1 G3 A3 B3 |
      R:2 G3:1 R | R:4 | R:4 | C3:4`,
  }),
  cancion(G, 'Vals tranquilo en cinco teclas, con un bajo que baja y sube por pasos.', {
    id: 'aldea-junto-al-rio', title: 'Aldea junto al río', composer: 'Original de Tecla', level: 1,
    bpm: 96, meter: [3, 4], key: 'Fa mayor', fifths: -1,
    right: `
      C5/5:2 A4/3:1 | Bb4/4:1 G4/2:2 | A4/3:1 G4/2 F4/1 | G4/2:3 |
      F4/1:1 A4/3:2 | G4/2:1 Bb4/4:2 | A4/3:1 C5/5 Bb4/4 | G4/2:3 |
      C5/5:2 A4/3:1 | Bb4/4:1 G4/2:2 | A4/3:1 F4/1 G4/2 | F4/1:3`,
    left: 'F3/1:3 | E3/2 | F3/1 | C3/4 | D3/3 | E3/2 | F3/1 | C3/4 | F3/1 | E3/2 | C3/4 | F3/1',
  }),
  cancion(G, 'Las manos se turnan y un sol sostenido pone el escalofrío.', {
    id: 'antorchas-en-la-cueva', title: 'Antorchas en la cueva', composer: 'Original de Tecla', level: 1,
    bpm: 92, meter: [4, 4], key: 'Re menor', fifths: -1,
    right: `
      R:4 | R:3 A4/5:1 | F4/3:1 E4/2 F4/3 A4/5 | G4/4:1 F4/3 E4/2:2 |
      R:4 | R:3 A4/5:1 | F4/3:1 E4/2 F4/3 A4/5 | G#4/4:1 A4/5:3 |
      R:4 | D4/1:1 A4/5 D4/1 G#4/4 | A4/5:1 G4/4 F4/3 E4/2 | D4/1:4`,
    left: `
      D3/5:1 A3/1 D3/5 G#3/2 | A3/1:3 R:1 | D3/5:4 | A3/1:4 |
      D3/5:1 A3/1 D3/5 G#3/2 | A3/1:3 R:1 | D3/5:4 | D3/5:4 |
      D3/5:1 A3/1 D3/5 G#3/2 | D3/5:4 | A3/1:4 | D3/5:4`,
  }),
  cancion(G, 'Solo la derecha: notas repetidas como monedas y silencios con gracia.', {
    id: 'la-tienda-del-mapache', title: 'La tienda del mapache', composer: 'Original de Tecla', level: 1,
    bpm: 120, meter: [4, 4], key: 'Sol mayor', fifths: 1,
    right: `
      D5/5:.5 D5/5 B4/3:1 R D5/5 | C5/4:1 A4/2 R:2 | C5/4:.5 C5/4 A4/2:1 R C5/4 | B4/3:1 G4/1 R:2 |
      G4/1:1 A4/2 B4/3 C5/4 | D5/5:1 R D5/5 R | C5/4:1 B4/3 A4/2 B4/3 | A4/2:3 R:1 |
      D5/5:.5 D5/5 B4/3:1 R D5/5 | C5/4:1 A4/2 R C5/4 | B4/3:1 D5/5 A4/2 B4/3 | G4/1:1 R G4/1:2`,
  }),

  // Nivel 2
  cancion(G, 'Puntillos y quintas: la canción rusa que hizo famosa Tetris.', {
    id: 'korobeiniki-facil', title: 'Korobéiniki, versión fácil', composer: 'Tradicional rusa', level: 2,
    bpm: 104, meter: [4, 4], key: 'La menor', fifths: 0,
    right: `${KORO_A} | ${KORO_A} | ${KORO_B} | ${KORO_B}`,
    left: `
      [E3 B3]:4 | [A2 E3] | [E3 B3] | [A2 E3] | E3:2 B3 | A3 E3 | E3 B3 | A3 E3 |
      [D3 A3]:4 | [A2 E3] | [E3 B3] | [A2 E3] | D3:2 A3 | A3 E3 | E3 B3 | A3:2 A2`,
  }),
  cancion(G, 'Corcheas que se adelantan al pulso sobre un bajo de dos notas.', {
    id: 'praderas-de-colores', title: 'Praderas de colores', composer: 'Original de Tecla', level: 2,
    bpm: 126, meter: [4, 4], key: 'Re mayor', fifths: 2,
    right: `
      F#4:1 A4:.5 D5:1.5 A4:1 | B4:1 A4:.5 G4:1.5 R:1 | F#4:1 A4:.5 D5:1.5 E5:1 | C#5:3 R:1 |
      D5:1 C#5:.5 B4:1.5 F#4:1 | G4:1 A4:.5 B4:1.5 R:1 | A4:.5 B4 A4 G4 F#4:1 E4 | D4:3 R:1 |
      B4:.5 B4 R B4 D5:1 B4 | A4:.5 A4 R A4 D5:1 A4 | G4:.5 G4 R G4 B4:1 G4 | A4:1 B4 C#5:2 |
      F#4:1 A4:.5 D5:1.5 A4:1 | B4:1 A4:.5 G4:1.5 R:1 | A4:.5 B4 A4 G4 F#4:1 E4 | D4:1 A4 D5:2`,
    left: `
      D3:2 A3 | G3 D3 | D3 A3 | A3 E3 | B3 F#3 | G3 D3 | F#3 A3 | D3:4 |
      G3:2 D3 | F#3 A3 | E3 B3 | A3 E3 | D3 A3 | G3 D3 | F#3 A3 | D3:4`,
  }),
  cancion(G, 'La melodía del reloj de péndulo; en el estribillo la izquierda hace tictac.', {
    id: 'el-reloj-del-abuelo', title: 'El reloj del abuelo', composer: 'H. C. Work', level: 2,
    bpm: 96, meter: [4, 4], pickup: 1, key: 'Sol mayor', fifths: 1,
    right: `
      D4:1 | G4:1 F#4:.5 G4 A4:1 G4:.5 A4 | B4:1 C5:.75 B4:.25 E4:1 A4:.5 A4 | G4:1 G4:.5 G4 F#4:1 E4:.5 F#4 | G4:3 G4:.5 B4 |
      D5:1 B4:.75 A4:.25 G4:1 F#4:.5 G4 | A4:.5 G4 F#4 E4 D4:1 G4:.5 B4 | D5:1 B4:.75 A4:.25 G4:1 F#4:.5 G4 | A4:3 D4:.5 D4 |
      G4:1 D4:.5 D4 E4 D4 D4:1 | B3:1 D4 B3 D4:.5 D4 | G4:1 D4:.5 D4 E4 D4 D4:1 | B3:1 D4 B3 D4:.5 D4 |
      G4:1 R A4 R | B4:.333333 B4 B4 C5:.75 B4:.25 E4:1 A4:.5 A4 | G4:2 F#4 | G4:3`,
    left: `
      R:1 | G3:2 D3 | G3 C3 | D3:4 | G3:4 |
      G3:4 | D3:4 | G3:4 | D3:4 |
      ${veces(4, 'G2:1 D3 G2 D3')} |
      G2:1 R C3 R | G2:2 C3 | D3:2 D3 | [G2 D3]:3`,
  }),
  cancion(G, 'Tres notas que suben como burbujas en modo lidio, sin teclas negras.', {
    id: 'burbujas-hacia-la-luz', title: 'Burbujas hacia la luz', composer: 'Original de Tecla', level: 2,
    bpm: 104, meter: [3, 4], key: 'Fa lidio', fifths: 0,
    right: `
      A4:.5 C5 E5:2 | D5:1 B4 G4 | A4:.5 C5 E5:2 | D5:3 |
      G4:.5 B4 E5:2 | C5:1 B4 A4 | F4:.5 A4 C5:2 | B4:3 |
      A4:.5 C5 F5:2 | E5:1 D5 B4 | G4:.5 B4 E5:2 | C5:3 |
      A4:.5 C5 E5:1 D5 | B4:.5 D5 G5:2 | E5:1 C5 A4 | A4:3`,
    left: `
      [F3 C4]:3 | [G3 D4] | [F3 C4] | [G3 D4] | [E3 B3] | [A3 E4] | [F3 C4] | [G3 D4] |
      [F3 C4] | [G3 D4] | [E3 B3] | [A3 E4] | [F3 C4] | [G3 D4] | [F3 C4] | [F3 C4]`,
  }),
  cancion(G, 'Pisadas cortas en la izquierda y silencios que hay que contar.', {
    id: 'de-puntillas-por-el-tejado', title: 'De puntillas por el tejado', composer: 'Original de Tecla', level: 2,
    bpm: 104, meter: [4, 4], key: 'La menor', fifths: 0,
    right: `
      R:1 A4:.5 B4 C5:1 R | R:1 G#4:.5 A4 B4:1 R | R:1 A4:.5 B4 C5:1 E5 | F5:.5 E5 R:3 |
      R:1 D5:.5 E5 F5:1 R | R:1 C5:.5 D5 E5:1 R | R:1 A4:.5 B4 C5:1 A4 | G#4:2 R:2 |
      R:1 A4:.5 B4 C5:1 R | R:1 G#4:.5 A4 B4:1 R | R:1 A4:.5 B4 C5:1 E5 | F5:.5 E5 R:3 |
      F5:1 R D5 R | E5:1 R C5 R | B4:.5 C5 B4 A4 G#4:1 B4 | A4:1 R A4`,
    left: `
      A3:1 R E3 R | E3 R G#3 R | A3 R E3 R | R:2 G#3:1 E3 |
      D3:1 R A3 R | A3 R E3 R | F3 R C3 R | E3 R G#3 B3 |
      A3 R E3 R | E3 R G#3 R | A3 R E3 R | R:2 G#3:1 E3 |
      D3:1 R A3 R | C3 R E3 R | E3 R E3 R | A3 R A2`,
  }),
  cancion(G, 'Marcha solemne en modo frigio: el fa pegado al mi lo oscurece todo.', {
    id: 'el-castillo-de-las-cien-puertas', title: 'El castillo de las cien puertas', composer: 'Original de Tecla', level: 2,
    bpm: 80, meter: [4, 4], key: 'Mi frigio', fifths: 0,
    right: `
      E4:1.5 F4:.5 E4:1 B4 | A4:1.5 G4:.5 F4:2 | F4:1.5 G4:.5 F4:1 A4 | G4:1.5 F4:.5 E4:2 |
      E4:1.5 F4:.5 E4:1 B4 | C5:1.5 B4:.5 A4:2 | D5:1 C5 A4 F4 | E4:4 |
      G4:1 C5:2 B4:1 | B4:1 D5:2 C5:1 | C5:1.5 B4:.5 A4:1 C5 | B4:4 |
      E4:1.5 F4:.5 E4:1 B4 | C5:1.5 B4:.5 A4:1 F4 | G4:1.5 F4:.5 D4:1 F4 | E4:4`,
    left: `
      [E3 B3]:4 | [F3 C4] | [D3 A3] | [E3 B3] | [E3 B3] | [F3 C4] | [D3 A3] | [E3 B3] |
      [C3 G3] | [G3 D4] | [F3 C4] | [E3 B3] | [E3 B3] | [F3 C4] | [D3 A3] | [E3 B3]`,
  }),
  cancion(G, 'Fanfarria de victoria: arpegios que suben hasta el fa agudo.', {
    id: 'cofre-abierto', title: 'Cofre abierto', composer: 'Original de Tecla', level: 2,
    bpm: 112, meter: [4, 4], key: 'Fa mayor', fifths: -1,
    right: `
      A4:.5 C5 F5:1.5 E5:.5 C5:1 | D5:.5 F5 D5:1.5 C5:.5 Bb4:1 | G4:.5 Bb4 E5:1.5 D5:.5 C5:1 | A4:.5 Bb4 C5:2 R:1 |
      F5:1 E5:.5 D5:1.5 A4:1 | D5:1 C5:.5 Bb4:1.5 D5:1 | C5:1 Bb4:.5 G4 C5:1 E5 | F5:.5 C5 A4 C5 F5:2`,
    left: `
      [F2 C3]:3 [F2 C3]:1 | [Bb2 F3]:2 [Bb2 F3] | [C3 G3]:3 [C3 G3]:1 | [F2 C3]:2 [F2 C3] |
      [D3 A3]:3 [D3 A3]:1 | [Bb2 F3]:3 [Bb2 F3]:1 | [C3 G3]:2 [C3 G3] | [F2 C3]:2 [F2 C3]`,
  }),

  // Nivel 3
  cancion(G, 'Bajo en octavas a toda velocidad y una melodía llena de síncopas.', {
    id: 'autopista-de-neon', title: 'Autopista de neón', composer: 'Original de Tecla', level: 3,
    bpm: 128, meter: [4, 4], key: 'Mi menor', fifths: 1,
    right: `
      E5:1 B4:.5 E5:1 F#5:.5 G5:1 | G5:1 E5:.5 C5:1.5 E5:1 | D5:1 B4:.5 D5:1 E5:.5 D5:1 | F#5:1 E5:.5 D5:1.5 A4:1 |
      E5:1 B4:.5 E5:1 F#5:.5 G5:1 | A5:1 G5:.5 E5:1.5 G5:1 | F#5:.5 E5 D5 F#5 R E5 D5:1 | E5:3 R:1 |
      C5:.5 C5 R C5 E5:1 C5 | D5:.5 D5 R D5 F#5:1 D5 | G5:1 F#5:.5 E5:1.5 B4:1 | E5:3 R:1 |
      C5:.5 C5 R C5 E5:1 A5 | A5:1 G5:.5 F#5:1.5 D5:1 | D#5:1 F#5:.5 B5:1.5 A5:1 | F#5:1 D#5:.5 B4:1.5 R:1 |
      E5:1 B4:.5 E5:1 F#5:.5 G5:1 | A5:1 G5:.5 E5:1.5 G5:1 | F#5:.5 E5 D5 F#5 R E5 F#5 D5 | E5:.5 R E5 R [G4 B4 E5]:2`,
    left: `${dedos('51', acomp('octavas', 'Em | C | G | D | Em | C | D | Em | Am | D | Em | Em | Am | D | B7 | B7 | Em | C | D'))} | E2/5:.5 B2/2 E3/1 B2/2 [E2 E3]:2`,
  }),
  cancion(G, 'Suena en la caja de música de Five Nights at Freddy’s; aquí, a paso de marcha.', {
    id: 'marcha-de-los-toreadores', title: 'Marcha de los toreadores (Carmen)', composer: 'G. Bizet', level: 3,
    bpm: 108, meter: [4, 4], key: 'Fa mayor', fifths: -1,
    right: `
      C5:1 D5:.75 C5:.25 A4:1 A4 | A4:.75 G4:.25 A4:.75 Bb4:.25 A4:2 | Bb4:1 G4:.75 C5:.25 A4:2 | F4:1 D4:.75 G4:.25 C4:2 |
      G4:2 G4:.5 D5 C5 Bb4 | A4:.5 G4 A4 Bb4 A4:2 | E4:1 A4 A4 G#4:.5 B4 | E5:4 |
      R:.5 D5:.166667 E5 D5 C#5:.5 D5 G4 A4 Bb4:1 | R:.5 A4:.166667 Bb4 A4 F4:.5 D5 C5:2 | R:.5 F4:.166667 G4 F4 C4:.5 Bb4 A4:1 G4 | F4:4`,
    left: `
      ${TORO_FA} | ${TORO_FA} | C3:1 [G3 Bb3] F3 [A3 C4] | D3:1 [F3 B3] C3 [E3 G3] |
      ${TORO_DO7} | ${TORO_FA} | E3:1 [A3 C4] E3 [G#3 D4] | E3:1 [G#3 B3] E3 [G#3 B3] |
      Bb2:1 [G3 D4] Bb2 [G3 D4] | C3:1 [A3 C4] C3 [A3 C4] | C3:1 [G3 Bb3] E3 [G3 Bb3] | F3:1 C3 F2:2`,
  }),
  cancion(G, 'Seis por ocho en el agudo, como campanillas, con arpegios muy lisos.', {
    id: 'valle-de-escarcha', title: 'Valle de escarcha', composer: 'Original de Tecla', level: 3,
    bpm: 72, meter: [6, 8], key: 'La mayor', fifths: 3,
    right: `
      C#6:1 A5:.5 F#5:1.5 | E5:1 A5:.5 C#6:1.5 | D6:1 B5:.5 F#5:1.5 | G#5:1 F#5:.5 E5:1.5 |
      C#6:1 A5:.5 F#5:1.5 | E5:1 A5:.5 C#6:1 E6:.5 | D6:1 C#6:.5 B5:1 G#5:.5 | A5:3 |
      A5:.5 C#6 A5 F#5 A5 F#5 | E5:.5 G#5 E5 C#5 E5 G#5 | F#5:.5 A5 F#5 D5 F#5 A5 | C#6:1.5 E5 |
      A5:.5 C#6 A5 F#5 A5 C#6 | E6:1 C#6:.5 G#5:1.5 | F#5:.5 A5 D6 C#6 A5 F#5 | B5:1.5 E5 |
      C#6:1 A5:.5 F#5:1.5 | E5:1 A5:.5 C#6:1.5 | D6:1 B5:.5 F#5:1 B5:.5 | G#5:1 B5:.5 E6:1.5 |
      F#6:1 E6:.5 C#6:1.5 | E6:1 C#6:.5 A5:1.5 | B5:1 A5:.5 G#5:1 B5:.5 | [C#5 E5 A5]:3`,
    left: `${dedos('521', acomp('seis', 'D | A/C# | Bm | E | D | A/C# | Bm E | A | F#m | C#m | D | A | F#m | C#m | D | E | D | A/C# | Bm | E | D | A/C# | Bm E', { compas: 3 }))} | A2/5:.5 E3/2 A3/1 C#4/2:1.5`,
  }),
  cancion(G, 'El estribillo gira sobre tres notas; la izquierda alterna bajo y acorde.', {
    id: 'kalinka', title: 'Kalinka', composer: 'I. Larionov', level: 3,
    bpm: 108, meter: [2, 4], pickup: 1, key: 'Mi menor', fifths: 1,
    right: `
      B4:1 | ${KALINKA_R} | E4:2 | E5 | D5 |
      ${PINO_R} | D4:1 D4 | D4:1 D5 | ${PINO_R} | D5:1 C5 | B4:1 B4 |
      ${KALINKA_R} | E4:1 [G4 B4 E5]`,
    left: `
      R:1 | ${KALINKA_L} | ${K_MIM} | [C3 G3]:2 | [D3 A3] |
      ${PINO_L} | ${K_RE} | ${K_RE} | ${PINO_L} | ${K_RE} | [B2 F#3]:1 [B2 A3] |
      ${KALINKA_L} | [B2 G3]:1 [E2 B2 E3]`,
  }),
  cancion(G, 'Balada final: melodía cantada sobre un arpegio de corcheas sin pausa.', {
    id: 'creditos-al-amanecer', title: 'Créditos al amanecer', composer: 'Original de Tecla', level: 3,
    bpm: 76, meter: [4, 4], key: 'Si bemol mayor', fifths: -2,
    right: `
      R:1 D5:.5 Eb5 F5:1.5 D5:.5 | C5:2.5 R:.5 Bb4 C5 | D5:1.5 Bb4:.5 G4:2 | R:.5 G4 Bb4 C5 D5:1 Bb4 |
      F5:1.5 D5:.5 Bb4:1 D5 | G5:1.5 F5:.5 Eb5:1 D5 | C5:1 D5:.5 Eb5:1 C5:.5 A4:1 | Bb4:3 R:1 |
      Bb4:.5 Eb5 G5:2 F5:.5 Eb5 | F5:1.5 Eb5:.5 C5:2 | A4:.5 D5 F#5:2 G5:.5 A5 | Bb5:1.5 A5:.5 G5:1 D5 |
      G5:1.5 F5:.5 Eb5:1 Bb4 | F5:1.5 Eb5:.5 D5:2 | Eb5:1 D5:.5 C5:1 D5:.5 A4:1 |
      Bb4:1.5 Db5:.5 Gb5:2 | C5:1.5 Eb5:.5 Ab5:2 | [D5 F5 Bb5]:4`,
    left: `${credito('Bb')} | ${CREDITOS_LA} | ${credito('Gm | Eb')} | ${CREDITOS_RE} | ${credito('Eb')} | ${CREDITOS_FA} | ${credito('Bb | Eb | F | D7 | Gm | Eb')} | ${CREDITOS_RE} | ${CREDITOS_FA} | ${credito('F# | G#')} | Bb2/5:.5 F3/2 Bb3/1 D4/2 [Bb2 F3 Bb3]:2`,
  }),
  cancion(G, 'Escala árabe sobre un ritmo de tambor de dos notas.', {
    id: 'bazar-del-desierto', title: 'Bazar del desierto', composer: 'Original de Tecla', level: 3,
    bpm: 108, meter: [4, 4], key: 'Re frigio mayor', fifths: -2,
    right: `
      ${BAZAR} | D5:1 Eb5:.5 D5 C5 Bb4 A4:1 | G4:.5 A4 Bb4 C5 D5:2 |
      G5:1.5 F5:.5 Eb5:2 | Eb5:1.5 D5:.5 C5:2 | Bb4:.5 C5 D5 Eb5 D5 C5 Bb4:1 | A4:3 R:1 |
      F#5:1 G5:.5 F#5 Eb5 D5 Eb5:1 | D5:.5 C5 Bb4 A4 D5:2 | G5:1 F#5:.5 G5 A5 G5 F#5:1 | Eb5:.5 D5 F#5 Eb5 D5:2 |
      ${BAZAR} | G4:.5 Bb4 A4 G4 F#4 G4 F#4 Eb4 | D4:1 A4 D5:2`,
    left: `
      ${veces(3, tambor('D3', 'A3'))} | ${tambor('G2', 'D3')} |
      ${tambor('Eb3', 'Bb3')} | ${tambor('C3', 'G3')} | ${tambor('G2', 'D3')} | ${tambor('D3', 'A3')} |
      ${veces(2, tambor('D3', 'A3'))} | ${tambor('G2', 'D3')} | ${tambor('D3', 'A3')} |
      ${veces(2, tambor('D3', 'A3'))} | ${tambor('Eb3', 'Bb3')} | D3:.5 D3 R A3 [D2 D3]:2`,
  }),

  // Nivel 4
  cancion(G, 'Cuatro vueltas al tema de Tetris: marcha, arpegios, bajo cantante y acordes.', {
    id: 'korobeiniki-completa', title: 'Korobéiniki, versión completa', composer: 'Tradicional rusa', level: 4,
    bpm: 120, meter: [4, 4], key: 'Sol menor', fifths: -2,
    right: `
      ${KG_A(4)} | Bb4:1 G4 G4:2 | ${KG_B} |
      ${KG_A(5)} | Bb5:1 G5 G5:2 | ${KG_B8} |
      R:.5 [F#4 C5] R [F#4 C5] R [F#4 C5] R [F#4 C5] | R:.5 [G4 Bb4] R [G4 Bb4] R [G4 Bb4] R [G4 Bb4] | R:.5 [F#4 C5] R [F#4 C5] R [F#4 C5] R [F#4 C5] | R:.5 [G4 Bb4] R [G4 Bb4] G4 A4 Bb4 B4 |
      ${KG_B3} | [G4 Bb4]:1 [D4 G4] [D4 G4]:2 | ${KG_B3} | [G4 Bb4]:1 [D4 G4] [G4 Bb4 D5 G5]:2`,
    left: `
      ${KG_RE} | ${KG_SOL} | ${KG_RE} | ${KG_SOL} | ${KG_DO} | ${KG_SOL} | ${KG_RE} | ${KG_SOL} |
      ${KR_RE} | ${KR_SOL} | ${KR_RE} | ${KR_SOL} | ${KR_DO} | ${KR_SOL} | ${KR_RE} | ${KR_SOL} |
      ${baja(KG_A(4))} | Bb3:1 G3 G3:2 |
      ${KG_DO} | ${KG_SOL} | ${KG_RE} | ${KG_SOL} |
      ${golpe('C2 C3', 'G3 Eb4')} | ${golpe('G2 D3', 'G3 Bb3')} | ${golpe('D2 D3', 'F#3 C4')} | G2:1 D3 [G2 D3 G3]:2`,
  }),
  cancion(G, 'Notas cortísimas y un bajo que se escurre: sonaba en Tetris de NES.', {
    id: 'danza-del-hada-de-azucar', title: 'Danza del hada de azúcar (tema)', composer: 'P. I. Chaikovski', level: 4,
    bpm: 60, meter: [2, 4], key: 'Mi menor', fifths: 1,
    right: `
      ${HADA_INTRO} | ${HADA_INTRO} | ${HADA_1} |
      R:.5 G4:.25 E4 G4:.5 F#4 | C5:.5 B4 G5:.25 G5 G5:.5 | F#5:.25 F#5 F#5:.5 E5:.25 E5 E5:.5 | D#5:.25 F#5 E5 F#5 D#5:.5 R |
      ${HADA_1} |
      R:.5 E5:.25 C#5 E5:.5 D#5 | R:.5 D5:.25 B4 D5:.5 C#5 | R:.5 C5:.25 A4 C5:.5 B4 | R:.5 B4:.125 D#5 F#5 B5 E5:1`,
    left: `
      ${veces(4, '[E2 E3]:.5 R [E2 E3] R')} | E3:.5 ${HADA_L} E3:.125 D3 C3 B2 |
      A#2:.5 [E3 C4] A2 [D#3 C4] | G2:.5 [E3 B3] F#2 [E3 A#3 C#4] | F#3:.5 [G#3 D4] F#3 [A#3 C#4] | [B2 F#3 B3]:.5 [C3 F#3 A#3] [B2 F#3 B3] B2:.125 A2 G2 F#2 |
      E2:.5 ${HADA_L} G3:.125 F#3 E3 D3 |
      C#3:.5 [F#3 A#3]:1 F#3:.125 E3 D#3 C#3 | B2:.5 [E3 G#3]:1 E3:.125 D3 C#3 B2 | A2:.5 [D3 F#3]:1 D3:.125 C3 B2 A2 | G2:.5 [B2 A3] [E2 E3]:1`,
  }),
  cancion(G, 'Jefe final: bajo en octavas que acecha y ráfagas de arpegios de ocho bits.', {
    id: 'el-ultimo-guardian', title: 'El último guardián', composer: 'Original de Tecla', level: 4,
    bpm: 132, meter: [4, 4], key: 'Do menor', fifths: -3,
    right: `
      R:4 | R:3 [Eb4 F#4 C5]:.5 R |
      C5:1.5 B4:.5 C5:1 Eb5 | D5:.5 C5 G4:2 R:1 | C5:1.5 Bb4:.5 Ab4:1 C5 | B4:.5 C5 D5:2 G4:.5 B4 |
      C5:1.5 D5:.5 Eb5:1 G5 | F#5:.5 G5 C5:2 R:1 | Ab5:1 G5:.5 F5 Eb5:1 D5 | G5:.5 F5 D5 B4 G4:2 |
      ${sube8('C5 Eb5 Ab5 Eb5')} C6:1 Ab5 | ${sube8('D5 F5 Bb5 F5')} D6:1 Bb5 | Eb6:1.5 D6:.5 C6:1 G5 | ${sube8('Eb5 G5 C6 G5')} F#5:1 G5 |
      ${sube8('C5 Eb5 Ab5 Eb5')} C6:1 Eb6 | ${sube8('D5 F5 Bb5 F5')} D6:1 F6 | D6:1.5 C6:.5 B5:1 G5 | F5:.5 D5 B4 G4 F5 D5 B4 G4 |
      [Eb4 G4 C5]:1.5 B4:.5 [Eb4 G4 C5]:1 [G4 Eb5] | D5:.5 C5 [Eb4 G4]:2 R:1 | [F4 Ab4 C5]:1.5 Bb4:.5 [F4 Ab4]:1 [Ab4 C5] | [F4 B4]:.5 C5 [F4 B4 D5]:2 G4:.5 B4 |
      C5:1.5 D5:.5 Eb5:1 G5 | [F4 Ab4 Db5]:2 [F4 G4 B4] | C5:.5 G4 Eb4 G4 [Eb4 G4 C5]:2`,
    left: `
      ${ACECHO} | ${ACECHO} |
      ${ACECHO} | ${ACECHO} | ${octavas('Ab', 2)} | ${J_SOL} | ${ACECHO} | ${ACECHO} | ${octavas('F', 2)} | ${J_SOL} |
      ${octavas('Ab', 2)} | ${octavas('Bb', 2)} | ${ACECHO} | ${ACECHO} | ${octavas('Ab', 2)} | ${octavas('Bb', 2)} | ${J_SOL} | ${J_SOL} |
      ${ACECHO} | ${ACECHO} | ${octavas('F', 2)} | ${J_SOL} |
      ${ACECHO} | Db2:.5 Db3 Db2 Db3 G2 G3 G2 B2 | C3:.5 G2 Eb2 G2 [C2 C3]:2`,
  }),
  cancion(G, 'Las dos manos a la octava, como un órgano, y tresillos que caen en cascada.', {
    id: 'toccata-en-re-menor', title: 'Toccata en re menor, BWV 565 (comienzo)', composer: 'J. S. Bach', level: 4,
    bpm: 56, meter: [4, 4], key: 'Re menor', fifths: -1,
    right: `
      ${TOC_1} | A4:1.5 E4:.25 F4 C#4:.5 D4:1.5 | ${baja(baja(TOC_1))} |
      R:2 [Bb3 C#4 E4]:2~ | [Bb3 C#4 E4]:1 [A3 D4]:2.75 C#4:.25 |
      ${TOC_CUERPO('351')} R:1 [C#4 E4 G4 Bb4]:1~ |
      [C#4 E4 G4 Bb4]:1 R:.125 A4 G4 F4 E4 D4 C#4 B3 C#4:.25 A3 C#4 E4:.125 G4 F4:.75 E4:.25 | [D4 F4]:4`,
    left: `
      ${baja(TOC_1)} | A3:1.5 E3:.25 F3 C#3:.5 D3:1.5 | ${baja(baja(baja(TOC_1)))} |
      D2:1 [C#3 E3 G3]:3~ | [C#3 E3 G3]:1 G3:.25 E3 [D3 F#3]:2.25 C#3:.25 |
      ${baja(TOC_CUERPO('315'))} D2:1 [C#3 E3 G3 Bb3]:1~ |
      [C#3 E3 G3 Bb3]:1 D2:3 | [D2 D3]:4`,
  }),

  // Nivel 5
  cancion(G, 'Escalas cromáticas sin respirar: empieza despacio, nota a nota.', {
    id: 'el-vuelo-del-moscardon', title: 'El vuelo del moscardón (abreviado)', composer: 'N. Rimski-Kórsakov', level: 5,
    bpm: 100, meter: [2, 4], key: 'La menor', fifths: 0,
    right: `
      ${zum('E6 D#6 D6 C#6 D6 C#6 C6 B5')} | ${zum('C6 B5 A#5 A5 G#5 G5 F#5 F5')} | ${zum('E5 D#5 D5 C#5 D5 C#5 C5 B4')} | ${zum('C5 B4 A#4 A4 G#4 G4 F#4 F4')} | E4:.5 R:1.5 |
      ${M_BAJA(5)} | ${M_SUBE(5)} | ${M_BAJA(5)} | ${M_SUBE(5)} | ${zum('E5 D#5 D5 C#5 D5 C#5 C5 B4')} | ${zum('C5 C#5 D5 D#5 E5 F#5 G5 G#5')} |
      ${M_REM_1} | ${M_REM_2} | ${zum('A5 G#5 G5 F#5 G5 F#5 F5 E5')} | ${zum('F5 F#5 G5 G#5 A5 A#5 A5 G#5')} | ${M_REM_2} | ${zum('A5 B5 C6 D6 E6 F6 E6 D#6')} |
      ${M_BAJA(6)} | ${M_SUBE(6)} | ${M_ESPERA('E6', 4)} | ${zum('E5 F5 E5 D#5 E5 F5 E5 D#5')} |
      ${M_ESPERA('E5', 5)} | ${zum('E6 F6 E6 D#6 E6 F#6 G6 G#6')} |
      ${zum('A6 G#6 G6 F#6 G6 F#6 F6 E6')} | ${zum('F6 E6 D#6 D6 C#6 C6 B5 A#5')} | ${zum('A5 G#5 G5 F#5 G5 F#5 F5 E5')} | ${zum('F5 E5 D#5 D5 C#5 C5 B4 A#4')} |
      ${zum('A4 A#4 A4 G#4 A4 B4 C5 D5')} | ${zum('E5 F5 E5 D#5 E5 F#5 G5 G#5')} | A5:.5 R ${zum('E4 F4 F#4 G4')} |
      ${zum('G#4 A4 A#4 B4 C5 C#5 D5 D#5')} | ${zum('E5 F5 F#5 G5 G#5 A5 A#5 B5')} | ${zum('C6 C#6 D6 D#6 E6 F#6 G6 G#6')} | A6:.5 R:1.5 | A5:.5 R:1.5 | A4:1`,
    left: `
      [E3 G#3 D4]:2 | R:2 | [E3 G#3 D4]:2 | R:2 | ${M_LAM} |
      ${veces(4, M_LAM)} | A2:.5 [E3 C4] G#2 [E3 D4] | A2:.5 [E3 C4] A2 [G3 C#4] |
      ${veces(2, M_REM)} | D3:.5 [A3 F4] C#3 [A3 G4] | ${veces(2, M_REM)} | A2:.5 [E3 C4] E3 [G#3 D4] |
      ${veces(2, M_LAM)} | ${M_MI7} | ${M_LAM} | ${M_MI7} | ${M_LAM} |
      ${M_MI7} | ${M_LAM} | ${M_MI7} | ${M_LAM} |
      ${M_LAM} | ${M_REM} | ${M_LAM} | D3:.5 [F3 A3] E3 [G#3 D4] |
      ${veces(2, M_LAM)} | [A2 E3]:.5 R:1.5 |
      [E2 B2 E3]:2 | [E3 G#3 D4]:2 | [E3 G#3 D4]:1 R | [A2 E3 A3]:.5 R:1.5 | [A2 E3 A3]:.5 R:1.5 | [A1 A2]:1`,
  }),
];
