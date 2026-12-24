import type { Unit } from '../types.ts';
import { chord, DO_R, find, L_DO, L_FA, L_SOL, learn, tune } from './helpers.ts';

/** Acordes de la izquierda para los pasos `chord`. */
const DO: [string, string] = ['Do mayor', 'C3/5 E3/3 G3/1'];
const SOL: [string, string] = ['Sol mayor', 'B2/5 D3/3 G3/1'];
const FA: [string, string] = ['Fa mayor', 'C3/5 F3/2 A3/1'];
const LAM: [string, string] = ['La menor', 'A2/5 C3/3 E3/1'];
const L_LAM = '[A2/5 C3/3 E3/1]';

/** Un compás de cuatro: suena dos o tres golpes y queda tiempo para preparar el acorde que viene. */
const corto = (...a: string[]) => a.map((x) => `${x}:2 R:2`).join(' | ');
const largo = (...a: string[]) => a.map((x) => `${x}:3 R:1`).join(' | ');

const luz = tune('c09-1', 'primera-luz', {
  title: 'Primera luz', level: 1, bpm: 60, rf: DO_R,
  right: 'R:4 | C4:1 E4 G4:2 | R:4 | G4:1 F4 E4:2 | R:4 | E4:1 F4 G4 E4 | R:2 E4:1 D4 | C4:4',
  left: `${L_DO}:4 | R:4 | ${L_DO}:4 | R:4 | ${L_DO}:4 | R:4 | ${L_DO}:2 R | ${L_DO}:4`,
});

const paseo = tune('c09-2', 'ida-y-vuelta', {
  title: 'Ida y vuelta', level: 1, bpm: 60, rf: DO_R,
  right: 'R:4 | E4:1 F4 G4 E4 | R:4 | D4:1 E4 F4 D4 | R:4 | G4:1 F4 E4 D4 | C4:1 D4 E4 D4 | C4:4',
  left: `${L_DO}:4 | R:4 | ${L_SOL}:4 | R:4 | ${L_SOL}:4 | R:4 | ${L_DO}:4 | ${L_DO}:4`,
});

const respira = tune('c09-3', 'dos-acordes', {
  title: 'Dos acordes que respiran', level: 1, bpm: 56,
  left: `${corto(L_DO, L_SOL, L_DO, L_SOL, L_SOL)} | ${L_DO}:4`,
});
const cantaCorderito = tune('c09-3', 'corderito-para-cantar', {
  title: 'El corderito, para cantar', composer: 'Tradicional', level: 1, bpm: 60,
  left: `${largo(L_DO, L_DO, L_SOL, L_DO, L_DO, L_DO, L_SOL)} | ${L_DO}:4`,
});

const amen = tune('c09-4', 'amen', {
  title: 'Amén', level: 1, bpm: 58, rf: DO_R,
  right: 'R:4 | E4:1 F4 G4:2 | R:4 | F4:1 G4 F4:2 | R:4 | G4:1 F4 E4 D4 | F4:4 | E4:4',
  left: `${L_DO}:4 | R:4 | ${L_FA}:4 | R:4 | ${L_DO}:4 | R:4 | ${L_FA}:3 R:1 | ${L_DO}:4`,
});

const casas = tune('c09-5', 'tres-casas', {
  title: 'Tres casas', level: 1, bpm: 56,
  left: `${corto(L_DO, L_FA, L_DO, L_SOL, L_SOL)} | ${L_DO}:4`,
});
const vals = (a: string) => `${a}:2 R:1`;
const cumple = tune('c09-5', 'cumpleanos-para-cantar', {
  title: 'Cumpleaños feliz, para cantar', composer: 'Mildred J. Hill', level: 1, bpm: 66, meter: [3, 4],
  left: `${[L_DO, L_SOL, L_SOL, L_DO, L_DO, L_FA, 'G3/1', L_DO].map(vals).join(' | ')}`,
});

