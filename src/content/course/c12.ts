import type { Unit } from '../types.ts';
import { chord, find, learn, tune } from './helpers.ts';

// Hasta la lección 4, donde se explica la armadura, las piezas llevan `fifths: 0`: así cada # y cada b se ve junto a su nota.
const RE_R = 'D4/1 E4/2 F#4/3 G4/4 A4/5';
const himno = tune('c12-1', 'himno', {
  title: 'Himno a la alegría, en Re', composer: 'L. van Beethoven', level: 3, bpm: 69, key: 'Re mayor', rf: RE_R,
  right: `F#4:1 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | F#4:1.5 E4:.5 E4:2 |
          F#4:1 F#4 G4 A4 | A4 G4 F#4 E4 | D4 D4 E4 F#4 | E4:1.5 D4:.5 D4:2`,
});

const villancico = { composer: 'Tradicional', level: 3, key: 'Sol mayor' } as const;
const CAMPANA_R = `G4/3:1 G4/3:.5 G4/3 G4/3:1 F#4/2:.5 G4/3 | A4/4:1.5 F#4/2:.5 D4/1:2 |
                   A4/2:1 A4/2:.5 B4/3 C5/4:1 B4/3:.5 A4/2 | B4/3:1.5 A4/2:.5 G4/1:2`;
const CAMPANA_L = 'G3/1:4 | D3/4 | D3/4 | G3/1';
const campana = tune('c12-2', 'campana', { ...villancico, title: 'Campana sobre campana, la frase', bpm: 60, right: CAMPANA_R });
const campanaDos = tune('c12-2', 'campana-dos-manos', {
  ...villancico, title: 'Campana sobre campana', bpm: 63,
  right: `${CAMPANA_R} | ${CAMPANA_R}`, left: `${CAMPANA_L} | ${CAMPANA_L}`,
});

// Los mismos dedos que en c11-7, una posición más arriba. Carrerilla de dos corcheas iguales, como allí.
const cumple = { title: 'Cumpleaños feliz, en Fa', composer: 'Mildred J. Hill', level: 3, meter: [3, 4] as [number, number], pickup: 1, key: 'Fa mayor' } as const;
const CUMPLE_R = `C4/1:.5 C4/1 | D4/2:1 C4/1 F4/4 | E4/3:2 C4/1:.5 C4/1 | D4/2:1 C4/1 G4/5 | F4/4:2 C4/1:.5 C4/1 |
                  C5/5:1 A4/4 F4/3 | E4/2 D4/1 Bb4/5:.5 Bb4/5 | A4/4:1 F4/2 G4/3 | F4/2:3`;
const cumpleR = tune('c12-3', 'cumple', { ...cumple, bpm: 80, right: CUMPLE_R });
const cumpleDos = tune('c12-3', 'cumple-dos-manos', {
  ...cumple, bpm: 76, right: CUMPLE_R,
  left: 'R:1 | F3/2:3 | C3/5 | C3/5 | F3/2 | F3/2 | D3/4 | C3/5 | F3/2',
});

const REY_R = 'G4:1 G4 G4 A4 | G4 G4 D4:2 | E4:1 D4 E4 F#4 | G4:2 G4';
const REY_L = 'G3/1:4 | G3/1:2 D3/4 | C3/5 D3/4 | G3/1:4';
const rey = { composer: 'Tradicional', level: 3, key: 'Sol mayor', fifths: 1, rf: RE_R } as const;
const reyR = tune('c12-4', 'rey', { ...rey, title: 'El buen rey Wenceslao, la frase', bpm: 69, right: REY_R });
const reyDos = tune('c12-4', 'rey-dos-manos', {
  ...rey, title: 'El buen rey Wenceslao', bpm: 72, right: `${REY_R} | ${REY_R}`, left: `${REY_L} | ${REY_L}`,
});
const hans = tune('c12-4', 'hans', {
  title: 'El pequeño Hans, en Fa', composer: 'Tradicional alemana', level: 2, bpm: 69, key: 'Fa mayor', fifths: -1,
  rf: 'F4/1 G4/2 A4/3 Bb4/4 C5/5',
  right: 'C5:1 A4 A4:2 | Bb4:1 G4 G4:2 | F4:1 G4 A4 Bb4 | C5 C5 C5:2',
});

