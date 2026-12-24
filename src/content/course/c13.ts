import type { Unit } from '../types.ts';
import { chord, DO_R, find, L_DO, L_FA, L_SOL, learn, tune } from './helpers.ts';

/** La menor en inversión, con el Do abajo. */
const L_LAM_INV = '[C3/5 E3/3 A3/1]';

/* 1. Bajo y acorde */
const MARCHA_DO = 'C3/5:1 [E3/3 G3/1] C3/5 [E3/3 G3/1]';
const MARCHA_SOL = 'B2/5:1 [D3/3 G3/1] B2/5 [D3/3 G3/1]';
const MARCHA_FIN = 'C3/5:1 [E3/3 G3/1] C3/5:2';
const marcha = tune('c13-1', 'marcha', {
  title: 'Paso de marcha', level: 2, bpm: 66,
  left: `${MARCHA_DO} | ${MARCHA_DO} | ${MARCHA_DO} | ${MARCHA_FIN}`,
});
const cambioDeMarcha = tune('c13-1', 'cambio', {
  title: 'Cambio de marcha', level: 2, bpm: 66,
  left: `${MARCHA_DO} | ${MARCHA_DO} | ${MARCHA_SOL} | ${MARCHA_FIN}`,
});
const puente = tune('c13-1', 'puente', {
  title: 'El puente de Londres', composer: 'Tradicional inglesa', level: 3, bpm: 66,
  rf: 'D4/1 E4/2 F4/3 G4/4 A4/5',
  right: `G4:1.5 A4:.5 G4:1 F4 | E4:1 F4 G4:2 | D4:1 E4 F4:2 | E4:1 F4 G4:2 |
          G4:1.5 A4:.5 G4:1 F4 | E4:1 F4 G4:2 | D4:2 G4 | E4:1 C4/1:3`,
  left: `${MARCHA_DO} | ${MARCHA_DO} | ${MARCHA_SOL} | ${MARCHA_DO} |
         ${MARCHA_DO} | ${MARCHA_DO} | ${MARCHA_SOL} | ${MARCHA_FIN}`,
});

/* 2. Vals */
const VALS_DO = 'C3/5:1 [E3/3 G3/1] [E3/3 G3/1]';
const VALS_SOL = 'B2/5:1 [D3/3 G3/1] [D3/3 G3/1]';
const repasoMarcha = tune('c13-2', 'repaso', {
  title: 'Marcha para calentar', level: 2, bpm: 66,
  left: `${MARCHA_DO} | ${MARCHA_SOL} | ${MARCHA_SOL} | ${MARCHA_FIN}`,
});
const valsDo = tune('c13-2', 'vals-do', {
  title: 'Vals en Do', level: 2, bpm: 76, meter: [3, 4],
  left: `${VALS_DO} | ${VALS_DO} | ${VALS_DO} | C3/5:3`,
});
const valsCambios = tune('c13-2', 'vals-cambios', {
  title: 'Vals de dos acordes', level: 2, bpm: 76, meter: [3, 4],
  left: `${VALS_DO} | ${VALS_DO} | ${VALS_SOL} | ${VALS_DO} | ${VALS_SOL} | ${L_DO}:3`,
});
const cucu = tune('c13-2', 'cucu', {
  title: 'El vals del cuco', composer: 'Tradicional alemana', level: 3, bpm: 76, meter: [3, 4], rf: DO_R,
  right: `G4:1 E4 R | G4 E4 R | D4 C4 D4 | C4:3 |
          D4:1 D4 E4 | F4 D4 R | E4 E4 F4 | G4 E4 R |
          G4:1 E4 R | G4 E4 R | F4 E4 D4 | C4:3`,
  left: `${VALS_DO} | ${VALS_DO} | ${VALS_SOL} | ${VALS_DO} |
         ${VALS_SOL} | ${VALS_SOL} | ${VALS_DO} | ${VALS_DO} |
         ${VALS_DO} | ${VALS_DO} | ${VALS_SOL} | ${L_DO}:3`,
});

