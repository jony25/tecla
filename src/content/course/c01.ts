import type { Unit } from '../types.ts';
import { find, learn, tune } from './helpers.ts';

// Aquí todavía no hay nombres de notas: solo teclas negras y números de dedo.
const NEGRAS = { level: 1, bpm: 60, key: 'Fa sostenido mayor', fifths: 6 } as const;
const R = { hand: 'R', by: 'finger' } as const;
const L = { hand: 'L', by: 'finger' } as const;

const campanas = tune('c01-1', 'dos-campanas', {
  ...NEGRAS, title: 'Dos campanas', rf: 'C#4/2 D#4/2',
  right: 'C#4:1 C#4 C#4 R | D#4:1 D#4 D#4 R | C#4:1 R D#4 R | C#4:2 R',
});

const balancin = tune('c01-2', 'balancin', {
  ...NEGRAS, title: 'El balancín', rf: 'C#4/2 D#4/3',
  right: 'C#4:1 D#4 C#4:2 | C#4:1 D#4 C#4:2 | D#4:1 D#4 C#4 D#4 | C#4:4',
});

const peldanos = tune('c01-3', 'tres-peldanos', {
  ...NEGRAS, title: 'Tres peldaños', rf: 'F#4/2 G#4/3 A#4/4',
  right: 'F#4:1 G#4 A#4:2 | A#4:1 G#4 F#4:2 | G#4:1 G#4 A#4 A#4 | G#4:2 F#4',
});

const BOLLITOS_A = 'A#4:2 G#4 | F#4:4 | A#4:2 G#4 | F#4:4';
const BOLLITOS = `${BOLLITOS_A} | F#4:1 F#4 F#4 F#4 | G#4 G#4 G#4 G#4 | A#4:2 G#4 | F#4:4`;
const bollitos = { ...NEGRAS, composer: 'Tradicional inglesa' } as const;
const DER = { rf: 'F#4/2 G#4/3 A#4/4' } as const;
const IZQ = { lf: 'F#4/4 G#4/3 A#4/2' } as const;
const mitadDer = tune('c01-4', 'bollitos-mitad', { ...bollitos, ...DER, title: 'Bollitos calientes, primera mitad', right: BOLLITOS_A });
const enteraDer = tune('c01-4', 'bollitos', { ...bollitos, ...DER, title: 'Bollitos calientes', right: BOLLITOS });
const mitadIzq = tune('c01-6', 'bollitos-mitad', { ...bollitos, ...IZQ, title: 'Bollitos calientes, primera mitad', left: BOLLITOS_A });
const enteraIzq = tune('c01-6', 'bollitos', { ...bollitos, ...IZQ, title: 'Bollitos calientes', left: BOLLITOS });

const saludo = tune('c01-5', 'hola-izquierda', {
  ...NEGRAS, title: 'Hola, izquierda', lf: 'C#4/3 D#4/2',
  left: 'D#4:1 D#4 C#4:2 | D#4:1 D#4 C#4:2 | C#4:1 D#4 C#4 D#4 | C#4:4',
});

const dosVoces = { ...NEGRAS, rf: 'F#4/2 G#4/3 A#4/4', lf: 'C#4/3 D#4/2' } as const;
const PREGUNTA_L = 'C#4:1 D#4 C#4:2 | R:4 | C#4:1 D#4 C#4:2 | R:4';
const PREGUNTA_R = 'R:4 | F#4:1 G#4 A#4:2 | R:4 | A#4:1 G#4 F#4:2';
const charlaCorta = tune('c01-7', 'charla-corta', { ...dosVoces, title: 'Charla entre dos manos, comienzo', left: PREGUNTA_L, right: PREGUNTA_R });
const charla = tune('c01-7', 'charla', {
  ...dosVoces, title: 'Charla entre dos manos',
  left: `${PREGUNTA_L} | D#4:1 D#4 C#4:2 | R:4 | C#4:1 C#4 D#4 D#4 | R:4`,
  right: `${PREGUNTA_R} | R:4 | A#4:1 A#4 G#4:2 | R:4 | G#4:2 F#4`,
});

