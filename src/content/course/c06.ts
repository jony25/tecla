import type { Unit } from '../types.ts';
import { chord, DO_L, DO_R, find, learn, tune } from './helpers.ts';

const dos = { level: 1, rf: DO_R, lf: DO_L } as const;
const derecha = { level: 1, rf: DO_R } as const;
const izquierda = { level: 1, lf: DO_L } as const;

const dinDon = tune('c06-1', 'din-don-dan', {
  ...dos, title: 'Din, don, dan', composer: 'Tradicional francesa', bpm: 52,
  right: 'C4:1 R C4:2 | C4:1 R C4:2',
  left: 'R:1 G3 R:2 | R:1 G3 R:2',
});
const martinillo = tune('c06-1', 'martinillo', {
  ...dos, title: 'Martinillo', composer: 'Tradicional francesa', bpm: 54,
  right: 'C4:1 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4:1 F4 G4:2 | C4:1 R C4:2 | C4:1 R C4:2',
  left: 'R:4 | R:4 | R:4 | R:4 | R:1 G3 R:2 | R:1 G3 R:2',
});

const pregunta = tune('c06-2', 'pregunta', {
  ...dos, title: 'Pregunta y respuesta', bpm: 52,
  right: 'C4:1 D4 E4 F4 | G4:4 | R:4 | R:4',
  left: 'R:4 | R:4 | G3:1 F3 E3 D3 | C3:4',
});
const santos = tune('c06-2', 'santos', {
  ...dos, title: 'Cuando los santos, por turnos', composer: 'Espiritual tradicional', bpm: 58,
  right: 'R:1 C4 E4 F4 | G4:4 | R:4 | R:4 | R:1 C4 E4 F4 | G4:2 E4 | C4:2 D4 | C4:4',
  left: 'R:4 | R:4 | R:1 C3 E3 F3 | G3:4 | R:4 | R:4 | R:4 | R:4',
});

const encuentro = tune('c06-3', 'encuentro', {
  ...dos, title: 'El encuentro', bpm: 52,
  right: 'G4:1 F4 E4 D4 | R:4 | E4:1 F4 E4 D4 | C4:4',
  left: 'R:4 | G3:1 F3 E3 D3 | R:4 | C3:4',
});
const espejo = tune('c06-3', 'espejo', {
  ...dos, title: 'Espejo', bpm: 52,
  right: 'C4:2 D4 | E4:4 | E4:2 D4 | C4:4',
  left: 'G3:2 F3 | E3:4 | E3:2 F3 | G3:4',
});

const gaitaCorta = tune('c06-4', 'gaita-corta', {
  ...dos, title: 'La gaita, dos compases', bpm: 52,
  right: 'E4:1 F4 G4 E4 | D4:1 E4 C4:2',
  left: 'C3:4 | C3:4',
});
const gaita = tune('c06-4', 'gaita', {
  ...dos, title: 'La gaita', bpm: 54,
  right: 'E4:1 F4 G4 E4 | D4 E4 C4:2 | G4:1 F4 E4 F4 | D4 D4 C4:2',
  left: 'C3:4 | C3:4 | C3:4 | C3:4',
});

const relevo = tune('c06-5', 'relevo', {
  ...dos, title: 'El relevo', bpm: 52,
  right: 'E4:1 E4 E4:2 | D4:1 D4 D4:2 | D4:1 E4 F4 D4 | C4:4',
  left: 'C3:4 | G3:4 | G3:4 | C3:4',
});
const luna = tune('c06-5', 'claro-de-la-luna', {
  ...dos, title: 'Al claro de la luna', composer: 'Tradicional francesa', bpm: 54,
  right: 'C4:1 C4 C4 D4 | E4:2 D4 | C4:1 E4 D4 D4 | C4:4',
  left: 'C3:4 | C3:2 G3 | C3:2 G3 | C3:4',
});

