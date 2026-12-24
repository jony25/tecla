import type { Song } from '../types.ts';
import { acomp, cancion } from './kit.ts';
import { veces } from './voces.ts';

/* Shchedryk: cuatro notas que dan vueltas */
const CAMPANA = 'C5:1 B4:.5 C5 A4:1';
const CAMPANA_ALTA = 'E5:1 D5:.5 E5 C5:1';
const CAMPANA_SUBE = 'E4:.5 F#4 G#4 A4 B4 C5 | D5:.5 E5 D5:1 C5';

/* Skye Boat Song */
const SKYE = 'D4:.75 E4:.25 D4:.5 G4:1 G4:.5 | A4:.75 B4:.25 A4:.5 D5:1.5 | B4:.75 A4:.25 B4:.5 E4:1 E4:.5';
const SKYE_B = 'B4:.5 G4 B4 B4:1.5 | A4:.5 E4 A4 A4:1.5 | G4:.5 E4 G4 G4:1 G4:.5';

/* Drunken Sailor */
const MARINERO_FIN = 'A4:1 B4 C5 D5 | C5:1 A4 G4 E4 | D4:2 D4';

/* Brindis de La traviata */
const BRINDIS = 'E5:3~ | E5:1 G4 E5 | E5 G4 E5 | E5 D#5 E5 | G5:3~ | G5:1 F5 E5 | D5:1 D5:.5 C#5 D5 E5 | D5:1 D5:.5 C#5 D5 E5';
const BR_DO = 'C3:1 [E3 G3] [E3 G3]', BR_SOL = 'B2:1 [F3 G3] [F3 G3]';
const BRINDIS_IZQ = `${veces(6, BR_DO)} | ${veces(2, BR_SOL)}`;

/* Habanera: tresillos y bajada cromática, en la octava que toque */
const T = ':.333333', S = ':.166667';
const habanera = (a: number, b: number) => ({
  baja: `C${b}${T} C${b} C${b} B${a}:.5 Bb${a} | A${a}:.5 A${a}:.25 A${a} G#${a}:.5 G${a}`,
  uno: `F${a}${S} G${a} F${a} E${a}:.25 F${a} G${a}:.5 F${a}`,
  dos: `E${a}${S} F${a} E${a} D${a}:.25 E${a} F${a}:.5 E${a}`,
  llama: `D${b}:.5 C#${b}`,
});
const H1 = habanera(4, 5), H2 = habanera(5, 6);
const HAB_RE = 'D3:.5 R:.25 A3 F3:.5 A3', HAB_LA = 'C#3:.5 R:.25 A3 E3:.5 A3';
const HAB_IZQ = `${HAB_RE} | ${HAB_RE} | ${HAB_RE} | ${HAB_LA} | ${HAB_RE} | ${HAB_RE} | ${HAB_LA}`;

/* Cabalgata de las valquirias */
const galopa = (grave: string, medio: string, alta: string, fin: string) => `${medio}:.75 ${grave}:.25 ${medio}:.5 ${alta}:1.5 ${fin}`;
const jinete = (r: string, q: string, o: string) => `${r}:1.5 ${o}:.75 ${q}:.25 ${o}:.5 ${o}:.75 ${q}:.25 ${o}:.5`;
const VAL_MI = jinete('E2', 'B2', 'E3'), VAL_SOL = jinete('G2', 'D3', 'G3'), VAL_SI = jinete('B2', 'F#3', 'B3');

/* Guillermo Tell */
const tell = (o: number) => {
  const g = `G${o}`, G = `${g}:.5 ${g}:.25 ${g} ${g}:.5 ${g}:.25 ${g}`, [c, d, e] = ['C', 'D', 'E'].map((x) => x + (o + 1));
  return `${G} | ${c}:.5 ${d} ${e} ${g}:.25 ${g} | ${g}:.5 ${g}:.25 ${g} ${c}:.5 ${e}:.25 ${e} | ${d}:.5 B${o} ${g} ${g}:.25 ${g} |
    ${G} | ${c}:.5 ${d} ${e} ${c}:.25 ${e} | G${o + 1}:1.25 F${o + 1}:.25 ${e} ${d}`;
};
const TELL_DO = 'C3:.5 [E3 G3] C3 [E3 G3]', TELL_SOL = 'B2:.5 [F3 G3] B2 [F3 G3]';
const TELL_IZQ = `${veces(3, TELL_DO)} | ${TELL_SOL} | ${veces(2, TELL_DO)} | ${TELL_SOL}`;

