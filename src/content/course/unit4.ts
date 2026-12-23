import type { Unit } from '../types.ts';
import { chord, DO_L, DO_R, find, learn, tune } from './helpers.ts';

const hansL = tune('u4-l1', 'hans-izquierda', {
  title: 'El pequeño Hans, con la izquierda', composer: 'Tradicional alemana', level: 2, bpm: 72, lf: DO_L,
  left: `G3:1 E3 E3:2 | F3:1 D3 D3:2 | C3:1 D3 E3 F3 | G3 G3 G3:2 |
         G3:1 E3 E3:2 | F3:1 D3 D3:2 | C3:1 E3 G3 G3 | C3:4`,
});

const cimientos = tune('u4-l2', 'cimientos', {
  title: 'Cimientos', level: 2, bpm: 72, lf: DO_L,
  left: `C3:2 C3 | F3:2 F3 | G3:2 G3 | C3:4 |
         C3:2 G3 | F3:2 C3 | G3:2 G3 | C3:4`,
});
const caminante = tune('u4-l2', 'caminante', {
  title: 'Bajo caminante', level: 2, bpm: 76, lf: DO_L,
  left: `C3:1 D3 E3 C3 | F3:1 E3 D3:2 | E3:1 F3 G3 E3 | D3:2 G3 |
         C3:1 D3 E3 C3 | F3:1 E3 D3:2 | G3:1 F3 E3 D3 | C3:4`,
});

const pregunta = tune('u4-l3', 'pregunta', {
  title: 'Pregunta y respuesta', level: 2, bpm: 72, rf: DO_R, lf: DO_L,
  right: `C4:1 D4 E4 F4 | G4:2 E4 | R:4 | R:4 |
          F4:1 E4 D4 F4 | E4:2 C4 | R:4 | R:4`,
  left: `R:4 | R:4 | C3:1 D3 E3 F3 | G3:2 E3 |
         R:4 | R:4 | F3:1 E3 D3 D3 | C3:4`,
});
const eco = tune('u4-l3', 'eco', {
  title: 'Eco en el valle', level: 2, bpm: 76, rf: DO_R, lf: DO_L,
  right: `E4:1 D4 C4:2 | R:4 | E4:1 F4 G4:2 | R:4 |
          G4:1 F4 E4 D4 | R:4 | E4:1 D4 C4:2 | R:4`,
  left: `R:4 | E3:1 D3 C3:2 | R:4 | E3:1 F3 G3:2 |
         R:4 | G3:1 F3 E3 D3 | R:4 | E3:1 D3 C3:2`,
});

const espejo = tune('u4-l4', 'espejo', {
  title: 'Espejo', level: 2, bpm: 66, rf: DO_R, lf: DO_L,
  right: `E4:2 F4 | G4:4 | F4:2 E4 | D4:4 |
          E4:2 F4 | G4:2 E4 | D4:2 F4 | G4:4`,
  left: `E3:2 D3 | C3:4 | D3:2 E3 | F3:4 |
         E3:2 D3 | C3:2 E3 | F3:2 D3 | C3:4`,
});
const corderitoBajo = tune('u4-l4', 'corderito-bajo', {
  title: 'María tenía un corderito, a dos manos', composer: 'Tradicional', level: 2, bpm: 66, rf: DO_R, lf: DO_L,
  right: `E4:1 D4 C4 D4 | E4 E4 E4:2 | D4:1 D4 D4:2 | E4:1 G4 G4:2 |
          E4:1 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4`,
  left: `C3:4 | C3:4 | G3:4 | C3:4 |
         C3:4 | C3:4 | G3:4 | C3:4`,
});