const CORDERITO_A = 'E4:1 D4 C4 D4 | E4 E4 E4:2 | D4:1 D4 D4:2 | E4:1 G4 G4:2';
const CORDERITO_B = 'E4:1 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4';
const BAJO = 'C3:4 | C3:4 | G3:4 | C3:4';
const corderitoBajo = tune('c06-6', 'corderito-bajo', { ...izquierda, title: 'El corderito, la izquierda', bpm: 54, left: BAJO });
const corderito1 = tune('c06-6', 'corderito-1', {
  ...dos, title: 'El corderito, primera frase', composer: 'Tradicional', bpm: 54, right: CORDERITO_A, left: BAJO,
});
const corderito2 = tune('c06-6', 'corderito-2', {
  ...dos, title: 'El corderito, segunda frase', composer: 'Tradicional', bpm: 54, right: CORDERITO_B, left: BAJO,
});
const corderito = tune('c06-6', 'corderito', {
  ...dos, title: 'María tenía un corderito', composer: 'Tradicional', bpm: 54,
  right: `${CORDERITO_A} | ${CORDERITO_B}`, left: `${BAJO} | ${BAJO}`,
});

const HIMNO = 'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4';
const HIMNO_A = `${HIMNO} | E4:1 D4 D4:2`;
const HIMNO_B = `${HIMNO} | D4:1 C4 C4:2`;
const HIMNO_BAJO_A = 'C3:4 | G3:4 | C3:4 | G3:4';
const HIMNO_BAJO_B = 'C3:4 | G3:4 | C3:4 | G3:2 C3';
const beethoven = { composer: 'L. van Beethoven', bpm: 56 } as const;
const himnoDerecha = tune('c06-7', 'himno-derecha', { ...derecha, ...beethoven, title: 'Himno a la alegría, la derecha', right: HIMNO_A });
const himnoBajo = tune('c06-7', 'himno-bajo', { ...izquierda, bpm: 56, title: 'Himno a la alegría, la izquierda', left: `${HIMNO_BAJO_A} | ${HIMNO_BAJO_B}` });
const himno1 = tune('c06-7', 'himno-1', { ...dos, ...beethoven, title: 'Himno a la alegría, primera frase', right: HIMNO_A, left: HIMNO_BAJO_A });
const himno2 = tune('c06-7', 'himno-2', { ...dos, ...beethoven, title: 'Himno a la alegría, segunda frase', right: HIMNO_B, left: HIMNO_BAJO_B });
const himno = tune('c06-7', 'himno', {
  ...dos, ...beethoven, title: 'Himno a la alegría',
  right: `${HIMNO_A} | ${HIMNO_B}`, left: `${HIMNO_BAJO_A} | ${HIMNO_BAJO_B}`,
});

