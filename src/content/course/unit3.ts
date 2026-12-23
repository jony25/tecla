import type { Unit } from '../types.ts';
import { DO_L, DO_R, find, learn, tune } from './helpers.ts';

const corneta = tune('u3-l1', 'corneta', {
  title: 'Toque de corneta', level: 1, bpm: 76, rf: DO_R,
  right: `C4:1 C4 E4:2 | C4:1 E4 G4:2 | G4:1 E4 G4 E4 | C4:2 G4 |
          C4:1 C4 E4:2 | C4:1 E4 G4:2 | G4:1 G4 E4 E4 | C4:4`,
});

const hans = tune('u3-l2', 'hans', {
  title: 'El pequeño Hans', composer: 'Tradicional alemana', level: 1, bpm: 80, rf: DO_R,
  right: `G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 D4 E4 F4 | G4 G4 G4:2 |
          G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | C4:4`,
});

const piedras = tune('u3-l3', 'piedras', {
  title: 'De piedra en piedra', level: 2, bpm: 76, rf: DO_R,
  right: `C4:1 E4 G4 E4 | F4 D4 E4:2 | D4:1 F4 E4 C4 | D4:4 |
          C4:1 E4 G4 E4 | F4 D4 E4:2 | D4:1 F4 E4 D4 | C4:4`,
});

const FA_R = 'F4/1 G4/2 A4/3 B4/4 C5/5';
const ventana = tune('u3-l4', 'ventana', {
  title: 'Ventana abierta', level: 2, bpm: 76, rf: FA_R,
  right: `G4:1 A4 B4 C5 | A4:2 F4 | G4:1 B4 A4 B4 | C5:2 G4 |
          C5:1 B4 A4 G4 | A4:2 F4 | G4:1 A4 B4 G4 | C5:4`,
});

const orilla = tune('u3-l5', 'orilla', {
  title: 'La otra orilla', level: 2, bpm: 72, lf: DO_L,
  left: `C3:2 E3 | G3:2 E3 | F3:2 D3 | G3:4 |
         E3:2 G3 | F3:2 D3 | E3:2 D3 | C3:4`,
});