export const unit4: Unit = {
  id: 'u4',
  title: 'La mano izquierda',
  summary: 'La izquierda aprende su sitio, hace de bajo y se junta con la derecha.',
  lessons: [
    {
      id: 'u4-l1',
      title: 'La izquierda en posición de Do',
      goal: 'Tocar una melodía de cinco notas con la mano izquierda',
      minutes: 5,
      steps: [
        learn('El meñique en el Do', 'Busca el siguiente Do a la izquierda del Do central y pon ahí el meñique, el dedo 5. Los demás caen en orden hasta el pulgar, que queda en el Sol.', { keys: DO_L, hand: 'L' }),
        find('Sube y baja', 'Un dedo por tecla: 5, 4, 3, 2, 1 al subir y el mismo camino de vuelta.', 'keys', 'C3 D3 E3 F3 G3 F3 E3 D3 C3', 'L'),
        find('Busca por el nombre', 'Los nombres son los mismos que en la derecha. Cambia el dedo que toca cada uno.', 'name', 'G3 E3 C3 F3 D3 G3 C3', 'L'),
        hansL.wait('Una melodía que ya conoces', 'Es «El pequeño Hans», ahora con la izquierda. Empieza en el Sol, con el pulgar.'),
        learn('Los dedos 4 y 5', 'Son los que menos fuerza tienen, y es normal que suenen más flojos. Si notas tensión, para, sacude la mano y vuelve más despacio.', { keys: 'C3/5 D3/4', hand: 'L' }),
        hansL.tempo('Con pulso', 'Intenta que el Do del meñique suene tan claro como el Sol del pulgar.'),
      ],
    },
    {
      id: 'u4-l2',
      title: 'El bajo',
      goal: 'Tocar con la izquierda las notas graves que sostienen una canción',
      minutes: 6,
      steps: [
        learn('Las notas que sostienen', 'La izquierda suele encargarse del bajo: notas graves, a menudo largas, que dan apoyo a la melodía. Con Do, Fa y Sol se acompañan muchísimas canciones.', { keys: 'C3/5 F3/2 G3/1', hand: 'L' }),
        find('Do, Fa y Sol', 'Dedos 5, 2 y 1, sin mirar la mano si puedes.', 'name', 'C3 G3 C3 F3 G3 C3', 'L'),
        cimientos.wait('Cimientos', 'Notas largas y firmes. Escucha cómo el Sol pide volver al Do.'),
        cimientos.tempo('Con pulso', 'Imagina que alguien canta encima: el bajo llega siempre puntual.'),
        learn('El bajo que camina', 'Un bajo también puede moverse paso a paso, con una nota en cada pulso. Tócalo muy igualado, como quien camina sin prisa.', { keys: DO_L, hand: 'L' }),
        caminante.wait('Bajo caminante', 'Casi todo son pasos a la tecla de al lado. Los dedos ya están en su sitio.'),
        caminante.tempo('Paso firme', 'Que ninguna nota suene más fuerte que las demás, tampoco las del pulgar.'),
      ],
    },
    {
      id: 'u4-l3',
      title: 'Manos por turnos',
      goal: 'Pasar la melodía de una mano a otra sin cortar el pulso',
      minutes: 7,
      steps: [
        learn('Las dos en su sitio', 'El pulgar derecho, en el Do central. El meñique izquierdo, una octava más abajo, en el siguiente Do hacia la izquierda. Un dedo por tecla en las dos manos.', { keys: `${DO_L} ${DO_R}` }),
        find('De una mano a otra', 'Primero la izquierda y después la derecha, con la misma nota: Do, Mi y Sol.', 'keys', 'C3 C4 E3 E4 G3 G4'),
        pregunta.wait('Pregunta y respuesta', 'La derecha toca dos compases y la izquierda le contesta con otros dos.'),
        pregunta.tempo('Sin cortes', 'El cambio de mano cae justo en el 1. Sigue contando mientras una mano descansa.'),
        learn('La mano que espera', 'Mientras una mano toca, la otra puede estar ya apoyada sobre sus teclas. Si está preparada, el cambio llega a tiempo.', { keys: `${DO_L} ${DO_R}` }),
        eco.wait('Eco en el valle', 'La izquierda repite lo que acaba de tocar la derecha, una octava más abajo.'),
        eco.tempo('Turnos más cortos', 'Ahora se cambia de mano en cada compás. Toca el eco un poco más suave.'),
      ],
    },
    {
      id: 'u4-l4',
      title: 'Las dos manos a la vez',
      goal: 'Tocar una melodía con un bajo sencillo debajo',
      minutes: 8,
      steps: [
        learn('Manos en espejo', 'Empieza por lo más cómodo: el mismo dedo en las dos manos. Cuando una sube, la otra baja, y los dos lados hacen el mismo gesto.', { keys: `${DO_L} ${DO_R}` }),
        chord('Dos notas a la vez', 'Una nota con cada mano y siempre con el mismo dedo. Baja las dos teclas en el mismo instante.', [
          ['Pulgares: Sol y Do', 'G3 C4'],
          ['Dedos 3: Mi y Mi', 'E3 E4'],
          ['Meñiques: Do y Sol', 'C3 G4'],
        ]),
        espejo.wait('Espejo', 'Las dos manos tocan siempre a la vez y con el mismo dedo. Mira solo el número de una de ellas.'),
        espejo.tempo('Espejo con pulso', 'Escucha si las dos notas suenan como una sola. Si una llega tarde, repite más despacio.'),
        learn('Una sostiene y la otra canta', 'La izquierda toca una nota larga y la mantiene abajo mientras la derecha sigue con la melodía. Las manos coinciden solo en el primer pulso de cada compás.', { keys: 'C3/5 G3/1', hand: 'L' }),
        corderitoBajo.wait('Una vieja conocida', 'La melodía del corderito con un bajo de redondas. Si te cuesta, toca antes solo la derecha.'),
        corderitoBajo.tempo('A dos manos', 'La izquierda pesa, la derecha canta. Mantén cada bajo hasta el final del compás.'),
      ],
    },
  ],
};
