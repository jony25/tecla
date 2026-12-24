import type { Unit } from '../types.ts';
import { DO_R, find, learn, tune } from './helpers.ts';

const himno = tune('c07-1', 'himno', {
  title: 'Himno a la alegría', composer: 'L. van Beethoven', level: 1, bpm: 66, rf: DO_R,
  right: `E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4 D4 D4:2 |
          E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4 C4 C4:2`,
});

const luna = tune('c07-2', 'luna', {
  title: 'Al claro de la luna', composer: 'Tradicional francesa', level: 1, bpm: 62, rf: DO_R,
  right: `C4:1 C4 C4 D4 | E4:2 D4 | C4:1 E4 D4 D4 | C4:4 |
          C4:1 C4 C4 D4 | E4:2 D4 | C4:1 E4 D4 D4 | C4:4`,
});

const santos = tune('c07-3', 'santos', {
  title: 'Cuando los santos', composer: 'Tradicional', level: 1, bpm: 66, rf: DO_R,
  right: `R:1 C4 E4 F4 | G4:4 | R:1 C4 E4 F4 | G4:4 |
          R:2 E4:1 F4 | G4:2 E4 | C4 D4 | C4:4`,
});

const hans = tune('c07-4', 'hans', {
  title: 'El pequeño Hans', composer: 'Tradicional alemana', level: 1, bpm: 66, rf: DO_R,
  right: `G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 D4 E4 F4 | G4 G4 G4:2 |
          G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | C4:4`,
});

const largo = tune('c07-5', 'largo', {
  title: 'Largo del Nuevo Mundo', composer: 'A. Dvořák', level: 1, bpm: 60, rf: DO_R,
  right: `E4:1 G4 G4:2 | E4:1 D4 C4:2 | D4:1 E4 G4 E4 | D4:4 |
          E4:1 G4 G4:2 | E4:1 D4 C4:2 | D4:1 E4 D4 C4 | C4:4`,
});

const llenas = tune('c07-6', 'llenas-y-vacias', {
  title: 'Llenas y vacías', level: 1, bpm: 60, rf: DO_R,
  right: 'C4:1 D4 E4:2 | E4:1 F4 G4:2 | G4:1 F4 E4:2 | D4:1 E4 C4:2',
});
const bollitos = tune('c07-6', 'bollitos', {
  title: 'Bollitos calientes', composer: 'Tradicional inglesa', level: 1, bpm: 66, rf: DO_R,
  right: `E4:2 D4 | C4:4 | E4:2 D4 | C4:4 |
          C4:1 C4 C4 C4 | D4 D4 D4 D4 | E4:2 D4 | C4:4`,
});

const campanas = tune('c07-7', 'campanas', {
  title: 'Campanas de Navidad', composer: 'J. Pierpont', level: 1, bpm: 72, rf: DO_R,
  right: `E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4 D4 | E4:4 |
          F4:1 F4 F4 F4 | F4 E4 E4 E4 | G4 G4 F4 D4 | C4:4`,
});

