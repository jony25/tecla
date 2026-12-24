import type { Unit } from '../types.ts';
import { find, learn, tune } from './helpers.ts';

const R = { hand: 'R' } as const;
const TRES = 'C4/1 D4/2 E4/3';
const BASE = { level: 1, bpm: 60, rf: TRES } as const;

const eco = tune('c02-1', 'eco', {
  level: 1, bpm: 60, title: 'El eco', rf: 'C4/2 C5/2',
  right: 'C4:1 C4 C4 R | C5:1 C5 C5 R | C4:1 R C5 R | C4:2 R',
});

const TAMBOR_A = 'C4:1 C4 C4:2 | C4:1 C4 C4:2';
const tamborCorto = tune('c02-2', 'tambor-corto', { ...BASE, title: 'El tambor, comienzo', right: TAMBOR_A });
const tambor = tune('c02-2', 'tambor', { ...BASE, title: 'El tambor', right: `${TAMBOR_A} | C4:1 C4 C4 C4 | C4:4` });

const toctoc = tune('c02-3', 'toc-toc', {
  ...BASE, title: 'Toc, toc',
  right: 'D4:1 D4 D4:2 | C4:1 C4 C4:2 | D4:1 D4 C4 C4 | D4:2 C4',
});

const BARCA_A = 'C4:1 D4 C4:2 | C4:1 D4 C4:2 | D4:1 D4 C4 C4 | D4:4';
const barcaMitad = tune('c02-4', 'barca-mitad', { ...BASE, title: 'La barca, primera mitad', right: BARCA_A });
const barca = tune('c02-4', 'barca', { ...BASE, title: 'La barca', right: `${BARCA_A} | C4:1 D4 C4:2 | C4:1 D4 C4:2 | D4:1 D4 C4 D4 | C4:4` });

const vecinas = tune('c02-5', 'tres-vecinas', {
  ...BASE, title: 'Tres vecinas',
  right: 'C4:1 D4 E4:2 | E4:1 D4 C4:2 | D4:1 D4 E4 E4 | D4:2 C4',
});

const BOLLITOS_A = 'E4:2 D4 | C4:4 | E4:2 D4 | C4:4';
const bollitos = { ...BASE, composer: 'Tradicional inglesa' } as const;
const bollitosMitad = tune('c02-6', 'bollitos-mitad', { ...bollitos, title: 'Bollitos calientes, primera mitad', right: BOLLITOS_A });
const bollitosEntera = tune('c02-6', 'bollitos', {
  ...bollitos, title: 'Bollitos calientes',
  right: `${BOLLITOS_A} | C4:1 C4 C4 C4 | D4 D4 D4 D4 | E4:2 D4 | C4:4`,
});

// Versión de tres notas: en el cuarto compás, Mi Mi Mi donde la melodía completa hace Mi Sol Sol.
const CORDERO_1 = 'E4:1 D4 C4 D4 | E4 E4 E4:2 | D4:1 D4 D4:2 | E4:1 E4 E4:2';
const CORDERO_2 = 'E4:1 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4';
const cordero = { ...BASE, bpm: 66, composer: 'Tradicional' } as const;
const cordero1 = tune('c02-7', 'corderito-1', { ...cordero, title: 'El corderito, primera frase', right: CORDERO_1 });
const cordero2 = tune('c02-7', 'corderito-2', { ...cordero, title: 'El corderito, segunda frase', right: CORDERO_2 });
const corderito = tune('c02-7', 'corderito', { ...cordero, title: 'María tenía un corderito', right: `${CORDERO_1} | ${CORDERO_2}` });

