import type { Unit } from '../types.ts';
import { chord, DO_L, DO_R, find, L_DO, learn, tune } from './helpers.ts';

const paso = tune('u6-l1', 'paso-del-pulgar', {
  title: 'El paso del pulgar', level: 3, bpm: 66,
  right: `C4/1:1 D4/2 E4/3 F4/1 | E4/3:1 F4/1 E4/3:2 |
          D4/2:1 E4/3 F4/1 G4/2 | F4/1:1 E4/3 D4/2 C4/1`,
});
const ESCALA_DO_R = 'C4/1 D4/2 E4/3 F4/1 G4/2 A4/3 B4/4 C5/5';
const ESCALA_DO_L = 'C3/5 D3/4 E3/3 F3/2 G3/1 A3/3 B3/2 C4/1';
const escalaR = tune('u6-l1', 'escala-derecha', {
  title: 'Escala de Do, mano derecha', level: 3, bpm: 72, rf: ESCALA_DO_R,
  right: 'C4:1 D4 E4 F4 | G4 A4 B4 C5 | C5 B4 A4 G4 | F4 E4 D4 C4',
});
const escalaL = tune('u6-l1', 'escala-izquierda', {
  title: 'Escala de Do, mano izquierda', level: 3, bpm: 66, lf: ESCALA_DO_L,
  left: 'C3:1 D3 E3 F3 | G3 A3 B3 C4 | C4 B3 A3 G3 | F3 E3 D3 C3',
});

const ESCALA_SOL_R = 'G4/1 A4/2 B4/3 C5/1 D5/2 E5/3 F#5/4 G5/5';
const escalaSol = tune('u6-l2', 'escala-sol', {
  title: 'Escala de Sol, mano derecha', level: 3, bpm: 66, key: 'Sol mayor', fifths: 1, rf: ESCALA_SOL_R,
  right: 'G4:1 A4 B4 C5 | D5 E5 F#5 G5 | G5 F#5 E5 D5 | C5 B4 A4 G4',
});
const colina = tune('u6-l2', 'colina', {
  title: 'Colina abajo', level: 3, bpm: 76, key: 'Sol mayor', fifths: 1,
  rf: 'D4/1 E4/2 F#4/3 G4/4 A4/5',
  right: `D4:1 E4 F#4 G4 | A4:2 F#4 | G4:1 F#4 E4 G4 | D4:4 |
          D4:1 E4 F#4 G4 | A4:2 F#4 | A4:1 G4 F#4 D4 | G4:4`,
});

const columpio = tune('u6-l3', 'columpio', {
  title: 'Columpio', level: 3, bpm: 60, rf: DO_R,
  right: 'E4:1.5 F4:.5 G4:2 | F4:1.5 E4:.5 D4:2 | E4:1.5 F4:.5 G4:1 E4 | D4:1.5 D4:.5 C4:2',
});
const alegria = tune('u6-l3', 'himno', {
  title: 'Himno a la alegría', composer: 'Ludwig van Beethoven', level: 3, bpm: 84, rf: DO_R, lf: DO_L,
  right: `E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 |
          E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2`,
  left: `C3:4 | G3:4 | C3:4 | G3:4 |
         C3:4 | G3:4 | C3:4 | G3:2 C3:2`,
});

const olas = tune('u6-l4', 'olas', {
  title: 'Olas', level: 3, bpm: 72,
  left: `C3/5:1 G3/2 C4/1 G3/2 | A2/5:1 E3/2 A3/1 E3/2 | C3/5:1 F3/2 A3/1 F3/2 | B2/5:1 D3/3 G3/1 D3/3 |
         C3/5:1 G3/2 C4/1 G3/2 | A2/5:1 E3/2 A3/1 E3/2 | C3/5:1 A3/1 B2/5 G3/1 | C3/5:4`,
});
/** Arpegio repartido entre las dos manos: tres corcheas la izquierda, tres la derecha y vuelta. */
const sube = (a: string, b: string, c: string) => `${a}:.5 ${b} ${c} R:1.5 ${c}:.5 ${b}`;
const responde = (a: string, b: string) => `R:1.5 ${a}:.5 ${b} ${a} R:1`;
const marea = tune('u6-l4', 'marea', {
  title: 'Marea alta', level: 4, bpm: 60,
  right: [
    responde('E4/1', 'G4/3'), responde('C4/1', 'E4/3'), responde('C4/1', 'F4/4'), responde('B3/1', 'D4/3'),
    responde('E4/1', 'G4/3'), responde('C4/1', 'F4/4'), responde('B3/1', 'D4/3'), 'R:1.5 [E4/1 G4/3]:2.5',
  ].join(' | '),
  left: [
    sube('C3/5', 'G3/2', 'C4/1'), sube('A2/5', 'E3/2', 'A3/1'), sube('C3/5', 'F3/2', 'A3/1'), sube('B2/5', 'D3/3', 'G3/1'),
    sube('C3/5', 'G3/2', 'C4/1'), sube('C3/5', 'F3/2', 'A3/1'), sube('B2/5', 'D3/3', 'G3/1'), 'C3/5:.5 G3/2 C4/1:3',
  ].join(' | '),
});

