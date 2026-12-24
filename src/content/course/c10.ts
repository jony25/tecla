import type { Unit } from '../types.ts';
import { chord, DO_L, DO_R, find, L_DO, L_FA, L_SOL, learn, tune } from './helpers.ts';

const unaTecla = tune('c10-1', 'una-tecla', {
  title: 'Una tecla, dos velocidades', level: 2, bpm: 56, rf: DO_R,
  right: 'E4:1 E4 E4:.5 E4 E4:1 | E4:1 E4 E4:.5 E4 E4:1 | E4:.5 E4 E4:1 E4:.5 E4 E4:1 | E4:1 E4 E4:2',
});
const lluvia = tune('c10-1', 'lluvia', {
  title: 'Lluvia en el cristal', level: 2, bpm: 58, rf: DO_R,
  right: 'G4:1 E4 F4:.5 F4 D4:1 | E4:1 C4 D4:2 | G4:1 E4 F4:.5 F4 D4:1 | E4:.5 E4 D4:1 C4:2',
});

const bollos = { composer: 'Tradicional inglesa', level: 2, rf: DO_R } as const;
const BOLLOS_CENTRO = 'C4:.5 C4 C4 C4 D4 D4 D4 D4';
const BOLLOS_R = `E4:1 D4 C4:2 | E4:1 D4 C4:2 | ${BOLLOS_CENTRO} | E4:1 D4 C4:2`;
const centro = tune('c10-2', 'centro', {
  ...bollos, title: 'Bollitos calientes, el centro', bpm: 56,
  right: `${BOLLOS_CENTRO} | E4:1 D4 C4:2`,
});
const bollitos = tune('c10-2', 'bollitos', {
  ...bollos, title: 'Bollitos calientes', bpm: 60, right: BOLLOS_R,
});

const eco = tune('c10-3', 'eco', {
  title: 'Eco en la escalera', level: 2, bpm: 56, rf: DO_R, lf: DO_L,
  right: 'C4:.5 D4 E4 F4 G4:2 | R:4 | G4:.5 F4 E4 D4 C4:2 | R:4',
  left: 'R:4 | C3:.5 D3 E3 F3 G3:2 | R:4 | G3:.5 F3 E3 D3 C3:2',
});
const dosSobreUna = tune('c10-3', 'dos-sobre-una', {
  title: 'Dos notas sobre una', level: 2, bpm: 56, rf: DO_R, lf: DO_L,
  right: `${BOLLOS_CENTRO} | C4:4`,
  left: 'C3:1 C3 G3 G3 | C3:4',
});
const bollitosDos = tune('c10-3', 'bollitos', {
  ...bollos, title: 'Bollitos calientes, a dos manos', bpm: 58, lf: DO_L,
  right: BOLLOS_R,
  left: 'C3:1 G3 C3:2 | C3:1 G3 C3:2 | C3:1 C3 G3 G3 | C3:1 G3 C3:2',
});

const columpio = tune('c10-4', 'columpio', {
  title: 'Columpio', level: 2, bpm: 58, rf: DO_R,
  right: 'C4:1.5 D4:.5 E4:2 | C4:1.5 D4:.5 E4:2 | E4:1.5 D4:.5 C4:2 | E4:1.5 D4:.5 C4:2',
});
const campanas = tune('c10-4', 'campanas', {
  title: 'Campanas de Navidad', composer: 'J. Pierpont', level: 2, bpm: 69, rf: DO_R,
  right: `E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4:1.5 D4:.5 | E4:4 |
          F4:1 F4 F4:1.5 F4:.5 | F4:1 E4 E4 E4:.5 E4 | G4:1 G4 F4 D4 | C4:4`,
});

const beethoven = { composer: 'L. van Beethoven', level: 3, rf: DO_R } as const;
const ALEGRIA_1 = 'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2';
const ALEGRIA_2 = 'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2';
const ALEGRIA_CENTRO = 'D4:1 D4 E4 C4 | D4 E4:.5 F4 E4:1 C4 | D4 E4:.5 F4 E4:1 D4 | C4:1 D4 R:2';
const ALEGRIA_CENTRO_L = 'G3:2 C3 | G3 C3 | G3 C3 | R:2 G3:2';
const finales = tune('c10-5', 'finales', {
  ...beethoven, title: 'Himno a la alegría, los finales', bpm: 60,
  right: 'C4:1 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | C4:1 C4 D4 E4 | D4:1.5 C4:.5 C4:2',
});
const medio = tune('c10-5', 'centro', {
  ...beethoven, title: 'Himno a la alegría, el centro', bpm: 60, lf: DO_L,
  right: ALEGRIA_CENTRO, left: ALEGRIA_CENTRO_L,
});
// En el compás 12, el Sol grave de la melodía lo toca el pulgar izquierdo: así la derecha no se mueve.
const himno = tune('c10-5', 'himno', {
  ...beethoven, title: 'Himno a la alegría', bpm: 69, lf: DO_L,
  right: `${ALEGRIA_1} | ${ALEGRIA_2} | ${ALEGRIA_CENTRO} | ${ALEGRIA_2}`,
  left: `C3:4 | G3 | C3 | G3 | C3:4 | G3 | C3 | G3:2 C3 | ${ALEGRIA_CENTRO_L} | C3:4 | G3 | C3 | G3:2 C3`,
});