const corderito = tune('c09-6', 'corderito', {
  title: 'El corderito, con acordes', composer: 'Tradicional', level: 2, bpm: 58, rf: DO_R,
  right: 'E4:1 D4 C4 D4 | E4 E4 E4:2 | D4:1 D4 E4 D4 | C4:4',
  left: `${largo(L_DO, L_DO, L_SOL)} | ${L_DO}:4`,
});
const encuentros = tune('c09-6', 'encuentros', {
  title: 'Donde se encuentran', level: 2, bpm: 58, rf: DO_R,
  right: 'F4:3 R:1 | E4:3 R:1 | G4:3 R:1 | C4:4',
  left: `${largo(L_FA, L_DO, L_SOL)} | ${L_DO}:4`,
});
const FINAL_R = 'F4:1 F4 F4 F4 | F4 E4 E4 E4 | G4 G4 F4 D4 | C4:4';
const FINAL_L = `${largo(L_FA, L_DO, L_SOL)} | ${L_DO}:4`;
const CAMPANAS = { composer: 'J. Pierpont', level: 2, bpm: 58, rf: DO_R } as const;
const final = tune('c09-6', 'campanas-final', { ...CAMPANAS, title: 'Campanas, la segunda mitad', right: FINAL_R, left: FINAL_L });
const campanas = tune('c09-6', 'campanas', {
  ...CAMPANAS, title: 'Campanas de Navidad, con acordes',
  right: `E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4 D4 | E4:4 | ${FINAL_R}`,
  left: `${largo(L_DO, L_DO, L_DO, L_DO)} | ${FINAL_L}`,
});

const rueda = tune('c09-7', 'rueda', {
  title: 'La rueda de cuatro', level: 2, bpm: 56,
  left: `${corto(L_DO, L_SOL, L_LAM, L_FA)} | ${corto(L_DO, L_SOL, L_FA)} | ${L_DO}:4`,
});
const domingo = tune('c09-7', 'tarde-de-domingo', {
  title: 'Tarde de domingo', level: 2, bpm: 58, rf: DO_R,
  right: `E4:1 F4 G4:2 | G4:1 F4 D4:2 | C4:1 D4 E4:2 | F4:1 E4 C4:2 |
          E4:1 F4 G4:2 | G4:1 F4 D4:2 | F4:1 E4 D4:2 | C4:4`,
  left: `${corto(L_DO, L_SOL, L_LAM, L_FA)} | ${corto(L_DO, L_SOL, L_FA)} | ${L_DO}:4`,
});