const dosLuces = tune('c12-5', 'dos-luces', {
  title: 'Martinillo, con sol y con nubes', composer: 'Tradicional francesa', level: 3, bpm: 63, key: 'Re mayor',
  right: 'D4/1:1 E4/2 F#4/3 D4/1 | D4/1 E4/2 F4/3 D4/1 | F#4/3 G4/4 A4/5:2 | F4/3:1 G4/4 A4/5:2',
});
const M_CAMPANA = 'A4/4:.5 Bb4/5 A4/4 G4/3 F4/2:1 D4/1', M_DIN_R = 'D4/1:1 R D4/1:2', M_DIN_L = 'R:1 A3/1 R:2';
const marcha = tune('c12-5', 'marcha', {
  title: 'Martinillo, en Re menor', composer: 'Tradicional francesa', level: 3, bpm: 58, key: 'Re menor', fifths: -1,
  right: `D4/1:1 E4/2 F4/3 D4/1 | D4/1 E4/2 F4/3 D4/1 | F4/3 G4/4 A4/5:2 | F4/3:1 G4/4 A4/5:2 |
          ${M_CAMPANA} | ${M_CAMPANA} | ${M_DIN_R} | ${M_DIN_R}`,
  left: `R:4 | R:4 | R:4 | R:4 | R:4 | R:4 | ${M_DIN_L} | ${M_DIN_L}`,
});

const rusa = { composer: 'Tradicional rusa', level: 3, key: 'La menor' } as const;
const KOROB_A = `E4/5:1 B3/2:.5 C4/3 D4/4:1 C4/3:.5 B3/2 | A3/1:1 A3/1:.5 C4/3 E4/5:1 D4/4:.5 C4/3 |
                 B3/2:1.5 C4/3:.5 D4/4:1 E4/5 | C4/3:1 A3/1 A3/1:2`;
const KOROB_B = `D4/2:1.5 F4/3:.5 A4/5:1 G4/4:.5 F4/3 | E4/2:1.5 C4/1:.5 E4/3:1 D4/2:.5 C4/1 |
                 B3/2:1 B3/2:.5 C4/3 D4/4:1 E4/5 | C4/3:1 A3/1 A3/1:2`;
const korobA = tune('c12-6', 'primera-mitad', { ...rusa, title: 'Korobéiniki, primera mitad', bpm: 60, right: KOROB_A });
const korobB = tune('c12-6', 'segunda-mitad', { ...rusa, title: 'Korobéiniki, segunda mitad', bpm: 60, right: KOROB_B });
const korob = tune('c12-6', 'korobeiniki', {
  ...rusa, title: 'Korobéiniki', bpm: 66, right: `${KOROB_A} | ${KOROB_B}`,
  left: 'E3/1:4 | A2/5 | E3/1 | A2/5 | D3/2 | C3/3 | E3/1 | A2/5',
});

