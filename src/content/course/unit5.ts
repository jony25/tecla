import type { Unit } from '../types.ts';
import { chord, DO_L, DO_R, find, L_DO, L_FA, L_SOL, learn, tune } from './helpers.ts';

const primerAcorde = tune('u5-l1', 'primer-acorde', {
  title: 'Tres luces', level: 2, bpm: 63, rf: DO_R, lf: DO_L,
  right: `E4:1 F4 G4:2 | E4:1 D4 C4:2 | D4:1 E4 F4 D4 | E4:4 |
          E4:1 F4 G4:2 | E4:1 D4 C4:2 | D4:1 F4 E4 D4 | C4:4`,
  left: `${L_DO}:4 | ${L_DO}:4 | G3:4 | ${L_DO}:4 |
         ${L_DO}:4 | ${L_DO}:4 | G3:4 | ${L_DO}:4`,
});

const tresCasas = tune('u5-l2', 'tres-casas', {
  title: 'Tres casas', level: 2, bpm: 69,
  right: `C4/1:1 E4/3 G4/5 E4/3 | [C4/1 E4/3 G4/5]:4 |
          F4/1:1 A4/3 C5/5 A4/3 | [F4/1 A4/3 C5/5]:4 |
          G4/1:1 B4/3 D5/5 B4/3 | [G4/1 B4/3 D5/5]:4 |
          C4/1:1 E4/3 G4/5 E4/3 | [C4/1 E4/3 G4/5]:4`,
});

const R_DO = '[C4/1 E4/3 G4/5]';
const R_LAM = '[A3/1 C4/3 E4/5]';
const R_FA = '[F3/1 A3/3 C4/5]';
const R_SOL = '[G3/1 B3/3 D4/5]';
const cuatro = tune('u5-l3', 'cuatro-acordes', {
  title: 'Balada de los cuatro acordes', level: 3, bpm: 66,
  right: `${R_DO}:2 ${R_DO}:2 | ${R_LAM}:2 ${R_LAM}:2 | ${R_FA}:2 ${R_FA}:2 | ${R_SOL}:4 |
          C4/1:1 E4/3 G4/5 E4/3 | A3/1:1 C4/3 E4/5 C4/3 | F3/1:1 A3/3 G3/1 B3/3 | ${R_DO}:4`,
});

const cambios = tune('u5-l4', 'cambios-suaves', {
  title: 'Cambios suaves', level: 3, bpm: 66, rf: DO_R,
  right: `G4:2 E4 | F4:4 | E4:2 C4 | D4:4 |
          G4:2 E4 | F4:2 C4 | D4:1 E4 D4:2 | C4:4`,
  left: `${L_DO}:4 | ${L_FA}:4 | ${L_DO}:4 | ${L_SOL}:4 |
         ${L_DO}:4 | ${L_FA}:4 | ${L_SOL}:4 | ${L_DO}:4`,
});

/** Acordes rotos en negras: abajo, arriba, en medio, arriba. */
const ROTO_DO = 'C3/5:1 G3/1 E3/3 G3/1';
const ROTO_FA = 'C3/5:1 A3/1 F3/2 A3/1';
const ROTO_SOL = 'B2/5:1 G3/1 D3/3 G3/1';
const balanceo = tune('u5-l5', 'balanceo', {
  title: 'Balanceo', level: 3, bpm: 76,
  left: `${ROTO_DO} | ${ROTO_FA} | ${ROTO_SOL} | ${L_DO}:4`,
});
const barca = tune('u5-l5', 'barca', {
  title: 'Barca en calma', level: 3, bpm: 72, rf: DO_R,
  right: `E4:2 G4 | F4:4 | E4:2 C4 | D4:4 |
          E4:2 G4 | F4:2 C4 | D4:2 D4 | C4:4`,
  left: `${ROTO_DO} | ${ROTO_FA} | ${ROTO_DO} | ${ROTO_SOL} |
         ${ROTO_DO} | ${ROTO_FA} | ${ROTO_SOL} | ${L_DO}:4`,
});
const santos = tune('u5-l5', 'santos', {
  title: 'Cuando los santos', composer: 'Espiritual tradicional', level: 3, bpm: 88, pickup: 3, rf: DO_R,
  right: `C4:1 E4 F4 | G4:4 | R:1 C4 E4 F4 | G4:4 | R:1 C4 E4 F4 |
          G4:2 E4 | C4:2 E4 | D4:4 | R:1 E4 E4 D4 |
          C4:3 C4:1 | E4:2 G4:1 G4 | F4:4 | R:2 E4:1 F4 |
          G4:2 E4 | C4:2 D4 | C4:4`,
  left: `R:3 | ${L_DO}:4 | ${L_DO}:4 | ${L_DO}:4 | ${L_DO}:4 |
         ${L_DO}:4 | ${L_DO}:4 | ${L_SOL}:4 | ${L_SOL}:4 |
         ${L_DO}:4 | ${L_DO}:4 | ${L_FA}:4 | ${L_FA}:4 |
         ${L_DO}:4 | ${L_DO}:2 ${L_SOL}:2 | ${L_DO}:4`,
});

