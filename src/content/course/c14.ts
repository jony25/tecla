import type { Unit } from '../types.ts';
import { chord, DO_L, DO_R, find, L_DO, L_FA, L_SOL, learn, tune } from './helpers.ts';

/* 1. Fuerte y suave */
const ola = tune('c14-1', 'ola', {
  title: 'Crecer y menguar', level: 1, bpm: 66, rf: DO_R,
  right: 'C4:1 D4 E4 F4 | G4:4 | G4:1 F4 E4 D4 | C4:4',
});
/** Vivaldi escribe la frase entera dos veces: fuerte y en eco. Solo cambia el final, para que descanse en Do. */
const LLAMADA = 'E4:1 E4 E4 D4:.5 C4 | G4:3 G4:.5 F4';
const primavera = tune('c14-1', 'primavera', {
  title: 'La primavera', composer: 'A. Vivaldi', level: 2, bpm: 66, pickup: 1, rf: DO_R, lf: DO_L,
  right: `C4:1 | ${LLAMADA} | ${LLAMADA} | E4:1 F4:.5 G4 F4:1 E4 | D4:3 C4:1 |
          ${LLAMADA} | ${LLAMADA} | E4:1 F4:.5 G4 E4:1 D4 | C4:4`,
  left: `R:1 | C3:4 | C3 | C3 | C3 | C3 | G3 |
         C3:4 | C3 | C3 | C3 | C3:2 G3 | C3:4`,
});

/* 2. Ligado */
const AURA_R = 'C4:1 F4 E4 F4 | G4 D4 G4:2 | F4:1 E4 D4 E4 | F4:4';
const AURA_L = 'F3/2:4 | G3/1:4 | C3/5:4 | F3/2:4';
const auraSrc = { composer: 'G. R. Poulton', bpm: 63, key: 'Fa mayor', fifths: -1, rf: DO_R } as const;
const auraFrase = tune('c14-2', 'aura-frase', { ...auraSrc, title: 'Aura Lee, primera frase', level: 1, right: AURA_R });
const aura = tune('c14-2', 'aura', { ...auraSrc, title: 'Aura Lee', level: 2, right: `${AURA_R} | ${AURA_R}`, left: `${AURA_L} | ${AURA_L}` });

/* 3. Picado: cada negra se escribe como corchea y silencio, para que se vea y se oiga corta */
const dos = (nota: string) => `${nota}:.5 R ${nota} R`;
const sorpresa = tune('c14-3', 'sorpresa', {
  title: 'La sorpresa', composer: 'J. Haydn', level: 3, bpm: 69, rf: DO_R,
  right: `${dos('C4')} ${dos('E4')} | ${dos('G4')} E4:2 | ${dos('F4')} ${dos('D4')} | R:4 |
          ${dos('C4')} ${dos('E4')} | ${dos('G4')} E4:2 | ${dos('C5/5')} ${dos('F#4/2')} | G4/3:.5 R:1.5 G4/3:2`,
  left: `R:4 | R:4 | R:4 | ${dos('B3/1')} G3/3:2 |
         R:4 | R:4 | R:4 | R:2 ${L_SOL}:2`,
});

/* 4. Pedal */
const pisadas = tune('c14-4', 'pisadas', {
  title: 'Una pisada por acorde', level: 2, bpm: 60,
  left: `${L_DO}:4 | ${L_FA}:4 | ${L_SOL}:4 | ${L_DO}:4`,
});
/** Medio compás de Bach, a la mitad de velocidad: dos notas la izquierda y tres la derecha, dos veces. */
const bachR = (a: string, b: string, c: string) => `R:1 ${a}:.5 ${b} ${c} ${a} ${b} ${c}`;
const bachL = (a: string, b: string) => `${a}:.5 ${b} R:3`;
const BACH_DO_R = bachR('G4/1', 'C5/3', 'E5/5'), BACH_DO_L = bachL('C4/5', 'E4/3');
const BACH_RE_R = bachR('A4/1', 'D5/3', 'F5/5'), BACH_RE_L = bachL('C4/5', 'D4/4');
const BACH_SOL_R = bachR('G4/1', 'D5/4', 'F5/5'), BACH_SOL_L = bachL('B3/5', 'D4/3');
const preludio = tune('c14-4', 'preludio', {
  title: 'Preludio en Do (comienzo)', composer: 'J. S. Bach', level: 3, bpm: 50,
  right: `${BACH_DO_R} | ${BACH_DO_R} | ${BACH_RE_R} | ${BACH_RE_R} | ${BACH_SOL_R} | ${BACH_SOL_R} | ${BACH_DO_R} | [G4/1 C5/3 E5/5]:4`,
  left: `${BACH_DO_L} | ${BACH_DO_L} | ${BACH_RE_L} | ${BACH_RE_L} | ${BACH_SOL_L} | ${BACH_SOL_L} | ${BACH_DO_L} | [C4/5 E4/3]:4`,
});