export const unit: Unit = {
  id: 'c07',
  title: 'Leer la mano derecha',
  summary: 'La partitura es el dibujo de lo que tu mano ya sabe hacer, de Do a Sol.',
  lessons: [
    {
      id: 'c07-1',
      title: 'El dibujo de la música',
      goal: 'Seguir con los dedos unas notas escritas que suben y bajan',
      minutes: 4,
      steps: [
        find('Tres teclas de siempre', 'Pulgar derecho en el Do central. Toca Do, Re y Mi, y nota cómo la mano camina hacia la derecha.', 'keys', 'C4/1 D4/2 E4/3', { hand: 'R', ok: 'Esos tres pasos también se pueden dibujar.' }),
        learn('Así se dibujan', 'Son las mismas tres notas, escritas. Cada una va un poco más arriba que la anterior, como peldaños. Tócalas mientras miras el dibujo.', { keys: 'C4/1 D4/2 E4/3', staff: 'C4 D4 E4', hand: 'R', ok: 'Acabas de leer música.' }),
        find('Ahora baja', 'Empieza en el Mi, con el corazón. El dibujo baja peldaño a peldaño y tus dedos lo siguen.', 'staff', 'E4/3 D4/2 C4/1', { hand: 'R', ok: 'El dibujo baja y la mano va a la izquierda.' }),
        find('A la misma altura', 'Si dos notas están igual de altas, la tecla se repite. Empieza en el Do.', 'staff', 'C4/1 C4/1 D4/2 D4/2 E4/3', { hand: 'R', ok: 'Misma altura, misma tecla.' }),
        learn('Dos peldaños más', 'Por encima del Mi siguen el Fa y el Sol, para el anular y el meñique. Las cinco líneas donde se apoya el dibujo se llaman pentagrama.', { keys: 'E4/3 F4/4 G4/5', staff: 'E4 F4 G4', hand: 'R', ok: 'Tu mano entera ya cabe en el dibujo.' }),
        find('Sube, se gira y baja', 'Empieza en el Mi y deja que el dibujo te lleve. Quizá te suene.', 'staff', 'E4/3 E4/3 F4/4 G4/5 G4/5 F4/4 E4/3 D4/2', { hand: 'R', ok: 'Así empieza el Himno a la alegría.' }),
        himno.wait('Himno a la alegría', 'Tus dedos ya la conocen. Esta vez fíjate en cómo las notas suben y bajan a la vez que tu mano.', { ok: 'El dibujo y tus dedos iban juntos.' }),
      ],
    },
    {
      id: 'c07-2',
      title: 'Do, Re y Mi escritos',
      goal: 'Reconocer Do, Re y Mi en el pentagrama y llevarlos a los dedos',
      minutes: 4,
      steps: [
        find('Sube y vuelve', 'Empieza en el Do y sigue el dibujo. Hombros abajo, sin prisa.', 'staff', 'C4/1 D4/2 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Subir y bajar ya te sale leyendo.' }),
        learn('Dos notas fáciles de ver', 'El Do central va debajo del pentagrama y lleva su propia rayita. El Mi va en la primera línea, la de más abajo. Toca los dos.', { keys: 'C4/1 E4/3', staff: 'C4 E4', hand: 'R', ok: 'La rayita es Do. La primera línea, Mi.' }),
        find('¿Do o Mi?', 'Busca la rayita: si está, baja el pulgar. Si la nota va en la primera línea, baja el corazón.', 'staff', 'C4/1 E4/3 E4/3 C4/1 E4/3', { hand: 'R', ok: 'Los distingues de un vistazo.' }),
        learn('El Re, entre los dos', 'El Re cuelga justo debajo de la primera línea y no lleva rayita. Queda entre el Do y el Mi, igual que en el teclado.', { keys: 'C4/1 D4/2 E4/3', staff: 'C4 D4 E4', hand: 'R', ok: 'Rayita, colgado, primera línea.' }),
        find('Las tres, mezcladas', 'Mira la nota, piensa el dedo y entonces bájalo. Tómate el tiempo que quieras.', 'staff', 'D4/2 C4/1 E4/3 D4/2 E4/3 C4/1', { hand: 'R', ok: 'Seis notas y nadie te las ha dicho.' }),
        find('Una vieja amiga', 'Lee estas seis en orden. Es una canción que ya has tocado.', 'staff', 'E4/3 D4/2 C4/1 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Eran los bollitos calientes, por escrito.' }),
        luna.wait('Al claro de la luna', 'Está hecha solo con tus tres notas. Empieza en la rayita, con el pulgar, y repite dos veces más.', { ok: 'Una canción entera con Do, Re y Mi.' }),
      ],
    },
    {
      id: 'c07-3',
      title: 'Fa y Sol escritos',
      goal: 'Leer las cinco notas de la mano derecha, del Do al Sol',
      minutes: 4,
      steps: [
        find('Las tres que ya lees', 'La rayita, la primera línea y la que cuelga entre las dos.', 'staff', 'C4/1 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Do, Mi, Re, Do. Siguen contigo.' }),
        learn('El Sol y su clave', 'El signo grande del principio es la clave de Sol. Se enrosca en la segunda línea, y ahí vive el Sol. Tócalo con el meñique.', { keys: 'G4/5', staff: 'G4', hand: 'R', ok: 'La clave siempre te dice dónde está el Sol.' }),
        find('Del Sol a los demás', 'Segunda línea, Sol. Primera línea, Mi. Con rayita, Do.', 'staff', 'G4/5 E4/3 G4/5 C4/1 G4/5', { hand: 'R', ok: 'Meñique, corazón y pulgar, sin dudar.' }),
        learn('El Fa, entre dos líneas', 'El Fa ocupa el hueco entre la primera línea y la segunda. Es del anular, justo entre el Mi y el Sol.', { keys: 'E4/3 F4/4 G4/5', staff: 'E4 F4 G4', hand: 'R', ok: 'Línea, hueco, línea.' }),
        find('Mi, Fa y Sol, mezclados', 'Fíjate en si la nota va en una línea o en el hueco. Deja la muñeca suelta.', 'staff', 'F4/4 G4/5 E4/3 F4/4 G4/5 F4/4', { hand: 'R', ok: 'El anular también sabe leer.' }),
        find('Cuatro notas que marchan', 'Del Do salta al Mi y sigue subiendo. Son cuatro notas, dos veces.', 'staff', 'C4/1 E4/3 F4/4 G4/5 C4/1 E4/3 F4/4 G4/5', { hand: 'R', ok: 'Son los santos, que vienen marchando.' }),
        santos.wait('Cuando los santos', 'Antes de cada frase hay un silencio: respira ahí. La última frase empieza en el Mi, con el corazón.', { ok: 'Has leído con los cinco dedos.' }),
      ],
    },
    {
      id: 'c07-4',
      title: 'Líneas y espacios',
      goal: 'Distinguir de un vistazo si una nota va en línea o en espacio',
      minutes: 5,
      steps: [
        find('Baja la escalera', 'Desde el Sol, la línea donde se enrosca la clave, baja nota a nota.', 'staff', 'G4/5 F4/4 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Del meñique al pulgar, leyendo.' }),
        learn('Las que van en línea', 'Do, Mi y Sol tienen una línea que las cruza por la mitad. Las tocan el pulgar, el corazón y el meñique.', { keys: 'C4/1 E4/3 G4/5', staff: 'C4 E4 G4', hand: 'R', ok: 'Tres líneas para tres dedos.' }),
        find('De línea en línea', 'Estas notas están todas en línea. El índice y el anular descansan sobre sus teclas.', 'staff', 'C4/1 E4/3 G4/5 E4/3 C4/1 G4/5', { hand: 'R', ok: 'Ninguna línea se te ha escapado.' }),
        learn('Las que van en espacio', 'Al Re y al Fa no los cruza ninguna línea. El Re cuelga bajo la primera y el Fa va en el hueco de encima. Son del índice y el anular.', { keys: 'D4/2 F4/4', staff: 'D4 F4', hand: 'R', ok: 'Los dos dedos que descansaban.' }),
        find('Índice y anular', 'Colgado, Re. En el hueco, Fa. Que los demás dedos se queden quietos.', 'staff', 'D4/2 F4/4 F4/4 D4/2 F4/4', { hand: 'R', ok: 'Re y Fa ya tienen su sitio.' }),
        find('Dilo antes de tocar', 'En cada nota di en voz alta «línea» o «espacio». Después baja el dedo.', 'staff', 'G4/5 E4/3 E4/3 F4/4 D4/2 D4/2', { hand: 'R', ok: 'Tres en línea y tres en espacio.' }),
        hans.wait('El pequeño Hans', 'Empieza con esas seis notas. Luego sube toda la mano, del pulgar al meñique.', { ok: 'Hans ha llegado a casa.' }),
        hans.tempo('Hans, con pulso', 'Cuatro golpes y entras con el Sol. En cada nota larga, mira ya lo que viene.', { ok: 'Leer un poco por delante es el secreto.' }),
      ],
    },
    {
      id: 'c07-5',
      title: 'Paso o salto',
      goal: 'Leer la distancia entre una nota y la que viene después',
      minutes: 5,
      steps: [
        find('Línea o espacio', 'Un repaso rápido con las cinco notas. Mira, decide el dedo y toca.', 'staff', 'E4/3 G4/5 D4/2 F4/4 C4/1', { hand: 'R', ok: 'Las cinco, salteadas y sin ayuda.' }),
        learn('Un paso', 'De una línea al espacio de al lado hay un paso. La tecla es la vecina y el dedo, también. Toca Mi, Fa y vuelve.', { keys: 'E4/3 F4/4', staff: 'E4 F4', hand: 'R', play: 'E4 F4 E4', ok: 'De un dedo al de al lado.' }),
        find('Camina', 'La primera es Sol. Desde ahí mira solo si la nota sube un paso o lo baja.', 'staff', 'G4/5 F4/4 E4/3 F4/4 E4/3 D4/2', { hand: 'R', ok: 'Has caminado sin nombrar cada nota.' }),
        learn('Un salto', 'De una línea a la de encima hay un salto: queda una tecla libre en medio y un dedo descansa. Toca Mi, Sol y vuelve.', { keys: 'E4/3 G4/5', staff: 'E4 G4', hand: 'R', play: 'E4 G4 E4', ok: 'El anular se ha quedado quieto.' }),
        find('Salta y camina', 'Empieza en el Mi. En cada nota pregúntate si es un paso, un salto o la misma tecla.', 'staff', 'E4/3 G4/5 G4/5 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Salto, la misma, salto, paso, paso.' }),
        find('La respuesta', 'Empieza en el Re. Paso, salto, salto y paso.', 'staff', 'D4/2 E4/3 G4/5 E4/3 D4/2', { hand: 'R', ok: 'Se queda en el aire, esperando.' }),
        largo.wait('Largo del Nuevo Mundo', 'Dvořák la escribió lejos de su casa. Tócala con calma, con los dedos muy cerca de las teclas.', { ok: 'Suena a alguien que echa de menos su casa.' }),
        largo.tempo('Largo, con pulso', 'Es lenta a propósito. Deja que cada nota larga dure sus dos golpes enteros.', { ok: 'Lenta y entera, como un paisaje abierto.' }),
      ],
    },
    {
      id: 'c07-6',
      title: 'Leer el ritmo',
      goal: 'Saber cuánto dura una nota por la forma de su dibujo',
      minutes: 5,
      steps: [
        find('Saltos y pasos', 'Empieza en el Do. Salta hacia arriba y da un paso hacia abajo, una y otra vez.', 'staff', 'C4/1 E4/3 D4/2 F4/4 E4/3 G4/5', { hand: 'R', ok: 'Salto, paso, salto, paso, salto.' }),
        learn('Llena o vacía', 'La altura te dice la tecla y la forma, el tiempo. Cabeza llena, un golpe: la negra. Cabeza vacía con palito, dos: la blanca.', { keys: 'G4/5', hand: 'R', fig: 'blanca', ok: 'Es lo que ya contabas, ahora dibujado.' }),
        llenas.wait('Llenas y vacías', 'Dos negras y una blanca en cada compás. Di «corta, corta, larga» mientras tocas.', { ok: 'Dos llenas y una vacía, cuatro veces.' }),
        llenas.tempo('Llenas y vacías, con pulso', 'Cuatro golpes de entrada. En la blanca el dedo se queda abajo y tú sigues contando.', { ok: 'Has esperado justo lo que pedía el dibujo.' }),
        learn('Vacía y sin palito', 'Si la nota vacía pierde el palito, es una redonda y llena el compás. Toca el Do y cuenta hasta cuatro antes de soltarlo.', { keys: 'C4/1', hand: 'R', fig: 'redonda', ok: 'Sigue contando: dos, tres y cuatro.' }),
        bollitos.wait('Bollitos calientes', 'Tiene los tres dibujos: blancas, redondas y negras. Mira qué forma llega antes de bajar el dedo.', { ok: 'Tres formas y tres dedos.' }),
        bollitos.tempo('Bollitos, con pulso', 'Las notas largas del principio piden paciencia. Las negras del medio van a una por golpe.', { ok: 'Ya lees la tecla y también el tiempo.' }),
      ],
    },
    {
      id: 'c07-7',
      title: 'Una canción leída',
      goal: 'Leer una canción corta de principio a fin con la mano derecha',
      minutes: 5,
      steps: [
        find('Despierta los dedos', 'Cinco notas en desorden, una para cada dedo.', 'staff', 'G4/5 E4/3 C4/1 D4/2 F4/4', { hand: 'R', ok: 'Los cinco están despiertos.' }),
        learn('Antes de tocar, mira', 'Busca la primera nota, hacia dónde va y si hay algún salto. Luego posa los cinco dedos. La primera está en la primera línea: tócala.', { keys: DO_R, staff: 'E4', hand: 'R', play: 'E4', ok: 'Es un Mi. Desde ahí empezamos.' }),
        find('La primera frase', 'Léela nota a nota. A ver en qué momento la reconoces.', 'staff', 'E4/3 E4/3 E4/3 E4/3 G4/5 C4/1 D4/2 E4/3', { hand: 'R', ok: 'Sí, son las campanas de Navidad.' }),
        find('La segunda frase', 'Sube un paso, repite y vuelve a bajar. No hace falta contar las notas, solo seguirlas.', 'staff', 'F4/4 F4/4 F4/4 F4/4 F4/4 E4/3 E4/3 E4/3', { hand: 'R', ok: 'Un solo paso entre el Fa y el Mi.' }),
        find('El final', 'Empieza arriba, en el Sol, y baja hasta descansar en la rayita.', 'staff', 'G4/5 G4/5 F4/4 D4/2 C4/1', { hand: 'R', ok: 'Con ese Do se cierra la canción.' }),
        campanas.wait('Campanas de Navidad', 'Las tres frases seguidas. Si dudas, para, mira el dibujo y sigue.', { ok: 'La has leído de principio a fin.' }),
        campanas.tempo('Campanas, con pulso', 'Cuatro golpes y adelante. Si se escapa una nota, déjala ir y busca la que viene.', { ok: 'Tu mano derecha ya sabe leer.' }),
      ],
    },
  ],
};