// Pieza final: A A' B A'. Los compases 9-12 (B) llevan el paso del pulgar.
const A_R = 'E4/2:1.5 F4/3:.5 G4/4:2 | A4/5:1.5 G4/4:.5 E4/2:2 | F4/3:1.5 E4/2:.5 D4/1:1 F4/3 | E4/2:1 D4/1:3';
const A2_R = 'E4/2:1.5 F4/3:.5 G4/4:2 | A4/5:1.5 G4/4:.5 E4/3:2 | F4/4:1 E4/3 D4/2:1.5 C4/1:.5 | C4/1:4';
const B_R = 'D4/2:1 E4/3 F4/4 D4/2 | E4/3:1 F4/4 G4/5 E4/3 | C4/1:.5 D4/2 E4/3 F4/1 G4/2:1 A4/3 | G4/2:3 F4/1:1';
const I = 'C3/5:1 G3/1 E3/3 G3/1';
const VI = 'A2/5:1 E3/1 C3/3 E3/1';
const IV = 'C3/5:1 A3/1 F3/2 A3/1';
const V = 'B2/5:1 G3/1 D3/3 G3/1';
const IV_V = 'C3/5:1 A3/1 B2/5 G3/1';
const A_L = `${I} | ${VI} | ${IV} | ${V}`;
const A2_L = `${I} | ${VI} | ${IV_V}`;
const B_L = `${V} | ${I} | ${IV} | ${V}`;
const tarde = { composer: 'Tecla', level: 4, bpm: 72 } as const;
const tardeR = `${A_R} | ${A2_R} | ${B_R} | ${A2_R}`;
const tardeL = `${A_L} | ${A2_L} | ${I} | ${B_L} | ${A2_L} | ${L_DO}:4`;
const final = tune('u6-l5', 'tarde-tranquila', { ...tarde, title: 'Tarde tranquila', right: tardeR, left: tardeL });
const finalR = tune('u6-l5', 'tarde-derecha', { ...tarde, title: 'Tarde tranquila, mano derecha', right: `${B_R} | ${A2_R}` });
const finalL = tune('u6-l5', 'tarde-izquierda', { ...tarde, title: 'Tarde tranquila, mano izquierda', left: `${B_L} | ${A2_L} | ${L_DO}:4` });
const finalB = tune('u6-l5', 'tarde-pasaje', { ...tarde, title: 'Tarde tranquila, compases 9 a 12', right: B_R, left: B_L });