export const unit: Unit = {
  id: 'c01',
  title: 'Tus manos',
  summary: 'Cómo sentarte, cómo poner las manos y tus primeras canciones en las teclas negras.',
  lessons: [
    {
      id: 'c01-1',
      title: 'Tu sitio en el piano',
      goal: 'Sentarte bien al piano y tocar tus primeras notas con un dedo',
      minutes: 3,
      steps: [
        learn('Te escucho', 'Ponme en el atril, donde iría la partitura. Desde ahí te oigo, y cuando tocas, seguimos. Prueba con una tecla cualquiera.',
          { fig: 'movil', play: '', ok: 'Te oigo. Vamos a avanzar siempre así, tocando.' }),
        find('Un dedo, una tecla', 'En el centro hay dos negras juntas. Toca tres veces la de la izquierda con el índice derecho, tu dedo 2.',
          'keys', 'C#4/2 C#4/2 C#4/2', { ...R, ok: 'La misma tecla, siempre la misma nota.' }),
        learn('Siéntate en la mitad', 'Usa solo la mitad de delante del asiento, con los dos pies en el suelo. Nota cómo la espalda se alarga sola. Cuando estés a gusto, toca una tecla.',
          { fig: 'postura', play: '', ok: 'Con los pies firmes, los brazos quedan libres.' }),
        find('La negra de al lado', 'Con el mismo índice, toca dos veces la negra de la izquierda y dos veces la de la derecha.',
          'keys', 'C#4/2 C#4/2 D#4/2 D#4/2', { ...R, ok: 'Dos teclas vecinas y dos sonidos distintos.' }),
        learn('Mide la distancia', 'Estira los brazos con los puños cerrados. Si llegan justo al fondo, detrás de las teclas, estás en tu sitio. Acércate o aléjate y toca una tecla.',
          { fig: 'distancia', play: '', ok: 'Repite esta medida cada vez que te sientes.' }),
        find('Grave y agudo', 'Hacia la izquierda, el piano suena grave. Hacia la derecha, agudo. Ve de una tecla a la otra y escúchalo.',
          'keys', 'C#4/2 A#4/2 C#4/2 A#4/2', { ...R, ok: 'Grave a la izquierda, agudo a la derecha.' }),
        campanas.wait('Dos campanas', 'Las notas bajan hacia su tecla y te esperan el tiempo que haga falta. Tócalas todas con el índice, el 2.',
          { by: 'finger', ok: 'Tu primera pieza, con un solo dedo.' }),
      ],
    },
    {
      id: 'c01-2',
      title: 'La mano redonda',
      goal: 'Poner la mano redonda y tocar con la yema de dos dedos',
      minutes: 4,
      steps: [
        learn('Tu mano ya es redonda', 'Deja colgar el brazo y sacude la mano. Cuando está floja, los dedos se curvan solos. Súbela al piano tal como está y toca una tecla.',
          { fig: 'manoCurva', play: '', ok: 'Esa forma, la de la mano suelta, es la buena.' }),
        find('Conserva la forma', 'Vuelve a las dos negras del centro. Toca la de la izquierda con el índice y deja redondos los demás dedos.',
          'keys', 'C#4/2 C#4/2 C#4/2', { ...R, ok: 'Mírate la mano: ¿sigue redonda?' }),
        learn('Toca con la yema', 'La yema es la parte blanda con la que llamas a un timbre. Si oyes un clic, es la uña: tumba un poco el dedo. Prueba en una tecla.',
          { fig: 'yemas', play: '', ok: '¿La has notado en la parte blanda?' }),
        find('Le toca al corazón', 'La negra de la derecha es para el dedo corazón, el 3. Tócala tres veces con la yema.',
          'keys', 'D#4/3 D#4/3 D#4/3', { ...R, ok: 'Ya tienes un segundo dedo tocando.' }),
        learn('Un dedo en cada tecla', 'Posa el índice y el corazón, cada uno en su negra. Mientras uno toca, el otro descansa encima sin hundirla. Prueba el 2 y luego el 3.',
          { keys: 'C#4/2 D#4/3', hand: 'R', ok: 'Uno trabaja y el otro descansa.' }),
        find('El 2 y el 3', 'Primero uno y luego el otro, dos veces. Espera a oír bien cada nota antes de tocar la que sigue.',
          'keys', 'C#4/2 D#4/3 C#4/2 D#4/3', { ...R, ok: 'Cuatro notas sin salir de tus dos teclas.' }),
        find('Escucha y repite', 'Yo toco tres notas. Cuando termine, tócalas tú con los mismos dedos.',
          'keys', 'C#4/2 D#4/3 C#4/2', { ...R, listen: true, ok: 'Ha sonado como la mía.' }),
        find('Ahora solo los dedos', 'Escucha otras tres. Esta vez te digo el dedo y la tecla la recuerdas tú.',
          'name', 'D#4/3 D#4/3 C#4/2', { ...R, listen: true, ok: 'Tus dedos ya saben dónde están.' }),
        balancin.wait('El balancín', 'La melodía se mece entre tus dos dedos. Cuando una nota es larga, deja el dedo abajo mientras suena.',
          { by: 'finger', ok: 'Dos dedos, dos teclas y ya es música.' }),
      ],
    },
    {
      id: 'c01-3',
      title: 'Cada dedo, un número',
      goal: 'Reconocer cada dedo por su número y tocar con el 2, el 3 y el 4',
      minutes: 4,
      steps: [
        learn('Los dedos tienen número', 'Pulgar 1, índice 2, corazón 3, anular 4, meñique 5. Da un golpecito en la pierna con cada uno mientras cuentas. Luego toca una tecla.',
          { fig: 'dedosDerecha', play: '', ok: 'El 1 siempre es el pulgar.' }),
        find('Los que ya conoces', 'En las dos negras del centro, posa el 2 y el 3. Toca el dedo que te pido.',
          'keys', 'C#4/2 D#4/3 D#4/3 C#4/2', { ...R, ok: 'El 2 y el 3 ya responden a su número.' }),
        learn('Tres negras juntas', 'Un poco a la derecha hay un grupo de tres negras. Pon el 2, el 3 y el 4, uno en cada una. Tócalas hacia la derecha.',
          { keys: 'F#4/2 G#4/3 A#4/4', hand: 'R', ok: 'Dos y tres: así van las negras por todo el piano.' }),
        find('De ida y vuelta', 'Sube del 2 al 4 y vuelve. La mano se queda quieta y bajan solo los dedos.',
          'keys', 'F#4/2 G#4/3 A#4/4 G#4/3 F#4/2', { ...R, ok: 'Ida y vuelta con tres dedos.' }),
        learn('El 4 es perezoso', 'Al anular le cuesta levantarse, nos pasa a todos. Déjalo posado en su tecla y húndela desde ahí, sin coger impulso. Pruébalo dos veces.',
          { keys: 'A#4/4', hand: 'R', play: 'A#4 A#4', ok: 'Desde cerca le cuesta menos.' }),
        find('El 3 y el 4 se turnan', 'Despacio, primero el 3 y luego el 4. Que el 4 suene tan claro como su vecino.',
          'keys', 'G#4/3 A#4/4 G#4/3 A#4/4', { ...R, ok: 'El 4 se despierta con estos turnos.' }),
        find('Tres notas de oído', 'Escucha y repite. Te digo los dedos y tú pones las teclas.',
          'name', 'F#4/2 G#4/3 A#4/4', { ...R, listen: true, ok: 'Los tres dedos, en orden.' }),
        peldanos.wait('Tres peldaños', 'La melodía sube tres peldaños y los vuelve a bajar. Deja los tres dedos posados, cada uno en su tecla.',
          { by: 'finger', ok: 'Tres dedos y tres teclas que ya son tuyas.' }),
      ],
    },
    {
      id: 'c01-4',
      title: 'Tu primera canción',
      goal: 'Tocar «Bollitos calientes» entera con la mano derecha',
      minutes: 4,
      steps: [
        find('Hoy se empieza por el 4', 'Posa el 2, el 3 y el 4 en las tres negras. Toca de derecha a izquierda: 4, 3 y 2.',
          'keys', 'A#4/4 G#4/3 F#4/2', { ...R, ok: 'Con esas tres notas empieza tu canción.' }),
        learn('Suelta los hombros', 'Súbelos hasta las orejas y déjalos caer de golpe. ¿Notas cómo pesan los brazos? Toca una tecla con ellos así de caídos.',
          { play: '', ok: 'Si vuelven a subir, déjalos caer otra vez.' }),
        find('Así suena el principio', 'Escúchalo y repítelo. Son las tres notas de antes, dos veces seguidas.',
          'keys', 'A#4/4 G#4/3 F#4/2 A#4/4 G#4/3 F#4/2', { ...R, listen: true, ok: 'Ese es el estribillo.' }),
        mitadDer.wait('La primera mitad', 'Lo que acabas de repetir, ahora como canción. La última nota de cada vez es larga: quédate en ella.',
          { by: 'finger', ok: 'Media canción ya es tuya.' }),
        learn('Repetir sin despegarse', 'Para repetir una nota, deja que la tecla suba y te levante el dedo. La yema sigue pegada a ella. Prueba tres veces.',
          { keys: 'F#4/2', hand: 'R', play: 'F#4 F#4 F#4', ok: 'La tecla sube sola, tú solo la acompañas.' }),
        find('La parte de en medio', 'Cuatro veces el 2 y cuatro veces el 3, sin despegar la yema.',
          'keys', 'F#4/2 F#4/2 F#4/2 F#4/2 G#4/3 G#4/3 G#4/3 G#4/3', { ...R, ok: 'Ocho notas seguidas con dos dedos.' }),
        enteraDer.wait('La canción entera', 'El principio, la parte de en medio y otra vez el principio. Si dudas, para y mira: la nota te espera.',
          { by: 'finger', ok: 'Tu primera canción, de principio a fin.' }),
      ],
    },
    {
      id: 'c01-5',
      title: 'La mano izquierda',
      goal: 'Colocar la mano izquierda y tocar con sus dedos 2 y 3',
      minutes: 4,
      steps: [
        learn('La otra mano', 'La izquierda también se cuenta desde el pulgar, que es el 1. Sacúdela, súbela redonda y toca una tecla con el dedo que quieras.',
          { fig: 'dedosIzquierda', play: '', ok: 'Bienvenida, izquierda.' }),
        find('Primero el 3, luego el 2', 'En las dos negras del centro, el 3 va a la izquierda y el 2 a la derecha. Toca dos veces cada una.',
          'keys', 'C#4/3 C#4/3 D#4/2 D#4/2', { ...L, ok: 'Las teclas de siempre, con la otra mano.' }),
        learn('Como en un espejo', 'Junta las palmas. Cada dedo se apoya en su gemelo, que lleva el mismo número. Sepáralas y toca una tecla con la izquierda.',
          { fig: 'espejo', play: '', ok: 'Pulgar con pulgar y meñique con meñique.' }),
        find('Ahora empieza el 2', 'El 2 está a la derecha y el 3 a la izquierda. Tócalos por turnos, con calma.',
          'keys', 'D#4/2 C#4/3 D#4/2 C#4/3', { ...L, ok: 'Ya no se lían el 2 y el 3.' }),
        find('La izquierda escucha', 'Yo toco tres notas y tu izquierda las repite. Te digo solo los dedos.',
          'name', 'C#4/3 D#4/2 C#4/3', { ...L, listen: true, ok: 'La izquierda también tiene oído.' }),
        find('Una frase de cuatro', 'Escucha cuatro notas y repítelas. Las dos primeras son iguales.',
          'name', 'D#4/2 D#4/2 C#4/3 D#4/2', { ...L, listen: true, ok: 'Cuatro notas de memoria.' }),
        saludo.wait('Hola, izquierda', 'La derecha descansa en la pierna. Deja la izquierda posada sobre sus dos teclas y ve nota a nota.',
          { by: 'finger', ok: 'Tu izquierda ya ha tocado su primera pieza.' }),
      ],
    },
    {
      id: 'c01-6',
      title: 'La izquierda también canta',
      goal: 'Tocar «Bollitos calientes» con la mano izquierda',
      minutes: 4,
      steps: [
        learn('De dos negras a tres', 'Lleva el brazo izquierdo entero hasta las tres negras. Posa el 4, el 3 y el 2, y tócalas hacia la derecha.',
          { keys: 'F#4/4 G#4/3 A#4/2', hand: 'L', ok: 'El brazo viaja y la mano llega colocada.' }),
        find('De derecha a izquierda', 'Ahora al revés: 2, 3 y 4. A ver si lo reconoces.',
          'keys', 'A#4/2 G#4/3 F#4/4', { ...L, ok: 'Son los bollitos, con la otra mano.' }),
        learn('El codo, como un ala', 'Aletea un poco con el codo izquierdo. Si se mueve libre, el brazo está suelto. Déjalo caer y toca una tecla.',
          { play: '', ok: 'Con el codo suelto, los dedos bajan más fácil.' }),
        find('El estribillo', 'Escúchalo y repítelo con la izquierda, dos veces seguidas.',
          'keys', 'A#4/2 G#4/3 F#4/4 A#4/2 G#4/3 F#4/4', { ...L, listen: true, ok: 'Los mismos sonidos con otros dedos.' }),
        mitadIzq.wait('La primera mitad', 'El 2 empieza y el 4 termina. En las notas largas, comprueba que el codo sigue suelto.',
          { by: 'finger', ok: 'La izquierda ya va por la mitad.' }),
        find('La parte de en medio', 'Cuatro veces el 4 y cuatro veces el 3. Las teclas las recuerdas tú.',
          'name', 'F#4/4 F#4/4 F#4/4 F#4/4 G#4/3 G#4/3 G#4/3 G#4/3', { ...L, ok: 'El 4 izquierdo ha tocado cuatro seguidas.' }),
        enteraIzq.wait('La canción entera', 'La conoces de oído, así que deja que el oído te guíe. La izquierda suele ir más lenta y está bien.',
          { by: 'finger', ok: 'Una canción que ya tocas con cada mano.' }),
      ],
    },
    {
      id: 'c01-7',
      title: 'Una mano y luego la otra',
      goal: 'Repartir una melodía entre las dos manos, por turnos',
      minutes: 4,
      steps: [
        find('La izquierda, a su sitio', 'Posa el 3 y el 2 de la izquierda en las dos negras del centro. Toca 3, 2, 3.',
          'keys', 'C#4/3 D#4/2 C#4/3', { ...L, ok: 'Déjala ahí posada, que enseguida vuelve a tocar.' }),
        learn('Las dos en su sitio', 'La izquierda sigue en las dos negras y la derecha va a las tres. Mientras una toca, la otra espera posada en sus teclas. Toca una cualquiera.',
          { fig: 'turnos', play: '', ok: 'Las dos manos, listas a la vez.' }),
        find('La derecha contesta', 'Sin levantar la izquierda, toca con la derecha 2, 3 y 4.',
          'keys', 'F#4/2 G#4/3 A#4/4', { ...R, ok: 'Una pregunta y la otra responde.' }),
        charlaCorta.wait('Pregunta y respuesta', 'La izquierda pregunta con tres notas y la derecha contesta con otras tres. Nunca tocan a la vez.',
          { by: 'finger', ok: 'Has cambiado de mano sin perder el hilo.' }),
        learn('La mano que espera', 'Mírala. Si se ha levantado o está tensa, vuelve a posarla redonda sobre sus teclas. Luego toca una y seguimos.',
          { play: '', ok: 'Esperar sin tensión también es tocar.' }),
        find('Otra pregunta', 'Con la izquierda, 2, 2 y 3. Las teclas ya las conoces.',
          'name', 'D#4/2 D#4/2 C#4/3', { ...L, ok: 'Falta la respuesta.' }),
        find('Y su respuesta', 'La derecha contesta con 4, 4 y 3.',
          'name', 'A#4/4 A#4/4 G#4/3', { ...R, ok: 'Pregunta y respuesta, bien emparejadas.' }),
        charla.wait('Charla entre dos manos', 'Ocho turnos en total. Antes de cada uno, mira qué mano entra: la otra se queda posada y tranquila.',
          { by: 'finger', ok: 'Tus dos manos ya saben hablarse.' }),
      ],
    },
  ],
};
