import type { Unit } from '../types.ts';
import { DO_L, DO_R, find, learn, tune } from './helpers.ts';

const vuelvo = tune('c08-1', 'vuelvo-al-fa', {
  title: 'Siempre vuelvo al Fa', level: 1, bpm: 60, lf: DO_L,
  left: `F3:1 G3 F3:2 | F3:1 E3 F3:2 | F3:1 G3 F3 E3 | F3:4 |
         G3:1 G3 F3:2 | E3:1 E3 F3:2 | F3:1 G3 F3 E3 | F3:4`,
});

const cuco = tune('c08-2', 'cuco-grave', {
  title: 'Un cuco más grave', level: 1, bpm: 60, meter: [3, 4], lf: DO_L,
  left: `G3:1 E3 R | G3 E3 R | F3 F3 G3 | F3:3 |
         G3:1 E3 R | G3 E3 R | F3 G3 F3 | E3:3`,
});

const corderito = tune('c08-3', 'corderito', {
  title: 'El corderito, con la izquierda', composer: 'Tradicional', level: 1, bpm: 62, lf: DO_L,
  left: `E3:1 D3 C3 D3 | E3 E3 E3:2 | D3:1 D3 D3:2 | E3:1 G3 G3:2 |
         E3:1 D3 C3 D3 | E3 E3 E3 E3 | D3 D3 E3 D3 | C3:4`,
});

const DIN_R = 'C4:1 R C4:2 | C4:1 R C4:2';
const DIN_L = 'R:1 G3 R:2 | R:1 G3 R:2';
const din = tune('c08-4', 'din-don-dan', {
  title: 'Din, don, dan', composer: 'Tradicional francesa', level: 1, bpm: 58, rf: DO_R, lf: DO_L,
  right: DIN_R, left: DIN_L,
});
const martinillo = tune('c08-4', 'martinillo', {
  title: 'Martinillo, de mano en mano', composer: 'Tradicional francesa', level: 1, bpm: 60, rf: DO_R, lf: DO_L,
  right: `C4:1 D4 E4 C4 | R:4 | E4:1 F4 G4:2 | R:4 | ${DIN_R}`,
  left: `R:4 | C3:1 D3 E3 C3 | R:4 | E3:1 F3 G3:2 | ${DIN_L}`,
});

const HANS_A = 'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 D4 E4 F4 | G4 G4 G4:2';
const HANS_L = 'C3:4 | G3:4 | C3:4 | G3:4';
const HANS = { level: 2, bpm: 54, rf: DO_R, lf: DO_L } as const;
const columnas = tune('c08-5', 'columnas', {
  ...HANS, title: 'Cuatro columnas',
  right: 'G4:4 | F4:4 | C4:4 | G4:4', left: HANS_L,
});
const hansMitad = tune('c08-5', 'hans-primera-mitad', {
  ...HANS, title: 'El pequeño Hans, la primera mitad', composer: 'Tradicional alemana', right: HANS_A, left: HANS_L,
});
const hans = tune('c08-5', 'hans', {
  ...HANS, title: 'El pequeño Hans, a dos manos', composer: 'Tradicional alemana',
  right: `${HANS_A} | G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | C4:4`,
  left: `${HANS_L} | C3:4 | G3:4 | C3:4 | C3:4`,
});