export const unit: Unit = {
  id: 'c02',
  title: 'Do, Re, Mi',
  summary: 'Encuentras el Do, pones el pulgar en casa y tocas canciones con tres teclas blancas.',
  lessons: [
    {
      id: 'c02-1',
      title: 'Encuentra el Do',
      goal: 'Encontrar cualquier Do guiándote por las teclas negras',
      minutes: 4,
      steps: [
        find('Vuelve a las dos negras', 'Posa el 2 y el 3 de la derecha en la pareja de negras del centro. Hoy te van a servir de guía.',
          'keys', 'C#4/2 D#4/3 C#4/2', { ...R, by: 'finger', ok: 'Desde aquí se encuentra todo lo demás.' }),
        learn('Este es el Do', 'Las teclas blancas tienen nombre. La que va pegada a la izquierda de las dos negras se llama Do. Toca el del centro con el índice.',
          { fig: 'dondeEstaDo', keys: 'C4', ok: 'Ese es tu Do central.' }),
        find('Encuéntralo tres veces', 'Tócalo con el índice, lleva la mano a la pierna y vuelve a buscarlo. Las dos negras te guían.',
          'keys', 'C4/2 C4/2 C4/2', { ...R, ok: 'Tres viajes y siempre la misma tecla.' }),
        learn('Hay muchos Do', 'Las dos negras se repiten por todo el piano, y a su izquierda siempre hay un Do. Toca el central y luego el que hay más a la derecha.',
          { fig: 'gruposNegras', keys: 'C4 C5', ok: 'La misma nota, una grave y otra aguda.' }),
        find('De Do en Do', 'Deja que el brazo lleve la mano de uno a otro. Mira las dos negras antes de tocar.',
          'keys', 'C4/2 C5/2 C4/2 C3/2 C4/2', { ...R, ok: 'Tres Do distintos y de vuelta al central.' }),
        find('El central, sin pistas', 'Cierra los ojos, respira y ábrelos. Busca el Do central, y luego repítelo.',
          'name', 'C4/2 C4/2', { ...R, ok: 'Ya no necesitas que te lo señale.' }),
        eco.wait('El eco', 'El Do central llama y el agudo le contesta. Entre uno y otro hay tiempo de mover el brazo sin correr.',
          { ok: 'Has cruzado medio piano sin perder el Do.' }),
      ],
    },
    {
      id: 'c02-2',
      title: 'El pulgar en Do',
      goal: 'Tocar el Do central con el pulgar y el peso del brazo',
      minutes: 4,
      steps: [
        find('Busca tu Do', 'La blanca a la izquierda de las dos negras del centro. Tócala dos veces con el índice.',
          'name', 'C4/2 C4/2', { ...R, ok: 'El Do sigue en su sitio.' }),
        learn('El pulgar toca de lado', 'Tumba el pulgar sobre el Do. Lo toca su borde, junto a la uña, y los otros dedos quedan redondos por encima. Pruébalo.',
          { fig: 'pulgarLado', keys: 'C4/1', hand: 'R', ok: 'Pulgar en Do. Desde hoy esta es tu casa.' }),
        find('Cuatro Do con el pulgar', 'Baja el pulgar entero, sin doblar la punta. El resto de la mano se queda como está.',
          'keys', 'C4/1 C4/1 C4/1 C4/1', { ...R, ok: 'De lado es como mejor trabaja.' }),
        learn('Deja caer el peso', 'Levanta un poco el antebrazo y suéltalo, como quien deja la mano en una mesa. El peso hunde la tecla por ti. Hazlo dos veces.',
          { fig: 'peso', keys: 'C4/1', hand: 'R', play: 'C4 C4', ok: 'Cae el brazo y la nota sale redonda.' }),
        find('Caer y descansar', 'Suelta el brazo en cada Do. Quédate un momento abajo, sin apretar, antes de volver a subir.',
          'name', 'C4/1 C4/1 C4/1', { ...R, ok: 'Caer cansa mucho menos que empujar.' }),
        tamborCorto.wait('Dos cortas y una larga', 'Las cortas van seguidas. En la larga, deja la tecla abajo y nota cómo el brazo descansa.',
          { ok: 'Corta, corta, larga: eso ya es ritmo.' }),
        tambor.wait('El tambor', 'Una sola nota puede ser una canción. Al final vienen cuatro cortas seguidas y una muy larga.',
          { ok: 'Una canción entera con un solo Do.' }),
      ],
    },
    {
      id: 'c02-3',
      title: 'Re, con el índice',
      goal: 'Tocar Do y Re con el pulgar y el índice',
      minutes: 4,
      steps: [
        find('El pulgar, a casa', 'Pon el pulgar de lado en el Do central. Tres veces, dejando caer el brazo.',
          'name', 'C4/1 C4/1 C4/1', { ...R, ok: 'El pulgar ya encuentra su casa.' }),
        learn('Este es el Re', 'El Re está entre las dos negras. Con el pulgar en el Do, el índice le queda justo encima. Tócalo.',
          { keys: 'C4/1 D4/2', hand: 'R', play: 'D4', ok: 'Re, metido entre las dos negras.' }),
        find('Tres veces Re', 'Toca con la yema del índice. El pulgar descansa sobre el Do sin que suene.',
          'keys', 'D4/2 D4/2 D4/2', { ...R, ok: 'Ese Re lo toca siempre el 2.' }),
        learn('El pulgar no se esconde', 'Al tocar el índice, el pulgar suele meterse bajo la mano o salirse de las teclas. Déjalo posado en el Do. Toca Do y luego Re.',
          { keys: 'C4/1 D4/2', hand: 'R', ok: 'Cada uno en su tecla, los dos a mano.' }),
        find('Dilo en voz alta', 'Do, Re, Do, Re. Di el nombre mientras tocas, aunque te dé un poco de vergüenza.',
          'keys', 'C4/1 D4/2 C4/1 D4/2', { ...R, ok: 'Decirlo ayuda a que se quede.' }),
        find('Escucha dónde sube', 'Yo toco cuatro notas y tú las repites. Las dos de en medio son iguales.',
          'name', 'C4/1 D4/2 D4/2 C4/1', { ...R, listen: true, ok: 'Has oído la subida y la bajada.' }),
        toctoc.wait('Toc, toc', 'Alguien llama a la puerta: primero en el Re, después en el Do. Los dos dedos esperan posados.',
          { ok: 'Do y Re, cada uno con su dedo.' }),
      ],
    },
    {
      id: 'c02-4',
      title: 'Dos notas y una canción',
      goal: 'Pasar de Do a Re sin cortar el sonido',
      minutes: 4,
      steps: [
        find('Do y Re, sin pista', 'Pulgar en Do, índice en Re. Toca lo que te pido.',
          'name', 'C4/1 C4/1 D4/2 C4/1', { ...R, ok: 'Dos nombres y dos dedos que se entienden.' }),
        learn('Camina con los dedos', 'Al andar, un pie se levanta cuando el otro ya pisa. Haz igual: el pulgar sube justo cuando baja el índice. Toca Do, Re, Do.',
          { keys: 'C4/1 D4/2', hand: 'R', play: 'C4 D4 C4', ok: 'Entre nota y nota no debería quedar un hueco.' }),
        find('Tres pasos', 'Escucha cómo una nota se apoya en la otra. Repítelo igual de seguido.',
          'keys', 'C4/1 D4/2 C4/1', { ...R, listen: true, ok: 'Tres pasos sin tropezar.' }),
        find('Cinco pasos', 'Ahora empieza el Re. Repite sin prisa y sin soltar una tecla antes de pisar la otra.',
          'keys', 'D4/2 D4/2 C4/1 C4/1 D4/2', { ...R, listen: true, ok: 'Una nota ha llevado a la otra.' }),
        barcaMitad.wait('La primera mitad', 'Se mece entre Do y Re, como una barca. Acaba en un Re largo, que se queda flotando.',
          { ok: '¿Lo oyes? Pide continuar.' }),
        find('El final, en casa', 'Escucha cómo vuelve al Do y descansa. Repítelo.',
          'name', 'D4/2 D4/2 C4/1 D4/2 C4/1', { ...R, listen: true, ok: 'En el Do se nota que ha terminado.' }),
        barca.wait('La barca', 'La primera mitad se queda en el aire y la segunda vuelve a casa. Camina con los dedos de una nota a otra.',
          { ok: 'La barca ha llegado a puerto.' }),
      ],
    },
    {
      id: 'c02-5',
      title: 'Mi, con el corazón',
      goal: 'Tocar Do, Re y Mi con tres dedos',
      minutes: 4,
      steps: [
        find('Do y Re, de memoria', 'Pulgar en casa y brazo suelto. Toca los nombres que te pido.',
          'name', 'C4/1 D4/2 C4/1', { ...R, ok: 'Queda sitio para una nota más.' }),
        learn('Este es el Mi', 'El Mi va pegado a la derecha de las dos negras. El dedo corazón, el 3, ya está encima. Tócalo.',
          { keys: 'C4/1 D4/2 E4/3', hand: 'R', play: 'E4', ok: 'Ese es el Mi, al otro lado de las negras.' }),
        find('El Mi y su vecino', 'Dos veces Mi, una Re y otra vez Mi. Con la yema, sin levantar mucho el dedo.',
          'keys', 'E4/3 E4/3 D4/2 E4/3', { ...R, ok: 'El 3 ha encontrado su tecla.' }),
        learn('Acerca la mano', 'El corazón es largo y se estira si la mano está lejos. Métela un poco hacia las negras hasta que quede redondo. Toca Do, Re y Mi.',
          { keys: TRES, hand: 'R', ok: 'Tres teclas seguidas con tres dedos seguidos.' }),
        find('Subir y volver', 'Do, Re, Mi y vuelta al Do. Camina de un dedo a otro, como en la barca.',
          'keys', 'C4/1 D4/2 E4/3 D4/2 C4/1', { ...R, ok: 'Cinco pasos y otra vez en casa.' }),
        find('Empieza en Mi', 'Escucha y repite. Baja una nota y vuelve a subir.',
          'name', 'E4/3 D4/2 E4/3', { ...R, listen: true, ok: 'Lo has sacado de oído.' }),
        find('Los tres nombres', 'Sin escuchar antes y sin mirar mucho la mano. Los dedos ya están encima.',
          'name', 'E4/3 D4/2 C4/1 D4/2 E4/3', { ...R, ok: 'Do, Re y Mi ya tienen dueño.' }),
        vecinas.wait('Tres vecinas', 'Sube las tres teclas, las baja y termina en casa. Los dedos que no tocan descansan en su sitio.',
          { ok: 'Tu primera melodía con tres notas blancas.' }),
      ],
    },
    {
      id: 'c02-6',
      title: 'Bollitos en teclas blancas',
      goal: 'Tocar «Bollitos calientes» con Do, Re y Mi',
      minutes: 4,
      steps: [
        find('¿Te suena?', 'Pulgar en Do y los otros dos en su sitio. Escucha estas tres notas y repítelas.',
          'keys', 'E4/3 D4/2 C4/1', { ...R, listen: true, ok: 'La canción de las negras, en teclas blancas.' }),
        bollitosMitad.wait('La primera mitad', 'En las negras empezaba el 4. Aquí empieza el 3 y termina el pulgar, en casa.',
          { ok: 'La melodía es la misma, cambian los dedos.' }),
        learn('El pulgar pesa más', 'Es el dedo más fuerte y a veces golpea. Bájalo despacio y busca que el Do suene igual de suave que el Mi. Toca Mi, Re y Do.',
          { keys: TRES, hand: 'R', play: 'E4 D4 C4', ok: 'Escucha si el Do ha sonado más fuerte.' }),
        find('La parte de en medio', 'Cuatro Do y cuatro Re. La yema sigue pegada a la tecla cuando repites.',
          'keys', 'C4/1 C4/1 C4/1 C4/1 D4/2 D4/2 D4/2 D4/2', { ...R, ok: 'Ocho notas y solo dos dedos.' }),
        find('Del medio al final', 'Aquí es donde se suele dudar: del último Re sube al Mi y baja a casa.',
          'name', 'D4/2 D4/2 E4/3 D4/2 C4/1', { ...R, ok: 'Esa unión ya no te frena.' }),
        bollitosEntera.wait('La canción entera', 'Ahora toda seguida. Cántala por dentro y deja que los dedos sigan la melodía.',
          { ok: 'Bollitos calientes, con Do, Re y Mi.' }),
      ],
    },
    {
      id: 'c02-7',
      title: 'El corderito con tres notas',
      goal: 'Tocar «María tenía un corderito» con tres dedos',
      minutes: 5,
      steps: [
        find('Baja y sube', 'Empieza el 3, en el Mi. Escucha las cuatro notas y repítelas.',
          'keys', 'E4/3 D4/2 C4/1 D4/2', { ...R, listen: true, ok: 'Quizá ya sepas qué canción es.' }),
        find('El comienzo', 'Las mismas cuatro notas y tres Mi seguidos.',
          'keys', 'E4/3 D4/2 C4/1 D4/2 E4/3 E4/3 E4/3', { ...R, ok: 'Esa es: «María tenía un corderito».' }),
        cordero1.wait('La primera frase', 'Después del comienzo, tres Re y tres Mi. La última de cada grupo es más larga.',
          { ok: 'Primera frase completa.' }),
        learn('Respira entre frases', 'Al acabar una frase, la muñeca sube y la mano se despega, como si cogiera aire. Luego cae suave. Toca dos Mi y respira entre ellos.',
          { keys: 'E4/3', hand: 'R', play: 'E4 E4', ok: 'La mano también respira.' }),
        find('Cómo termina', 'Escúchalo y repítelo. Acaba en casa, con el pulgar en el Do.',
          'name', 'D4/2 D4/2 E4/3 D4/2 C4/1', { ...R, listen: true, ok: 'Ese Do cierra la canción.' }),
        cordero2.wait('La segunda frase', 'Empieza como la primera, pero ahora hay cuatro Mi seguidos y un final distinto.',
          { ok: 'Ya tienes las dos frases.' }),
        corderito.wait('La canción completa', 'Une las dos frases y respira entre una y otra. Con tres dedos te basta para tocarla entera.',
          { ok: 'Una canción que cualquiera reconocería.' }),
      ],
    },
  ],
};
