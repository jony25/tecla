import type { Unit } from '../types.ts';
import { DO_R, find, learn, tune } from './helpers.ts';

const bollitos = tune('u1-l1', 'bollitos', {
  title: 'Bollitos calientes', composer: 'Tradicional inglesa', level: 1, bpm: 60,
  key: 'Fa sostenido mayor', fifths: 6,
  right: 'A#4:1 G#4 F#4:2 | A#4:1 G#4 F#4:2 | F#4:1 F#4 G#4 G#4 | A#4 G#4 F#4:2',
  rf: 'F#4/2 G#4/3 A#4/4',
});

const vecinas = tune('u1-l2', 'tres-vecinas', {
  title: 'Tres vecinas', level: 1, bpm: 60, rf: DO_R,
  right: `C4:1 D4 E4:2 | E4:1 D4 C4:2 | D4:1 E4 D4 C4 | D4:4 |
          C4:1 D4 E4:2 | E4:1 D4 C4:2 | D4:1 E4 D4 D4 | C4:4`,
});

const paseo = tune('u1-l3', 'paseo', {
  title: 'Paseo de ida y vuelta', level: 1, bpm: 60, rf: DO_R,
  right: `C4:1 D4 E4 F4 | G4:2 E4 | F4:1 E4 D4 C4 | D4:4 |
          C4:1 D4 E4 F4 | G4:2 E4 | F4:1 E4 D4:2 | C4:4`,
});

const frase1 = 'E4:1 D4 C4 D4 | E4 E4 E4:2 | D4:1 D4 D4:2 | E4:1 G4 G4:2';
const frase2 = 'E4:1 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4';
const corderito = { composer: 'Tradicional', level: 1, bpm: 66, rf: DO_R } as const;
const primera = tune('u1-l4', 'corderito-1', { ...corderito, title: 'El corderito, primera frase', right: frase1 });
const segunda = tune('u1-l4', 'corderito-2', { ...corderito, title: 'El corderito, segunda frase', right: frase2 });
const entera = tune('u1-l4', 'corderito', { ...corderito, title: 'María tenía un corderito', right: `${frase1} | ${frase2}` });

