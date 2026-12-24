import type { Unit } from '../types.ts';
import { find, learn, tune } from './helpers.ts';

// Martinillo: la derecha se abre para el La, y el Sol grave de «din, don, dan» lo toca el pulgar izquierdo.
const francesa = { composer: 'Tradicional francesa', level: 2 } as const;
const CAMPANA_R = 'G4/4:.5 A4/5 G4/4 F4/3 E4/2:1 C4/1';
const DIN_R = 'C4/1:1 R C4/1:2', DIN_L = 'R:1 G3/1 R:2';
const campana = tune('c11-1', 'campana', {
  ...francesa, title: 'Martinillo, la campana', bpm: 56,
  right: `${CAMPANA_R} | ${CAMPANA_R} | ${DIN_R} | ${DIN_R}`,
  left: `R:4 | R:4 | ${DIN_L} | ${DIN_L}`,
});
const martinillo = tune('c11-1', 'martinillo', {
  ...francesa, title: 'Martinillo', bpm: 63,
  right: `C4/1:1 D4/2 E4/3 C4/1 | C4/1 D4/2 E4/3 C4/1 | E4/3 F4/4 G4/5:2 | E4/3:1 F4/4 G4/5:2 |
          ${CAMPANA_R} | ${CAMPANA_R} | ${DIN_R} | ${DIN_R}`,
  left: `R:4 | R:4 | R:4 | R:4 | R:4 | R:4 | ${DIN_L} | ${DIN_L}`,
});

// Estrellita: mano abierta (1, 4 y 5) para subir y cerrada para bajar. El cambio cae en la blanca, donde se respira.
const ESTRELLA_A = 'C4/1:1 C4/1 G4/4 G4/4 | A4/5 A4/5 G4/4:2 | F4/4:1 F4/4 E4/3 E4/3 | D4/2 D4/2 C4/1:2';
const ESTRELLA_B = 'G4/5:1 G4/5 F4/4 F4/4 | E4/3 E4/3 D4/2:2 | G4/5:1 G4/5 F4/4 F4/4 | E4/3 E4/3 D4/2:2';
const estrella1 = tune('c11-2', 'primera-frase', { ...francesa, title: 'Estrellita, la primera frase', bpm: 66, right: ESTRELLA_A });
const estrella2 = tune('c11-2', 'centro', { ...francesa, title: 'Estrellita, el centro', bpm: 66, right: ESTRELLA_B });
const estrellita = tune('c11-2', 'estrellita', {
  ...francesa, title: 'Estrellita, ¿dónde estás?', bpm: 72, right: `${ESTRELLA_A} | ${ESTRELLA_B} | ${ESTRELLA_A}`,
});
// La izquierda la pone la app: el alumno solo toca la melodía.
const ESTRELLA_L = 'C3/5:2 C3/5 | F3/2 C3/5 | F3/2 C3/5 | G3/1 C3/5';
const estrellitaDuo = tune('c11-2', 'estrellita-duo', {
  ...francesa, title: 'Estrellita, a dúo', bpm: 69, right: `${ESTRELLA_A} | ${ESTRELLA_B} | ${ESTRELLA_A}`,
  left: `${ESTRELLA_L} | C3/5:2 F3/2 | C3/5 G3/1 | C3/5 F3/2 | C3/5 G3/1 | ${ESTRELLA_L}`,
});

const VENTANA_R = `G4:1 A4 B4 C5 | A4:2 F4 | G4:1 B4 A4 B4 | C5:2 G4 |
                   C5:1 B4 A4 G4 | A4:2 F4 | G4:1 A4 B4 G4 | C5:4`;
const FA_R = 'F4/1 G4/2 A4/3 B4/4 C5/5';
const ventana = tune('c11-3', 'ventana', { title: 'Ventana abierta', level: 2, bpm: 66, rf: FA_R, right: VENTANA_R });
const ventanaDos = tune('c11-3', 'ventana-dos-manos', {
  title: 'Ventana abierta, a dos manos', level: 2, bpm: 66, rf: FA_R, lf: 'C3/5 F3/2 G3/1',
  right: VENTANA_R,
  left: 'C3:4 | F3 | G3 | C3 | C3 | F3 | G3 | C3',
});

