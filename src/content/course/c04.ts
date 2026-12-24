import type { Unit } from '../types.ts';
import { DO_R, find, learn, tune } from './helpers.ts';

const reloj = tune('c04-1', 'reloj', {
  title: 'Reloj de una tecla', level: 1, bpm: 54, rf: DO_R,
  right: 'C4:1 C4 C4 C4 | C4 C4 C4 C4',
});
const francesa = { composer: 'Tradicional francesa', level: 1, rf: DO_R } as const;
const martinillo1 = tune('c04-1', 'martinillo', {
  ...francesa, title: 'Martinillo, el comienzo', bpm: 54,
  right: 'C4:1 D4 E4 C4 | C4 D4 E4 C4',
});

const pasosLargos = tune('c04-2', 'pasos-largos', {
  title: 'Pasos largos', level: 1, bpm: 56, rf: DO_R,
  right: 'C4:2 E4 | G4 E4 | F4 D4 | C4 C4',
});
const martinillo2 = tune('c04-2', 'martinillo', {
  ...francesa, title: 'Martinillo, hasta la mitad', bpm: 56,
  right: 'C4:1 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4:1 F4 G4:2',
});

const pisada = tune('c04-3', 'pisada', {
  title: 'Pisada fuerte', level: 1, bpm: 56, rf: DO_R,
  right: 'C4:1 E4 E4 E4 | D4 F4 F4 F4 | E4 G4 G4 G4 | C4 E4 C4:2',
});
const luna = tune('c04-3', 'claro-de-la-luna', {
  ...francesa, title: 'Al claro de la luna', bpm: 58,
  right: 'C4:1 C4 C4 D4 | E4:2 D4 | C4:1 E4 D4 D4 | C4:4',
});

const gotas = tune('c04-4', 'gotas', {
  title: 'Gotas en la ventana', level: 1, bpm: 56, rf: DO_R,
  right: 'C4:1 R E4 R | G4 R E4 R | F4 R D4 R | E4 D4 C4 R',
});
const jingle = { composer: 'J. L. Pierpont', level: 1, rf: DO_R } as const;
const CAMPANAS_A = 'E4:1 E4 E4 R | E4 E4 E4 R | E4 G4 C4 D4 | E4:4';
const campanas1 = tune('c04-4', 'campanas', {
  ...jingle, title: 'Campanas con silencios', bpm: 58, right: CAMPANAS_A,
});

const escondite = tune('c04-5', 'escondite', {
  title: 'El escondite', level: 1, bpm: 58, rf: DO_R,
  right: 'C4:1 D4 E4 C4 | R:4 | E4:1 F4 G4:2 | R:4 | G4:1 F4 E4 D4 | C4:4',
});
const campanas2 = tune('c04-5', 'campanas', {
  ...jingle, title: 'Campanas de Navidad', bpm: 60,
  right: `${CAMPANAS_A} | F4:1 F4 F4 F4 | F4 E4 E4 E4 | G4 G4 F4 D4 | C4:4`,
});

const vals = tune('c04-6', 'vals', {
  title: 'Vals de los cinco dedos', level: 1, bpm: 60, meter: [3, 4], rf: DO_R,
  right: 'C4:1 E4 E4 | D4 F4 F4 | E4 G4 G4 | E4 D4 C4',
});
const cuco = tune('c04-6', 'cuco', {
  title: 'El cuco', composer: 'Tradicional alemana', level: 1, bpm: 60, meter: [3, 4], rf: DO_R,
  right: `G4:1 E4 R | G4 E4 R | D4 C4 D4 | C4:3 |
          G4:1 E4 R | G4 E4 R | F4 E4 D4 | C4:3`,
});