export const unit1: Unit = {
  id: 'u1',
  title: 'Primeros pasos',
  summary: 'Te orientas en el teclado y tocas tu primera melodía con la mano derecha.',
  lessons: [
    {
      id: 'u1-l1',
      title: 'Sentarse y mirar el teclado',
      goal: 'Sentarte bien y orientarte por los grupos de teclas negras',
      minutes: 4,
      steps: [
        learn('Cómo sentarte', 'Siéntate en la mitad delantera de la banqueta, con los pies en el suelo. Codos a la altura de las teclas, hombros sueltos y dedos curvados, como si sujetaras una naranja pequeña.'),
        find('Las primeras teclas', 'Toca las teclas iluminadas con cualquier dedo de la mano derecha. La app escucha tu piano y avanza cuando oye la nota correcta.', 'keys', 'E4 G4 E4 C4', 'R'),
        learn('Las teclas negras son tu mapa', 'Van en grupos de dos y de tres, y ese dibujo se repite por todo el teclado. Con él sabes siempre dónde estás. Aquí tienes uno de cada.', { keys: 'C#4 D#4 F#4 G#4 A#4' }),
        find('Grupos de dos', 'Toca las dos teclas negras con el índice y el corazón. Después busca el siguiente grupo de dos hacia la derecha y repite.', 'keys', 'C#4 D#4 C#5 D#5', 'R'),
        find('Grupo de tres', 'Toca las tres teclas negras hacia la derecha y vuelve. Índice, corazón y anular, uno para cada tecla.', 'keys', 'F#4 G#4 A#4 G#4 F#4', 'R'),
        bollitos.wait('Tu primera música', 'Cada nota cae hacia su tecla y espera a que la toques. El número indica el dedo: 2 para el índice, 3 para el corazón y 4 para el anular.'),
      ],
    },
    {
      id: 'u1-l2',
      title: 'El Do central',
      goal: 'Encontrar el Do en el teclado y tocar Do, Re y Mi',
      minutes: 5,
      steps: [
        learn('Dónde está el Do', 'El Do es la tecla blanca que queda justo a la izquierda de cada grupo de dos negras. El que está más cerca del centro del piano se llama Do central.', { keys: 'C4' }),
        find('Do central y Do agudo', 'Toca el Do central y luego el siguiente Do hacia la derecha. Escucha cuánto se parecen: es la misma nota, más aguda.', 'keys', 'C4 C5 C4', 'R'),
        learn('Do, Re, Mi', 'Desde el Do, las teclas blancas siguen en orden. El Re queda entre las dos negras y el Mi, justo a la derecha de ellas.', { keys: 'C4 D4 E4' }),
        find('Con las teclas iluminadas', 'Sube y baja: pulgar en Do, índice en Re y corazón en Mi. Di el nombre de cada nota mientras la tocas.', 'keys', 'C4 D4 E4 D4 C4', 'R'),
        find('Ahora solo con el nombre', 'Las teclas ya no se iluminan. Si dudas, busca el grupo de dos negras.', 'name', 'C4 E4 D4 C4 D4 E4', 'R'),
        vecinas.wait('Una melodía con tres notas', 'Mantén los tres dedos apoyados sobre sus teclas. La música te espera en cada nota.'),
      ],
    },
    {
      id: 'u1-l3',
      title: 'Cinco notas, cinco dedos',
      goal: 'Colocar la mano derecha y saber qué dedo toca cada nota',
      minutes: 6,
      steps: [
        learn('Los dedos tienen número', 'En el piano se numeran del 1 al 5: el pulgar es el 1 y el meñique, el 5. Pon el 1 en el Do central y deja caer los demás, uno por tecla. Es la posición de Do.', { keys: DO_R, hand: 'R' }),
        find('Uno por uno', 'Toca las cinco teclas en orden, cada una con su dedo. La mano se queda quieta y solo trabaja el dedo que toca.', 'keys', 'C4 D4 E4 F4 G4', 'R'),
        learn('Fa y Sol', 'Después del Mi vienen dos notas nuevas. El Fa está justo a la izquierda del grupo de tres negras y lo toca el 4. El Sol, la siguiente blanca, lo toca el 5.', { keys: 'F4/4 G4/5', hand: 'R' }),
        find('Busca por el nombre', 'Sin mover la mano de sitio, toca la nota que se te pide con el dedo que le corresponde.', 'name', 'F4 G4 E4 F4 D4 G4 C4', 'R'),
        paseo.wait('Primero, sin prisa', 'La melodía sube hasta el Sol y vuelve a casa. El número de cada nota te dice el dedo.'),
        paseo.tempo('Ahora la música avanza', 'Esta vez las notas no esperan. Toca cada una cuando llegue al teclado. Va despacio, y si se te escapa alguna, sigue con la siguiente.'),
      ],
    },
    {
      id: 'u1-l4',
      title: 'Tu primera melodía',
      goal: 'Tocar una melodía de cinco notas con la mano derecha',
      minutes: 6,
      steps: [
        learn('Prepara la mano', 'Posición de Do: pulgar en el Do central y un dedo por tecla. Esta melodía empieza en el Mi, con el dedo 3, y casi siempre repite nota o pasa a la de al lado.', { keys: DO_R, hand: 'R' }),
        find('El comienzo', 'Estas son las primeras notas de la canción. Quizá ya te suene.', 'name', 'E4 D4 C4 D4 E4 E4 E4', 'R'),
        primera.wait('Primera frase', 'Cuatro compases. Al final hay un salto del Mi al Sol: el 5 ya está encima, solo tiene que bajar.'),
        segunda.wait('Segunda frase', 'Empieza igual que la primera y termina en el Do. Deja sonar esa última nota.'),
        entera.tempo('La canción completa', 'Une las dos frases con la música en marcha. Si te sale, repítela y escucha si todas las notas suenan con la misma fuerza.'),
      ],
    },
  ],
};