const gesto = tune('c11-4', 'gesto', {
  title: 'El túnel', level: 2, bpm: 52, right: 'E4/3:1 F4/1 E4/3 F4/1 | E4/3 F4/1 E4/3:2',
});
const doASol = tune('c11-4', 'do-a-sol', {
  title: 'De Do a Sol por el túnel', level: 2, bpm: 56,
  right: 'C4/1:1 D4/2 E4/3 F4/1 | G4/2:4 | C4/1:1 D4/2 E4/3 F4/1 | G4/2:4',
});
const patitos = tune('c11-4', 'patitos', {
  title: 'Todos mis patitos', composer: 'Tradicional alemana', level: 2, bpm: 72, rf: 'C4/1 D4/2 E4/3 F4/1 G4/2 A4/3',
  right: `C4:1 D4 E4 F4 | G4:2 G4 | A4:1 A4 A4 A4 | G4:4 | A4:1 A4 A4 A4 | G4:4 |
          F4:1 F4 F4 F4 | E4:2 E4 | D4:1 D4 D4 D4 | C4:4`,
});

const ESCALA_R = 'C4/1 D4/2 E4/3 F4/1 G4/2 A4/3 B4/4 C5/5';
const SUBE_R = 'C4:1 D4 E4 F4 | G4 A4 B4 C5', BAJA_R = 'C5:1 B4 A4 G4 | F4 E4 D4 C4';
const subeR = tune('c11-5', 'sube', { title: 'Escala de Do, subiendo', level: 2, bpm: 56, rf: ESCALA_R, right: SUBE_R });
const bajaR = tune('c11-5', 'baja', { title: 'Escala de Do, bajando', level: 2, bpm: 56, rf: ESCALA_R, right: BAJA_R });
const escalaR = tune('c11-5', 'escala', { title: 'Escala de Do', level: 3, bpm: 60, rf: ESCALA_R, right: `${SUBE_R} | ${BAJA_R}` });
const MUNDO_R = 'C5:2 B4:1.5 A4:.5 | G4:3 F4:1 | E4:2 D4 | C4:3 G4:1 | A4:3 A4:1 | B4:3 B4:1 | C5:4';
const villancico = { composer: 'Lowell Mason', level: 3 } as const;
const mundo = tune('c11-5', 'al-mundo-paz', {
  ...villancico, title: 'Al mundo paz', bpm: 72, rf: ESCALA_R,
  right: MUNDO_R,
});
const mundoDuo = tune('c11-5', 'al-mundo-paz-duo', {
  ...villancico, title: 'Al mundo paz, a dúo', bpm: 72, rf: ESCALA_R, right: MUNDO_R,
  left: 'C3/5:2 G3/1 | C3/5:4 | C3/5:2 G3/1 | C3/5:4 | F3/2 | G3/1 | C3/5',
});

const ESCALA_L = 'C3/5 D3/4 E3/3 F3/2 G3/1 A3/3 B3/2 C4/1';
const gestoL = tune('c11-6', 'gesto', {
  title: 'El puente de la izquierda', level: 2, bpm: 52, lf: ESCALA_L, left: 'G3:1 A3 G3 A3 | G3 A3 G3:2',
});
const subeL = tune('c11-6', 'sube', { title: 'Escala de Do, subiendo', level: 2, bpm: 54, lf: ESCALA_L, left: 'C3:1 D3 E3 F3 | G3 A3 B3 C4' });
const bajaL = tune('c11-6', 'baja', { title: 'Escala de Do, bajando', level: 2, bpm: 54, lf: ESCALA_L, left: 'C4:1 B3 A3 G3 | F3 E3 D3 C3' });
const mundoL = tune('c11-6', 'al-mundo-paz', {
  ...villancico, title: 'Al mundo paz, con la izquierda', bpm: 66, lf: ESCALA_L,
  left: 'C4:2 B3:1.5 A3:.5 | G3:3 F3:1 | E3:2 D3 | C3:3 G3:1 | A3:3 A3:1 | B3:3 B3:1 | C4:4',
});