export const unit6: Unit = {
  id: 'u6',
  title: 'Soltura',
  summary: 'Escalas, teclas negras, arpegios, pedal y una pieza a dos manos para cerrar el curso.',
  lessons: [
    {
      id: 'u6-l1',
      title: 'La escala de Do',
      goal: 'Tocar la escala de Do pasando el pulgar sin cortes',
      minutes: 7,
      steps: [
        learn('El pulgar pasa por debajo', 'La escala recorre ocho teclas y solo hay cinco dedos. Después del Mi, con el 3, el pulgar pasa por debajo de la mano y toca el Fa. Desde ahí siguen 2, 3, 4 y 5.', { keys: ESCALA_DO_R, hand: 'R' }),
        paso.wait('Solo el paso', 'Practica el cruce entre el Mi y el Fa. Mueve el pulgar hacia su tecla mientras aún suena la nota anterior.'),
        escalaR.wait('La escala entera', 'Al bajar ocurre lo contrario: después del Fa, el 3 cruza por encima del pulgar y toca el Mi.'),
        escalaR.tempo('Con pulso', 'Escucha el Fa. Si suena más fuerte que sus vecinas, el pulgar está cayendo con demasiado peso.'),
        learn('La izquierda cruza más tarde', 'Sube con 5, 4, 3, 2, 1 hasta el Sol. Entonces el 3 cruza por encima del pulgar y toca el La, y siguen el 2 y el 1. Al bajar, el pulgar pasa por debajo.', { keys: ESCALA_DO_L, hand: 'L' }),
        escalaL.wait('Escala con la izquierda', 'El cruce está entre el Sol y el La. El codo acompaña a la mano sin levantarse.'),
        escalaL.tempo('Con pulso', 'Ocho notas para subir y ocho para bajar, todas iguales.'),
      ],
    },
    {
      id: 'u6-l2',
      title: 'Sol mayor y el Fa sostenido',
      goal: 'Tocar en Sol mayor usando una tecla negra',
      minutes: 7,
      steps: [
        learn('Fa sostenido', 'Un sostenido (#) sube la nota a la tecla inmediata de su derecha, sea blanca o negra. El Fa sostenido es la primera negra de cada grupo de tres.', { keys: 'F#4 F#5', hand: 'R' }),
        find('Fa y Fa sostenido', 'Primero el Fa, después su sostenido y por último el Sol. Hazlo en dos octavas.', 'name', 'F4 F#4 G4 F5 F#5 G5', 'R'),
        learn('La escala de Sol', 'Va de Sol a Sol con los mismos dedos que la de Do: 1, 2, 3, pasa el pulgar, y 1, 2, 3, 4, 5. El 4 cae en el Fa sostenido.', { keys: ESCALA_SOL_R, hand: 'R' }),
        escalaSol.wait('Escala de Sol', 'El pulgar pasa por debajo entre el Si y el Do. Acerca un poco la mano al fondo del teclado para que el 4 llegue bien a la tecla negra.'),
        learn('La armadura', 'En Sol mayor, el sostenido se escribe una sola vez, al principio y junto a la clave. Desde ahí, todos los Fa de la pieza se tocan como Fa sostenido.', { keys: 'F#4/3', hand: 'R' }),
        colina.wait('Colina abajo', 'Pulgar en el Re y un dedo por tecla. El 3 queda sobre el Fa sostenido y la pieza termina en el Sol, con el 4.'),
        colina.tempo('Con pulso', 'Escucha el final: el Sol suena a casa, igual que antes el Do.'),
      ],
    },
    {
      id: 'u6-l3',
      title: 'Negra con puntillo',
      goal: 'Tocar el ritmo de negra con puntillo y corchea',
      minutes: 7,
      steps: [
        learn('Un pulso y medio', 'El puntillo suma la mitad: la negra con puntillo dura un pulso y medio, y la corchea que la sigue completa el segundo. Cuenta «1, 2 y»: la corchea cae en la «y».'),
        columpio.wait('Larga y corta', 'Cada compás empieza con una nota larga y otra corta. Di antes el ritmo con la voz, alargando la primera.'),
        columpio.tempo('Columpio', 'Sostén la primera nota hasta pasar el 2. La corchea llega justo antes del 3.'),
        find('Lee el comienzo', 'Mano derecha en posición de Do. Son las primeras notas de una melodía de Beethoven.', 'staff', 'E4 E4 F4 G4 G4 F4 E4 D4', 'R'),
        alegria.wait('Himno a la alegría', 'El ritmo con puntillo aparece al final de cada frase. La izquierda solo toca Do y Sol.'),
        alegria.tempo('Con pulso', 'Las negras van firmes y seguidas. En el último compás, la izquierda cambia en el 3.'),
      ],
    },
    {
      id: 'u6-l4',
      title: 'Arpegios y pedal',
      goal: 'Tocar arpegios y unirlos con el pedal derecho',
      minutes: 7,
      steps: [
        learn('El arpegio', 'Las notas de un acorde se tocan una tras otra, de abajo arriba. Con la izquierda, prueba Do, Sol y el Do siguiente con los dedos 5, 2 y 1.', { keys: 'C3/5 G3/2 C4/1', hand: 'L' }),
        chord('Mide la distancia', 'Toca las tres notas juntas para que la mano aprenda la apertura. Suelta enseguida si notas tirantez.', [
          ['Do, Sol y Do', 'C3 G3 C4'],
          ['La, Mi y La', 'A2 E3 A3'],
        ], 'L'),
        olas.wait('Olas', 'Arpegios con la izquierda sola. La muñeca se desplaza hacia el pulgar al subir y vuelve al bajar.'),
        learn('El pedal derecho', 'Deja sonando las notas aunque sueltes las teclas. Apoya el talón en el suelo. Al cambiar de acorde, levanta el pie justo al tocar la nota nueva y vuelve a pisar enseguida.'),
        marea.wait('Marea alta', 'Un arpegio repartido: sube la izquierda, sigue la derecha y vuelve. Apréndelo primero sin pedal.'),
        marea.tempo('Con pedal', 'Cambia el pedal en el 1 de cada compás. Si tu piano no tiene pedal, tócala igual, con las notas muy unidas.'),
      ],
    },
    {
      id: 'u6-l5',
      title: 'Practicar bien y pieza final',
      goal: 'Preparar una pieza a dos manos con un método que sirve para cualquier otra',
      minutes: 8,
      steps: [
        learn('Despacio y por separado', 'Primero la derecha sola, después la izquierda sola, y a una velocidad en la que no falles. Cuando cada mano te salga tres veces seguidas, júntalas.'),
        finalR.wait('Solo la derecha', 'Los compases 9 a 16, donde está lo más difícil. En las corcheas, el pulgar pasa por debajo entre el Mi y el Fa.'),
        finalL.wait('Solo la izquierda', 'Los mismos compases, con acordes rotos de Do, La menor, Fa y Sol. Fíjate en el compás en el que Fa y Sol duran la mitad.'),
        learn('Repite lo difícil', 'Si unos compases se resisten, sácalos de la pieza y tócalos en bucle, despacio, hasta que resulten cómodos. Después añade el compás de antes y el de después.'),
        finalB.wait('El pasaje difícil', 'Estos son los compases 9 a 12, con las dos manos. Repítelos unas cuantas veces antes de seguir.'),
        final.wait('Tarde tranquila', 'La pieza completa, a tu ritmo. La primera melodía vuelve dos veces, así que ya sabes más de la mitad.'),
        final.tempo('Pieza final', 'Aquí se junta todo el curso: pulso, lectura, acordes y las dos manos. Escúchate mientras tocas y disfrútala.'),
      ],
    },
  ],
};