export const unit: Unit = {
  id: 'c09',
  title: 'Primeros acordes',
  summary: 'La izquierda toca tres notas de un gesto y acompaña canciones que ya conoces.',
  lessons: [
    {
      id: 'c09-1',
      title: 'Tres notas a la vez',
      goal: 'Tocar el acorde de Do con la izquierda, de un solo gesto',
      minutes: 5,
      steps: [
        find('Tres dedos, tres teclas', 'Mano izquierda: meñique en Do, corazón en Mi y pulgar en Sol. Toca una a una.', 'keys', 'C3/5 E3/3 G3/1 E3/3 C3/5', { hand: 'L', ok: 'Esos tres van a trabajar en equipo.' }),
        learn('Primero, la forma', 'Tres notas a la vez son un acorde. Separa un poco la mano de las teclas, coloca los tres dedos en el aire y deja caer solo el meñique.', { keys: 'C3/5 E3/3 G3/1', hand: 'L', fig: 'acorde', play: 'C3', ok: 'La forma se hace arriba. Luego se baja.' }),
        chord('De dos en dos', 'Prepara los dos dedos en el aire y bájalos juntos. El que no toca se queda cerca, sin tensión.', [
          ['Do y Sol', 'C3/5 G3/1'],
          ['Do y Mi', 'C3/5 E3/3'],
          ['Mi y Sol', 'E3/3 G3/1'],
        ], { hand: 'L', ok: 'De dos en dos ya caen juntos.' }),
        chord('Las tres', 'Haz la forma en el aire y deja caer la mano entera. Levántala, respira y repite.', [DO, DO, DO], { hand: 'L', ok: 'Ese sonido lleno es el acorde de Do.' }),
        luz.wait('Primera luz', 'Un acorde, y la derecha le contesta. Mientras ella toca, vuelve a preparar la forma.', { ok: 'Un acorde y una voz.' }),
        luz.tempo('Primera luz, con pulso', 'El acorde cae en el 1 y se queda sonando. Tienes un compás entero para preparar el otro.', { ok: 'Tu izquierda ya sabe tocar en grupo.' }),
      ],
    },
    {
      id: 'c09-2',
      title: 'El acorde de Sol',
      goal: 'Tocar el acorde de Sol sin mover el pulgar de su tecla',
      minutes: 5,
      steps: [
        chord('Saluda al Do', 'Forma en el aire, muñeca suelta y abajo. Dos veces.', [DO, DO], { hand: 'L', ok: 'El acorde de Do sigue en tu mano.' }),
        learn('El pulgar se queda', 'Desde el Do, el pulgar sigue en Sol. El corazón baja a Re y el meñique a Si, la vecina izquierda del Do. Toca Sol, Re y Si.', { keys: 'G3/1 D3/3 B2/5', hand: 'L', fig: 'pulgarQuieto', ok: 'Has llegado a una tecla nueva: el Si.' }),
        find('El ancla', 'El pulgar toca y los otros dos van y vienen. Nota cómo él no se mueve del sitio.', 'keys', 'G3/1 B2/5 G3/1 D3/3 G3/1', { hand: 'L', ok: 'El pulgar sujeta y los demás se mueven.' }),
        chord('De dos en dos', 'Arriba se colocan, abajo suenan. Sin prisa entre una pareja y otra.', [
          ['Si y Sol', 'B2/5 G3/1'],
          ['Re y Sol', 'D3/3 G3/1'],
          ['Si y Re', 'B2/5 D3/3'],
        ], { hand: 'L', ok: 'Ya tienes las tres parejas del Sol.' }),
        chord('El acorde de Sol', 'La mano entera, con los tres dedos listos antes de bajar. Repite y escucha cómo pide seguir.', [SOL, SOL, SOL], { hand: 'L', ok: 'Ese es el acorde de Sol.' }),
        paseo.wait('Ida y vuelta', 'Un compás para el acorde y otro para la derecha. Usa ese rato para mirar tu izquierda.', { ok: 'Fuiste al Sol y volviste al Do.' }),
        paseo.tempo('Ida y vuelta, con pulso', 'Cuando la derecha entra, la izquierda ya se está preparando arriba.', { ok: 'El Do del final suena a llegar a casa.' }),
      ],
    },
    {
      id: 'c09-3',
      title: 'De Do a Sol y vuelta',
      goal: 'Cambiar de Do a Sol y volver sin deshacer la forma de la mano',
      minutes: 6,
      steps: [
        chord('Los dos, sin reloj', 'Entre uno y otro, levanta la mano y busca la forma nueva en el aire. Baja solo cuando la tengas.', [DO, SOL, DO], { hand: 'L', ok: 'Ese momento en el aire es el truco.' }),
        learn('Solo viajan dos', 'Del Do al Sol se mueven el meñique y el corazón, una tecla blanca cada uno. El pulgar los espera. Baja esos dos: Si y Re.', { keys: 'B2/5 D3/3 G3/1', hand: 'L', play: 'B2 D3', ok: 'Un viaje muy corto.' }),
        chord('Los dos viajeros', 'Ahora sin el pulgar. Meñique y corazón van juntos, como si estuvieran atados.', [
          ['Do y Mi', 'C3/5 E3/3'],
          ['Si y Re', 'B2/5 D3/3'],
          ['Do y Mi', 'C3/5 E3/3'],
        ], { hand: 'L', ok: 'Van y vienen a la vez.' }),
        respira.wait('Dos acordes que respiran', 'Con los tres dedos. Toca, levanta y coloca la forma nueva antes de bajar.', { ok: 'Seis acordes sin deshacer la mano.' }),
        respira.tempo('Respirar con pulso', 'Suena en el 1 y en el 2. En el 3 levantas y en el 4 ya tienes la forma.', { ok: 'El cambio cabe en dos golpes de silencio.' }),
        cantaCorderito.wait('Ahora cantas tú', 'Tu mano pone los acordes del corderito y tú lo cantas. Empieza en el Mi, la nota del corazón.', { ok: 'Acompañar es esto.' }),
        cantaCorderito.tempo('El corderito, para cantar', 'Un acorde por compás. En el 4 sueltas y preparas. Aunque sea en voz baja, canta.', { ok: 'Una canción con dos acordes y tu voz.' }),
      ],
    },
    {
      id: 'c09-4',
      title: 'El acorde de Fa',
      goal: 'Tocar el acorde de Fa con el meñique, el índice y el pulgar',
      minutes: 5,
      steps: [
        chord('Ida y vuelta al Sol', 'Los dos acordes que ya tienes. El pulgar no sale del Sol.', [DO, SOL, DO], { hand: 'L', ok: 'Del uno al otro ya vas sin pensarlo mucho.' }),
        learn('Ahora se queda el meñique', 'El meñique no se mueve del Do. El índice toca Fa y el pulgar se abre hasta el La, la vecina derecha del Sol. Tócalas una a una.', { keys: 'C3/5 F3/2 A3/1', hand: 'L', ok: 'Otra tecla nueva: el La.' }),
        find('Hasta el La y vuelta', 'Si la mano tira, acércala un poco a las teclas negras y deja que el brazo la acompañe.', 'keys', 'C3/5 A3/1 F3/2 A3/1 C3/5', { hand: 'L', ok: 'Mano abierta y sin tirones.' }),
        chord('De dos en dos', 'Abre la mano arriba, no sobre la tecla. Después baja la pareja.', [
          ['Fa y La', 'F3/2 A3/1'],
          ['Do y La', 'C3/5 A3/1'],
          ['Do y Fa', 'C3/5 F3/2'],
        ], { hand: 'L', ok: 'Tu mano ya sabe cuánto tiene que abrirse.' }),
        chord('El acorde de Fa', 'Meñique, índice y pulgar en el aire. Cuando notes la forma, déjala caer.', [FA, FA, FA], { hand: 'L', ok: 'Ese es el acorde de Fa. Suena más abierto.' }),
        chord('Del Do al Fa', 'El meñique te guía: está en el Do en los dos acordes. Tómate tu tiempo arriba.', [DO, FA, DO], { hand: 'L', ok: 'El meñique no ha perdido su sitio.' }),
        amen.wait('Amén', 'Acorde, melodía, acorde, melodía. Los dos últimos compases van con las dos manos a la vez.', { ok: 'Así terminan muchos cantos de iglesia.' }),
        amen.tempo('Amén, con pulso', 'Todo lento y solemne. Antes de cada acorde nuevo, la forma ya está hecha arriba.', { ok: 'Del Fa al Do, un final muy sereno.' }),
      ],
    },
    {
      id: 'c09-5',
      title: 'Los tres acordes',
      goal: 'Cambiar entre Do, Fa y Sol y acompañar una canción cantada',
      minutes: 6,
      steps: [
        chord('Del Do al Fa', 'Se queda el meñique. El índice y el pulgar buscan su sitio en el aire.', [DO, FA, DO], { hand: 'L', ok: 'Fuera y a casa.' }),
        learn('Siempre hay un dedo quieto', 'Hacia el Fa se queda el meñique, en el Do. Hacia el Sol se queda el pulgar, en el Sol. Tócalos: son tus dos guías.', { keys: 'C3/5 G3/1', hand: 'L', ok: 'Con un dedo quieto no te pierdes.' }),
        chord('Del Do al Sol', 'Esta vez se queda el pulgar. Mira solo a los dos que se mueven.', [DO, SOL, DO], { hand: 'L', ok: 'Cada cambio tiene su dedo guía.' }),
        casas.wait('Tres casas', 'Los tres acordes, siempre con un rato de silencio entre medias. Úsalo entero.', { ok: 'Has visitado las tres casas.' }),
        casas.tempo('Tres casas, con pulso', 'Dos golpes suena y dos golpes preparas. Si no llegas a uno, espera al acorde que viene.', { ok: 'Do, Fa y Sol, cada uno a su hora.' }),
        cumple.wait('Cumpleaños feliz', 'Tú la cantas y tu mano acompaña. En el penúltimo compás toca solo el pulgar, en el Sol.', { ok: 'Con esto ya puedes animar una fiesta.' }),
        cumple.tempo('Que lo oiga alguien', 'Va de tres en tres. Canta «cumple» en el último golpe de la entrada, con el Sol del pulgar.', { ok: 'Dedícasela a la próxima persona que cumpla.' }),
      ],
    },
    {
      id: 'c09-6',
      title: 'Melodía con acordes',
      goal: 'Tocar una melodía con la derecha y sus acordes con la izquierda',
      minutes: 6,
      steps: [
        chord('Una vuelta por los tres', 'La izquierda sola, para que recuerde el camino. Prepara cada forma en el aire.', [DO, FA, DO, SOL, DO], { hand: 'L', ok: 'La izquierda ya se sabe el camino.' }),
        learn('La izquierda sostiene', 'El acorde baja en el 1 y se queda, sin apretar. Encima, la derecha canta. Coloca las dos manos y toca el Do grave.', { keys: 'C3/5 E3/3 G3/1 E4/3', fig: 'sostieneCanta', play: 'C3', ok: 'Abajo el suelo, arriba la canción.' }),
        corderito.wait('El corderito, con acordes', 'Antes lo cantabas tú. Ahora lo canta tu derecha, con los mismos acordes debajo.', { ok: 'Has juntado las dos cosas.' }),
        encuentros.wait('Donde se encuentran', 'Acorde abajo y una sola nota arriba, en el mismo gesto. Baja cuando tengas las dos manos listas.', { ok: 'Fa, Do, Sol y Do, con su nota encima.' }),
        final.wait('La segunda mitad', 'Es el final de las campanas. Un acorde nuevo en cada compás, y tú decides cuándo llega.', { ok: 'Lo más difícil ya está hecho.' }),
        campanas.wait('Campanas de Navidad', 'Cuatro compases con el acorde de Do y luego la mitad que acabas de tocar.', { ok: 'Ahora suena a canción completa.' }),
        campanas.tempo('Campanas, con pulso', 'En cada 4 la izquierda suelta y prepara. Si un acorde se escapa, la melodía sigue.', { ok: 'Melodía y acordes, las dos cosas tuyas.' }),
      ],
    },
    {
      id: 'c09-7',
      title: 'La menor y la rueda de cuatro',
      goal: 'Tocar los cuatro acordes con los que se acompañan muchas canciones',
      minutes: 6,
      steps: [
        chord('Mira bien la forma', 'Meñique, corazón y pulgar, con una tecla libre entre dedo y dedo. Guarda esa forma en la mano.', [DO, DO], { hand: 'L', ok: 'Esa misma forma te va a servir ahora.' }),
        learn('Dos teclas más abajo', 'Sin abrir ni cerrar los dedos, lleva la forma dos teclas blancas a la izquierda. El meñique cae en el La grave. Toca La, Do y Mi.', { keys: 'A2/5 C3/3 E3/1', hand: 'L', ok: 'La misma mano en otro sitio.' }),
        chord('De dos en dos', 'La forma, siempre arriba. Luego baja cada pareja y escucha el color que tiene.', [
          ['La y Mi', 'A2/5 E3/1'],
          ['La y Do', 'A2/5 C3/3'],
          ['Do y Mi', 'C3/3 E3/1'],
        ], { hand: 'L', ok: 'Suena más oscuro, ¿verdad?' }),
        chord('El acorde de La menor', 'La mano entera, como con los otros tres. Escucha el último hasta que se apague.', [LAM, LAM, LAM], { hand: 'L', ok: 'Ese color más triste es La menor.' }),
        rueda.wait('La rueda de cuatro', 'Do, Sol, La menor y Fa: la has oído en muchísimas canciones. Prepara cada una sin prisa.', { ok: 'Ya conoces la rueda más famosa.' }),
        rueda.tempo('La rueda, con pulso', 'Dos golpes suena y dos golpes viajas. Sigue al meñique: baja un paso, baja otro y vuelve al Do.', { ok: 'La rueda gira sola.' }),
        domingo.wait('Tarde de domingo', 'La misma rueda, con una melodía encima. Cuando la derecha descansa en una nota larga, cambia la izquierda.', { ok: 'Eso ya suena a canción de verdad.' }),
        domingo.tempo('Domingo, con pulso', 'Hombros sueltos y a rodar. Si pierdes un acorde, sigue con la melodía y entra en el otro.', { ok: 'Con esos cuatro ya acompañas un montón de canciones.' }),
      ],
    },
  ],
};