/* 3. Acorde repartido: abajo, arriba, en medio, arriba */
const REP_DO = 'C3/5:1 G3/1 E3/3 G3/1';
const REP_FA = 'C3/5:1 A3/1 F3/2 A3/1';
const REP_SOL = 'B2/5:1 G3/1 D3/3 G3/1';
const REP_LAM = 'A2/5:1 E3/1 C3/3 E3/1';
const llave = tune('c13-3', 'llave', {
  title: 'La llave', level: 2, bpm: 66,
  left: `${REP_DO} | ${REP_DO} | ${REP_DO} | C3/5:4`,
});
const llaveCambios = tune('c13-3', 'llave-cambios', {
  title: 'La llave en tres puertas', level: 3, bpm: 66,
  left: `${REP_DO} | ${REP_FA} | ${REP_SOL} | ${L_DO}:4`,
});
const patitos = tune('c13-3', 'patitos', {
  title: 'Todos mis patitos', composer: 'Tradicional alemana', level: 3, bpm: 66,
  rf: 'C4/1 D4/2 E4/3 F4/1 G4/2 A4/3',
  right: `C4:1 D4 E4 F4 | G4:2 G4 | A4:1 A4 A4 A4 | G4:4 | A4:1 A4 A4 A4 | G4:4 |
          F4:1 F4 F4 F4 | E4:2 E4 | D4:1 D4 D4 D4 | C4:4`,
  left: `${REP_DO} | ${REP_DO} | ${REP_FA} | ${REP_DO} | ${REP_FA} | ${REP_DO} |
         ${REP_FA} | ${REP_DO} | ${REP_SOL} | ${L_DO}:4`,
});

/* 4. Arpegio, una nota por pulso en compás de tres */
const OLA_DO = 'C3/5:1 G3/2 C4/1';
const OLA_LAM = 'A2/5:1 E3/2 A3/1';
const OLA_FA = 'C3/5:1 F3/2 A3/1';
const OLA_SOL = 'B2/5:1 D3/3 G3/1';
const repasoRepartido = tune('c13-4', 'repaso', {
  title: 'La llave en La menor', level: 3, bpm: 66,
  left: `${REP_DO} | ${REP_LAM} | ${REP_SOL} | ${L_DO}:4`,
});
const olas = tune('c13-4', 'olas', {
  title: 'Olas en Do', level: 2, bpm: 69, meter: [3, 4],
  left: `${OLA_DO} | ${OLA_DO} | ${OLA_DO} | C3/5:3`,
});
const GRACE_L = `${OLA_DO} | ${OLA_DO} | ${OLA_FA} | ${OLA_DO} | ${OLA_LAM} | ${OLA_SOL} | ${OLA_DO} | ${L_DO}:3`;
const olasCambios = tune('c13-4', 'olas-cambios', {
  title: 'Cuatro olas', level: 3, bpm: 69, meter: [3, 4],
  left: GRACE_L,
});
const grace = tune('c13-4', 'grace', {
  title: 'Amazing Grace', composer: 'Tradicional', level: 3, bpm: 69, meter: [3, 4], pickup: 1,
  rf: 'G4/1 A4/2 C5/3 D5/4 E5/5',
  right: `G4:1 | C5:2 E5:.5 C5 | E5:2 D5:1 | C5:2 A4:1 | G4:2 G4:1 |
          C5:2 E5:.5 C5 | E5:2 D5:1 | C5:3 | R:3`,
  left: `R:1 | ${GRACE_L}`,
});

/* 5. Do, Sol, La menor, Fa */
const rueda = tune('c13-5', 'rueda', {
  title: 'La rueda, en marcha', level: 3, bpm: 66,
  left: `${MARCHA_DO} | ${MARCHA_SOL} | A2/5:1 [C3/3 E3/1] A2/5 [C3/3 E3/1] | C3/5:1 [F3/2 A3/1] C3/5 [F3/2 A3/1] | ${L_DO}:4`,
});
const ruedaRepartida = tune('c13-5', 'rueda-repartida', {
  title: 'La rueda, repartida', level: 3, bpm: 66,
  left: `${REP_DO} | ${REP_SOL} | ${REP_LAM} | ${REP_FA} | ${L_DO}:4`,
});
const esquinas = tune('c13-5', 'esquinas', {
  title: 'Las cuatro esquinas', level: 3, bpm: 66, rf: DO_R,
  right: `E4:1 G4 G4:1.5 E4:.5 | D4:1 G4 G4:2 | C4:1 E4 E4:1.5 D4:.5 | C4:1 D4 F4:2 |
          E4:1 G4 G4:1.5 E4:.5 | D4:1 G4 G4:2 | E4:1 D4 C4 E4 | F4:1 E4 D4:2 | C4:4`,
  left: `${REP_DO} | ${REP_SOL} | ${REP_LAM} | ${REP_FA} |
         ${REP_DO} | ${REP_SOL} | ${REP_LAM} | ${REP_FA} | ${L_DO}:4`,
});

