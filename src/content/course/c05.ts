import type { Unit } from '../types.ts';
import { DO_L, find, learn, tune } from './helpers.ts';

const sol = tune('c05-1', 'un-solo-sol', {
  title: 'Campanas en una sola nota', level: 1, bpm: 52, lf: DO_L,
  left: 'G3:1 G3 G3:2 | G3:1 G3 G3:2 | G3:1 G3 G3 G3 | G3:4',
});

const escalones = tune('c05-2', 'escalones', {
  title: 'Tres escalones', level: 1, bpm: 52, lf: DO_L,
  left: 'G3:1 F3 E3:2 | G3:1 F3 E3:2 | E3:1 F3 G3 F3 | E3:4',
});

const columpio = tune('c05-3', 'columpio', {
  title: 'El columpio', level: 1, bpm: 52, lf: DO_L,
  left: 'G3:1 E3 G3 E3 | F3 F3 G3:2 | G3:1 E3 G3 E3 | F3 G3 E3:2',
});

const bollitos = tune('c05-4', 'bollitos', {
  title: 'Bollitos calientes', composer: 'Tradicional inglesa', level: 1, bpm: 52, lf: DO_L,
  left: 'E3:2 D3 | C3:4 | E3:2 D3 | C3:4 | C3:1 C3 C3 C3 | D3 D3 D3 D3 | E3:2 D3 | C3:4',
});

const RONDA = 'G3:1 F3 E3:2 | F3:1 E3 D3:2';
const ronda1 = tune('c05-5', 'ronda-comienzo', {
  title: 'La ronda, el comienzo', level: 1, bpm: 52, lf: DO_L,
  left: `${RONDA} | C3:1 D3 E3 F3 | G3:4`,
});
const ronda2 = tune('c05-5', 'ronda', {
  title: 'La ronda', level: 1, bpm: 54, lf: DO_L,
  left: `${RONDA} | C3:1 D3 E3 F3 | G3:4 | ${RONDA} | C3:1 E3 D3:2 | C3:4`,
});

const himno = tune('c05-6', 'himno', {
  title: 'Himno a la alegría, con la izquierda', composer: 'L. van Beethoven', level: 1, bpm: 54, lf: DO_L,
  left: 'E3:1 E3 F3 G3 | G3 F3 E3 D3 | C3 C3 D3 E3 | D3 C3 C3:2',
});

const bajo = tune('c05-7', 'bajo-corderito', {
  title: 'Un suelo para el corderito', level: 1, bpm: 56, lf: DO_L,
  right: 'E4/3:1 D4/2 C4/1 D4/2 | E4/3 E4/3 E4/3:2 | D4/2:1 D4/2 D4/2:2 | E4/3:1 G4/5 G4/5:2',
  left: 'C3:4 | C3:4 | G3:4 | C3:4',
});
const cimientos = tune('c05-7', 'cimientos', {
  title: 'Cimientos', level: 1, bpm: 56, lf: DO_L,
  left: 'C3:2 G3 | C3 G3 | F3 G3 | C3:4',
});