export const unit5: Unit = {
  id: 'u5',
  title: 'Acordes',
  summary: 'Tocas los acordes de Do, Fa, Sol y La menor, y acompañas con ellos una canción.',
  lessons: [
    {
      id: 'u5-l1',
      title: 'El acorde de Do',
      goal: 'Tocar tres notas que suenen exactamente a la vez',
      minutes: 7,
      steps: [
        learn('Tres notas juntas', 'Un acorde son tres o más notas que suenan a la vez. El de Do mayor junta Do, Mi y Sol, dejando una tecla blanca libre entre cada una. Dedos 1, 3 y 5.', { keys: 'C4/1 E4/3 G4/5', hand: 'R' }),
        find('De una en una', 'Toca las tres notas por separado, con los otros dedos apoyados sobre sus teclas.', 'keys', 'C4 E4 G4 E4 C4', 'R'),
        chord('Ahora, a la vez', 'Primero dos notas y después las tres. Baja el brazo entero con los dedos firmes.', [
          ['Do y Sol', 'C4 G4'],
          ['Do y Mi', 'C4 E4'],
          ['Do mayor', 'C4 E4 G4'],
        ], 'R'),
        learn('Con la izquierda', 'Son las mismas tres notas, una octava más abajo. Cambian los dedos: el 5 en el Do, el 3 en el Mi y el 1 en el Sol.', { keys: 'C3/5 E3/3 G3/1', hand: 'L' }),
        chord('Do mayor con la izquierda', 'Si una nota no suena, revisa si el dedo 3 baja a la vez que los otros dos.', [
          ['Do y Sol', 'C3 G3'],
          ['Do mayor', 'C3 E3 G3'],
        ], 'L'),
        primerAcorde.wait('Tres luces', 'La izquierda mantiene el acorde y la derecha canta. En dos compases, el bajo es solo un Sol.'),
        primerAcorde.tempo('Con pulso', 'Toca el acorde algo más suave que la melodía para que esta se oiga por encima.'),
      ],
    },
    {
      id: 'u5-l2',
      title: 'Fa mayor y Sol mayor',
      goal: 'Cambiar entre los acordes de Do, Fa y Sol con la mano derecha',
      minutes: 6,
      steps: [
        learn('Fa mayor', 'Conserva la forma del acorde de Do y muévela tres teclas blancas hacia la derecha. Con el 1, el 3 y el 5 en Fa, La y Do tienes el acorde de Fa mayor.', { keys: 'F4/1 A4/3 C5/5', hand: 'R' }),
        chord('De Do a Fa', 'Levanta la mano con la forma hecha y déjala caer en el sitio nuevo.', [
          ['Do mayor', 'C4 E4 G4'],
          ['Fa mayor', 'F4 A4 C5'],
          ['Do mayor', 'C4 E4 G4'],
          ['Fa mayor', 'F4 A4 C5'],
        ], 'R'),
        learn('Sol mayor', 'Una tecla blanca más a la derecha está Sol mayor: Sol, Si y Re. Al oírlo se nota que la música quiere volver a Do.', { keys: 'G4/1 B4/3 D5/5', hand: 'R' }),
        chord('Los tres acordes', 'De Fa a Sol la mano se mueve una sola tecla. De Sol a Do, el salto es mayor: mira antes adónde va el pulgar.', [
          ['Fa mayor', 'F4 A4 C5'],
          ['Sol mayor', 'G4 B4 D5'],
          ['Do mayor', 'C4 E4 G4'],
        ], 'R'),
        tresCasas.wait('Tres casas', 'Cada acorde suena primero nota a nota y luego entero. Los dedos son siempre 1, 3 y 5.'),
        tresCasas.tempo('Con pulso', 'El acorde entero dura cuatro pulsos. Usa los últimos para mirar adónde va la mano.'),
      ],
    },
    {
      id: 'u5-l3',
      title: 'La menor y los cuatro acordes',
      goal: 'Distinguir un acorde menor y tocar una serie de cuatro acordes',
      minutes: 6,
      steps: [
        learn('La menor', 'Junta La, Do y Mi, otra vez con el 1, el 3 y el 5. La nota de en medio queda más cerca de la de abajo que en un acorde mayor, y por eso suena más melancólico.', { keys: 'A3/1 C4/3 E4/5', hand: 'R' }),
        chord('Mayor y menor', 'Escucha la diferencia. El Do y el Mi están en los dos acordes.', [
          ['La menor', 'A3 C4 E4'],
          ['Do mayor', 'C4 E4 G4'],
          ['La menor', 'A3 C4 E4'],
        ], 'R'),
        learn('Sigue al pulgar', 'Do, La menor, Fa y Sol, en ese orden, sostienen cientos de canciones. El pulgar baja de Do a La, de La a Fa, y sube a Sol. Los demás dedos van con él.', { keys: 'C4/1 A3/1 F3/1 G3/1', hand: 'R' }),
        chord('Los cuatro acordes', 'La forma de la mano se mantiene. Fa y Sol se tocan ahora por debajo del Do central.', [
          ['Do mayor', 'C4 E4 G4'],
          ['La menor', 'A3 C4 E4'],
          ['Fa mayor', 'F3 A3 C4'],
          ['Sol mayor', 'G3 B3 D4'],
        ], 'R'),
        cuatro.wait('Balada de los cuatro acordes', 'Primero, acordes enteros. Después, los mismos acordes nota a nota.'),
        cuatro.tempo('Con pulso', 'En el penúltimo compás, Fa y Sol duran solo dos pulsos cada uno. Prepáralo.'),
      ],
    },
    {
      id: 'u5-l4',
      title: 'Cambiar sin saltar',
      goal: 'Pasar de un acorde a otro moviendo muy poco la mano izquierda',
      minutes: 7,
      steps: [
        learn('Inversiones', 'Si cambias el orden de las notas, el acorde sigue siendo el mismo. A eso se le llama inversión. Fa mayor también puede ser Do, Fa, La, con el meñique quieto en el Do.', { keys: 'C3/5 F3/2 A3/1', hand: 'L' }),
        chord('De Do a Fa, muy cerca', 'El meñique no se mueve. El pulgar pasa del Sol al La y el 2 toca el Fa.', [
          ['Do mayor', 'C3 E3 G3'],
          ['Fa mayor', 'C3 F3 A3'],
          ['Do mayor', 'C3 E3 G3'],
        ], 'L'),
        learn('Sol mayor, al lado', 'Desde Do mayor, el meñique baja una tecla, al Si, y el 3 baja al Re. El pulgar se queda en el Sol. Si, Re y Sol forman el acorde de Sol mayor.', { keys: 'B2/5 D3/3 G3/1', hand: 'L' }),
        chord('Los tres, sin saltos', 'Antes de cada cambio, busca qué nota tienen en común los dos acordes.', [
          ['Do mayor', 'C3 E3 G3'],
          ['Sol mayor', 'B2 D3 G3'],
          ['Do mayor', 'C3 E3 G3'],
          ['Fa mayor', 'C3 F3 A3'],
          ['Do mayor', 'C3 E3 G3'],
        ], 'L'),
        cambios.wait('Cambios suaves', 'Un acorde por compás en la izquierda y una melodía tranquila en la derecha.'),
        cambios.tempo('Con pulso', 'Mantén cada acorde los cuatro pulsos y cambia justo en el 1.'),
      ],
    },
    {
      id: 'u5-l5',
      title: 'Acompañar una melodía',
      goal: 'Tocar una melodía con la derecha y acordes con la izquierda',
      minutes: 8,
      steps: [
        learn('El acorde roto', 'Puedes repartir las notas del acorde por el compás: la de abajo, la de arriba, la de en medio y otra vez la de arriba. En Do mayor queda Do, Sol, Mi, Sol.', { keys: 'C3/5 E3/3 G3/1', hand: 'L' }),
        balanceo.wait('Solo la izquierda', 'El mismo dibujo con Do, Fa y Sol. La muñeca se balancea con suavidad de un lado a otro.'),
        barca.wait('Barca en calma', 'La derecha añade notas largas sobre ese balanceo. Une las manos despacio.'),
        barca.tempo('Con pulso', 'La izquierda no para nunca y te sirve de reloj. Tócala más suave que la melodía.'),
        learn('I, IV y V', 'En la escala de Do, el acorde de Do es el I, Fa es el IV y Sol es el V. El I suena a reposo, el IV se aleja y el V pide volver. Con esos tres se acompaña la canción que viene.', { keys: 'C3 F3 G3', hand: 'L' }),
        santos.wait('Cuando los santos', 'La melodía empieza sola, con tres notas antes del primer acorde. Los acordes van enteros.'),
        santos.tempo('La canción completa', 'La melodía entera con los acordes I, IV y V. Si te pierdes, vuelve a entrar en el siguiente acorde.'),
      ],
    },
  ],
};