/* Originales: patrones de la izquierda */
const galope = (r: string, q: string, o: string) => veces(2, `${r}:.5 ${q}:.25 ${q} ${o}:.5 ${q}`).replace(' | ', ' ');
const GAL = { em: galope('E2', 'B2', 'E3'), d: galope('D2', 'A2', 'D3'), c: galope('C2', 'G2', 'C3'), g: galope('G2', 'D3', 'G3'), am: galope('A2', 'E3', 'A3'), b: galope('B1', 'F#2', 'B2') };
const CAJA = { am: 'A3:1 [C4 E4]:2', dm: 'A3:1 [D4 F4]:2', f: 'A3:1 [C4 F4]:2', mi: 'G#3:1 [B3 E4]:2' };
const corre = (...n: string[]) => n.map((x) => `${x}:.5`).join(' ');
const HUIDA = {
  am: corre('A2', 'A3', 'E3', 'A2', 'G3', 'E3', 'D3', 'E3'), dm: corre('D2', 'D3', 'A2', 'D2', 'C3', 'A2', 'G2', 'A2'),
  e: corre('E2', 'E3', 'B2', 'E2', 'D3', 'B2', 'G#2', 'B2'), f: corre('F2', 'F3', 'C3', 'F2', 'A2', 'C3', 'F3', 'C3'), g: corre('G2', 'G3', 'D3', 'G2', 'B2', 'D3', 'F3', 'D3'),
};
/** Medio compás de arpegio en semicorcheas: cinco notas, subir y bajar. */
const ola = (s: string) => { const [a, b, c, d, e] = s.split(' '); return [a, b, c, d, e, d, c, b].map((x) => `${x}:.25`).join(' '); };
const OLA = {
  mib: ola('Eb2 Bb2 Eb3 F3 G3'), sibRe: ola('D2 Bb2 D3 F3 Bb3'), dom: ola('C2 G2 C3 D3 Eb3'), lab: ola('Ab2 Eb3 Ab3 Bb3 C4'), sib: ola('Bb1 F2 Bb2 C3 D3'),
  solm: ola('G2 D3 G3 A3 Bb3'), mibSib: ola('Bb1 G2 Bb2 Eb3 G3'), labm: ola('Ab2 Eb3 Ab3 Bb3 B3'),
};
const dos = (a: string, b = a) => `${a} ${b}`;