export const unit: Unit = {
  id: 'c12',
  title: 'Las negras tienen nombre',
  summary: 'Sostenidos y bemoles, la casa de cada canción y la diferencia entre mayor y menor.',
  lessons: [
    {
      id: 'c12-1',
      title: 'Fa sostenido',
      goal: 'Encontrar el Fa sostenido y tocar una melodía con él',
      minutes: 5,
      steps: [
        find('Hoy empezamos en el Re', 'Mano derecha, pulgar en el Re. Un dedo por tecla, y de momento todas blancas.', 'keys', 'D4/1 E4/2 F4/3 G4/4 A4/5', { hand: 'R', ok: 'Suena un poco serio, ¿verdad?' }),
        learn('Una negra con nombre', 'Justo a la derecha del Fa hay una tecla negra. Es el Fa sostenido: un Fa un poco más alto. Toca el blanco y luego el negro.', { keys: 'F4/2 F#4/3', hand: 'R', ok: 'De uno a otro, el paso más corto que hay.' }),
        find('El corazón, en la negra', 'Mete la mano un poco hacia el fondo. Así el corazón llega a la negra sin encogerse.', 'keys', 'D4/1 E4/2 F#4/3 G4/4 A4/5', { hand: 'R', ok: 'La misma subida, ahora con más luz.' }),
        find('Alrededor de la negra', 'Bajas al Re y vuelves a subir. El corazón no se separa de su tecla.', 'name', 'F#4/3 E4/2 D4/1 E4/2 F#4/3 G4/4', { hand: 'R', ok: 'El corazón encuentra la negra sin mirar.' }),
        find('¿Qué canción es?', 'Escúchala y repítela. La conoces bien, aunque empiece en otra tecla.', 'name', 'F#4/3 F#4/3 G4/4 A4/5 A4/5 G4/4', { hand: 'R', listen: true, ok: 'El «Himno a la alegría», claro.' }),
        himno.wait('El himno, desde el Re', 'Beethoven lo escribió justo a esta altura. Los dedos son los mismos de siempre.', { ok: 'Así suena en la sinfonía.' }),
        himno.tempo('El himno, con pulso', 'El signo # junto a una nota quiere decir sostenido. Aquí lo llevan todos los Fa.', { ok: 'Una negra dentro de una gran melodía.' }),
      ],
    },
    {
      id: 'c12-2',
      title: 'La tonalidad de Sol',
      goal: 'Notar cuándo una canción tiene su casa en el Sol',
      minutes: 5,
      steps: [
        find('El sostenido, de memoria', 'Pulgar en el Re y sube hasta el La. Esta vez solo tienes los nombres.', 'name', 'D4/1 E4/2 F#4/3 G4/4 A4/5', { hand: 'R', ok: 'El Fa sostenido ya tiene dueño: el corazón.' }),
        learn('La casa de una canción', 'Cada canción descansa en una nota. Es su casa, y da nombre a la tonalidad. Hoy la casa es el Sol: tócalo y déjalo sonar.', { keys: 'G4/4', hand: 'R', ok: 'Quédate con este sonido.' }),
        find('Llegar con el Fa blanco', 'Escucha y repite. Fíjate en cómo suena la llegada al Sol.', 'keys', 'A4/5 G4/4 F4/3 G4/4', { hand: 'R', listen: true, ok: 'Llega, pero con pocas ganas.' }),
        find('Llegar con el sostenido', 'La misma frase, con la negra. El corazón está muy cerca del Sol.', 'keys', 'A4/5 G4/4 F#4/3 G4/4', { hand: 'R', listen: true, ok: 'El sostenido empuja hacia casa.' }),
        campana.wait('Una campana', 'Empieza en el Sol, con el corazón. Esta vez el Fa sostenido es para el índice.', { ok: '«Campana sobre campana», la primera frase.' }),
        campanaDos.wait('Y sobre campana, dos', 'La frase, dos veces. En medio, el corazón vuelve al Sol. La izquierda alterna Sol y Re, una por compás.', { ok: 'Sale del Sol y vuelve al Sol.' }),
        campanaDos.tempo('Las campanas, con pulso', 'El primer compás se cuenta «1, 2 y 3, 4 y». Escucha cómo el último Sol cierra la puerta.', { ok: 'Ya conoces otra casa: Sol mayor.' }),
      ],
    },
    {
      id: 'c12-3',
      title: 'Si bemol y la casa de Fa',
      goal: 'Tocar Cumpleaños feliz en Fa, con su Si bemol',
      minutes: 6,
      steps: [
        find('El pulgar en el Fa', 'Lleva la derecha al Fa y sube por las blancas hasta el Do agudo.', 'keys', 'F4/1 G4/2 A4/3 B4/4 C5/5', { hand: 'R', ok: 'Algo no encaja del todo. Ahora lo arreglas.' }),
        learn('Un poco más bajo', 'Justo a la izquierda del Si hay una negra: el Si bemol. El sostenido sube y el bemol baja. Toca el Si y luego su bemol.', { keys: 'Bb4/4 B4/5', hand: 'R', play: 'B4 Bb4', ok: 'También la llaman La sostenido. Es la misma.' }),
        find('Salir de casa y volver', 'Ahora el anular va a la negra. Con el Si bemol, la casa es el Fa.', 'keys', 'F4/1 G4/2 A4/3 Bb4/4 C5/5 Bb4/4 A4/3 G4/2 F4/1', { hand: 'R', ok: 'Ahora sí: el Fa suena a llegada.' }),
        find('Un final muy cantado', 'Escucha y repite. Mueve un poco la mano: el meñique empieza en el Si bemol.', 'name', 'Bb4/5 Bb4/5 A4/4 F4/2 G4/3 F4/2', { hand: 'R', listen: true, ok: '«Cumpleaños feliz», la última frase.' }),
        cumpleR.wait('Cumpleaños feliz, en Fa', 'El pulgar empieza en el Do central. Los dedos son los que ya aprendiste, un poco más arriba.', { ok: 'La misma canción, mudada de casa.' }),
        cumpleDos.wait('Con una nota debajo', 'La izquierda entra en el 1, después de la carrerilla. Una nota por compás: Fa, Do o Re.', { ok: 'Con tan poco ya parece otra cosa.' }),
        cumpleDos.tempo('La fiesta, con pulso', 'Si la izquierda se lía, sigue cantando con la derecha y vuelve a entrar en el próximo 1.', { ok: 'Ya hay música para soplar las velas.' }),
      ],
    },
    {
      id: 'c12-4',
      title: 'La armadura',
      goal: 'Saber qué negra toca con mirar junto a la clave',
      minutes: 5,
      steps: [
        find('Las dos negras', 'Índice en el Fa sostenido. Luego Sol, La y, con el meñique, el Si bemol.', 'name', 'F#4/2 G4/3 A4/4 Bb4/5', { hand: 'R', ok: 'Una sale del Fa y la otra del Si.' }),
        learn('Un aviso al principio', 'Si una canción usa siempre el Fa sostenido, el # se escribe una sola vez, junto a la clave. Es la armadura. Toca ese Fa.', { keys: 'F#4', hand: 'R', fig: 'armadura', ok: 'Un signo para toda la canción.' }),
        find('Un villancico inglés', 'Escucha este final de frase y repítelo, con el pulgar en el Re.', 'name', 'E4/2 D4/1 E4/2 F#4/3 G4/4', { hand: 'R', listen: true, ok: 'Vuelve a empujar hacia el Sol.' }),
        reyR.wait('El buen rey Wenceslao', 'Junto a la clave hay un #. Cuando llegue el Fa, el corazón ya sabe que va a la negra.', { ok: 'Le has hecho caso a la armadura.' }),
        learn('Si lo que ves es un bemol', 'Un solo bemol junto a la clave es para el Si, y la casa suele estar en el Fa. Toca el La y sigue hasta la negra.', { keys: 'A4/3 Bb4/4', hand: 'R', ok: 'Un bemol, un Si más bajo.' }),
        hans.wait('El pequeño Hans, en Fa', 'Lo conoces de sobra, pero hoy vive en el Fa. Hay dos Si, y los dos van a la negra.', { ok: 'Dos Si, dos bemoles.' }),
        reyDos.wait('El rey, a dos manos', 'Vuelve el # junto a la clave. La izquierda anda despacio entre Sol, Re y Do.', { ok: 'Tres notas abajo y un rey arriba.' }),
        reyDos.tempo('El rey, con pulso', 'Canción de caminar sobre la nieve: pasos iguales y con peso. El Fa sostenido llega antes de cada final.', { ok: 'De Sol a Sol, sin perder la negra.' }),
      ],
    },
    {
      id: 'c12-5',
      title: 'Mayor y menor',
      goal: 'Cambiar el color de una melodía moviendo una sola tecla',
      minutes: 5,
      steps: [
        find('Una sí y otra no', 'Pulgar en el Re, corazón en el Fa sostenido y meñique en el La. Sube y baja.', 'name', 'D4/1 F#4/3 A4/5 F#4/3 D4/1', { hand: 'R', ok: 'Con esas tres se hace un acorde.' }),
        learn('Una tecla lo cambia todo', 'Con el Fa sostenido suena abierto: es mayor. Con el Fa blanco se oscurece: es menor. Toca el negro y luego el blanco.', { keys: 'F4 F#4', hand: 'R', play: 'F#4 F4', ok: 'Tan cerca, y qué distinto.' }),
        chord('Encender y apagar', 'Pulgar y meñique no se mueven. Solo el corazón pasa de la negra a la blanca.', [
          ['Re mayor', 'D4/1 F#4/3 A4/5'],
          ['Re menor', 'D4/1 F4/3 A4/5'],
          ['Re mayor', 'D4/1 F#4/3 A4/5'],
          ['Re menor', 'D4/1 F4/3 A4/5'],
        ], { hand: 'R', ok: 'El mismo sitio, con sol y con nubes.' }),
        find('Martinillo, con nubes', 'Escucha y repite. Es el principio de siempre, con el Fa blanco.', 'keys', 'D4/1 E4/2 F4/3 D4/1', { hand: 'R', listen: true, ok: 'Parece que cuenta otra historia.' }),
        dosLuces.wait('Con sol y con nubes', 'Cada trozo suena primero en mayor y luego en menor. Solo cambia el Fa.', { ok: 'Dos colores para la misma canción.' }),
        marcha.wait('Martinillo, en menor', 'Antes de la campana, el anular pasa al La y el meñique va al Si bemol. El La grave es del pulgar izquierdo.', { ok: 'Mahler la metió así en una sinfonía.' }),
        marcha.tempo('La marcha, con pulso', 'En la sinfonía es una marcha lenta. Pasos con peso, todos iguales.', { ok: 'Eso es tocar en menor.' }),
      ],
    },
    {
      id: 'c12-6',
      title: 'Una pieza en La menor',
      goal: 'Tocar una canción rusa en La menor con las dos manos',
      minutes: 6,
      steps: [
        chord('Vuelve La menor', 'Mano izquierda, meñique en el La grave. Escucha cómo cambia la luz al pasar a Do mayor.', [
          ['La menor', 'A2/5 C3/3 E3/1'],
          ['Do mayor', 'C3/5 E3/3 G3/1'],
          ['La menor', 'A2/5 C3/3 E3/1'],
        ], { hand: 'L', ok: 'Nublado, despejado y nublado.' }),
        learn('La casa está en el La', 'La menor usa las mismas teclas blancas que Do mayor, pero descansa en el La. Pon ahí el pulgar derecho y sube.', { keys: 'A3/1 B3/2 C4/3 D4/4 E4/5', hand: 'R', play: 'A3 B3 C4 D4 E4', ok: 'Ni una negra, y aun así suena a menor.' }),
        find('De vuelta al La', 'Baja desde el Mi y quédate un momento en la última nota.', 'name', 'E4/5 D4/4 C4/3 B3/2 A3/1', { hand: 'R', ok: 'El La suena a final.' }),
        find('Una canción rusa', 'Escucha y repite. Quizá te recuerde a un videojuego de piezas que caen.', 'name', 'E4/5 B3/2 C4/3 D4/4 C4/3 B3/2', { hand: 'R', listen: true, ok: 'Se llama «Korobéiniki».' }),
        korobA.wait('La primera mitad', 'Una negra y dos corcheas, una y otra vez. El pulgar no se mueve del La.', { ok: 'Cinco dedos y ya se reconoce.' }),
        korobB.wait('La segunda mitad', 'Índice en el Re y la mano sube hasta el La. Luego baja, y el índice cruza sobre el pulgar hasta el Si.', { ok: 'La mano ha ido, ha cruzado y ha vuelto.' }),
        korob.wait('Con la izquierda', 'Una nota larga por compás. Casi siempre alternan el Mi, con el pulgar, y el La, con el meñique.', { ok: 'Las dos manos en La menor.' }),
        korob.tempo('Korobéiniki, con pulso', 'La canción pide prisa y tú no se la des. Cuenta los golpes sobre las notas de la izquierda.', { ok: 'Una pieza entera en La menor.' }),
      ],
    },
  ],
};