export const unit: Unit = {
  id: 'c05',
  title: 'La mano izquierda',
  summary: 'La izquierda encuentra su sitio, toca sus cinco notas y aprende a acompañar.',
  lessons: [
    {
      id: 'c05-1',
      title: 'Tu otra mano',
      goal: 'Encontrar el Sol de la izquierda con el pulgar',
      minutes: 4,
      steps: [
        find('Primero, la derecha', 'Toca estas cinco notas y fíjate en lo poco que te cuesta ya.', 'name', 'C4/1 E4/3 G4/5 E4/3 C4/1', { hand: 'R', ok: 'Hace unas lecciones, esto era nuevo.' }),
        learn('Ahora, la izquierda', 'Deja la derecha en el regazo. Desde el Do central, cuenta tres teclas blancas hacia la izquierda: Si, La, Sol. Ahí va tu pulgar.', { keys: 'G3/1', hand: 'L', ok: 'Ese es el Sol de tu mano izquierda.' }),
        find('Deja caer el pulgar', 'Cuatro veces Sol. Si va más torpe que con la derecha, es lo normal: esta mano ha practicado menos.', 'keys', 'G3/1 G3/1 G3/1 G3/1', { hand: 'L', ok: 'Cuatro Sol. Suelta el hombro izquierdo.' }),
        learn('Los otros cuatro, de descanso', 'Cada dedo reposa en su tecla, redondo, como en la derecha. Toca el Sol y mira si los demás se quedan quietos.', { keys: 'G3/1', hand: 'L', fig: 'izquierdaEnDo', ok: 'Solo ha trabajado el pulgar.' }),
        find('Ir y volver', 'Toca el Sol, sacude la mano en el aire y vuelve a él. Tres veces.', 'name', 'G3/1 G3/1 G3/1', { hand: 'L', ok: 'Tu mano ya sabe volver a casa.' }),
        sol.wait('Un ritmo que conoces', 'Todo en el Sol, con el pulgar. Fíjate en el ritmo: ¿qué canción lleva dentro?', { ok: 'Eran las campanas, en una sola nota.' }),
        sol.tempo('El pulgar lleva el ritmo', 'Cuatro golpes y entras. Cuenta en voz alta, sobre todo en la nota del final.', { ok: 'Tu pulgar izquierdo ya va a compás.' }),
      ],
    },
    {
      id: 'c05-2',
      title: 'Fa y Mi con la izquierda',
      goal: 'Tocar Sol, Fa y Mi con tres dedos de la izquierda',
      minutes: 4,
      steps: [
        find('De vuelta al Sol', 'Mano izquierda. Apoya el pulgar de lado y toca el Sol dos veces, sin apretar.', 'keys', 'G3/1 G3/1', { hand: 'L', ok: 'Desde aquí se llega a todo.' }),
        learn('El Fa, con el índice', 'Es la tecla de al lado, hacia la izquierda. Tu índice ya está encima. Toca Sol y luego Fa.', { keys: 'G3/1 F3/2', hand: 'L', ok: 'Pulgar, índice. Bajas un escalón.' }),
        find('Pulgar e índice', 'Ve de uno a otro como si caminaras con dos dedos.', 'keys', 'G3/1 F3/2 G3/1 F3/2 F3/2', { hand: 'L', ok: 'Dos dedos que ya se entienden.' }),
        learn('El Mi, con el corazón', 'Un escalón más abajo te espera el Mi. El corazón es largo: dóblalo un poco para que caiga sobre la yema.', { keys: 'G3/1 F3/2 E3/3', hand: 'L', ok: 'Sol, Fa, Mi. Tres dedos en fila.' }),
        find('Escucha y baja', 'Una frase que baja y vuelve a subir. Repítela sin prisa.', 'keys', 'G3/1 F3/2 E3/3 F3/2 G3/1', { hand: 'L', listen: true, ok: 'Bajar y volver, con la misma calma.' }),
        find('Solo con los nombres', 'Recuerda: Sol es el pulgar, Fa el índice y Mi el corazón.', 'name', 'E3/3 F3/2 G3/1 E3/3', { hand: 'L', ok: 'Tres nombres y tres dedos, bien unidos.' }),
        escalones.wait('Tres escalones', 'Toda la pieza con esos tres dedos. Hoy sin pulso: cada nota te espera lo que haga falta.', { ok: 'Tu izquierda acaba de tocar una melodía.' }),
      ],
    },
    {
      id: 'c05-3',
      title: 'Tres notas y una canción',
      goal: 'Saltar una tecla con la izquierda y tocar una canción',
      minutes: 4,
      steps: [
        find('Baja los escalones', 'Pulgar en Sol y toca lo que te voy pidiendo.', 'name', 'G3/1 F3/2 E3/3 F3/2 G3/1', { hand: 'L', ok: 'Los tres dedos ya están despiertos.' }),
        learn('Pasar por encima del Fa', 'Entre Sol y Mi hay una tecla. El índice se queda apoyado sobre el Fa, sin hundirlo, y tocan sus dos vecinos.', { keys: 'G3/1 E3/3', hand: 'L', ok: 'El índice ha sabido quedarse quieto.' }),
        find('Balancéate', 'Pulgar, corazón, pulgar, corazón. Deja que la mano se incline un poco hacia cada lado.', 'keys', 'G3/1 E3/3 G3/1 E3/3', { hand: 'L', ok: 'Suena como el cuco, pero más grave.' }),
        find('Dos Fa y arriba', 'Escucha cómo contesta la canción y repítelo.', 'keys', 'F3/2 F3/2 G3/1', { hand: 'L', listen: true, ok: 'Ya tienes la pregunta y la respuesta.' }),
        columpio.wait('El columpio', 'Sol y Mi se columpian; luego contesta el Fa. Mantén los dedos pegados a sus teclas.', { ok: 'Tres dedos han dado para una canción.' }),
        columpio.tempo('El columpio, con pulso', 'Va despacio. Si la mano se retrasa, déjala: cuenta y entra en el próximo 1.', { ok: 'La izquierda también sabe llevar el pulso.' }),
      ],
    },
    {
      id: 'c05-4',
      title: 'Re y el Do grave',
      goal: 'Llegar al Do grave con el anular y el meñique',
      minutes: 5,
      steps: [
        find('Los tres de siempre', 'Pulgar en Sol. Toca despacio y sin mirar la mano más de lo necesario.', 'name', 'G3/1 E3/3 F3/2 E3/3', { hand: 'L', ok: 'Esos tres ya van por su cuenta.' }),
        learn('El Re, con el anular', 'A la izquierda del Mi está el Re. El anular es el dedo más perezoso: ayúdalo dejando caer con él un poco de mano.', { keys: 'E3/3 D3/4', hand: 'L', ok: 'Ahí está tu Re grave.' }),
        find('Corazón y anular', 'Alterna los dos. Si el anular suena flojo, dale tiempo: gana fuerza con los días.', 'keys', 'E3/3 D3/4 E3/3 D3/4', { hand: 'L', ok: 'El anular va cogiendo confianza.' }),
        learn('El Do, con el meñique', 'Otra tecla más y llegas al Do grave. El meñique cae sobre la yema, y el codo se separa un poco del cuerpo para hacerle sitio.', { keys: 'D3/4 C3/5', hand: 'L', ok: 'Es un Do, como el central, pero más grave.' }),
        find('Escucha cómo baja', 'Tres notas hasta el fondo de la mano. Repítelas.', 'keys', 'E3/3 D3/4 C3/5', { hand: 'L', listen: true, ok: '¿Te suena? Esas tres abren una canción.' }),
        find('Con sus nombres', 'Meñique en Do, anular en Re, corazón en Mi.', 'name', 'C3/5 E3/3 D3/4 C3/5', { hand: 'L', ok: 'Los dedos difíciles ya tienen nombre.' }),
        bollitos.wait('Bollitos calientes', 'La primera canción que tocaste, ahora en grave. Empieza el corazón, en el Mi, y no hay prisa.', { ok: 'Bollitos, con los dedos que menos practican.' }),
        bollitos.tempo('Bollitos a compás', 'Cuatro golpes y entra el corazón. En las notas largas, suelta el codo y respira.', { ok: 'El meñique ha llegado a cada Do.' }),
      ],
    },
    {
      id: 'c05-5',
      title: 'La mano entera',
      goal: 'Tocar con los cinco dedos de la izquierda sin mover la mano',
      minutes: 5,
      steps: [
        find('Empieza por el fondo', 'Coloca el meñique en el Do grave, sube hasta el Mi y vuelve.', 'name', 'C3/5 D3/4 E3/3 D3/4 C3/5', { hand: 'L', ok: 'La parte difícil de la mano, ya caliente.' }),
        learn('Cinco dedos, cinco teclas', 'Meñique en Do, pulgar en Sol. Baja el hombro y redondea los dedos. Sube del Do al Sol, uno tras otro.', { keys: DO_L, hand: 'L', play: 'C3 D3 E3 F3 G3', ok: 'Del 5 al 1, sin dejarte ninguno.' }),
        find('Y de vuelta', 'Del pulgar al meñique. Cada dedo espera su turno tocando la tecla, sin levantarse.', 'keys', 'G3/1 F3/2 E3/3 D3/4 C3/5', { hand: 'L', ok: 'La mano no se ha movido del sitio.' }),
        find('Salteadas', 'Ahora no van en orden. Piensa el dedo, luego toca.', 'name', 'C3/5 G3/1 E3/3 F3/2 D3/4', { hand: 'L', ok: 'Las cinco, y en desorden.' }),
        ronda1.wait('La ronda, el comienzo', 'Baja tres notas, baja otras tres y sube desde el Do. Pasan los cinco dedos.', { ok: 'Media ronda sin mover la mano.' }),
        learn('Si la mano se cansa', 'Es normal con dedos nuevos. Déjala colgar junto al cuerpo, sacúdela y pósala con la muñeca sin hundir. Toca Do y Sol.', { keys: 'C3/5 G3/1', hand: 'L', fig: 'muneca', ok: 'Mano suelta y otra vez en su sitio.' }),
        ronda2.wait('La ronda entera', 'La segunda mitad empieza igual. Al final salta del Do al Mi y vuelve a casa por el Re.', { ok: 'Ocho compases, y todos de la izquierda.' }),
        ronda2.tempo('La ronda, a tiempo', 'Casi siempre son dos notas cortas y una larga. En la larga, prepara el dedo que viene.', { ok: 'Vuelta completa, con los cinco dedos.' }),
      ],
    },
    {
      id: 'c05-6',
      title: 'Una canción que ya conoces',
      goal: 'Tocar con la izquierda una melodía de la derecha',
      minutes: 4,
      steps: [
        find('Con la mano que la sabe', 'Escucha y tócala con la derecha. Seguro que la reconoces.', 'name', 'E4/3 E4/3 F4/4 G4/5', { hand: 'R', listen: true, ok: 'El «Himno a la alegría», claro.' }),
        learn('Mismas notas, otros dedos', 'El Mi lo toca el corazón en las dos manos. Desde ahí, la izquierda sube hacia el pulgar: Mi, Fa, Sol.', { keys: 'E3/3 F3/2 G3/1', hand: 'L', ok: 'Corazón, índice, pulgar. Hacia dentro.' }),
        find('Ahora, la izquierda', 'La misma frase, más grave. Escúchala y repítela.', 'keys', 'E3/3 E3/3 F3/2 G3/1', { hand: 'L', listen: true, ok: 'La misma alegría, con voz grave.' }),
        find('La bajada', 'Sigue la canción: del pulgar al anular, un dedo tras otro.', 'keys', 'G3/1 F3/2 E3/3 D3/4', { hand: 'L', ok: 'Cuatro dedos en fila hasta el Re.' }),
        find('El meñique arranca', 'Dos veces Do y vuelve a subir. El meñique, sobre la yema.', 'name', 'C3/5 C3/5 D3/4 E3/3', { hand: 'L', ok: 'Ya tienes las tres partes.' }),
        himno.wait('Himno a la alegría', 'Une las tres partes. Al final baja al Do y se queda ahí.', { ok: 'Beethoven, con la mano izquierda.' }),
        himno.tempo('El himno, a tiempo', 'Todo son negras menos la última. Un dedo por golpe, sin correr en la bajada.', { ok: '¿Dónde quedó la mano torpe?' }),
      ],
    },
    {
      id: 'c05-7',
      title: 'La izquierda lleva el pulso',
      goal: 'Acompañar una canción con notas largas y graves',
      minutes: 4,
      steps: [
        find('Las dos puntas de la mano', 'Meñique en Do y pulgar en Sol. Ve de uno a otro sin estirar los dedos.', 'name', 'C3/5 G3/1 C3/5 G3/1', { hand: 'L', ok: 'Tu mano mide justo eso.' }),
        learn('El suelo de la canción', 'La izquierda suele tocar poco y largo. Sostiene la melodía igual que el suelo te sostiene los pies. Toca un Do grave y escúchalo hasta el final.', { keys: 'C3/5', hand: 'L', ok: 'Un Do así aguanta una canción encima.' }),
        bajo.wait('Una nota por compás', 'Son redondas: tocas en el 1 y cuentas hasta 4. Tú llevas la izquierda y la app pone la melodía.', { you: 'L', ok: 'Cuatro notas, cuatro compases.' }),
        bajo.tempo('Acompaña al corderito', 'La melodía suena sola y tú pones el suelo. Escúchala mientras tocas.', { you: 'L', ok: 'Has acompañado tu primera canción.' }),
        find('Un Fa de paso', 'Escucha este final y repítelo: índice, pulgar y al Do grave.', 'keys', 'F3/2 G3/1 C3/5', { hand: 'L', listen: true, ok: 'Suena a llegar a casa.' }),
        cimientos.wait('Cimientos', 'Dos notas por compás. Meñique y pulgar se turnan, y al final aparece el índice.', { ok: 'Do, Sol y Fa: los tres pilares.' }),
        cimientos.tempo('Firme y tranquila', 'Cada nota llega en el 1 o en el 3. Imagina que alguien canta y se apoya en ti.', { ok: 'Tu izquierda está lista para acompañar.' }),
      ],
    },
  ],
};