const carrerilla = tune('c10-6', 'carrerilla', {
  title: 'Coger carrerilla', level: 2, bpm: 66, pickup: 3, rf: DO_R,
  right: 'C4:1 E4 F4 | G4:4 | R:1 C4 E4 F4 | G4:4',
});
const santos = tune('c10-6', 'santos', {
  title: 'Cuando los santos', composer: 'Espiritual tradicional', level: 3, bpm: 76, pickup: 3, rf: DO_R,
  right: `C4:1 E4 F4 | G4:4 | R:1 C4 E4 F4 | G4:4 | R:1 C4 E4 F4 |
          G4:2 E4 | C4:2 E4 | D4:4 | R:1 E4 E4 D4 |
          C4:3 C4:1 | E4:2 G4:1 G4 | F4:4 | R:2 E4:1 F4 |
          G4:2 E4 | C4:2 D4 | C4:4`,
  left: `R:3 | ${L_DO}:4 | ${L_DO}:4 | ${L_DO}:4 | ${L_DO}:4 |
         ${L_DO}:4 | ${L_DO}:4 | ${L_SOL}:4 | ${L_SOL}:4 |
         ${L_DO}:4 | ${L_DO}:4 | ${L_FA}:4 | ${L_FA}:4 |
         ${L_DO}:4 | ${L_DO}:2 ${L_SOL}:2 | ${L_DO}:4`,
});

