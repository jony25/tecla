import type { Unit } from '../types.ts';
import { DO_R, find, learn, tune } from './helpers.ts';

const R = { hand: 'R' } as const;
const BASE = { level: 1, bpm: 60, rf: DO_R } as const;

const cuesta = tune('c03-1', 'cuesta', {
  ...BASE, title: 'La cuesta',
  right: 'C4:1 D4 E4 F4 | F4:2 E4 | F4:1 E4 D4 E4 | D4:2 C4',
});

const cometa = tune('c03-2', 'cometa', {
  ...BASE, title: 'La cometa',
  right: 'E4:1 F4 G4:2 | G4:1 F4 E4:2 | D4:1 E4 F4 E4 | D4:2 C4',
});

const paseo = tune('c03-3', 'paseo', {
  ...BASE, title: 'Paseo de ida y vuelta',
  right: `C4:1 D4 E4 F4 | G4:2 G4 | F4:1 E4 F4 E4 | D4:4 |
          C4:1 D4 E4 F4 | G4:2 G4 | F4:1 E4 D4 D4 | C4:4`,
});

const HANS_1 = 'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 D4 E4 F4 | G4 G4 G4:2';
const hans = { ...BASE, bpm: 66, composer: 'Tradicional alemana' } as const;
const hansMitad = tune('c03-4', 'hans-mitad', { ...hans, title: 'El pequeño Hans, primera mitad', right: HANS_1 });
const hansEntera = tune('c03-4', 'hans', { ...hans, title: 'El pequeño Hans', right: `${HANS_1} | G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | C4:4` });

// Segunda vuelta del estribillo, que acaba en Do. Las corcheas y los puntillos se igualan a negras.
const CAMPANAS_1 = 'E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4 D4 | E4:4';
const navidad = { ...BASE, bpm: 72, composer: 'J. L. Pierpont' } as const;
const campanasMitad = tune('c03-5', 'campanas-mitad', { ...navidad, title: 'Campanas de Navidad, primera mitad', right: CAMPANAS_1 });
const campanas = tune('c03-5', 'campanas', { ...navidad, title: 'Campanas de Navidad', right: `${CAMPANAS_1} | F4:1 F4 F4 F4 | F4 E4 E4 E4 | G4 G4 F4 D4 | C4:4` });

// Sin puntillo: la versión con su ritmo original llega en c10.
const ALEGRIA = 'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4';
const himno = { ...BASE, bpm: 66, composer: 'L. van Beethoven' } as const;
const himno1 = tune('c03-6', 'himno-1', { ...himno, title: 'Himno a la alegría, primera frase', right: `${ALEGRIA} | E4 D4 D4:2` });
const himno2 = tune('c03-6', 'himno', { ...himno, title: 'Himno a la alegría, comienzo', right: `${ALEGRIA} | E4 D4 D4:2 | ${ALEGRIA} | D4 C4 C4:2` });

// Versión corta: las dos llamadas del principio y el final de la canción.
const SANTOS_1 = 'C4:1 E4 F4 | G4:4 | R:1 C4 E4 F4 | G4:4';
const santos = { ...BASE, bpm: 80, pickup: 3, composer: 'Espiritual tradicional' } as const;
const santosMitad = tune('c03-7', 'santos-comienzo', { ...santos, title: 'Cuando los santos, comienzo', right: SANTOS_1 });
const santosEntera = tune('c03-7', 'santos', { ...santos, title: 'Cuando los santos', right: `${SANTOS_1} | R:1 C4 E4 F4 | G4:2 E4 | C4 D4 | C4:4` });