export const unit: Unit = {
  id: 'c04',
  title: 'El pulso',
  summary: 'Tocas a tiempo: notas cortas, notas largas y silencios, contando en voz alta.',
  lessons: [
    {
      id: 'c04-1',
      title: 'Un golpe, una nota',
      goal: 'Tocar una nota en cada golpe del pulso',
      minutes: 4,
      steps: [
        find('Vuelve a tu sitio', 'Mano derecha, pulgar en el Do central y un dedo por tecla. Sube sin prisa hasta el Sol.', 'keys', 'C4/1 D4/2 E4/3 F4/4 G4/5', { hand: 'R', ok: 'La mano ya está en casa.' }),
        learn('El pulso', 'La música late a golpes iguales, como tu corazón en reposo. Di en voz alta 1, 2, 3, 4 y toca un Do con cada número.', { keys: 'C4/1', hand: 'R', fig: 'pulso', play: 'C4 C4 C4 C4', ok: 'Un golpe, un Do. Eso es el pulso.' }),
        reloj.wait('Reloj de una tecla', 'Ocho veces Do, solo con el pulgar. Cuenta hasta 4, dos veces.', { ok: 'Ocho Do, dos vueltas de cuatro.' }),
        reloj.tempo('El reloj ya no espera', 'Oirás cuatro golpes para prepararte. Después, un Do en cada golpe hasta llegar a ocho.', { ok: 'Has tocado con el pulso por primera vez.' }),
        learn('La negra', 'La nota que dura un golpe se llama negra, por su dibujo. Puede ir en cualquier tecla, también en las blancas. Toca una en el Mi.', { keys: 'E4/3', hand: 'R', fig: 'negra', ok: 'Una negra en una tecla blanca.' }),
        find('Escucha y repite', 'Cuatro negras que quizá te suenen. Escúchalas enteras y luego tócalas tú.', 'keys', 'C4/1 D4/2 E4/3 C4/1', { hand: 'R', listen: true, ok: 'Así empieza «Martinillo».' }),
        martinillo1.wait('Martinillo, el comienzo', 'Lo mismo dos veces, todo en negras. Los dedos se quedan cerca de sus teclas.', { ok: 'Dos vueltas con tres dedos.' }),
        martinillo1.tempo('Martinillo con pulso', 'Cuatro golpes de entrada y empiezas. Canta mientras tocas, ayuda mucho.', { ok: 'Una canción entera sin que nada te espere.' }),
      ],
    },
    {
      id: 'c04-2',
      title: 'Dos golpes: la blanca',
      goal: 'Sostener una nota durante dos golpes',
      minutes: 4,
      steps: [
        find('¿Te acuerdas de Martinillo?', 'Pulgar en Do y toca el comienzo. Esta vez solo te digo los nombres.', 'name', 'C4/1 D4/2 E4/3 C4/1', { hand: 'R', ok: 'Tus dedos se acuerdan.' }),
        learn('La blanca', 'La blanca dura dos golpes. Toca el Sol al decir 1 y deja el meñique descansando abajo mientras dices 2.', { keys: 'G4/5', hand: 'R', fig: 'blanca', ok: 'Una nota, dos golpes.' }),
        pasosLargos.wait('Pasos largos', 'Di 1, 2 en cada nota. La tecla se queda abajo hasta que baja la otra.', { ok: 'Cuatro compases de notas largas.' }),
        pasosLargos.tempo('Tocar y esperar', 'Tocas en un golpe y sostienes en el otro. Si te adelantas, cuenta más alto.', { ok: 'Esperar también es tocar.' }),
        find('Corta, corta, larga', 'Escucha: dos negras y una blanca. Repítelas y deja sonar el Sol.', 'keys', 'E4/3 F4/4 G4/5', { hand: 'R', listen: true, ok: 'Dos que andan y una que se queda.' }),
        martinillo2.wait('Martinillo, hasta la mitad', 'Primero las negras de antes. Luego, dos frases que acaban en una blanca.', { ok: 'Se queda en el aire, como una pregunta.' }),
        martinillo2.tempo('¿Dónde está?', 'Cuenta también mientras suena el Sol. El final te lo guardo para cuando toques con las dos manos.', { ok: 'Negras y blancas en la misma canción.' }),
      ],
    },
    {
      id: 'c04-3',
      title: 'El compás y la redonda',
      goal: 'Contar compases de cuatro y llenar uno con una sola nota',
      minutes: 5,
      steps: [
        find('Notas de dos golpes', 'Cuenta 1, 2 en cada tecla, como con las blancas. Afloja la muñeca al cambiar de dedo.', 'name', 'C4/1 E4/3 G4/5 E4/3 C4/1', { hand: 'R', ok: 'Largas y sin tensión.' }),
        learn('De cuatro en cuatro', 'Cada cuatro golpes forman un compás, y el 1 pesa un poco más. Toca Do al decir 1 y sigue contando hasta 4. Hazlo dos veces.', { keys: 'C4/1', hand: 'R', fig: 'compas4', play: 'C4 C4', ok: 'Dos compases, dos unos.' }),
        pisada.wait('Pisada fuerte', 'Cada compás empieza por su nota más grave. Deja caer ahí un poco más de mano.', { ok: 'Cada 1 ha tenido su pisada.' }),
        pisada.tempo('El 1 manda', 'Cuenta 1, 2, 3, 4 sin parar y apóyate en cada 1. Los otros tres van ligeros.', { ok: 'Has contado cuatro compases seguidos.' }),
        learn('La redonda', 'La redonda llena el compás ella sola: cuatro golpes. Toca el Do y no lo sueltes hasta haber dicho 4.', { keys: 'C4/1', hand: 'R', fig: 'redonda', ok: 'Un compás entero con una nota.' }),
        find('Una canción francesa', 'Escúchala y repítela con pulgar, índice y corazón.', 'keys', 'C4/1 C4/1 C4/1 D4/2 E4/3 D4/2', { hand: 'R', listen: true, ok: 'Es «Al claro de la luna».' }),
        luna.wait('Al claro de la luna', 'Negras, blancas y una redonda para acabar. Las tres, en cuatro compases.', { ok: 'Y el último Do, hasta el 4.' }),
        luna.tempo('Al claro de la luna, a tiempo', 'Entra después de los cuatro golpes. En la redonda final, sigue contando y respira.', { ok: 'Tres duraciones en una sola canción.' }),
      ],
    },
    {
      id: 'c04-4',
      title: 'El silencio también cuenta',
      goal: 'Callar un golpe sin perder la cuenta',
      minutes: 4,
      steps: [
        find('Cómo acababa la luna', 'Es el final de la canción anterior. Escúchalo y tócalo con los nombres.', 'name', 'C4/1 E4/3 D4/2 D4/2 C4/1', { hand: 'R', listen: true, ok: 'Ese final ya es tuyo.' }),
        learn('El silencio', 'Hay golpes en los que no suena nada: levantas el dedo y sigues contando. Toca Do, calla un golpe, toca Do y calla otro.', { keys: 'C4/1', hand: 'R', fig: 'silencios', play: 'C4 C4', ok: 'El hueco también forma parte de la música.' }),
        gotas.wait('Gotas en la ventana', 'Toca y levanta, como una gota que cae. Al dedo le basta con subir un poco.', { ok: 'Entre gota y gota, un golpe vacío.' }),
        gotas.tempo('Contar los huecos', 'Di los cuatro números en voz alta, también los que se quedan sin nota.', { ok: 'También los huecos tenían su número.' }),
        find('Vuelven las campanas', 'Escucha esta frase y repítela. La mano se queda quieta aunque los dedos salten.', 'keys', 'E4/3 G4/5 C4/1 D4/2 E4/3', { hand: 'R', listen: true, ok: 'Del meñique al pulgar sin mover la mano.' }),
        campanas1.wait('Campanas con silencios', 'Tres toques y un golpe callado. Aprovéchalo para soltar los hombros.', { ok: 'Ahora las campanas respiran.' }),
        campanas1.tempo('Las campanas, a tiempo', 'Después de cada tres toques, cuenta el 4 por dentro y vuelve en el 1.', { ok: 'El silencio ha durado lo suyo.' }),
      ],
    },
    {
      id: 'c04-5',
      title: 'Tocar sin pararte',
      goal: 'Seguir adelante cuando se te escapa una nota',
      minutes: 4,
      steps: [
        find('La frase que salta', 'Es la de las campanas. Corazón, meñique, pulgar, índice, corazón.', 'name', 'E4/3 G4/5 C4/1 D4/2 E4/3', { hand: 'R', ok: 'Cada dedo estaba en su tecla.' }),
        learn('Si te pierdes', 'A todo el mundo se le escapan notas. Deja ir la que falló, sigue contando y entra en el próximo 1. Toca Do como si fuera ese 1.', { keys: 'C4/1', hand: 'R', fig: 'perdido', ok: 'El 1 es tu puerta para volver a entrar.' }),
        escondite.wait('El escondite', 'Un compás tocas y otro te escondes. Mientras callas, sigue contando.', { ok: 'Has salido del escondite dos veces.' }),
        escondite.tempo('Entrar en el uno', 'En los compases vacíos, el pulso sigue sin ti. Cuenta hasta 4 y vuelve en el 1.', { ok: 'Perderse y volver: ya sabes el camino.' }),
        find('El final que faltaba', 'Escucha cómo baja la canción hasta el Do y descansa. Repítelo.', 'keys', 'G4/5 G4/5 F4/4 D4/2 C4/1', { hand: 'R', listen: true, ok: 'Con eso ya la tienes completa.' }),
        campanas2.wait('Las campanas, enteras', 'Empieza como ya sabes. En el quinto compás llegan los Fa, con el anular.', { ok: 'Ocho compases y la mano quieta en su sitio.' }),
        campanas2.tempo('De principio a fin', 'Pase lo que pase, sigue. Vale más llegar al final con dos fallos que pararte a corregirlos.', { ok: 'Has llegado al final. De eso se trataba.' }),
      ],
    },
    {
      id: 'c04-6',
      title: 'De tres en tres',
      goal: 'Tocar un vals contando 1, 2, 3',
      minutes: 5,
      steps: [
        find('Afloja y coloca', 'Sacude la mano, pósala con el pulgar en Do y toca estas cinco.', 'name', 'C4/1 D4/2 E4/3 G4/5 E4/3', { hand: 'R', ok: 'Dedos sueltos y en su sitio.' }),
        learn('El compás de tres', 'En un vals se cuenta de tres en tres. El 1 se hunde un poco; el 2 y el 3 van ligeros. Toca Do, Mi, Mi.', { keys: 'C4/1 E4/3', hand: 'R', fig: 'compas3', play: 'C4 E4 E4', ok: 'Uno, dos, tres: ya se balancea.' }),
        vals.wait('Vals de los cinco dedos', 'Una nota grave y dos toques suaves. El último compás baja paso a paso hasta el Do.', { ok: 'Han bailado los cinco dedos.' }),
        vals.tempo('A bailar', 'Ahora la entrada es de tres golpes. Cuenta 1, 2, 3 y empieza en el 1.', { ok: 'Tu primer vals.' }),
        learn('La blanca con puntillo', 'Un puntillo le suma un golpe a la blanca. Dura tres, justo un compás de vals. Toca el Do y cuenta hasta 3 antes de soltarlo.', { keys: 'C4/1', hand: 'R', fig: 'blancaPuntillo', ok: 'Tres golpes con una sola nota.' }),
        find('¿Qué pájaro es?', 'Escucha y contesta con el meñique y el corazón.', 'keys', 'G4/5 E4/3 G4/5 E4/3', { hand: 'R', listen: true, ok: 'Un cuco, claro.' }),
        cuco.wait('El cuco', 'Después de cada «cucú» hay un golpe de silencio. Las dos frases acaban en un Do de tres golpes.', { ok: 'El cuco ha vuelto a su rama.' }),
        cuco.tempo('El cuco, a tiempo', 'Tres golpes y entras. En el silencio, levanta el dedo y escucha el eco.', { ok: 'Notas, silencios y compás de tres, todo junto.' }),
      ],
    },
  ],
};