/* 5. Cómo estudiar */
const LARGO_1 = 'E4:1.5 G4:.5 G4:2 | E4:1.5 D4:.5 C4:2';
const LARGO_3 = 'D4:1.5 E4:.5 G4:1.5 E4:.5';
const LARGO_R = `${LARGO_1} | ${LARGO_3} | D4:4 | ${LARGO_1} | D4:1 E4 D4:1.5 C4:.5 | C4:4`;
const REP_DO = 'C3/5:1 G3/1 E3/3 G3/1';
const REP_SOL = 'B2/5:1 G3/1 D3/3 G3/1';
const REP_LAM = 'A2/5:1 E3/1 C3/3 E3/1';
const LARGO_L = `${REP_DO} | ${REP_LAM} | ${REP_SOL} | ${REP_SOL} | ${REP_DO} | ${REP_LAM} | ${REP_SOL} | ${L_DO}:4`;
const largoSrc = { composer: 'A. Dvořák', bpm: 58, rf: DO_R } as const;
const largoR = tune('c14-5', 'largo-derecha', { ...largoSrc, title: 'Largo, mano derecha', level: 2, right: LARGO_R });
const largoL = tune('c14-5', 'largo-izquierda', { ...largoSrc, title: 'Largo, mano izquierda', level: 2, left: LARGO_L });
const largoBucle = tune('c14-5', 'largo-bucle', {
  ...largoSrc, title: 'Largo, compases 2 y 3', level: 3,
  right: `E4:1.5 D4:.5 C4:2 | ${LARGO_3} | E4:1.5 D4:.5 C4:2 | ${LARGO_3}`,
  left: `${REP_LAM} | ${REP_SOL} | ${REP_LAM} | ${REP_SOL}`,
});
const largo = tune('c14-5', 'largo', { ...largoSrc, title: 'Largo del Nuevo Mundo', level: 3, right: LARGO_R, left: LARGO_L });

/* 6. Canon de Pachelbel en Do: una voz, la otra, las dos por turnos y las dos a la vez, sobre el bajo original. */
const BAJO_DEDOS = 'C4/1 G3/2 A3/1 E3/4 F3/3 C3/5';
const BAJO = 'C4:2 G3 | A3:2 E3 | F3:2 C3 | F3:2 G3';
const BAJO_FIN = 'C4:2 G3 | A3:2 E3 | F3:2 G3 | [C3/5 G3/2]:4';
const VOZ_1 = 'E5/4:2 D5/3 | C5/2:2 B4/1 | A4/3:2 G4/2 | A4/3:2 B4/4';
const VOZ_2 = 'C5/5:2 B4/4 | A4/3:2 G4/2 | F4/1:2 G4/2 | A4/3:2 B4/4';
const TURNOS = 'E5/5:1 C5/3 D5/4 B4/2 | C5/3:1 A4/1 B4/3 G4/1 | A4/3:1 F4/1 G4/3 E4/1 | A4/4:1 F4/2 B4/5 G4/3';
const A_LA_VEZ = '[C5/3 E5/5]:2 [B4/2 D5/4] | [A4/1 C5/3]:2 [G4/1 B4/3] | [F4/1 A4/3]:2 [G4/2 B4/4] | [E4/1 G4/2 C5/5]:4';
const canonSrc = { composer: 'J. Pachelbel', bpm: 60, lf: BAJO_DEDOS } as const;
const voz1 = tune('c14-6', 'voz-1', { ...canonSrc, title: 'Canon, primera voz', level: 3, right: VOZ_1, left: BAJO });
const voz2 = tune('c14-6', 'voz-2', { ...canonSrc, title: 'Canon, segunda voz', level: 3, right: VOZ_2, left: BAJO });
const turnos = tune('c14-6', 'turnos', { ...canonSrc, title: 'Canon, las voces por turnos', level: 3, right: TURNOS, left: BAJO });
const canon = tune('c14-6', 'canon', {
  ...canonSrc, title: 'Canon en Do', level: 3,
  right: `${VOZ_1} | ${VOZ_2} | ${TURNOS} | ${A_LA_VEZ}`,
  left: `${BAJO} | ${BAJO} | ${BAJO} | ${BAJO_FIN}`,
});