export const unit: Unit = {
  id: 'c08',
  title: 'Leer la mano izquierda',
  summary: 'La izquierda tiene su propio dibujo, y acabas leyendo los dos a la vez.',
  lessons: [
    {
      id: 'c08-1',
      title: 'La clave de Fa',
      goal: 'Encontrar el Fa de la izquierda gracias a los dos puntos de su clave',
      minutes: 4,
      steps: [
        find('Ahora, la otra mano', 'Izquierda en su sitio: meñique en el Do grave y pulgar en el Sol. Baja Sol, Fa y Mi.', 'keys', 'G3/1 F3/2 E3/3', { hand: 'L', ok: 'La izquierda se acuerda de su casa.' }),
        learn('Un dibujo para la izquierda', 'La izquierda toca más grave y usa otra clave, la de Fa. Sus dos puntos abrazan una línea: la del Fa. Tócalo con el índice.', { keys: 'F3/2', staff: 'F3', hand: 'L', ok: 'Busca los dos puntos y tendrás el Fa.' }),
        find('Un paso arriba', 'Aquí también, si el dibujo sube, vas a la derecha. Empieza en el Fa.', 'staff', 'F3/2 G3/1 F3/2 G3/1 F3/2', { hand: 'L', ok: 'Un paso encima del Fa, el Sol.' }),
        find('Un paso abajo', 'Otra vez desde el Fa, ahora hacia abajo. Le toca al corazón.', 'staff', 'F3/2 E3/3 F3/2 E3/3 F3/2', { hand: 'L', ok: 'Un paso debajo del Fa, el Mi.' }),
        find('Mira mientras suena', 'Escucha la frase y síguela con los ojos. Después la tocas tú, empezando en el Fa.', 'staff', 'F3/2 G3/1 F3/2 E3/3 F3/2', { hand: 'L', listen: true, ok: 'Tus ojos y tu oído decían lo mismo.' }),
        vuelvo.wait('Siempre vuelvo al Fa', 'La melodía sale del Fa, da un paso y regresa. Ten el índice bien posado en su tecla.', { ok: 'El Fa ya es tu punto de partida.' }),
        vuelvo.tempo('Volver, con pulso', 'Cuenta en voz alta. Los pasos son pequeños, así que la mano casi no se mueve.', { ok: 'Ida y vuelta sin perder el Fa.' }),
      ],
    },
    {
      id: 'c08-2',
      title: 'Sol, Fa y Mi escritos',
      goal: 'Leer Sol, Fa y Mi con el pulgar, el índice y el corazón izquierdos',
      minutes: 4,
      steps: [
        find('Desde los dos puntos', 'Encuentra el Fa entre los puntos de la clave y sigue el dibujo.', 'staff', 'F3/2 E3/3 F3/2 G3/1 F3/2', { hand: 'L', ok: 'Abajo, arriba y a casa.' }),
        learn('El Sol, en lo alto', 'El Sol ocupa el espacio más alto del pentagrama, justo encima de la línea del Fa. Es para el pulgar, apoyado de lado.', { keys: 'G3/1', staff: 'G3', hand: 'L', ok: 'El hueco de arriba es tu pulgar.' }),
        find('Pulgar o índice', 'En el hueco de arriba, Sol. En la línea de los puntos, Fa.', 'staff', 'G3/1 F3/2 G3/1 G3/1 F3/2', { hand: 'L', ok: 'Hueco y línea, pulgar e índice.' }),
        learn('El Mi, bajo los puntos', 'El Mi va en el espacio que queda debajo de la línea del Fa. Es del corazón. Baja los tres, uno a uno.', { keys: 'G3/1 F3/2 E3/3', staff: 'G3 F3 E3', hand: 'L', ok: 'Hueco, línea, hueco.' }),
        find('Los tres, mezclados', 'Primero mira y luego toca. Si dudas, vuelve a los dos puntos.', 'staff', 'E3/3 G3/1 F3/2 E3/3 F3/2 G3/1', { hand: 'L', ok: 'Tres notas graves, leídas por ti.' }),
        find('¿Te suena?', 'Empieza en el Mi, repítelo y sigue el dibujo.', 'staff', 'E3/3 E3/3 F3/2 G3/1 G3/1 F3/2 E3/3', { hand: 'L', ok: 'El Himno a la alegría, con voz grave.' }),
        cuco.wait('Un cuco más grave', 'De Sol a Mi hay un salto: el índice se queda quieto. En los silencios, suelta la muñeca.', { ok: 'El cuco ha contestado desde abajo.' }),
        cuco.tempo('El cuco grave, con pulso', 'Se cuenta de tres en tres. Tres golpes de entrada y empieza el pulgar.', { ok: 'Uno, dos y silencio. Muy de cuco.' }),
      ],
    },
    {
      id: 'c08-3',
      title: 'Re y Do escritos',
      goal: 'Leer las cinco notas de la mano izquierda, del Do al Sol',
      minutes: 5,
      steps: [
        find('Las tres de arriba', 'Sol en el hueco alto, Fa en su línea y Mi debajo.', 'staff', 'G3/1 E3/3 F3/2 G3/1', { hand: 'L', ok: 'Esas tres ya son tuyas.' }),
        learn('El Re, en el centro', 'El Re está en la línea del medio, con dos por encima y dos por debajo. Baja del Mi al Re, del corazón al anular.', { keys: 'E3/3 D3/4', staff: 'E3 D3', hand: 'L', ok: 'La línea del centro es del anular.' }),
        find('Alrededor del Re', 'Busca siempre la línea del medio. Desde ahí, un paso o un salto.', 'staff', 'D3/4 E3/3 D3/4 F3/2 D3/4', { hand: 'L', ok: 'El anular ha trabajado de firme.' }),
        learn('El Do grave', 'Un paso por debajo del Re, en su hueco, está el Do. Deja que el peso del brazo llegue hasta el meñique y tócalo.', { keys: 'E3/3 D3/4 C3/5', staff: 'E3 D3 C3', hand: 'L', ok: 'El meñique, con el brazo detrás.' }),
        find('Las cinco, salteadas', 'Un dedo para cada nota. No mires la mano, ella sabe dónde está.', 'staff', 'C3/5 E3/3 G3/1 F3/2 D3/4 C3/5', { hand: 'L', ok: 'Tu mano izquierda, entera y por escrito.' }),
        find('Una canción escondida', 'Empieza en el Mi. Dentro de siete notas sabrás cuál es.', 'staff', 'E3/3 D3/4 C3/5 D3/4 E3/3 E3/3 E3/3', { hand: 'L', ok: 'Era el corderito, un poco más grave.' }),
        corderito.wait('El corderito', 'Con la izquierda y leyendo. En el cuarto compás el corazón salta al pulgar.', { ok: 'Ese corderito ya va a todas partes.' }),
        corderito.tempo('El corderito, con pulso', 'Que el meñique suene igual de claro que el pulgar. No hace falta apretar, solo dejar caer.', { ok: 'Las dos manos saben leer.' }),
      ],
    },
    {
      id: 'c08-4',
      title: 'Los dos pentagramas',
      goal: 'Saber qué mano toca cada pentagrama y pasar de una a otra',
      minutes: 5,
      steps: [
        find('La derecha, primero', 'Clave de Sol, mano derecha. Empieza en la rayita.', 'staff', 'C4/1 D4/2 E4/3 C4/1', { hand: 'R', ok: 'El despertar de Martinillo.' }),
        find('La izquierda contesta', 'Clave de Fa, mano izquierda. Empieza con el meñique, en el Do grave.', 'staff', 'C3/5 D3/4 E3/3 C3/5', { hand: 'L', ok: 'La misma frase, en el otro dibujo.' }),
        learn('Uno encima del otro', 'En el piano los dos se escriben juntos: arriba lo de la derecha, abajo lo de la izquierda. Coloca las manos y toca un Do con cada una.', { keys: `${DO_L} ${DO_R}`, play: 'C3 C4', ok: 'Abajo la izquierda, arriba la derecha.' }),
        find('Arriba', 'Con la derecha, tres notas que suben desde la primera línea.', 'staff', 'E4/3 F4/4 G4/5', { hand: 'R', ok: 'Martinillo sigue preguntando.' }),
        find('Abajo', 'Con la izquierda, tres notas que suben desde el Mi hasta el hueco más alto.', 'staff', 'E3/3 F3/2 G3/1', { hand: 'L', ok: 'La izquierda no se queda atrás.' }),
        din.wait('Din, don, dan', 'Estas campanas ya las conoces. Míralas escritas: arriba el Do, abajo el Sol y otra vez arriba.', { ok: 'Tus pulgares hacen de campanario.' }),
        martinillo.wait('De mano en mano', 'La derecha pregunta y la izquierda repite. Al final, las campanas de los pulgares.', { ok: 'Has leído arriba y abajo sin perderte.' }),
        martinillo.tempo('Martinillo, con pulso', 'La mano que calla ya está posada para su turno. No dejes de contar al cambiar.', { ok: 'Ni un hueco entre una mano y la otra.' }),
      ],
    },
    {
      id: 'c08-5',
      title: 'Leer con las dos manos',
      goal: 'Leer una canción corta con las dos manos a la vez',
      minutes: 6,
      steps: [
        find('La parte de arriba', 'Con la derecha, el comienzo de una canción que leíste hace poco.', 'staff', 'G4/5 E4/3 E4/3 F4/4 D4/2 D4/2', { hand: 'R', ok: 'Vuelve el pequeño Hans.' }),
        find('La parte de abajo', 'La izquierda es nueva y solo tiene dos notas: el Do del meñique y el Sol del pulgar.', 'staff', 'C3/5 G3/1 C3/5 G3/1', { hand: 'L', ok: 'Dos notas bastan para sostenerla.' }),
        learn('En la misma columna', 'Si una nota de arriba y una de abajo están alineadas, suenan juntas. Lee primero la de abajo. Aquí, los dos meñiques: Do y Sol.', { keys: 'C3/5 G4/5', ok: 'Ahora probamos a bajarlas juntas.' }),
        columnas.wait('Cuatro columnas', 'En cada compás, una nota abajo y otra arriba. Pon los dos dedos encima y bájalos en el mismo instante.', { ok: 'Dos notas que caen como una sola.' }),
        hansMitad.wait('La primera mitad', 'Las mismas columnas, con la melodía entre una y otra. La nota de abajo dura todo el compás.', { ok: 'La izquierda sostiene y la derecha canta.' }),
        hans.wait('El pequeño Hans', 'Entero y a dos manos. En cada columna mira abajo, luego arriba, y sigue con la melodía.', { ok: 'Dos pentagramas y una sola canción.' }),
        hans.tempo('Hans, con pulso', 'Va despacio para que te dé tiempo a leer. En las notas largas, busca ya la columna que viene.', { ok: 'Así se lee en el piano: a dos manos.' }),
      ],
    },
  ],
};