export const unit: Unit = {
  id: 'c06',
  title: 'Las dos manos',
  summary: 'Primero por turnos, después con una nota juntas y, al final, dos canciones a dos manos.',
  lessons: [
    {
      id: 'c06-1',
      title: 'Por turnos',
      goal: 'Repartir una canción entre las dos manos, una cada vez',
      minutes: 4,
      steps: [
        find('Saluda la izquierda', 'Meñique en el Do grave. Sube hasta el Sol, dedo a dedo.', 'name', 'C3/5 D3/4 E3/3 F3/2 G3/1', { hand: 'L', ok: 'Esa mano ya está colocada. No la quites.' }),
        learn('Cada mano en su Do', 'El meñique izquierdo se queda en el Do grave y el pulgar derecho va al Do central. Apoya las dos y toca un Do y luego el otro.', { keys: `${DO_L} ${DO_R}`, play: 'C3 C4', ok: 'Diez dedos, cada uno con su tecla.' }),
        find('De pulgar a pulgar', 'Los pulgares son vecinos: el izquierdo en Sol y el derecho en Do. Tócalos por turnos.', 'keys', 'G3 C4 G3 C4', { ok: 'Se pasan la pelota sin mirarse.' }),
        learn('Una toca, la otra espera', 'La mano que descansa no se va: se queda posada en sus teclas, sin hundirlas. Así llega a tiempo cuando le toca.', { keys: 'G3/1 C4/1', fig: 'turnos', ok: 'Las dos listas, aunque suene una.' }),
        dinDon.wait('Din, don, dan', 'Pulgar derecho, pulgar izquierdo, pulgar derecho. Y otra vez.', { ok: 'Es el final que le faltaba a Martinillo.' }),
        martinillo.wait('Martinillo con las dos manos', 'La derecha hace lo que ya sabe. La izquierda espera en su Sol hasta el final.', { ok: 'Por fin han sonado las campanas.' }),
        martinillo.tempo('Martinillo, a tiempo', 'Mantén posado el pulgar izquierdo desde el principio. Solo tiene dos notas y no hay prisa.', { ok: 'Tu primera canción repartida entre dos manos.' }),
      ],
    },
    {
      id: 'c06-2',
      title: 'Pregunta y respuesta',
      goal: 'Pasar la melodía de una mano a la otra',
      minutes: 5,
      steps: [
        find('Din, don, dan', 'Coloca las dos manos y toca con los pulgares: derecho, izquierdo, derecho.', 'name', 'C4 G3 C4', { ok: 'Cada mano ha encontrado su sitio.' }),
        learn('Una pregunta', 'Una frase que sube y se para arriba suena a pregunta. Toca Do, Mi, Sol con la derecha y escucha cómo queda en el aire.', { keys: 'C4/1 E4/3 G4/5', hand: 'R', ok: 'Pide que alguien le conteste.' }),
        find('Y una respuesta', 'Ahora contesta la izquierda, bajando hasta el Do. Escucha y repite.', 'keys', 'G3/1 E3/3 C3/5', { hand: 'L', listen: true, ok: 'Pregunta contestada.' }),
        pregunta.wait('Las manos conversan', 'La derecha sube del pulgar al meñique. La izquierda le responde del pulgar al meñique, bajando.', { ok: 'Una ha hablado y la otra ha escuchado.' }),
        pregunta.tempo('Conversar sin cortes', 'Mientras suena el Sol largo de la derecha, prepara el pulgar izquierdo sobre el suyo.', { ok: 'El relevo ha llegado en el 1.' }),
        find('La izquierda hace de eco', 'Es el comienzo de los santos, en grave. Escucha y repite.', 'keys', 'C3/5 E3/3 F3/2 G3/1', { hand: 'L', listen: true, ok: 'Así contestará tu izquierda.' }),
        santos.wait('Cuando los santos', 'Empieza la derecha, la izquierda la imita y la derecha termina la canción.', { ok: 'Llamada, eco y final.' }),
        santos.tempo('Los santos, a tiempo', 'Cada entrada llega después de un golpe callado: cuenta 1 y toca en el 2.', { ok: 'Dos manos y una sola canción.' }),
      ],
    },
    {
      id: 'c06-3',
      title: 'Dos notas a la vez',
      goal: 'Hacer que las dos manos bajen juntas en la misma nota',
      minutes: 5,
      steps: [
        find('Los mismos dedos', 'Pulgares, índices, corazones. Primero el de la izquierda, luego el de la derecha.', 'keys', 'G3 C4 F3 D4 E3 E4', { ok: 'Tus manos son un espejo.' }),
        learn('Juntar los pulgares', 'Una mano es el reflejo de la otra, así que lo más fácil es usar el mismo dedo. Toca un pulgar y luego el otro. Enseguida, los dos juntos.', { keys: 'G3/1 C4/1', fig: 'espejo', ok: 'Ahora, sin separarlos.' }),
        chord('Los dos pulgares', 'Levanta un poco las manos, respira y déjalas caer juntas. Tres veces, sin prisa.', [['Sol y Do', 'G3/1 C4/1'], ['Sol y Do', 'G3/1 C4/1'], ['Sol y Do', 'G3/1 C4/1']], { ok: 'Dos manos, un solo gesto.' }),
        learn('Un Do con cada mano', 'Ahora con dedos distintos: meñique izquierdo y pulgar derecho. Tócalos uno tras otro y escucha: es la misma nota, grave y aguda.', { keys: 'C3/5 C4/1', ok: 'Dos Do que se llevan bien.' }),
        encuentro.wait('El encuentro', 'Una frase cada mano, como siempre. Solo la última nota es de las dos: Do y Do.', { ok: 'Se han encontrado en el Do.' }),
        encuentro.tempo('El encuentro, a tiempo', 'Por turnos hasta el final. Antes de la última nota, prepara el meñique y respira.', { ok: 'Una nota juntas y ya suena a piano grande.' }),
        espejo.wait('Espejo', 'Ahora coinciden todas, con el mismo dedo en cada mano. No hay pulso: junta las dos y déjalas caer.', { ok: 'Seis veces juntas, con los dedos en espejo.' }),
      ],
    },
    {
      id: 'c06-4',
      title: 'Una nota larga debajo',
      goal: 'Sostener un Do con la izquierda mientras toca la derecha',
      minutes: 5,
      steps: [
        chord('Caer juntas', 'Pulgares y luego índices. Las dos teclas bajan en el mismo instante.', [['Sol y Do', 'G3/1 C4/1'], ['Fa y Re', 'F3/2 D4/2'], ['Sol y Do', 'G3/1 C4/1']], { ok: 'Siguen sabiendo caer a la vez.' }),
        learn('Una aguanta y la otra canta', 'La izquierda toca su Do y se queda abajo, quieta, como la nota grave de una gaita. Encima, la derecha se mueve. Toca ese Do y sostenlo.', { keys: 'C3/5', hand: 'L', fig: 'sostieneCanta', ok: 'Con esa sola nota ya hay apoyo.' }),
        find('La derecha, sola', 'Escucha la melodía que irá encima y repítela.', 'keys', 'E4/3 F4/4 G4/5 E4/3', { hand: 'R', listen: true, ok: 'Esa mano ya sabe su parte.' }),
        find('Cómo termina', 'Dos veces Re y baja al Do. La izquierda, mientras, posada en su sitio.', 'name', 'D4/2 D4/2 C4/1', { hand: 'R', ok: 'Ya puedes juntarlo todo.' }),
        gaitaCorta.wait('Solo dos compases', 'Las manos caen juntas en el 1. Después la izquierda aguanta y la derecha sigue.', { ok: 'Una quieta y la otra en marcha. Lo has hecho.' }),
        gaita.wait('La gaita', 'Cuatro compases iguales para la izquierda: un Do en cada 1. Si te lías, para y vuelve a posar las manos.', { ok: 'Cuatro veces juntas, cuatro veces en el 1.' }),
        gaita.tempo('La gaita, con pulso', 'Escucha a la derecha y deja que el meñique izquierdo pese. Solo se levanta para volver a caer.', { ok: 'Has tocado a dos manos con el pulso en marcha.' }),
      ],
    },
    {
      id: 'c06-5',
      title: 'Cambiar la nota de abajo',
      goal: 'Pasar la izquierda del Do al Sol mientras canta la derecha',
      minutes: 5,
      steps: [
        find('Do y Sol, sin mirar', 'Mano izquierda. Mira al frente y ve del meñique al pulgar por el tacto.', 'name', 'C3/5 G3/1 C3/5 G3/1 C3/5', { hand: 'L', ok: 'Tus dedos ya miden esa distancia.' }),
        learn('El pulgar toma el relevo', 'Cuando la canción cambia de color, la nota de abajo cambia también. El meñique sube en el momento en que baja el pulgar.', { keys: 'C3/5 G3/1', hand: 'L', ok: 'Un relevo limpio, sin hueco.' }),
        chord('Solo los encuentros', 'Una nota con cada mano. Prepara los dos dedos antes de dejarlos caer.', [['Do y Mi', 'C3/5 E4/3'], ['Sol y Re', 'G3/1 D4/2'], ['Do y Mi', 'C3/5 E4/3']], { ok: 'Lo difícil ya está hecho.' }),
        relevo.wait('El relevo', 'La izquierda toca Do, dos veces Sol y Do. Una nota por compás, siempre en el 1.', { ok: 'La nota de abajo ha cambiado en su 1.' }),
        relevo.tempo('El relevo, con pulso', 'Durante el último golpe del compás, piensa qué dedo izquierdo viene ahora.', { ok: 'Pensar un golpe antes: ese es el truco.' }),
        find('Vuelve la luna', 'La derecha recuerda la canción francesa. Tócala con los nombres.', 'name', 'C4/1 C4/1 C4/1 D4/2 E4/3 D4/2', { hand: 'R', ok: 'Se nota que ya es tuya.' }),
        luna.wait('La luna, a dos manos', 'En los compases del centro, la izquierda toca dos notas: Do y Sol. Ve muy despacio ahí.', { ok: 'Al claro de la luna, con su acompañamiento.' }),
      ],
    },
    {
      id: 'c06-6',
      title: 'El corderito a dos manos',
      goal: 'Tocar una canción entera con melodía y acompañamiento',
      minutes: 5,
      steps: [
        find('Primero, la derecha', 'Es el comienzo de «El corderito». Corazón en el Mi.', 'name', 'E4/3 D4/2 C4/1 D4/2 E4/3', { hand: 'R', ok: 'La derecha se la sabe de memoria.' }),
        corderitoBajo.wait('Luego, la izquierda', 'Do, Do, Sol, Do. Es el suelo que ya le pusiste a esta canción. Cántala por encima.', { ok: 'Cada mano conoce su parte.' }),
        learn('Dónde se encuentran', 'Las manos solo coinciden en el 1 de cada compás. El resto del tiempo, la izquierda reposa y la derecha sigue. Toca Do y luego Mi.', { keys: 'C3/5 E4/3', ok: 'Con ese par empieza la canción.' }),
        chord('Los cuatro unos', 'Estos son los encuentros de la primera frase, en orden. Déjalos caer uno a uno.', [['Do y Mi', 'C3/5 E4/3'], ['Do y Mi', 'C3/5 E4/3'], ['Sol y Re', 'G3/1 D4/2'], ['Do y Mi', 'C3/5 E4/3']], { ok: 'Ese es el esqueleto. Falta rellenarlo.' }),
        corderito1.wait('Primera frase', 'Une los encuentros con la melodía. En el cuarto compás, la derecha sube al Sol con el meñique.', { ok: 'Cuatro compases a dos manos.' }),
        corderito2.wait('Segunda frase', 'La izquierda repite lo mismo. La derecha empieza igual y al final vuelve al Do.', { ok: 'Ya tienes las dos mitades.' }),
        corderito.tempo('El corderito, entero', 'Si se te escapa un bajo, deja que la derecha siga cantando. Vuelve a entrar en el próximo 1.', { ok: 'Una canción entera, con las dos manos.' }),
      ],
    },
    {
      id: 'c06-7',
      title: 'El himno a dos manos',
      goal: 'Tocar el «Himno a la alegría» con las dos manos',
      minutes: 6,
      steps: [
        himnoDerecha.wait('La melodía', 'La primera frase, con la derecha sola. Hombros sueltos y dedos cerca de las teclas.', { ok: 'Esa melodía ya vive en tu mano.' }),
        himnoBajo.wait('El bajo', 'La izquierda sola: Do y Sol, una nota por compás. Solo en el último hay dos.', { ok: 'Ocho compases bien sostenidos.' }),
        learn('El final cambia', 'Las dos frases son iguales hasta el último compás. La primera se queda en Re; la segunda baja a casa. Toca ese final: Re, Do, Do.', { keys: 'D4/2 C4/1', hand: 'R', play: 'D4 C4 C4', ok: 'Ese Do cierra la canción.' }),
        himno1.wait('Primera frase, juntas', 'Una nota de la izquierda en cada 1: Do, Sol, Do, Sol. La derecha va a su paso.', { ok: 'Media canción, con las dos manos.' }),
        himno2.wait('Segunda frase, juntas', 'Igual hasta el final. En el último compás, la izquierda toca Sol y vuelve al Do.', { ok: 'Las dos manos han llegado a casa.' }),
        learn('Respira antes de tocar', 'Posa las manos, baja los hombros y suelta el aire. Si una se pierde, que siga la otra. Toca el Do y el Mi del comienzo.', { keys: 'C3/5 E4/3', ok: 'Todo a punto.' }),
        himno.tempo('Himno a la alegría', 'Las dos frases seguidas, despacio y con el pulso. Escúchate mientras tocas.', { ok: 'Beethoven a dos manos. Y lo has tocado tú.' }),
      ],
    },
  ],
};