export const unit: Unit = {
  id: 'c14',
  title: 'Tocar con intención',
  summary: 'Fuerte y suave, ligado y picado, el pedal, cómo estudiar y tu primera pieza de recital.',
  lessons: [
    {
      id: 'c14-1',
      title: 'Fuerte y suave',
      goal: 'Elegir con el peso del brazo qué suena fuerte y qué suena suave',
      minutes: 4,
      steps: [
        find('Cinco notas, como salgan', 'De Do a Sol con la derecha, sin pensar en nada. Quédate con cómo han sonado.', 'name', 'C4/1 D4/2 E4/3 F4/4 G4/5', { hand: 'R', ok: 'Ahora vas a decidir tú cómo suenan.' }),
        learn('El volumen sale del brazo', 'Deja caer el brazo y la nota sale fuerte. Acompaña la tecla hasta abajo sin prisa y sale suave. Prueba las dos en Sol.', { fig: 'fuerteSuave', play: 'G4 G4', hand: 'R', ok: 'Una grande y una pequeña.' }),
        find('Llama y susurra', 'Do, Mi, Sol como si llamaras a alguien de lejos. Luego otra vez, como un secreto al oído.', 'keys', 'C4/1 E4/3 G4/5 C4/1 E4/3 G4/5', { hand: 'R', ok: 'Si has oído dos distancias, lo tienes.' }),
        ola.wait('Crecer y menguar', 'Sube dando a cada nota un poco más de peso. Baja quitándoselo, hasta que el último Do sea un hilo de voz.', { ok: 'Así respira una frase.' }),
        find('Una llamada', 'Escucha y repite, con el pulgar en Do. El Mi suena tres veces seguidas, como quien llama a una puerta.', 'keys', 'C4/1 E4/3 E4/3 E4/3 D4/2 C4/1', { hand: 'R', listen: true, ok: 'Así saluda Vivaldi a la primavera.' }),
        primavera.wait('La primavera', 'Vivaldi escribió esta frase dos veces seguidas. Toca la primera fuerte y la segunda suave, como un eco.', { ok: 'El eco lo has puesto tú.' }),
        primavera.tempo('Cerca y lejos', 'Aquí solo puede juzgar tu oído: el eco tiene que sonar más lejos. Suave, pero al mismo paso.', { ok: 'Ya es primavera en tu piano.' }),
      ],
    },
    {
      id: 'c14-2',
      title: 'Ligado',
      goal: 'Unir cada nota con la que viene, sin dejar huecos',
      minutes: 4,
      steps: [
        find('Un final que se apaga', 'Baja de Sol a Do quitando un poco de peso en cada nota. El último Do, casi un suspiro.', 'name', 'G4/5 F4/4 E4/3 D4/2 C4/1', { hand: 'R', ok: 'Cinco notas y un suspiro.' }),
        learn('Un dedo espera al otro', 'Toca Do y mantenlo. Suéltalo cuando ya suena Re, igual que al andar: un pie se levanta cuando el otro ya pisa.', { fig: 'ligado', play: 'C4 D4', hand: 'R', ok: 'Eso se llama tocar ligado.' }),
        find('Siete notas, una línea', 'Escucha cada cambio. Si oyes un hueco, el dedo de antes se ha levantado pronto.', 'keys', 'C4/1 D4/2 E4/3 F4/4 G4/5 F4/4 E4/3', { hand: 'R', ok: 'Busca siempre esa línea sin cortes.' }),
        find('Ligar también los saltos', 'Escucha y repite. Entre Sol y Re, el meñique aguanta hasta que suena el índice.', 'name', 'C4/1 F4/4 E4/3 F4/4 G4/5 D4/2', { hand: 'R', listen: true, ok: 'Así arranca la canción de hoy.' }),
        auraFrase.wait('Una frase, un aliento', 'Cuatro compases como si los cantaras sin respirar. La mano se levanta solo al final.', { ok: 'Ahora sí, respira.' }),
        aura.wait('Aura Lee', 'La izquierda pone una nota larga por compás y también va ligada. Suéltala cuando suene la nueva.', { ok: 'La izquierda sostiene y la derecha canta.' }),
        aura.tempo('Que cante', 'Elvis la cantó con otra letra, Love Me Tender. Tócala pensando en una voz.', { ok: 'Has cantado con los dedos.' }),
      ],
    },
    {
      id: 'c14-3',
      title: 'Picado',
      goal: 'Tocar notas cortas que rebotan, con la muñeca suelta',
      minutes: 4,
      steps: [
        find('Primero, bien ligado', 'Do, Mi, Sol y vuelta, sin huecos entre las notas. Quédate con ese sonido.', 'name', 'C4/1 E4/3 G4/5 E4/3 C4/1', { hand: 'R', ok: 'Ahora, justo lo contrario.' }),
        learn('Tocar y soltar', 'El dedo toca y se va enseguida, como si la tecla quemara un poco. La muñeca rebota suelta y detrás queda un silencio.', { fig: 'picado', play: 'G4 G4 G4', hand: 'R', ok: 'Cortas como gotas.' }),
        find('Dos en cada tecla', 'Do, Mi y Sol, dos veces cada una y muy cortas. Escucha el silencio que queda en medio.', 'keys', 'C4/1 C4/1 E4/3 E4/3 G4/5 G4/5', { hand: 'R', ok: 'Así arranca una melodía de Haydn.' }),
        find('La izquierda contesta', 'Pulgar en Si y corazón en Sol. Dos cortas y una larga.', 'keys', 'B3/1 B3/1 G3/3', { hand: 'L', ok: 'Contestado, y sin moverse del sitio.' }),
        find('Hasta el Do agudo', 'El meñique derecho va al Do agudo y el índice a Fa sostenido. Dos, dos y una.', 'keys', 'C5/5 C5/5 F#4/2 F#4/2 G4/3', { hand: 'R', ok: 'Ese era el único salto de la pieza.' }),
        sorpresa.wait('La sorpresa', 'Todo suave y picado, menos las notas largas. Al final, las dos manos caen con peso.', { ok: 'Dicen que así despertaba al público.' }),
        sorpresa.tempo('De puntillas', 'Camina sin hacer ruido hasta el último compás. Cuanto más suave vayas, mayor será el susto.', { ok: 'Aquí ya no duerme nadie.' }),
      ],
    },
    {
      id: 'c14-4',
      title: 'El pedal',
      goal: 'Usar el pedal derecho para que un acorde siga sonando',
      minutes: 5,
      steps: [
        chord('Un acorde muy corto', 'Do mayor con la izquierda, picado, dos veces. Escucha lo pronto que se acaba.', [['Do mayor', 'C3/5 E3/3 G3/1'], ['Do mayor', 'C3/5 E3/3 G3/1']], { hand: 'L', ok: 'Ahora vas a hacer que dure.' }),
        learn('El pie derecho', 'Talón en el suelo y punta en el pedal derecho. Toca Do, pisa y suelta la tecla: sigue sonando. Si no tienes pedal, deja el dedo abajo.', { fig: 'pedal', play: 'C3', hand: 'L', ok: 'Escúchalo hasta que se apague.' }),
        pisadas.wait('Una pisada por acorde', 'Toca el acorde nuevo y, en cuanto suene, levanta el pie y vuelve a pisar.', { ok: 'Mano primero, pie después.' }),
        pisadas.tempo('El pie, detrás de la mano', 'Si oyes dos acordes mezclados, levanta el pie un poco antes. Tu oído manda sobre el pie.', { ok: 'Cuatro acordes con cola larga.' }),
        chord('Tres notas en la derecha', 'Pulgar en Sol, corazón en el Do agudo y meñique en Mi. Tócalas juntas para que la mano aprenda la forma.', [['Sol, Do y Mi', 'G4/1 C5/3 E5/5'], ['La, Re y Fa', 'A4/1 D5/3 F5/5'], ['Sol, Re y Fa', 'G4/1 D5/4 F5/5'], ['Sol, Do y Mi', 'G4/1 C5/3 E5/5']], { hand: 'R', ok: 'Esas formas las escribió Bach.' }),
        find('Dos notas en la izquierda', 'La izquierda sube: meñique en el Do central. A su lado tocan el corazón y luego el anular.', 'keys', 'C4/5 E4/3 C4/5 D4/4', { hand: 'L', ok: 'Las dos manos, casi tocándose.' }),
        preludio.wait('Preludio en Do', 'Dos notas la izquierda, tres la derecha, y esas tres otra vez. Cambia el pedal cuando cambie el acorde.', { ok: 'Son las notas que escribió Bach.' }),
        preludio.tempo('Que se quede en el aire', 'Suave y sin prisa: con el pedal, cada nota se apoya en las anteriores. Sin pedal, tócalo muy ligado.', { ok: 'Trescientos años y sigue sonando nuevo.' }),
      ],
    },
    {
      id: 'c14-5',
      title: 'Cómo estudiar una canción',
      goal: 'Aprender una canción por partes: cada mano, lo difícil y todo junto',
      minutes: 6,
      steps: [
        learn('Cada mano por su cuenta', 'Toca una mano sola y despacio, hasta que salga tres veces seguidas. Luego, la otra. Juntarlas viene al final.', { fig: 'metodo', play: 'E4 G4', hand: 'R', ok: 'Vamos a hacerlo con una pieza de verdad.' }),
        largoR.wait('Primero, la derecha', 'Este Largo ya lo leíste en el pentagrama. Ahora lleva su ritmo de verdad: una larga y una corta, bien ligadas.', { ok: 'La derecha ya sabe el camino.' }),
        largoL.wait('Después, la izquierda', 'Es tu acorde repartido de siempre. Solo hay tres: Do, La menor y Sol.', { ok: 'La izquierda, lista por su lado.' }),
        learn('Da vueltas a lo difícil', 'Casi siempre se atascan uno o dos compases. Repítelos en círculo, despacio, y luego añade los de al lado. Aquí, el atasco suele ser este.', { fig: 'bucle', play: 'D4 E4 G4 E4', hand: 'R', ok: 'Localizado. Ahora, a darle vueltas.' }),
        largoBucle.wait('El bucle', 'Los compases 2 y 3, dos veces seguidas. Cambian a la vez el acorde y la melodía.', { ok: 'La segunda vuelta siempre sale mejor.' }),
        largo.wait('Todo junto', 'La canción entera, a tu paso. Cuando llegue el compás difícil, ya es un conocido.', { ok: 'Manos solas, bucle, juntas. Y ha salido.' }),
        largo.tempo('Largo del Nuevo Mundo', 'Largo quiere decir muy lento. Si usas el pedal, cámbialo en cada compás. No corras en las notas cortas.', { ok: 'Este camino vale para cualquier canción.' }),
      ],
    },
    {
      id: 'c14-6',
      title: 'Tu primera pieza de recital',
      goal: 'Tocar el canon de Pachelbel a dos manos, de principio a fin',
      minutes: 6,
      steps: [
        learn('El canon de Pachelbel', 'Lo habrás oído en bodas y en películas. Abajo hay ocho notas que se repiten y encima van entrando las voces, una a una.', { keys: 'G3/2 C4/1', play: 'C4 G3', hand: 'L', ok: 'Esas son las dos primeras.' }),
        find('Las ocho notas del bajo', 'Con la izquierda, desde el Do central hacia abajo. Tócalas ligadas, como quien baja una escalera.', 'keys', 'C4/1 G3/2 A3/1 E3/4 F3/3 C3/5 F3/3 G3/2', { hand: 'L', ok: 'Ya tienes los cimientos.' }),
        voz1.wait('La primera voz', 'El anular empieza en el Mi agudo. Después del Si, el corazón pasa por encima del pulgar.', { ok: 'Seguro que ya la has reconocido.' }),
        voz2.wait('La segunda voz', 'Meñique en el Do agudo y cinco teclas seguidas, abajo y arriba. El bajo sigue igual.', { ok: 'Otra voz, los mismos cimientos.' }),
        turnos.wait('Las voces se turnan', 'Una nota de cada voz, en negras. La mano va bajando poco a poco, siempre con una tecla en medio.', { ok: 'Dos voces en una sola mano.' }),
        chord('Las voces, a la vez', 'Las mismas parejas, ahora juntas. Al final, un Do mayor abierto con pulgar, índice y meñique.', [['Do y Mi', 'C5/3 E5/5'], ['Si y Re', 'B4/2 D5/4'], ['La y Do', 'A4/1 C5/3'], ['Sol y Si', 'G4/1 B4/3'], ['Fa y La', 'F4/1 A4/3'], ['Sol y Si', 'G4/2 B4/4'], ['Do mayor', 'E4/1 G4/2 C5/5']], { hand: 'R', ok: 'Ya has tocado la pieza entera, por partes.' }),
        learn('Antes de salir a tocar', 'Baja las manos al regazo y suelta el aire. Oye por dentro la primera nota. Cuando la tengas, toca ese Mi agudo.', { play: 'E5', hand: 'R', ok: 'Con esa misma calma, desde el principio.' }),
        canon.wait('Canon en Do', 'Una voz, la otra, las dos por turnos y las dos a la vez. Sin prisa, cada nota te espera.', { ok: 'Dieciséis compases, y son tuyos.' }),
        canon.tempo('Tu recital', 'Empieza suave y deja que crezca con cada voz. Si se escapa una nota, sigue: el bajo te recoge.', { ok: 'Esto es tocar el piano. Enhorabuena.' }),
      ],
    },
  ],
};