/** Cine y series, y canciones de mar: música libre que todo el mundo conoce de la pantalla y piezas originales de Tecla. */
export const cine: Song[] = [
  // Nivel 1
  cancion('Cine', 'El canto medieval que abre El resplandor: seis notas, oscuro y sin prisa.', {
    id: 'dies-irae', title: 'Dies irae', composer: 'Canto gregoriano', level: 1,
    bpm: 80, meter: [4, 4], key: 'Re dórico', fifths: 0,
    right: veces(2, `
      F4:1 E4 F4 D4 | E4:1 C4 D4:2 | F4:1 F4:.5 G4 F4 E4 D4 C4 | E4:.5 F4 E4:1 D4:2 |
      A3:1 C4:.5 D4 D4:1 D4:.5 C4 | E4:.5 F4 E4:1 D4:2`),
    left: `${veces(6, 'R:4')} | D3:4 | A2 | D3 | A2 | D3 | D3`,
  }),
  cancion('Cine', 'De puntillas: notas sueltas, silencios contados y un sol sostenido.', {
    id: 'pasos-en-el-pasillo', title: 'Pasos en el pasillo', composer: 'Original de Tecla', level: 1,
    bpm: 96, meter: [4, 4], key: 'La menor', fifths: 0,
    right: `
      E4:1 R F4 R | E4:.5 F4 E4:1 R:2 | E4:1 R A4 R | G#4:.5 A4 G#4:1 R:2 |
      A4:1 R B4 R | C5:.5 B4 A4:1 R:2 | A4:.5 G#4 A4 G#4 F4:1 F4 | E4:3 R:1 |
      E4:1 R F4 R | E4:.5 F4 E4:1 R:2 | E4:.5 F4 G#4 A4 B4:1 G#4 | A4:4`,
    left: `R:4 | R | R | E3 | R | R | D3 | E3 | R | R | E3 | A3`,
  }),
  cancion('Cine', 'La de las bodas de película: puntillos y saltos desde el pulgar.', {
    id: 'marcha-nupcial', title: 'Marcha nupcial (Lohengrin)', composer: 'R. Wagner', level: 1,
    bpm: 76, meter: [4, 4], key: 'Fa mayor', fifths: -1,
    right: `
      C4:1 F4:.75 F4:.25 F4:2 | C4:1 G4:.75 E4:.25 F4:2 | C4:1 F4:.75 Bb4:.25 Bb4:1 A4:.75 G4:.25 | F4:1 E4:.75 F4:.25 G4:2 |
      C4:1 F4:.75 F4:.25 F4:2 | C4:1 G4:.75 E4:.25 F4:2 | C4:1 F4:.75 A4:.25 C5:1 A4:.75 F4:.25 | D4:1 G4:.75 A4:.25 F4:2`,
  }),
  cancion('Cine', 'Un silbido de jinete solitario que sube a do y vuelve siempre a re.', {
    id: 'polvo-en-el-camino', title: 'Polvo en el camino', composer: 'Original de Tecla', level: 1,
    bpm: 92, meter: [4, 4], key: 'Re menor', fifths: -1,
    right: `
      D4:1 F4:.5 G4 A4:2 | G4:1 F4:.5 G4 D4:2 | D4:1 F4:.5 G4 A4:1 C5 | A4:4 |
      C5:1 A4:.5 G4 F4:2 | G4:1 F4:.5 D4 C4:2 | D4:1 F4 G4 E4 | D4:3 R:1 |
      C5:1 A4:.5 C5 A4:2 | G4:1 F4:.5 G4 A4:2 | G4:.5 F4 D4:1 E4 C4 | D4:4`,
  }),

  // Nivel 2
  cancion('Cine', 'La despedida de Nochevieja: puntillos sobre quintas en la izquierda.', {
    id: 'auld-lang-syne', title: 'Auld Lang Syne', composer: 'Tradicional escocesa', level: 2,
    bpm: 88, meter: [4, 4], pickup: 1, key: 'Fa mayor', fifths: -1,
    right: `
      C4:1 | F4:1.5 F4:.5 F4:1 A4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 F4:.5 A4:1 C5 | D5:3 D5:1 |
      C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 D4:.5 D4:1 C4 | F4:3 D5:1 |
      C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 D5 | C5:1.5 A4:.5 A4:1 C5 | D5:3 D5:1 |
      C5:1.5 A4:.5 A4:1 F4 | G4:1.5 F4:.5 G4:1 A4 | F4:1.5 D4:.5 D4:1 C4 | F4:3`,
    left: acomp('quinta', 'F | C | F | Bb | F | C | Bb C | F | F | C | F | Bb | F | C | Bb C', { grave: 'F2', antes: 1, final: '[F2 C3]:3' }),
  }),
  cancion('Cine', 'Susto en tres por cuatro: las dos manos arriba, como una cajita vieja.', {
    id: 'caja-de-musica-rota', title: 'Caja de música rota', composer: 'Original de Tecla', level: 2,
    bpm: 126, meter: [3, 4], key: 'La menor', fifths: 0,
    right: `
      E5:1 A5 G#5 | A5:2 E5:1 | F5:1 E5 D5 | E5:3 |
      E5:1 A5 G#5 | A5:1 B5 C6 | B5:1 A5 G#5 | A5:3 |
      C6:2 A5:1 | B5:2 G#5:1 | A5:1 F5 D5 | E5:3 |
      E5:1 A5 G#5 | A5:2 F5:1 | E5:1 D#5 E5 | G#5:2 R:1 |
      E5:1 A5 R | E5:1 R G#5 | A5:3`,
    left: `
      ${CAJA.am} | ${CAJA.am} | ${CAJA.dm} | ${CAJA.mi} | ${CAJA.am} | ${CAJA.f} | ${CAJA.mi} | ${CAJA.am} |
      ${CAJA.f} | ${CAJA.mi} | ${CAJA.dm} | ${CAJA.mi} | ${CAJA.am} | ${CAJA.dm} | ${CAJA.mi} | G#3:1 [B3 E4] R |
      A3:1 R:2 | G#3:1 R:2 | [A3 E4]:3`,
  }),
  cancion('Cine', 'La melodía de Outlander: seis por ocho que se mece como una barca.', {
    id: 'skye-boat-song', title: 'Skye Boat Song', composer: 'Tradicional escocesa', level: 2,
    bpm: 96, meter: [6, 8], key: 'Sol mayor', fifths: 1,
    right: `
      ${SKYE} | D4:3 | ${SKYE} | G4:3 |
      ${SKYE_B} | E4:3 | ${SKYE_B} | E4:1.5 D4 |
      ${SKYE} | D4:3 | ${SKYE} | G4:3`,
    left: acomp('quinta', `G | D | G C | D | G | D | G C | G |
      Em | Am | C | Em | Em | Am | C | C D | G | D | G C | D | G | D | G C | G`, { compas: 3, grave: 'G2' }),
  }),
  cancion('Cine', 'El villancico de Solo en casa: cuatro notas que giran como campanas.', {
    id: 'shchedryk', title: 'Shchedryk (Carol of the Bells)', composer: 'M. Leontovych', level: 2,
    bpm: 120, meter: [3, 4], key: 'La menor', fifths: 0,
    right: `
      ${veces(12, CAMPANA)} | ${veces(4, CAMPANA_ALTA)} |
      A5:1 A5:.5 A5 G5 F5 | E5:1 E5:.5 E5 D5 C5 | D5:1 D5:.5 D5 E5 D5 | A4:1 A4:.5 A4 A4:1 |
      ${CAMPANA_SUBE} | ${CAMPANA_SUBE} | ${veces(4, CAMPANA)} | A4:3`,
    left: `
      ${veces(4, 'R:3')} | A3:3 | G3 | F3 | E3 | [F3 A3] | [C3 G3] | [D3 F3] | [A2 E3] |
      [F3 D4] | [A3 E4] | [D4 F4] | [A3 E4] | ${veces(4, '[A2 E3]:3')} |
      ${veces(4, 'E3:3')} | G3 | F3 | E3 | D3 | [A2 E3]`,
  }),
  cancion('Cine', 'Tema de amor lento: deja sonar las notas largas y no corras las corcheas.', {
    id: 'nos-vemos-en-el-anden', title: 'Nos vemos en el andén', composer: 'Original de Tecla', level: 2,
    bpm: 76, meter: [4, 4], key: 'Sol mayor', fifths: 1,
    right: `
      B4:1.5 A4:.5 G4:1 D4 | E4:3 D4:.5 E4 | G4:1.5 A4:.5 B4:1 G4 | A4:3 R:1 |
      B4:1.5 C5:.5 D5:1 B4 | C5:2 B4:1 A4 | G4:1.5 A4:.5 B4:1 A4 | G4:4 |
      E4:.5 G4 C5:2 B4:1 | B4:1 A4:.5 G4 A4:2 | D4:.5 G4 B4:2 A4:1 | A4:1 G4:.5 F#4 G4:2 |
      E4:.5 G4 C5:1.5 B4:.5 A4:1 | B4:1.5 A4:.5 G4:1 D4 | E4:1 G4 B4 A4 | G4:4`,
    left: acomp('quinta', 'G | C | Em | D | G | C Am | Em D | G | C | D | G | Em | Am | G | C D | G', { grave: 'G2' }),
  }),
  cancion('Popular', 'Canto de marineros con notas repetidas y un la que baja y sube.', {
    id: 'drunken-sailor', title: 'Drunken Sailor', composer: 'Tradicional', level: 2,
    bpm: 120, meter: [4, 4], key: 'Re dórico', fifths: 0,
    right: `
      A4:1 A4:.5 A4 A4:1 A4:.5 A4 | A4:1 D4 F4 A4 | G4:1 G4:.5 G4 G4:1 G4:.5 G4 | G4:1 C4 E4 G4 |
      A4:1 A4:.5 A4 A4:1 A4:.5 A4 | ${MARINERO_FIN} |
      A4:2 A4:1.5 A4:.5 | A4:1 D4 F4 A4 | G4:2 G4:1.5 G4:.5 | G4:1 C4 E4 G4 |
      A4:2 A4:1.5 A4:.5 | ${MARINERO_FIN}`,
    left: `D3:4 | D3 | C3 | C3 | D3 | G3:2 D3 | A3 A2 | D3:4 |
      ${acomp('quintas', 'Dm | Dm | C | C | Dm | G Dm | Am', { grave: 'G2' })} | [D3 A3]:4`,
  }),
  cancion('Cine', 'Tres notas iguales y un giro: ópera en tres por cuatro para tararear.', {
    id: 'la-donna-e-mobile', title: 'La donna è mobile', composer: 'G. Verdi', level: 2,
    bpm: 132, meter: [3, 4], key: 'Fa mayor', fifths: -1,
    right: `
      A4:1 A4 A4 | C5:.75 Bb4:.25 G4:2 | G4:1 G4 G4 | Bb4:.75 A4:.25 F4:2 |
      A4:1 G4 F4 | F4:.75 E4:.25 E4:2 | G4:1 F4 D4 | D4:.75 C4:.25 C4:2 |
      G4:.75 A4:.25 G4:1 G4 | C5:1 G4:2 | A4:.75 Bb4:.25 A4:1 A4 | D5:1 A4:2 |
      C5:.75 D5:.25 C5:1 C5 | D5:2 C5:1 | Bb4:1 A4 G4 | F4:2 C4:.75 C5:.25 |
      C5:2 C4:.75 C5:.25 | C5:2 C4:.75 C5:.25 | Bb4:1 A4 G4 | F4:3`,
    left: `
      [F3 A3]:3 | [E3 Bb3] | [E3 Bb3] | [F3 A3] | [F3 A3] | [E3 Bb3] | [E3 Bb3] | [E3 G3] |
      [F3 B3] | [E3 G3] | [E3 C#4] | [F3 A3] | [E3 Bb3] | [F3 A3] | [E3 Bb3] | [F3 A3] |
      [E3 Bb3] | [F3 A3] | [E3 Bb3] | [F3 A3]`,
  }),
  cancion('Cine', 'Cuento con hadas: el si natural en fa mayor pone la magia.', {
    id: 'el-bosque-encendido', title: 'El bosque encendido', composer: 'Original de Tecla', level: 2,
    bpm: 120, meter: [3, 4], key: 'Fa mayor', fifths: -1,
    right: `
      C4:1 F4 A4 | C5:2 A4:1 | B4:2 G4:1 | A4:3 | C4:1 F4 A4 | D5:2 C5:1 | Bb4:1 A4 G4 | G4:3 |
      C4:1 F4 A4 | C5:2 A4:1 | B4:2 G4:1 | C5:3 | D5:2 C5:1 | A4:1 F4 D4 | G4:2 E4:1 | F4:3`,
    left: acomp('quinta', 'F | F | G | F | F | Bb | Gm | C | F | F | G | C | Bb | Dm | C | F', { compas: 3, grave: 'F2' }),
  }),

  // Nivel 3
  cancion('Cine', 'Vals de copas en alto: bajo y dos acordes bajo una melodía que salta.', {
    id: 'brindis-la-traviata', title: 'Brindis de La traviata', composer: 'G. Verdi', level: 3,
    bpm: 160, meter: [3, 4], pickup: 1, key: 'Do mayor', fifths: 0,
    right: `
      G4:1 | ${BRINDIS} | D5:2 C5:1 | G4:2 G4:1 |
      ${BRINDIS} | C5:3~ | C5:2 C5:1 |
      F5:2 F5:1 | F5:1 F5:.5 E5 F5 G5 | F5:2 E5:1 | E5:2 G4:1 | D5:2 D5:1 | D5:1 D5:.5 C#5 D5 E5 | D5:2 C5:1 | C5:2 G4:1 |
      ${BRINDIS} | C5:3~ | C5:2`,
    left: `
      R:1 | ${BRINDIS_IZQ} | ${veces(2, BR_DO)} | ${BRINDIS_IZQ} | ${veces(2, BR_DO)} |
      ${veces(2, `${veces(2, BR_SOL)} | ${veces(2, BR_DO)}`)} | ${BRINDIS_IZQ} | ${BR_DO} | C3:1 [E3 G3]`,
  }),
  cancion('Cine', 'Película del oeste: la izquierda galopa y la derecha llega como un silbido.', {
    id: 'duelo-a-la-hora-de-la-siesta', title: 'Duelo a la hora de la siesta', composer: 'Original de Tecla', level: 3,
    bpm: 92, meter: [4, 4], key: 'Mi menor', fifths: 1,
    right: `
      R:4 | R:3 E4:.5 G4 |
      B4:2.5 A4:.5 B4:.5 G4 | A4:.75 G4:.25 F#4:1 D4:1 E4:.5 G4 | B4:2 D5:.5 C5 B4 D5 | E5:3 R:1 |
      E5:.5 D5 B4:1 G4:.5 A4 B4:1 | A4:1.5 B4:.5 C5 B4 A4:1 | B4:.75 C5:.25 B4:.5 A4 F#4:1 D#4 | E4:3 R:1 |
      G5:1.5 F#5:.5 D5:1 B4 | A4:.5 D5:1.5 F#5:.5 E5 D5:1 | C5:1.5 B4:.5 A4:1 E5 | B4:3 R:1 |
      G5:1.5 F#5:.5 E5:1 C5 | D5:1 B4:.5 D5 G4:2 | F#4:.5 G4 A4 B4 C5 B4 A4 D#5 | E5:4`,
    left: [GAL.em, GAL.em, GAL.em, GAL.d, GAL.em, GAL.c, GAL.g, GAL.am, GAL.b, GAL.em, GAL.g, GAL.d, GAL.am, GAL.em, GAL.c, GAL.g, GAL.b, 'E2:.5 B2:.25 B2 E3:.5 B2 [E2 B2]:2'].join(' | '),
  }),
  cancion('Cine', 'Bajada de semitono en semitono sobre un bajo de habanera que no para.', {
    id: 'habanera-de-carmen', title: 'Habanera de Carmen', composer: 'G. Bizet', level: 3,
    bpm: 63, meter: [2, 4], key: 'Re menor', fifths: -1,
    right: `
      R:2 | R:1 ${H1.llama} | ${H1.baja} | ${H1.uno} | E4:.5 R ${H1.llama} | ${H1.baja} | ${H1.dos} |
      D4:.5 R ${H2.llama} | ${H2.baja} | ${H2.uno} | E5:.5 R ${H2.llama} | ${H2.baja} | ${H2.dos} | D5:.5 R [F4 A4 D5]:1`,
    left: `${HAB_RE} | ${HAB_RE} | ${HAB_IZQ} | ${HAB_RE} | ${HAB_IZQ} | D3:.5 R [D3 A3]:1`,
  }),
  cancion('Cine', 'Detective de madrugada: bajo que camina y corcheas con balanceo de jazz.', {
    id: 'gabardina-y-lluvia', title: 'Gabardina y lluvia', composer: 'Original de Tecla', level: 3,
    bpm: 92, meter: [4, 4], key: 'Do menor', fifths: -3,
    right: `
      R:1 G4:.6667 Bb4:.3333 C5:1 Bb4:.6667 G4:.3333 | Eb5:1.6667 D5:.3333 C5:1 R | R:1 Ab4:.6667 C5:.3333 D5:1 C5:.6667 Ab4:.3333 | G4:2.6667 F#4:.3333 G4:1 |
      R:1 Ab4:.6667 C5:.3333 Eb5:1 Gb5:.6667 Eb5:.3333 | D5:1 C5:.6667 Ab4:.3333 B4:1 G4 | C5:.6667 B4:.3333 C5:.6667 Eb5:.3333 D5:1 B4 | C5:3 R:1 |
      R:1 G4:.6667 Bb4:.3333 C5:1 Eb5:.6667 F5:.3333 | G5:2 F5:.6667 Eb5:.3333 C5:1 | Ab5:1 G5:.6667 F5:.3333 D5:1 C5 | Eb5:2.6667 D5:.3333 C5:1 |
      R:1 Ab4:.6667 C5:.3333 Eb5:1 Gb5 | F5:.6667 D5:.3333 B4:1 Ab4:.6667 F4:.3333 D4:1 | Eb4:.6667 F4:.3333 F#4:.6667 G4:.3333 Bb4:.6667 G4:.3333 Eb4:1 | [Eb4 G4 C5]:4`,
    left: `
      C3:1 Eb3 F3 G3 | Bb3 A3 G3 Eb3 | F2 Ab2 C3 D3 | Eb3 D3 C3 Bb2 |
      Ab2 C3 Eb3 C3 | D3 Ab2 G2 B2 | C3 Eb3 G2 G2 | C3 G2 A2 B2 |
      C3 Eb3 F3 G3 | Bb3 A3 G3 Eb3 | F2 Ab2 C3 D3 | Eb3 G3 C3 Bb2 |
      Ab2 C3 Eb3 C3 | D3 Ab2 G2 B2 | C3 Bb2 Ab2 G2 | [C2 C3]:4`,
  }),
  cancion('Cine', 'Los helicópteros de Apocalypse Now: un galope que pasa de mano a mano.', {
    id: 'cabalgata-de-las-valquirias', title: 'La cabalgata de las valquirias', composer: 'R. Wagner', level: 3,
    bpm: 112, meter: [9, 8], key: 'Mi menor', fifths: 1,
    right: `
      R:4.5 | R:4 B3:.5 |
      ${galopa('B3', 'E4', 'G4', 'E4')} | ${galopa('E4', 'G4', 'B4', 'G4')} | ${galopa('G4', 'B4', 'D5', 'D4')} | G4:.75 D4:.25 G4:.5 B4:3 |
      ${galopa('D4', 'G4', 'B4', 'G4')} | ${galopa('G4', 'B4', 'D5', 'B4')} | ${galopa('B4', 'D5', 'F#5', 'F#4')} | B4:.75 F#4:.25 B4:.5 D#5:3 |
      ${galopa('B4', 'E5', 'G5', 'E5')} | ${galopa('E5', 'G5', 'B5', 'G5')} | ${galopa('G5', 'B5', 'D6', 'D5')} | G5:.75 D5:.25 G5:.5 B5:3 |
      E5:.75 B4:.25 E5:.5 [G4 B4 E5]:3`,
    left: `
      ${veces(4, VAL_MI)} | ${veces(4, VAL_SOL)} | ${veces(2, VAL_SI)} |
      ${veces(2, VAL_MI)} | ${veces(2, VAL_SOL)} | E2:1.5 [E2 B2 E3]:3`,
  }),
  cancion('Cine', 'Aventura con capa: llamadas de trompeta sobre quintas a paso de marcha.', {
    id: 'a-lomos-del-viento', title: 'A lomos del viento', composer: 'Original de Tecla', level: 3,
    bpm: 120, meter: [4, 4], key: 'Re mayor', fifths: 2,
    right: `
      A4:.75 A4:.25 D5:2 E5:1 | F#5:1.5 E5:.5 D5:1 A4 | C5:.75 C5:.25 E5:2 D5:1 | B4:3 A4:.5 B4 |
      A4:.75 A4:.25 D5:2 E5:1 | F#5:1.5 G5:.5 A5:2 | G5:1 F#5:.5 E5 D5:1 B4 | E5:3 R:1 |
      F#5:1 D5 B4 D5 | D5:.5 E5 D5 A4 B4:2 | E5:1 C#5 A4 C#5 | F#5:3 E5:.5 F#5 |
      G5:1.5 F#5:.5 E5:1 D5 | E5:1.5 D5:.5 C5:1 G4 | A4:.75 A4:.25 D5:1 E5 C#5 | [F#4 A4 D5]:4`,
    left: acomp('negras5', 'D | D | C | G | D | Bm | G | A | Bm | G | A | D | G | C | A', { grave: 'G2', final: '[D3 A3]:4' }),
  }),
  cancion('Cine', 'El galope del Llanero Solitario: notas repetidas y rebote en la izquierda.', {
    id: 'guillermo-tell', title: 'Guillermo Tell (galope)', composer: 'G. Rossini', level: 3,
    bpm: 84, meter: [2, 4], pickup: 0.5, key: 'Do mayor', fifths: 0,
    right: `
      G4:.25 G4 | ${tell(4)} | C5:.5 E5 C5 G4:.25 G4 |
      ${tell(4)} | C5:.5 E5 C5 G5:.25 G5 |
      ${tell(5)} | C6:.5 E6 C6 G5 | C6:.5 G5 E5 G5 | [E5 G5 C6]:1 [E5 G5 C6]`,
    left: `
      R:.5 | ${veces(3, `${TELL_IZQ} | ${TELL_DO}`)} | ${TELL_DO} | [C3 G3]:1 [C3 G3]`,
  }),

  // Niveles 4 y 5
  cancion('Cine', 'Corcheas sin freno en la izquierda y golpes a contratiempo en la derecha.', {
    id: 'persecucion-por-los-tejados', title: 'Persecución por los tejados', composer: 'Original de Tecla', level: 4,
    bpm: 138, meter: [4, 4], key: 'La menor', fifths: 0,
    right: `
      R:4 | R:3 G#4:.5 B4 |
      R:.5 E5:1 E5:.5 D5 E5:1 C5:.5 | R:.5 A4 B4 C5 D5 C5 B4 G4 | R:.5 F5:1 F5:.5 E5 F5:1 D5:.5 | E5:.5 D#5 E5 B4 G#4:2 |
      R:.5 E5:1 E5:.5 D5 E5:1 C5:.5 | A5:1.5 G5:.5 F5:1 C5 | D5:.5 E5 F5 D5 B4 C5 D5 B4 | E5:.5 D5 C5 B4 G#4 B4 E5:1 |
      [A4 C5 F5]:1.5 [A4 C5 F5] [A4 C5 E5]:1 | [G4 B4 D5]:1.5 [G4 B4 D5] [B4 D5 G5]:1 | [A4 C5 E5]:1.5 [A4 C5 E5] [C5 E5 A5]:1 | A5:.5 G5 E5 D5 C5 D5 E5 G5 |
      [A4 C5 F5]:1.5 [A4 C5 F5] [C5 F5 A5]:1 | [B4 D5 G5]:1.5 [B4 D5 G5] [B4 D5 F5]:1 | [G#4 B4 E5]:1.5 [G#4 B4 E5] [B4 D5 G#5]:1 | G#5:.5 F5 E5 D5 B4 G#4 F4 E4 |
      R:.5 E5:1 E5:.5 D5 E5:1 C5:.5 | A5:1.5 G5:.5 F5:1 D5 | E5:.5 D5 C5 B4 C5 B4 A4 G#4 | A4:.5 C5 E5 G#5 [C5 E5 A5]:2`,
    left: [HUIDA.am, HUIDA.am, HUIDA.am, HUIDA.am, HUIDA.dm, HUIDA.e, HUIDA.am, HUIDA.f, HUIDA.g, HUIDA.e, HUIDA.f, HUIDA.g, HUIDA.am, HUIDA.am, HUIDA.f, HUIDA.g, HUIDA.e, HUIDA.e, HUIDA.am, HUIDA.dm, HUIDA.e, 'A2:.5 E3 A3 E3 [A2 E3]:2'].join(' | '),
  }),
  cancion('Cine', 'Ingravidez: arpegios muy graves y acordes que cambian de color sin avisar.', {
    id: 'deriva-entre-estrellas', title: 'Deriva entre estrellas', composer: 'Original de Tecla', level: 4,
    bpm: 72, meter: [4, 4], key: 'Do mayor', fifths: 0,
    right: `
      G4:3 C5:1 | B4:3 E5:1 | Eb5:3 C5:.5 Bb4 | C5:4 | G4:1 C5 D5 E5 | G5:3 F#5:.5 E5 | Eb5:2 F5:1 G5 | D5:4 |
      [A4 C5 E5]:3 D5:.5 E5 | [A4 D5 F#5]:3 E5:.5 D5 | [G4 C5 E5]:3 G5:1 | [G4 B4 D5]:4 |
      [Ab4 C5 Eb5]:3 Ab5:1 | [Bb4 Eb5 G5]:3 F5:.5 Eb5 | [A4 C5 F5]:2 [Ab4 C5 F5] | [G4 B4 D5]:3 D5:.5 E5 |
      G5:3 C6:1 | B5:3 E5:1 | Eb5:2 C5 | Ab4:2 [Ab4 C5 F5] | [G4 C5 E5]:4`,
    left: acomp('balada', 'C | Em | Ab | Fm | C | Em | Ab | G | Am | D | C | G | Ab | Eb | F Fm | G | C | Em | Ab | Fm', { grave: 'C2', final: 'C2:.5 G2 C3 E3 [C2 G2 C3]:2' }),
  }),
  cancion('Cine', 'Balada grande: olas de semicorcheas y un estribillo que acaba en octavas.', {
    id: 'creditos-finales', title: 'Créditos finales', composer: 'Original de Tecla', level: 5,
    bpm: 66, meter: [4, 4], key: 'Mi bemol mayor', fifths: -3,
    right: `
      G4:1.5 Ab4:.5 Bb4:1 Eb5 | D5:3 Bb4:.5 C5 | C5:1.5 Bb4:.5 C5:1 G4 | Ab4:3 R:1 |
      G4:1.5 Ab4:.5 Bb4:1 G5 | F5:3 Eb5:.5 D5 | Eb5:1.5 C5:.5 Ab4:1 C5 | Bb4:2 R:.5 Bb4 Eb5 G5 |
      [C5 Eb5 Ab5]:1.5 G5:.5 Ab5:1 Bb5 | [D5 F5 Bb5]:3 Ab5:.5 G5 | [Bb4 D5 G5]:1.5 F5:.5 G5:1 D5 | [C5 Eb5 G5]:2 Eb5:1 C5 |
      [Ab4 C5 Eb5]:1.5 F5:.5 G5:1 Ab5 | [Bb4 Eb5 G5]:2 [Bb4 D5 F5] | [Ab4 C5 Eb5]:2 [Ab4 B4 Eb5] | [G4 Bb4 Eb5]:3 [G4 G5]:1 |
      [Ab4 Ab5]:1.5 [G4 G5]:.5 [Ab4 Ab5]:1 [Bb4 Bb5] | [Bb4 F5 Bb5]:3 [C5 C6]:.5 [D5 D6] | [Eb5 Eb6]:1.5 [D5 D6]:.5 [C5 C6]:1 [G4 G5] | [Ab4 C5 Ab5]:2 [G4 G5]:1 [F4 F5] |
      [G4 Bb4 Eb5 G5]:2 [F4 Bb4 D5 F5] | [Ab4 C5 Eb5]:2 [Ab4 B4 Eb5] | G4:1.5 Ab4:.5 Bb4:1 Eb5 | [G4 Bb4 Eb5]:4`,
    left: [
      dos(OLA.mib), dos(OLA.sibRe), dos(OLA.dom), dos(OLA.lab), dos(OLA.mib), dos(OLA.sib), dos(OLA.lab), dos(OLA.sib),
      dos(OLA.lab), dos(OLA.sib), dos(OLA.solm), dos(OLA.dom), dos(OLA.lab), dos(OLA.mibSib, OLA.sib), dos(OLA.lab, OLA.labm), dos(OLA.mib),
      dos(OLA.lab), dos(OLA.sib), dos(OLA.dom), dos(OLA.lab), dos(OLA.mibSib, OLA.sib), dos(OLA.lab, OLA.labm), dos(OLA.mib), 'Eb2:.25 Bb2 Eb3 G3 [Eb2 Bb2 Eb3]:3',
    ].join(' | '),
  }),
];