export const unit: Unit = {
  id: 'c03',
  title: 'Los cinco dedos',
  summary: 'La mano derecha entera en su sitio, de Do a Sol, y tres canciones que todo el mundo conoce.',
  lessons: [
    {
      id: 'c03-1',
      title: 'Fa, con el anular',
      goal: 'Tocar cuatro notas seguidas, de Do a Fa',
      minutes: 4,
      steps: [
        find('Do, Re y Mi', 'Pulgar en casa y mano redonda. Toca los nombres que te pido.',
          'name', 'C4/1 D4/2 E4/3 D4/2 C4/1', { ...R, ok: 'Tres dedos despiertos. Falta el cuarto.' }),
        learn('Este es el Fa', 'El Fa va pegado a la izquierda de las tres negras, igual que el Do con las dos. Lo toca el anular, el 4.',
          { keys: 'C4/1 D4/2 E4/3 F4/4', hand: 'R', play: 'F4', ok: 'Fa, a los pies de las tres negras.' }),
        find('El Fa y el Mi', 'Dos veces Fa, una Mi y otra vez Fa. Son blancas pegadas, sin ninguna negra entre ellas.',
          'keys', 'F4/4 F4/4 E4/3 F4/4', { ...R, ok: 'El 4 ya sabe dónde cae.' }),
        learn('Ayuda al anular', 'Es el dedo más débil. Cuando le toque, lleva el peso de la mano un poco hacia él, como si te apoyaras en ese lado. Toca Mi y Fa.',
          { keys: 'E4/3 F4/4', hand: 'R', ok: 'Con un poco de peso, el 4 suena como los demás.' }),
        find('Cuatro teclas seguidas', 'Sube de Do a Fa y vuelve. Lleva el peso de un dedo a otro.',
          'keys', 'C4/1 D4/2 E4/3 F4/4 E4/3 D4/2 C4/1', { ...R, ok: 'Siete notas con cuatro dedos.' }),
        find('Cuatro de oído', 'Escucha y repite. Sube hasta el Fa y da un paso atrás.',
          'name', 'D4/2 E4/3 F4/4 E4/3', { ...R, listen: true, ok: 'Has oído dónde daba la vuelta.' }),
        cuesta.wait('La cuesta', 'Sube hasta el Fa, se queda un momento arriba y baja a casa. Los cuatro dedos, posados en sus teclas.',
          { ok: 'Cuatro notas, cuatro dedos y una melodía.' }),
      ],
    },
    {
      id: 'c03-2',
      title: 'Sol, con el meñique',
      goal: 'Tocar el Sol con el meñique sin que se caiga la mano',
      minutes: 4,
      steps: [
        find('Hasta el Fa', 'Coloca el pulgar en Do y sube de tecla en tecla.',
          'name', 'C4/1 D4/2 E4/3 F4/4', { ...R, ok: 'Solo te queda un dedo por estrenar.' }),
        learn('Este es el Sol', 'El Sol está entre la primera y la segunda de las tres negras. Es la tecla del meñique, el 5. Tócalo.',
          { keys: DO_R, hand: 'R', play: 'G4', ok: 'Ya han tocado los cinco.' }),
        find('Tres Sol y un Fa', 'Apoya la punta del meñique y deja que el peso del brazo le ayude.',
          'keys', 'G4/5 G4/5 F4/4 G4/5', { ...R, ok: 'Pequeño, pero suena.' }),
        learn('Que no se caiga la mano', 'Al tocar el 5, la mano suele tumbarse hacia fuera. Imagina una moneda en el dorso y procura que no resbale. Toca Fa y Sol.',
          { keys: 'F4/4 G4/5', hand: 'R', ok: 'Piensa en la moneda cada vez que toque el 5.' }),
        find('Baja desde el Sol', 'Sol, Fa, Mi y otra vez arriba. La moneda sigue en su sitio.',
          'keys', 'G4/5 F4/4 E4/3 F4/4 G4/5', { ...R, ok: 'Los tres dedos de fuera, trabajando en equipo.' }),
        find('Tres que suben', 'Escucha y repite. Termina en el meñique.',
          'name', 'E4/3 F4/4 G4/5', { ...R, listen: true, ok: 'Mi, Fa, Sol: los tres de fuera.' }),
        cometa.wait('La cometa', 'Sube hasta el Sol, se queda arriba un momento y baja planeando hasta el Do.',
          { ok: 'La mano ha llegado de una punta a otra.' }),
      ],
    },
    {
      id: 'c03-3',
      title: 'La mano entera en su sitio',
      goal: 'Colocar los cinco dedos de Do a Sol y tocar sin moverlos de ahí',
      minutes: 5,
      steps: [
        find('Los tres de fuera', 'Mi, Fa y Sol, y de vuelta. Recuerda la moneda en el dorso de la mano.',
          'name', 'E4/3 F4/4 G4/5 F4/4 E4/3', { ...R, ok: 'Los más débiles ya van solos.' }),
        learn('La posición de Do', 'Pulgar en Do y un dedo en cada blanca, hasta el Sol. A esto se le llama posición de Do. Toca las cinco, del pulgar al meñique.',
          { fig: 'derechaEnDo', keys: DO_R, hand: 'R', play: 'C4 D4 E4 F4 G4', ok: 'Cinco teclas, cinco dedos.' }),
        find('De vuelta a casa', 'Ahora baja del Sol al Do. La mano no se desplaza, solo se mueven los dedos.',
          'keys', 'G4/5 F4/4 E4/3 D4/2 C4/1', { ...R, ok: 'De punta a punta, un dedo detrás de otro.' }),
        learn('La muñeca flota', 'Hazla subir y bajar despacio, como un barco en el agua. Déjala quieta a la altura de las teclas, sin hundirla. Toca una tecla.',
          { fig: 'muneca', play: '', ok: 'A esa altura, los dedos llegan sin esfuerzo.' }),
        find('Cinco de oído', 'Escucha las cinco y repítelas. Fíjate en que la muñeca no se hunda al llegar al 5.',
          'keys', 'C4/1 D4/2 E4/3 F4/4 G4/5', { ...R, listen: true, ok: 'Las cinco, en orden.' }),
        find('Quitar y poner', 'Mano a la pierna y otra vez al piano, los cinco dedos de una vez. Sube y baja sin pistas.',
          'name', 'C4/1 D4/2 E4/3 F4/4 G4/5 F4/4 E4/3 D4/2 C4/1', { ...R, ok: 'La mano ya se coloca sola.' }),
        paseo.wait('Paseo de ida y vuelta', 'Sube a por el Sol, vuelve, y lo intenta otra vez hasta llegar a casa. La mano se queda donde está.',
          { ok: 'Una melodía larga en solo cinco teclas.' }),
      ],
    },
    {
      id: 'c03-4',
      title: 'Saltar una tecla',
      goal: 'Saltar de Do a Mi y de Mi a Sol con la mano quieta',
      minutes: 5,
      steps: [
        find('Las cinco seguidas', 'Coloca la mano de una vez y sube de Do a Sol.',
          'name', 'C4/1 D4/2 E4/3 F4/4 G4/5', { ...R, ok: 'Hasta aquí, siempre a la tecla de al lado.' }),
        learn('Una sí y otra no', 'Toca Do, Mi y Sol: pulgar, corazón y meñique. El índice y el anular se quedan posados en sus teclas, callados.',
          { keys: 'C4/1 E4/3 G4/5', hand: 'R', ok: 'Do, Mi, Sol: suenan bien juntas.' }),
        find('Del pulgar al corazón', 'Do y Mi, dos veces. El índice nota cómo pasan por encima de él y no se mueve.',
          'keys', 'C4/1 E4/3 C4/1 E4/3', { ...R, ok: 'Un salto pequeño que ya está en tus dedos.' }),
        find('Del corazón al meñique', 'Mi y Sol, dos veces. Ahora el que se queda quieto es el anular.',
          'keys', 'E4/3 G4/5 E4/3 G4/5', { ...R, ok: 'Ese salto abre muchas canciones.' }),
        find('Así empieza la canción', 'Escucha y repite. Salta hacia abajo dos veces, primero desde el Sol y luego desde el Fa.',
          'keys', 'G4/5 E4/3 E4/3 F4/4 D4/2 D4/2', { ...R, listen: true, ok: 'Dos saltos iguales, uno un paso más abajo.' }),
        hansMitad.wait('La primera mitad', 'Dos saltos y luego una subida de tecla en tecla hasta el Sol.',
          { ok: 'Has mezclado saltos y pasos.' }),
        find('El final', 'Do, Mi y dos veces Sol. Luego, de vuelta al Do. Escúchalo antes.',
          'name', 'C4/1 E4/3 G4/5 G4/5 C4/1', { ...R, listen: true, ok: 'Del 5 al 1 y en casa.' }),
        hansEntera.wait('El pequeño Hans', 'Es una canción infantil alemana: un niño sale a ver mundo y al final vuelve a casa, como la melodía.',
          { ok: 'Hans ha vuelto, y tú con él.' }),
      ],
    },
    {
      id: 'c03-5',
      title: 'Campanas de Navidad',
      goal: 'Tocar el estribillo de «Campanas de Navidad»',
      minutes: 5,
      steps: [
        find('Seis veces Mi', 'Mano en posición de Do. El 3 repite sin despegar la yema de la tecla.',
          'keys', 'E4/3 E4/3 E4/3 E4/3 E4/3 E4/3', { ...R, ok: 'Seis campanadas. Sigue el trineo.' }),
        learn('Como girar una llave', 'Para ir del meñique al pulgar, gira un poco el antebrazo, como al abrir una puerta con llave. Toca Sol y luego Do.',
          { keys: 'C4/1 G4/5', hand: 'R', play: 'G4 C4', ok: 'El giro lleva el peso de un lado a otro.' }),
        find('El salto grande', 'Mi, Sol, Do, Re, Mi. Gira la llave justo entre el Sol y el Do.',
          'keys', 'E4/3 G4/5 C4/1 D4/2 E4/3', { ...R, ok: 'Era el salto más difícil de la canción.' }),
        campanasMitad.wait('La primera mitad', 'Las seis campanadas y el salto grande. El último Mi es largo: descansa en él.',
          { ok: 'Ya suena a Navidad.' }),
        find('Cinco Fa y a bajar', 'Cinco Fa seguidos y luego tres Mi. Cuéntalos por dentro mientras tocas.',
          'name', 'F4/4 F4/4 F4/4 F4/4 F4/4 E4/3 E4/3 E4/3', { ...R, ok: 'El 4 ha aguantado cinco seguidas.' }),
        find('La última bajada', 'Escúchala y repítela. Del Fa salta al Re y acaba en casa.',
          'name', 'G4/5 G4/5 F4/4 D4/2 C4/1', { ...R, listen: true, ok: 'Así se cierra el estribillo.' }),
        campanas.wait('El estribillo entero', 'Todas las piezas juntas. Si te atascas en una nota, suelta los hombros y sigue: te espera.',
          { ok: 'Esta ya la puedes tocar para alguien.' }),
      ],
    },
    {
      id: 'c03-6',
      title: 'Himno a la alegría',
      goal: 'Tocar el comienzo del «Himno a la alegría» sin mirarte la mano',
      minutes: 5,
      steps: [
        find('Cuatro notas de Beethoven', 'Mano en su sitio. Empieza el 3 y sube hasta el meñique. Escucha y repite.',
          'keys', 'E4/3 E4/3 F4/4 G4/5', { ...R, listen: true, ok: 'Las primeras cuatro, sin un solo salto.' }),
        find('Y las otras cuatro', 'Desde el Sol, baja de tecla en tecla. Escúchalo primero.',
          'keys', 'G4/5 F4/4 E4/3 D4/2', { ...R, listen: true, ok: 'Lo que sube, baja.' }),
        learn('Los ojos, arriba', 'Con los cinco dedos posados, cada uno sabe dónde está su tecla. Mira al frente, sin mirar la mano, y toca Do, Re y Mi.',
          { keys: DO_R, hand: 'R', play: 'C4 D4 E4', ok: 'La mano ve con la punta de los dedos.' }),
        find('El final de la frase', 'Dos veces Do, sube al Mi y descansa en el Re. Sin mirar la mano, si te atreves.',
          'name', 'C4/1 C4/1 D4/2 E4/3 E4/3 D4/2 D4/2', { ...R, ok: '¿Cuántas has tocado sin mirar?' }),
        himno1.wait('La primera frase', 'Las tres partes unidas. Acaba en Re y se queda abierta, como una pregunta.',
          { ok: 'Beethoven la escribió hace unos doscientos años.' }),
        find('La respuesta', 'La segunda vez termina en Do. Escucha el cambio y repítelo.',
          'name', 'E4/3 D4/2 C4/1 C4/1', { ...R, listen: true, ok: 'Ahora la pregunta tiene respuesta.' }),
        himno2.wait('Pregunta y respuesta', 'La misma frase dos veces. Solo cambia el final: primero en Re, después en Do.',
          { ok: 'Beethoven, con tus cinco dedos.' }),
      ],
    },
    {
      id: 'c03-7',
      title: 'Cuando los santos',
      goal: 'Tocar «Cuando los santos» con los cinco dedos de la derecha',
      minutes: 4,
      steps: [
        find('La llamada', 'Un salto y dos pasos: Do, Mi, Fa, Sol. Escucha y repite.',
          'keys', 'C4/1 E4/3 F4/4 G4/5', { ...R, listen: true, ok: 'Con esas cuatro notas entra la banda.' }),
        learn('Repaso de arriba abajo', 'Hombros caídos, codo suelto, muñeca a la altura de las teclas, dedos redondos. Revísalo y toca las cinco, de Do a Sol.',
          { keys: DO_R, hand: 'R', play: 'C4 D4 E4 F4 G4', ok: 'Haz este repaso antes de cada canción.' }),
        find('Dos llamadas seguidas', 'Lo mismo dos veces. Al volver del Sol al Do, gira la mano como una llave.',
          'name', 'C4/1 E4/3 F4/4 G4/5 C4/1 E4/3 F4/4 G4/5', { ...R, ok: 'La vuelta al Do ya no te asusta.' }),
        santosMitad.wait('El comienzo', 'El Sol es largo. Mientras suena, el pulgar se prepara sobre el Do para la segunda llamada.',
          { ok: 'La banda se ha puesto en marcha.' }),
        find('Y el final', 'Baja saltando de Sol a Mi y de Mi a Do. Luego Re y a casa. Escúchalo primero.',
          'name', 'G4/5 E4/3 C4/1 D4/2 C4/1', { ...R, listen: true, ok: 'Dos saltos hacia abajo y en casa.' }),
        santosEntera.wait('Cuando los santos', 'Dos llamadas, una tercera y el final. Los cinco dedos trabajan y ninguno se va de su tecla.',
          { ok: 'Tu mano derecha ya tiene su sitio en el piano.' }),
      ],
    },
  ],
};