/* 6. Inversiones */
const cerca = tune('c13-6', 'cerca', {
  title: 'Todo cerca', level: 3, bpm: 60,
  left: `${L_DO}:4 | ${L_LAM_INV}:4 | ${L_FA}:4 | ${L_SOL}:4 | ${L_DO}:4`,
});
const susana = tune('c13-6', 'susana', {
  title: 'Oh, Susana', composer: 'S. Foster', level: 3, bpm: 72, pickup: 1,
  rf: 'C4/1 D4/2 E4/3 F4/3 G4/4 A4/5',
  right: `C4:.5 D4 | E4:1 G4 G4:1.5 A4:.5 | G4:1 E4 C4:1.5 D4:.5 | E4:1 E4 D4 C4 | D4:3 C4:.5 D4 |
          E4:1 G4 G4:1.5 A4:.5 | G4:1 E4 C4:1.5 D4:.5 | E4:1 E4 D4 D4 | C4:4 |
          F4:2 F4 | A4:1 A4:2 A4:1 | G4:1 G4 E4 C4 | D4:3 C4:.5 D4 |
          E4:1 G4 G4:1.5 A4:.5 | G4:1 E4 C4:1.5 D4:.5 | E4:1 E4 D4 D4 | C4:4`,
  left: `R:1 | ${L_DO}:4 | ${L_DO}:4 | ${L_LAM_INV}:4 | ${L_SOL}:4 |
         ${L_DO}:4 | ${L_DO}:4 | ${L_LAM_INV}:2 ${L_SOL}:2 | ${L_DO}:4 |
         ${L_FA}:4 | ${L_FA}:4 | ${L_DO}:4 | ${L_SOL}:4 |
         ${L_DO}:4 | ${L_DO}:4 | ${L_LAM_INV}:2 ${L_SOL}:2 | ${L_DO}:4`,
});

const DO: [string, string] = ['Do mayor', 'C3/5 E3/3 G3/1'];
const FA: [string, string] = ['Fa mayor', 'C3/5 F3/2 A3/1'];
const SOL: [string, string] = ['Sol mayor', 'B2/5 D3/3 G3/1'];
const LAM: [string, string] = ['La menor', 'A2/5 C3/3 E3/1'];
const LAM_INV: [string, string] = ['La menor', 'C3/5 E3/3 A3/1'];