export const unit3: Unit = {
  id: 'u3',
  title: 'Leer el pentagrama',
  summary: 'Lees notas en clave de sol y en clave de fa, y las llevas al teclado.',
  lessons: [
    {
      id: 'u3-l1',
      title: 'La clave de sol',
      goal: 'Reconocer Do central, Mi y Sol escritos en el pentagrama',
      minutes: 6,
      steps: [
        learn('Cinco líneas y una clave', 'Las líneas del pentagrama se cuentan de abajo arriba. La clave de sol señala la segunda, y ahí se escribe el Sol. El Do central queda por debajo, con una línea corta para él solo.', { keys: 'C4/1 G4/5', staff: 'C4 G4', hand: 'R' }),
        find('Sol y Do central', 'Posición de Do. Toca las dos teclas y recuerda dónde se escribe cada una.', 'keys', 'G4 C4 G4 C4', 'R'),
        find('Ahora, leyendo', 'Nota en la segunda línea: Sol. Nota con su propia línea corta, llamada línea adicional: Do central.', 'staff', 'C4 G4 G4 C4 G4', 'R'),
        learn('El Mi, en la primera línea', 'La línea de más abajo es la del Mi. Con Do, Mi y Sol ya tienes tres puntos de apoyo para situar todas las demás.', { keys: 'C4/1 E4/3 G4/5', staff: 'C4 E4 G4', hand: 'R' }),
        find('Tres notas escritas', 'Mira primero en qué línea está la nota y después busca la tecla.', 'staff', 'E4 C4 G4 E4 G4 C4', 'R'),
        corneta.wait('Toque de corneta', 'Una melodía hecha solo con las tres notas que ya sabes leer.'),
        corneta.tempo('Con pulso', 'Los dedos 1, 3 y 5 hacen todo el trabajo. El 2 y el 4 descansan sobre sus teclas.'),
      ],
    },
    {
      id: 'u3-l2',
      title: 'Líneas y espacios',
      goal: 'Leer las cinco notas que van de Do a Sol',
      minutes: 6,
      steps: [
        learn('También se escribe entre líneas', 'Las notas ocupan líneas y espacios por turnos. El Re va pegado por debajo a la primera línea, el Mi va en esa línea y el Fa, en el primer espacio.', { keys: 'D4/2 E4/3 F4/4', staff: 'D4 E4 F4', hand: 'R' }),
        find('Re, Mi y Fa', 'Posición de Do. Toca las tres notas del centro de la mano.', 'keys', 'D4 E4 F4 E4 D4', 'R'),
        find('En orden', 'De Do a Sol y vuelta. Mira cómo suben y bajan por el pentagrama igual que por el teclado.', 'staff', 'C4 D4 E4 F4 G4 F4 E4 D4 C4', 'R'),
        find('Salteadas', 'Apóyate en las que ya conoces: Do con su línea adicional, Mi en la primera línea y Sol en la segunda.', 'staff', 'E4 G4 F4 D4 C4 F4 G4', 'R'),
        hans.wait('El pequeño Hans', 'Una canción infantil alemana que usa las cinco notas. Empieza en el Sol, con el dedo 5.'),
        hans.tempo('Con pulso', 'Muchos compases terminan en una nota larga. Aprovéchala para mirar lo que viene.'),
      ],
    },
    {
      id: 'u3-l3',
      title: 'Pasos y saltos',
      goal: 'Leer por la distancia entre notas, sin nombrarlas una a una',
      minutes: 6,
      steps: [
        learn('Pasos', 'De una línea al espacio de al lado hay un paso, y tocas la tecla blanca vecina. Si la nota siguiente está a la misma altura, repites la tecla.', { keys: 'C4/1 D4/2 E4/3', staff: 'C4 D4 E4', hand: 'R' }),
        find('Solo pasos', 'Lee la primera nota y, desde ahí, fíjate en si la siguiente sube, baja o se repite.', 'staff', 'C4 D4 E4 E4 F4 G4 F4 F4 E4', 'R'),
        learn('Saltos', 'De una línea a la línea siguiente, o de un espacio al siguiente, hay un salto: dejas una tecla blanca en medio. Do, Mi y Sol van de línea en línea.', { keys: 'C4/1 E4/3 G4/5', staff: 'C4 E4 G4', hand: 'R' }),
        find('Pasos y saltos', 'Es el comienzo de la melodía que viene ahora. Lee la distancia antes de mover el dedo.', 'staff', 'C4 E4 G4 E4 F4 D4 E4', 'R'),
        piedras.wait('De piedra en piedra', 'La melodía completa. Los cinco dedos siguen en su sitio, también en los saltos.'),
        piedras.tempo('Con pulso', 'Mira siempre una nota por delante de la que tocas.'),
      ],
    },
    {
      id: 'u3-l4',
      title: 'Hasta el Do agudo',
      goal: 'Leer y tocar las notas que siguen por encima del Sol',
      minutes: 7,
      steps: [
        learn('La, Si y Do', 'Por encima del Sol siguen el La, en el segundo espacio, el Si, en la tercera línea, y el Do agudo, en el tercer espacio. Para llegar, lleva el pulgar al Fa.', { keys: FA_R, staff: 'A4 B4 C5', hand: 'R' }),
        find('La nueva posición', 'Pulgar en el Fa y un dedo por tecla hasta el Do agudo.', 'keys', 'F4 G4 A4 B4 C5', 'R'),
        find('Lee las nuevas', 'El La y el Do van en espacios. El Si queda entre los dos, en la línea del centro.', 'staff', 'G4 A4 B4 C5 A4 B4 G4 C5', 'R'),
        ventana.wait('Ventana abierta', 'El pulgar se queda en el Fa durante toda la pieza. Termina en el Do agudo.'),
        ventana.tempo('Con pulso', 'Las dos mitades empiezan distinto: la primera sube hacia el Do y la segunda baja desde él.'),
        learn('Los cuatro espacios', 'De abajo arriba, los espacios son Fa, La, Do y Mi. Memoriza esas cuatro notas y tendrás cerca cualquier otra del pentagrama.', { keys: 'F4 A4 C5 E5', staff: 'F4 A4 C5 E5', hand: 'R' }),
        find('Todas en espacios', 'Cuenta los espacios de abajo arriba. Usa los dedos que te resulten cómodos.', 'staff', 'F4 A4 C5 E5 C5 F4 E5 A4', 'R'),
      ],
    },
    {
      id: 'u3-l5',
      title: 'La clave de fa',
      goal: 'Leer las notas graves de la mano izquierda',
      minutes: 7,
      steps: [
        learn('El pentagrama de las notas graves', 'La mano izquierda suele leerse en clave de fa. Sus dos puntos rodean la cuarta línea, la del Fa. El Sol va en el espacio de encima. Tócalos con el 2 y el 1.', { keys: 'F3/2 G3/1', staff: 'F3 G3', hand: 'L' }),
        find('Fa y Sol con la izquierda', 'Búscalos a la izquierda del Do central. Índice en el Fa y pulgar en el Sol.', 'keys', 'F3 G3 F3 G3', 'L'),
        learn('Baja hasta el Do', 'Desde el Fa bajas paso a paso: Mi en el tercer espacio, Re en la tercera línea y Do en el segundo espacio. Los tocan los dedos 3, 4 y 5.', { keys: 'C3/5 D3/4 E3/3', staff: 'E3 D3 C3', hand: 'L' }),
        find('En orden', 'Baja del Fa al Do y sube hasta el Sol, siempre a la nota de al lado.', 'staff', 'F3 E3 D3 C3 D3 E3 F3 G3', 'L'),
        find('Salteadas', 'Dos apoyos: el Fa entre los puntos de la clave y el Do en el segundo espacio.', 'staff', 'F3 C3 G3 E3 C3 D3 F3 C3', 'L'),
        orilla.wait('La otra orilla', 'Tu primera melodía con la mano izquierda. Son notas largas, así que tienes tiempo para preparar cada dedo.'),
        orilla.tempo('Con pulso', 'Casi todas las notas duran dos pulsos. Deja la muñeca suelta y el codo un poco separado del cuerpo.'),
      ],
    },
  ],
};