export const unit: Unit = {
  id: 'c10',
  title: 'Corcheas y ritmo vivo',
  summary: 'Dos notas en un golpe, el puntillo y las canciones que arrancan antes del uno.',
  lessons: [
    {
      id: 'c10-1',
      title: 'Corcheas: dos por golpe',
      goal: 'Tocar dos notas iguales en cada golpe del pulso',
      minutes: 4,
      steps: [
        find('Una nota, un golpe', 'Mano derecha, pulgar en el Do central. Marca el pie con calma y toca una nota cada vez que baja.', 'keys', 'C4/1 D4/2 E4/3 F4/4 G4/5', { hand: 'R', ok: 'Hasta aquí, como siempre.' }),
        learn('Dos notas en un golpe', 'Entre golpe y golpe caben dos notas iguales: son corcheas. Di «1 y 2 y» y toca un Mi con cada palabra.', { keys: 'E4/3', hand: 'R', fig: 'corcheas', play: 'E4 E4 E4 E4', ok: 'Cuatro corcheas en dos golpes.' }),
        unaTecla.wait('Todo en el Mi', 'Solo el corazón, en una tecla. Las notas que van más juntas son corcheas: dos en cada golpe.', { ok: 'Negras y corcheas en la misma tecla.' }),
        unaTecla.tempo('El pie no cambia', 'Empieza contando «1, 2, 3 y 4». El pie va siempre igual, y la «y» cae cuando está arriba.', { ok: 'Dos notas donde antes cabía una.' }),
        find('Llamar a la puerta', 'Escucha y repite, dos veces cada dedo. El dedo rebota en la tecla, como al llamar a una puerta.', 'keys', 'E4/3 E4/3 D4/2 D4/2 C4/1 C4/1', { hand: 'R', listen: true, ok: 'Tres dedos, seis corcheas.' }),
        lluvia.wait('Lluvia en el cristal', 'Las gotas que corren son siempre la misma tecla dos veces. Las demás notas caminan.', { ok: 'Unas gotas caminan y otras corren.' }),
        lluvia.tempo('La lluvia, con pulso', 'Antes de entrar, di por dentro el primer compás: «1, 2, 3 y 4». Y no aprietes.', { ok: 'Tu primera melodía con corcheas.' }),
      ],
    },
    {
      id: 'c10-2',
      title: 'Corcheas en una canción',
      goal: 'Tocar Bollitos calientes con sus corcheas',
      minutes: 4,
      steps: [
        find('Tres notas de siempre', 'Corazón, índice y pulgar. Con ellas tocaste una de tus primeras canciones.', 'name', 'E4/3 D4/2 C4/1', { hand: 'R', ok: '«Bollitos calientes». Hoy, con su ritmo.' }),
        learn('El trozo que corre', 'En el centro de «Bollitos» hay corcheas seguidas. Toca cuatro Do con el pulgar, sueltos, y cuenta «1 y 2 y».', { keys: 'C4/1', hand: 'R', play: 'C4 C4 C4 C4', ok: 'Cuatro Do en dos golpes.' }),
        find('Cuatro y cuatro', 'Cuatro veces el Do y cuatro el Re. La muñeca rebota un poco, el hombro se queda abajo.', 'keys', 'C4/1 C4/1 C4/1 C4/1 D4/2 D4/2 D4/2 D4/2', { hand: 'R', ok: 'Ocho notas, dos dedos.' }),
        centro.wait('Solo el centro', 'Las ocho corcheas y el final de la canción. Busca que todas suenen igual de fuertes.', { ok: 'El trozo más vivo ya está en los dedos.' }),
        centro.tempo('El centro, con pulso', 'Cuenta «1 y 2 y 3 y 4 y». Cada palabra es una nota, sin huecos.', { ok: 'Un compás lleno de corcheas.' }),
        bollitos.wait('Bollitos calientes', 'La canción empieza en calma, corre en el centro y vuelve a la calma. Cántala mientras tocas.', { ok: 'Era el pregón de los vendedores de bollos.' }),
        bollitos.tempo('Bollitos, con pulso', 'Después de las corcheas dan ganas de seguir corriendo. Vuelve al paso de antes en el Mi.', { ok: 'Ahora suena como se canta en la calle.' }),
      ],
    },
    {
      id: 'c10-3',
      title: 'Corcheas con las dos manos',
      goal: 'Tocar corcheas con una mano mientras la otra marca el golpe',
      minutes: 5,
      steps: [
        find('La izquierda también corre', 'Meñique izquierdo en el Do grave. Dos veces cada dedo, como antes hizo la derecha.', 'keys', 'C3/5 C3/5 D3/4 D3/4 E3/3 E3/3', { hand: 'L', ok: 'El meñique va más pesado. Es normal.' }),
        eco.wait('Eco en la escalera', 'La derecha sube corriendo y la izquierda la imita. Luego bajan igual, una detrás de otra.', { ok: 'La izquierda ha contestado las dos veces.' }),
        learn('Una camina y otra corre', 'La izquierda tocará una nota por golpe y la derecha, dos. Busca los dos Do: primero el grave, luego el central.', { keys: 'C3/5 C4/1', ok: 'Cada mano tiene ya su tarea.' }),
        chord('Las dos a la vez', 'Meñique izquierdo con pulgar derecho. Después, pulgar izquierdo con índice derecho.', [
          ['Do y Do', 'C3/5 C4/1'],
          ['Sol y Re', 'G3/1 D4/2'],
          ['Do y Do', 'C3/5 C4/1'],
        ], { ok: 'Bajan juntas, como una sola mano.' }),
        dosSobreUna.wait('Dos notas sobre una', 'Las dos manos a la vez y, enseguida, la derecha sola. Juntas, sola, juntas, sola.', { ok: 'La derecha ha puesto todas las «y».' }),
        bollitosDos.wait('Bollitos, a dos manos', 'La melodía ya es tuya. A la izquierda le bastan el meñique en Do y el pulgar en Sol.', { ok: 'Cada mano ha hecho lo suyo.' }),
        bollitosDos.tempo('A dos manos, con pulso', 'Escucha a la izquierda: va con el golpe y no corre nunca. Es tu reloj.', { ok: 'Una mano lleva el paso y la otra, la canción.' }),
      ],
    },
    {
      id: 'c10-4',
      title: 'La negra con puntillo',
      goal: 'Tocar una nota larga y una corta en dos golpes',
      minutes: 5,
      steps: [
        find('Subir y bajar corriendo', 'En corcheas, dos notas por golpe. Si los dedos se atropellan, ve más despacio.', 'name', 'C4/1 D4/2 E4/3 F4/4 G4/5 F4/4 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Dedos despiertos.' }),
        learn('Un golpe y medio', 'El puntillo alarga la negra medio golpe más. Cuenta «1, 2 y»: el Do entra en el 1, sigue en el 2, y el Re llega en la «y».', { keys: 'C4/1 D4/2', hand: 'R', fig: 'negraPuntillo', ok: 'Una larga y una corta, como un columpio.' }),
        columpio.wait('Columpio', 'Larga, corta y a descansar. La corta es un impulso hacia la nota que viene detrás.', { ok: 'Do, Re y Mi con otro andar.' }),
        columpio.tempo('El columpio, con pulso', 'Cuenta «1, 2 y 3, 4». Al decir 2, el dedo sigue abajo.', { ok: 'El puntillo ya se balancea solo.' }),
        find('Vuelven las campanas', 'Escucha esta frase de «Campanas de Navidad» y repítela. El Do será la nota larga.', 'name', 'E4/3 G4/5 C4/1 D4/2 E4/3', { hand: 'R', listen: true, ok: 'Estas son las notas. Falta su ritmo.' }),
        campanas.wait('Campanas de Navidad', 'Hay dos puntillos: en el Do del tercer compás y en el Fa del quinto. Ahí, larga y corta.', { ok: 'Negras, corcheas y puntillo en una canción.' }),
        campanas.tempo('Las campanas, con pulso', 'Canta mientras tocas. La voz coloca el puntillo mejor que los números.', { ok: 'Estas ya suenan a Navidad.' }),
      ],
    },
    {
      id: 'c10-5',
      title: 'Himno a la alegría, como es',
      goal: 'Tocar el Himno a la alegría completo, con su puntillo',
      minutes: 6,
      steps: [
        find('Cómo empezaba', 'Corazón en el Mi y adelante. Los dedos se acuerdan mejor que la cabeza.', 'name', 'E4/3 E4/3 F4/4 G4/5 G4/5 F4/4 E4/3 D4/2', { hand: 'R', ok: 'La primera frase sigue ahí.' }),
        learn('El ritmo de Beethoven', 'Cada frase acaba con larga, corta y larga. Es el puntillo de las campanas: cuenta «1, 2 y 3» y toca Mi, Re, Re.', { keys: 'E4/3 D4/2', hand: 'R', play: 'E4 D4 D4', ok: 'Ese pequeño balanceo es suyo.' }),
        finales.wait('Pregunta y respuesta', 'El primer final se queda en el Re, como una pregunta. El segundo baja al Do y contesta.', { ok: 'Dos finales, dos puntillos.' }),
        finales.tempo('Los finales, con pulso', 'Las negras van a paso firme. En el puntillo, sostén el dedo hasta pasar el 2.', { ok: 'Ese era el ritmo que faltaba.' }),
        medio.wait('La parte del centro', 'Mi y Fa van en corcheas. La izquierda pone Sol y Do en cada compás, y el último Sol es solo suyo.', { ok: 'El trozo menos famoso, ya conocido.' }),
        himno.wait('Himno a la alegría', 'La primera frase, su respuesta, el centro y otra vez la respuesta. La izquierda alterna Do y Sol.', { ok: 'Dieciséis compases de Beethoven.' }),
        himno.tempo('El himno, con pulso', 'Paso de marcha, sin prisa. Si se te escapa algo, vuelve a entrar en el 1 que viene.', { ok: 'Entero, y con las dos manos.' }),
      ],
    },
    {
      id: 'c10-6',
      title: 'Empezar antes del uno',
      goal: 'Entrar a tiempo en una canción que arranca antes del uno',
      minutes: 5,
      steps: [
        find('Cuatro notas que llaman', 'Escucha y repite. La última es la que quiere quedarse sonando.', 'name', 'C4/1 E4/3 F4/4 G4/5', { hand: 'R', listen: true, ok: 'Así entran «los santos».' }),
        learn('La anacrusa', 'Muchas canciones cogen carrerilla: unas notas suenan antes del 1. Eso es la anacrusa. Toca tres de paso y cae en el Sol.', { keys: 'C4/1 E4/3 F4/4 G4/5', hand: 'R', fig: 'anacrusa', play: 'C4 E4 F4 G4', ok: 'El peso ha caído en el Sol.' }),
        carrerilla.wait('Coger carrerilla', 'Do, Mi y Fa van de paso. El Sol cae en el 1 y dura cuatro golpes.', { ok: 'Dos carrerillas, dos llegadas.' }),
        carrerilla.tempo('Entrar en el 2', 'Oirás un compás entero y un golpe más. Ese golpe es el 1: tú entras justo después, en el 2.', { ok: 'Has entrado antes del 1 fuerte.' }),
        chord('Los tres acordes', 'Mano izquierda. En cada cambio hay un dedo que se queda quieto: apóyate en él.', [
          ['Do mayor', 'C3/5 E3/3 G3/1'],
          ['Sol mayor', 'B2/5 D3/3 G3/1'],
          ['Do mayor', 'C3/5 E3/3 G3/1'],
          ['Fa mayor', 'C3/5 F3/2 A3/1'],
          ['Do mayor', 'C3/5 E3/3 G3/1'],
        ], { hand: 'L', ok: 'La izquierda está lista.' }),
        santos.wait('Cuando los santos', 'La derecha coge carrerilla sola. El acorde entra en el 1, junto a la nota larga.', { ok: 'Una marcha entera con sus acordes.' }),
        santos.tempo('Los santos, en marcha', 'Si un acorde no llega, sigue con la melodía. Ya entrará el próximo en su 1.', { ok: 'Arranque, marcha y llegada.' }),
      ],
    },
  ],
};