export const unit: Unit = {
  id: 'c13',
  title: 'Acompañar canciones',
  summary: 'Tu izquierda aprende a acompañar: marcha, vals, acordes repartidos y arpegios.',
  lessons: [
    {
      id: 'c13-1',
      title: 'El bajo y el acorde',
      goal: 'Acompañar una canción con un bajo y un acorde que le contesta',
      minutes: 4,
      steps: [
        chord('Despierta la izquierda', 'Meñique en Do, corazón en Mi, pulgar en Sol. Al pasar a Sol mayor, el pulgar repite tecla.', [DO, SOL, DO], { hand: 'L', ok: 'Los dos acordes que hacen falta hoy.' }),
        learn('El acorde se parte en dos', 'El meñique toca solo: ese es el bajo. Después contestan juntos el corazón y el pulgar. La mano se queda quieta en su sitio.', { keys: 'C3/5 E3/3 G3/1', hand: 'L', ok: 'Bajo primero, acorde después.' }),
        marcha.wait('Solo con Do', 'Bajo, acorde, bajo, acorde. El meñique cae con peso y los otros dos contestan ligeros.', { ok: 'Ya suena a pasacalle.' }),
        cambioDeMarcha.wait('Ahora cambia a Sol', 'En el tercer compás, el meñique y el corazón bajan una tecla. El pulgar sigue en Sol.', { ok: 'Has cambiado y el pulgar ni se ha enterado.' }),
        cambioDeMarcha.tempo('Con pulso', 'El bajo cae en el 1 y en el 3. Dilo en voz baja mientras tocas: bajo, acorde, bajo, acorde.', { ok: 'Eso es una izquierda que acompaña.' }),
        find('La melodía, con la derecha', 'Esta vez el pulgar va en Re y el meñique en La. Escucha lo que vas tocando, quizá te suene.', 'keys', 'G4/4 A4/5 G4/4 F4/3 E4/2 F4/3 G4/4', { hand: 'R', ok: 'El puente de Londres se va a caer.' }),
        puente.wait('El puente de Londres', 'En el último compás, el pulgar derecho baja de Re a Do. Si algún Fa roza con el acorde, está bien: va de paso.', { ok: 'Has puesto una marcha debajo de una canción.' }),
        puente.tempo('El puente, andando', 'La izquierda camina siempre igual y te lleva. Si falla una nota arriba, la marcha sigue.', { ok: 'Puente cruzado, con tu propia banda debajo.' }),
      ],
    },
    {
      id: 'c13-2',
      title: 'Un vals',
      goal: 'Llevar un vals con la izquierda: un bajo y dos acordes',
      minutes: 4,
      steps: [
        repasoMarcha.wait('La marcha, otra vez', 'Bajo y acorde, como en El puente de Londres. Cuatro compases para calentar la mano.', { ok: 'Mano caliente. Vamos a por el tres.' }),
        learn('Uno, dos, tres', 'El vals cuenta hasta tres: un bajo y dos acordes. Cuéntalo balanceándote un poco en la banqueta, con el peso en el 1.', { fig: 'compas3', play: 'C3 G3 G3', hand: 'L', ok: 'Grande, pequeño, pequeño.' }),
        valsDo.wait('Vals en Do', 'El meñique da el 1. En el 2 y el 3, corazón y pulgar tocan muy cerca de la tecla.', { ok: 'Un, dos, tres, sin salir de Do.' }),
        valsCambios.wait('El vals cambia de acorde', 'Mueve el meñique mientras suena el 3. Así ya está sobre su tecla cuando llega el 1.', { ok: 'Do, Sol y de vuelta en casa.' }),
        valsCambios.tempo('Que gire', 'Inclínate un poco en cada 1. Si el cuerpo baila, la mano llega sola.', { ok: 'Ya hay un vals en tu mano izquierda.' }),
        find('Vuelve el cuco', 'Ya lo conoces. Escúchalo y contéstale con la derecha: meñique en Sol, corazón en Mi.', 'keys', 'G4/5 E4/3 G4/5 E4/3', { hand: 'R', listen: true, ok: 'El bosque ya te ha oído.' }),
        cucu.wait('El vals del cuco', 'Ahora la canción trae una frase nueva en medio. Cuando el cuco calla, la izquierda termina el compás sola.', { ok: 'El cuco canta y tú le pones el baile.' }),
        cucu.tempo('A bailar', 'El 1 es siempre de la izquierda, como un paso de baile. Arriba, el cuco canta tranquilo.', { ok: 'Un vals de principio a fin.' }),
      ],
    },
    {
      id: 'c13-3',
      title: 'El acorde repartido',
      goal: 'Repartir un acorde en cuatro golpes y mantenerlo toda la canción',
      minutes: 5,
      steps: [
        chord('El dedo que repite', 'De Do a Fa, el meñique vuelve a la misma tecla. De Do a Sol, la que se repite es la del pulgar.', [DO, FA, DO, SOL, DO], { hand: 'L', ok: 'Siempre hay un dedo que no viaja.' }),
        learn('Una nota en cada golpe', 'Meñique, pulgar, corazón, pulgar: abajo, arriba, en medio, arriba. Tres dedos se reparten los cuatro golpes.', { fig: 'reparto', play: 'C3 G3 E3 G3', hand: 'L', ok: 'Cuatro golpes, un solo acorde.' }),
        llave.wait('La izquierda gira la llave', 'Gira el antebrazo como al abrir una puerta, del meñique al pulgar y vuelta. Tu derecha ya sabe hacerlo.', { ok: 'La llave gira sin esfuerzo.' }),
        llaveCambios.wait('Tres puertas', 'Do, Fa y Sol con el mismo dibujo: abajo, arriba, en medio, arriba. Solo cambia dónde lo pones.', { ok: 'Un dibujo, tres acordes.' }),
        llaveCambios.tempo('Que no se note el cambio', 'Todas las notas igual de largas, también al pasar de un acorde a otro.', { ok: 'Tu izquierda acaba de ganar un motor.' }),
        find('Los patitos, en fila', 'Escucha y repite. ¿Te acuerdas? Después de Mi, el pulgar pasa por debajo y toca Fa.', 'keys', 'C4/1 D4/2 E4/3 F4/1 G4/2', { hand: 'R', listen: true, ok: 'Tu derecha no lo ha olvidado.' }),
        patitos.wait('Todos mis patitos', 'La derecha ya se la sabe, así que mira y escucha a la izquierda. La llave no deja de girar.', { ok: 'Los mismos patitos, ahora con agua debajo.' }),
        patitos.tempo('Al agua', 'La izquierda sigue moviéndose debajo de las notas largas de la derecha, como la corriente.', { ok: 'Una melodía sencilla y un río debajo.' }),
      ],
    },
    {
      id: 'c13-4',
      title: 'El arpegio',
      goal: 'Tocar arpegios que suben como olas debajo de una melodía',
      minutes: 5,
      steps: [
        repasoRepartido.wait('La llave, en La menor', 'El acorde repartido de antes: abajo, arriba, en medio, arriba. En el segundo compás pasas por La menor.', { ok: 'También le queda bien a La menor.' }),
        learn('La mano se abre', 'Meñique en Do, índice en Sol y pulgar en el Do central. Deja que el codo se aleje un poco del cuerpo y la mano se abrirá sola.', { keys: 'C3/5 G3/2 C4/1', hand: 'L', ok: 'De Do a Do, una octava entera.' }),
        olas.wait('Una ola en cada compás', 'Notas de un acorde, de abajo arriba y una tras otra: eso es un arpegio. La muñeca las sigue.', { ok: 'Se oye subir la ola.' }),
        find('La misma ola, desde La', 'El meñique baja al La grave y la mano se abre igual. El pulgar cae en el otro La.', 'keys', 'A2/5 E3/2 A3/1 A2/5 E3/2 A3/1', { hand: 'L', ok: 'Otro sitio, la misma mano abierta.' }),
        olasCambios.wait('Cuatro acordes, cuatro olas', 'Do y La menor, con la mano abierta. Fa y Sol, con la mano recogida de siempre.', { ok: 'La izquierda de la canción ya está hecha.' }),
        find('La derecha, más arriba', 'Pulgar en Sol, corazón en el Do agudo y meñique en Mi. Así la izquierda tiene sitio.', 'keys', 'G4/1 C5/3 E5/5 C5/3 E5/5 D5/4', { hand: 'R', listen: true, ok: 'Así arranca Amazing Grace.' }),
        grace.wait('Amazing Grace', 'La derecha entra sola, con un Sol en el 3. En el 1 llega la primera ola de la izquierda.', { ok: 'Una melodía flotando sobre tus olas.' }),
        grace.tempo('Que respire', 'Deja que la izquierda suba tranquila. El último acorde es suyo: la derecha ya ha terminado.', { ok: 'Un final en calma, como pide esta canción.' }),
      ],
    },
    {
      id: 'c13-5',
      title: 'Cuatro acordes, mil canciones',
      goal: 'Tocar la rueda de cuatro acordes que sostiene miles de canciones',
      minutes: 5,
      steps: [
        chord('Tu rueda de cuatro', 'Do, Sol, La menor y Fa, con la izquierda sola. Mira la tecla del meñique antes de cada cambio.', [DO, SOL, LAM, FA, DO], { hand: 'L', ok: 'Con esos cuatro se llena una radio.' }),
        learn('Acordes con número', 'Cuenta desde Do por la escala: Do es el 1, Fa el 4, Sol el 5 y La el 6. Tu rueda va 1, 5, 6, 4. Los músicos la llaman así.', { fig: 'grados', play: 'C3 G3 A3 F3', hand: 'L', ok: 'Ya sabes el nombre de la rueda.' }),
        rueda.wait('La rueda, en marcha', 'Bajo y acorde, como en la primera marcha. El meñique abre cada compás y te dice en qué acorde estás.', { ok: 'La rueda ha dado una vuelta.' }),
        ruedaRepartida.wait('La rueda, repartida', 'Los mismos acordes, girando la llave: abajo, arriba, en medio, arriba.', { ok: 'Mismos acordes, otro vestido.' }),
        ruedaRepartida.tempo('Que siga girando', 'Mueve la mano justo después del último pulgar. Así el meñique llega preparado al 1.', { ok: 'Encima de esto se puede cantar casi todo.' }),
        find('La frase que vuelve', 'Escucha y repite, con el pulgar derecho en Do. Va a salir dos veces en la canción.', 'keys', 'E4/3 G4/5 G4/5 E4/3 D4/2 G4/5', { hand: 'R', listen: true, ok: 'Pegadiza a propósito.' }),
        esquinas.wait('Las cuatro esquinas', 'La rueda da dos vueltas debajo de la melodía. Cada compás es una esquina.', { ok: 'Dos vueltas y en casa.' }),
        esquinas.tempo('Tu canción de cuatro acordes', 'Si te apetece, ponle letra y cántala. Muchísimas canciones giran sobre esta misma rueda.', { ok: 'Cuando suene la radio, busca esta rueda.' }),
      ],
    },
    {
      id: 'c13-6',
      title: 'Cambiar de posición sin saltar',
      goal: 'Pasar de un acorde a otro moviendo solo los dedos necesarios',
      minutes: 5,
      steps: [
        chord('El salto de La menor a Fa', 'Toca uno y luego el otro. Nota cuánto viaja la mano entera.', [LAM, FA, LAM, FA], { hand: 'L', ok: 'Ese viaje te lo vas a ahorrar.' }),
        learn('Las mismas notas, otro orden', 'Fa mayor son Fa, La y Do, y tú lo tocas con el Do abajo. A cambiar el orden se le llama inversión. El acorde sigue siendo el mismo.', { fig: 'inversion', play: 'C3 F3 A3', hand: 'L', ok: 'Llevas tiempo tocando una sin saberlo.' }),
        chord('La menor, sin mover la mano', 'La, Do y Mi también se tocan Do, Mi, La. Desde Do mayor, solo cambia el pulgar, de Sol a La.', [DO, LAM_INV, DO, LAM_INV], { hand: 'L', ok: 'Un dedo, y ya es otro acorde.' }),
        chord('Un dedo más y es Fa', 'Desde La menor, el índice toca Fa y el corazón se aparta. Para Sol, la mano se corre un poco a la izquierda.', [DO, LAM_INV, FA, SOL, DO], { hand: 'L', ok: 'Cuatro acordes y ningún salto.' }),
        cerca.wait('Todo cerca', 'Entre acorde y acorde, levanta la mano muy poco. Cambia solo los dedos que hagan falta y baja los tres.', { ok: 'La mano casi no se ha movido.' }),
        cerca.tempo('Cambios a tiempo', 'Prepara cada cambio en el 4 y baja los tres dedos juntos en el 1.', { ok: 'Cambias de acorde como quien pasa página.' }),
        find('Dos corcheas y adelante', 'Escucha y repite con la derecha. El pulgar en Do, el anular en Sol y el meñique estirado hasta La.', 'keys', 'C4/1 D4/2 E4/3 G4/4 G4/4 A4/5', { hand: 'R', listen: true, ok: 'Aquí llega Susana.' }),
        susana.wait('Oh, Susana', 'Las dos corcheas cogen carrerilla y entra el acorde. Antes de cada final hay dos: La menor y Sol.', { ok: 'Estrofa y estribillo, con sus acordes.' }),
        susana.tempo('La canción completa', 'El estribillo arranca en Fa, con notas largas. Si te pierdes, espera al próximo acorde y entra ahí.', { ok: 'Ya puedes acompañar a quien quiera cantar.' }),
      ],
    },
  ],
};