// Adaptada: dos corcheas iguales en la carrerilla, en lugar de corchea con puntillo y semicorchea.
const CUMPLE_R = `G3/1:.5 G3/1 | A3/2:1 G3/1 C4/4 | B3/3:2 G3/1:.5 G3/1 | A3/2:1 G3/1 D4/5 | C4/4:2 G3/1:.5 G3/1 |
                  G4/5:1 E4/4 C4/3 | B3/2 A3/1 F4/5:.5 F4/5 | E4/4:1 C4/2 D4/3 | C4/2:3`;
const cumple = tune('c11-7', 'cumple', {
  title: 'Cumpleaños feliz', composer: 'Mildred J. Hill', level: 3, bpm: 80, meter: [3, 4], pickup: 1,
  right: CUMPLE_R,
});
const cumpleDuo = tune('c11-7', 'cumple-duo', {
  title: 'Cumpleaños feliz, a dúo', composer: 'Mildred J. Hill', level: 3, bpm: 80, meter: [3, 4], pickup: 1,
  right: CUMPLE_R,
  left: 'R:1 | C3/5:3 | D3/4 | D3/4 | C3/5 | E3/3 | F3/2 | C3/5:2 D3/4:1 | C3/5:3',
});

export const unit: Unit = {
  id: 'c11',
  title: 'Más allá de cinco teclas',
  summary: 'La mano se abre, se muda y pasa el pulgar por debajo hasta recorrer la escala de Do.',
  lessons: [
    {
      id: 'c11-1',
      title: 'Un La para el meñique',
      goal: 'Llegar al La abriendo un poco la mano',
      minutes: 5,
      steps: [
        find('¿Dónde está, Martinillo?', 'Pulgar en el Do central. Toca el principio de la canción, solo con los nombres.', 'name', 'C4/1 D4/2 E4/3 C4/1 E4/3 F4/4 G4/5', { hand: 'R', ok: 'Siempre nos saltábamos un trozo. Hoy entra.' }),
        learn('Más allá del Sol', 'A la derecha del Sol está el La. Abre un poco la mano: el anular pasa al Sol, el meñique va al La y la muñeca los acompaña.', { keys: 'G4/4 A4/5', hand: 'R', ok: 'El La: la sexta nota de tu derecha.' }),
        find('Ir al La y volver', 'Sales del Sol, tocas el La y bajas dedo a dedo hasta el Mi, con el índice.', 'keys', 'G4/4 A4/5 G4/4 F4/3 E4/2', { hand: 'R', ok: 'Ida y vuelta sin perder el sitio.' }),
        find('Toca la campana', 'Escucha y repite. Al final, el pulgar salta hasta el Do.', 'name', 'G4/4 A4/5 G4/4 F4/3 E4/2 C4/1', { hand: 'R', listen: true, ok: 'Este era el trozo que faltaba.' }),
        campana.wait('Din, don, dan', 'Las cuatro primeras notas son corcheas. En «din, don, dan», el «don» es del pulgar izquierdo.', { ok: 'Primero corre la campana y luego suena.' }),
        martinillo.wait('Martinillo', 'Antes de la campana, abre la mano y pasa el anular al Sol. El resto ya lo conoces.', { ok: 'Martinillo completo, sin saltarte nada.' }),
        martinillo.tempo('Martinillo, con pulso', 'En la campana corren los dedos, pero el pie sigue igual. Luego, din, don, dan, dos veces.', { ok: 'Una canción entera con el La dentro.' }),
      ],
    },
    {
      id: 'c11-2',
      title: 'Estrellita, entera',
      goal: 'Tocar Estrellita abriendo y cerrando la mano',
      minutes: 5,
      steps: [
        find('El La, otra vez', 'Anular en el Sol y meñique en el La, como en la campana de Martinillo.', 'name', 'G4/4 A4/5 G4/4 F4/3 E4/2', { hand: 'R', ok: 'El meñique se acuerda.' }),
        learn('La mano, abierta', 'Pulgar en el Do, anular en el Sol y meñique en el La. Queda hueco en medio: abre la mano como para abarcar un vaso ancho.', { keys: 'C4/1 G4/4 A4/5', hand: 'R', ok: 'Así de ancha es la primera frase.' }),
        find('Dos veces cada una', 'Escucha y repite con la mano abierta. El índice y el corazón esperan en el aire.', 'keys', 'C4/1 C4/1 G4/4 G4/4 A4/5 A4/5', { hand: 'R', listen: true, ok: 'Ya se ve la estrella.' }),
        estrella1.wait('La primera frase', 'Subes con la mano abierta. En el Sol largo la cierras: el anular pasa al Fa y bajas paso a paso.', { ok: 'Abrir y cerrar, como al respirar.' }),
        estrella2.wait('La frase del centro', 'Aquí la mano va cerrada, con el meñique en el Sol. Es la misma bajada dos veces.', { ok: 'Dos veces, y se queda esperando.' }),
        estrellita.wait('Estrellita', 'Primera frase, centro y primera frase otra vez. Al volver al principio, abre la mano.', { ok: 'Doce compases, tres frases.' }),
        estrellitaDuo.tempo('Estrellita, entre los dos', 'Tú llevas la melodía y yo te acompaño por debajo. En cada nota larga, prepara la mano para la frase que viene.', { you: 'R', ok: 'Las tres frases, una detrás de otra.' }),
      ],
    },
    {
      id: 'c11-3',
      title: 'Si y el Do agudo',
      goal: 'Mudar la mano al Fa y subir hasta el Do agudo',
      minutes: 5,
      steps: [
        find('Muda la mano', 'Levanta la derecha y posa el pulgar en el Fa. Son tres notas que ya sabes, con otros dedos.', 'keys', 'F4/1 G4/2 A4/3 G4/2 F4/1', { hand: 'R', ok: 'Mismas notas, otro sitio para la mano.' }),
        learn('Las dos que faltaban', 'Detrás del La viene el Si. Y después, otro Do: se llama igual que el central, pero suena más agudo.', { keys: 'A4/3 B4/4 C5/5', hand: 'R', ok: 'De un Do al otro hay ocho teclas blancas.' }),
        find('Subir hasta el Do agudo', 'Un dedo por tecla, desde el pulgar en el Fa. El meñique llega al Do sin encogerse.', 'keys', 'F4/1 G4/2 A4/3 B4/4 C5/5 B4/4 A4/3 G4/2 F4/1', { hand: 'R', ok: 'De Do a Si: ya las tienes todas.' }),
        find('Desde arriba', 'Escucha cómo baja y repítelo. Empieza el meñique.', 'name', 'C5/5 B4/4 A4/3 G4/2', { hand: 'R', listen: true, ok: 'Cuatro escalones hacia abajo.' }),
        ventana.wait('Ventana abierta', 'El pulgar se queda en el Fa toda la pieza. La melodía se asoma al Do agudo y vuelve.', { ok: 'Tu primera melodía aquí arriba.' }),
        ventanaDos.wait('Con la izquierda debajo', 'Una nota larga por compás: Do, Fa o Sol. La izquierda sigue en su sitio de siempre.', { ok: 'Una mano abajo y la otra bien arriba.' }),
        ventanaDos.tempo('La ventana, con pulso', 'La izquierda cambia en cada 1. Deja que el último Do suene los cuatro golpes.', { ok: 'Tres notas graves y un Do agudo de regalo.' }),
      ],
    },
    {
      id: 'c11-4',
      title: 'El pulgar pasa por debajo',
      goal: 'Pasar el pulgar por debajo de la mano para seguir subiendo',
      minutes: 5,
      steps: [
        find('El sitio de arriba', 'Pulgar en el Fa y sube hasta el Do agudo, como en la pieza de la ventana.', 'name', 'F4/1 G4/2 A4/3 B4/4 C5/5', { hand: 'R', ok: 'Para llegar ahí has movido la mano entera.' }),
        learn('Un túnel para el pulgar', 'Toca el Mi con el corazón y déjalo abajo. El pulgar se cuela por debajo de la palma y toca el Fa. El codo, tranquilo.', { keys: 'E4 F4', hand: 'R', fig: 'pasoDerecha', ok: 'El pulgar ha pasado por el túnel.' }),
        gesto.wait('Solo el gesto', 'Corazón, pulgar, corazón, pulgar. La mano no gira: solo viaja el pulgar.', { ok: 'Un dedo que viaja y otro que hace de puente.' }),
        doASol.wait('De Do a Sol', 'Do, Re, Mi, túnel, Fa y Sol. El pulgar empieza a viajar mientras aún suena el Re.', { ok: 'La mano ha avanzado sin saltar.' }),
        learn('Para volver, por encima', 'Al bajar es al revés. El pulgar se queda en el Fa y el corazón pasa por encima hasta el Mi.', { keys: 'E4 F4', hand: 'R', play: 'F4 E4', ok: 'El corazón ha cruzado el puente.' }),
        patitos.wait('Todos mis patitos', 'Al subir, el pulgar pasa al Fa. Al bajar, el corazón cruza hasta el Mi. Entre medias, nada nuevo.', { ok: 'Un cruce de ida y otro de vuelta.' }),
        patitos.tempo('Los patitos, con pulso', 'El pulgar pesa más que los otros. Déjalo caer suave para que el Fa no dé un golpe.', { ok: 'Todos en fila, uno detrás de otro.' }),
      ],
    },
    {
      id: 'c11-5',
      title: 'La escala de Do',
      goal: 'Tocar la escala de Do, arriba y abajo, con la derecha',
      minutes: 5,
      steps: [
        find('Hasta el Sol', 'Do, Re, Mi y el pulgar por debajo. Acabas en el Sol con el índice.', 'name', 'C4/1 D4/2 E4/3 F4/1 G4/2', { hand: 'R', ok: 'Media escala, y casi sin saberlo.' }),
        learn('La otra mitad', 'Una escala sube escalón a escalón hasta la misma nota, más aguda. Desde el Fa tienes un dedo por tecla: pulgar, y hasta el meñique.', { keys: FA_R, hand: 'R', play: 'F4 G4 A4 B4 C5', ok: 'Las dos mitades juntas son la escala.' }),
        subeR.wait('La escala, subiendo', 'Tres dedos, pasa el pulgar, y los cinco seguidos hasta el Do agudo.', { ok: 'Ocho notas con cinco dedos.' }),
        bajaR.wait('La escala, bajando', 'Los cinco dedos hasta el Fa. Ahí el corazón pasa por encima y sigue: Mi, Re, Do.', { ok: 'Y otra vez en el Do central.' }),
        escalaR.tempo('Subir y bajar con pulso', 'Una nota por golpe, y el Do agudo dos veces. Prepara cada cruce una nota antes.', { ok: 'Tu primera escala a tiempo.' }),
        mundo.wait('Al mundo paz', 'Un villancico que baja la escala entera, desde el Do agudo. Después, vuelve a subirla.', { ok: 'Una escala puede ser una canción.' }),
        mundoDuo.tempo('Al mundo paz, con compañía', 'El Do entra en el 1, el Si en el 3 y el La en la «y» del 4. Yo pongo las notas graves.', { you: 'R', ok: 'De un Do al otro, ida y vuelta.' }),
      ],
    },
    {
      id: 'c11-6',
      title: 'La escala con la izquierda',
      goal: 'Tocar la escala de Do con la mano izquierda',
      minutes: 6,
      steps: [
        find('Hasta que falten dedos', 'Mano izquierda, meñique en el Do grave. Sube hasta el pulgar.', 'name', 'C3/5 D3/4 E3/3 F3/2 G3/1', { hand: 'L', ok: 'Pulgar en el Sol, y aún faltan tres notas.' }),
        learn('El corazón cruza', 'Para seguir subiendo, el pulgar se queda en el Sol y el corazón pasa por encima hasta el La.', { keys: 'G3 A3', hand: 'L', fig: 'pasoIzquierda', ok: 'Ahora el puente va por arriba.' }),
        gestoL.wait('Solo el cruce', 'Pulgar, corazón, pulgar, corazón. El codo se separa un poco del cuerpo y ayuda.', { ok: 'El corazón ya sabe dónde cae.' }),
        learn('Las tres últimas', 'Con el corazón en el La, el índice cae en el Si y el pulgar en el Do central, donde empieza la derecha.', { keys: 'A3/3 B3/2 C4/1', hand: 'L', ok: 'Del Do grave al Do central.' }),
        subeL.wait('Subir', 'Cinco dedos, cruza el corazón y terminan índice y pulgar.', { ok: 'Ocho notas también con esta mano.' }),
        bajaL.wait('Bajar', 'Pulgar, índice, corazón, y el pulgar pasa por debajo hasta el Sol. De ahí, todo seguido.', { ok: 'Al bajar, el que viaja es el pulgar.' }),
        mundoL.wait('Al mundo paz, más grave', 'La melodía de antes con la otra mano. Empieza el pulgar en el Do central.', { ok: 'La izquierda también canta villancicos.' }),
        mundoL.tempo('La izquierda, con pulso', 'Las notas largas te dan tiempo. Mientras suenan, piensa qué dedo cruza.', { ok: 'Primero una mano, hoy la otra: la escala es tuya.' }),
      ],
    },
    {
      id: 'c11-7',
      title: 'Cumpleaños feliz',
      goal: 'Tocar la melodía de Cumpleaños feliz',
      minutes: 5,
      steps: [
        find('Bajar la escala', 'Mano derecha, desde el Do agudo. Pulgar en el Fa y el corazón por encima hasta el Mi.', 'name', 'C5/5 B4/4 A4/3 G4/2 F4/1 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Y hoy vas a bajar todavía más.' }),
        learn('La derecha, más abajo', 'Lleva la mano derecha hacia la izquierda hasta que el pulgar caiga en el Sol grave. Un dedo por tecla, hasta el Re.', { keys: 'G3/1 A3/2 B3/3 C4/4 D4/5', hand: 'R', play: 'G3 A3 B3 C4 D4', ok: 'Este es el sitio de la canción.' }),
        find('La primera felicitación', 'Esta canción ya la has acompañado. Ahora le toca a la melodía: escucha y repite.', 'keys', 'G3/1 G3/1 A3/2 G3/1 C4/4 B3/3', { hand: 'R', listen: true, ok: '«Cumpleaños feliz», la primera vez.' }),
        find('La segunda, más alta', 'Empieza igual, pero esta vez el meñique llega al Re.', 'keys', 'G3/1 G3/1 A3/2 G3/1 D4/5 C4/4', { hand: 'R', listen: true, ok: 'Un escalón por encima de la primera.' }),
        learn('El salto grande', 'De un Sol al otro. Abre la mano despacio y deja que el meñique llegue arriba. Si notas tirantez, suelta el pulgar.', { keys: 'G3/1 G4/5', hand: 'R', ok: 'Ahí se canta «te deseamos».' }),
        find('Te deseamos todos', 'Salta y baja dedo a dedo: meñique, anular, corazón, índice y pulgar.', 'keys', 'G3/1 G4/5 E4/4 C4/3 B3/2 A3/1', { hand: 'R', listen: true, ok: 'Ese era el trozo delicado.' }),
        cumple.wait('Cumpleaños feliz', 'Dos corcheas de carrerilla y compás de tres. Al final, el índice acaba en el Do.', { ok: 'Guárdala para la próxima tarta.' }),
        cumpleDuo.tempo('Con pulso y con velas', 'Las dos primeras notas van de paso y el peso cae en el La. Yo te acompaño con las graves.', { you: 'R', ok: 'Ya puedes tocarla en una fiesta.' }),
      ],
    },
  ],
};
