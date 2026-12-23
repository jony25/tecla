import type { Unit } from '../types.ts';
import { DO_R, learn, tune } from './helpers.ts';

const pasos = tune('u2-l1', 'pasos-iguales', {
  title: 'Pasos iguales', level: 1, bpm: 60, rf: DO_R,
  right: 'C4:1 C4 E4 E4 | G4 G4 E4 E4 | D4 D4 F4 F4 | E4 D4 C4 C4',
});
const reloj = tune('u2-l1', 'reloj', {
  title: 'Reloj de pared', level: 1, bpm: 66, rf: DO_R,
  right: `E4:1 F4 G4 E4 | F4 E4 F4 D4 | E4 D4 E4 C4 | D4 E4 F4 G4 |
          E4 F4 G4 E4 | F4 E4 F4 D4 | E4 C4 D4 D4 | C4 G4 E4 C4`,
});

const cortasLargas = tune('u2-l2', 'cortas-y-largas', {
  title: 'Cortas y largas', level: 1, bpm: 66, rf: DO_R,
  right: 'C4:1 D4 E4:2 | F4:1 E4 D4:2 | E4:1 F4 G4:2 | F4:1 D4 C4:2',
});
const campanas = tune('u2-l2', 'campanas', {
  title: 'Campanas a lo lejos', level: 1, bpm: 72, rf: DO_R,
  right: 'C4:2 E4 | G4:4 | F4:2 D4 | G4:4 | E4:2 C4 | D4:2 F4 | E4:2 D4 | C4:4',
});
const luna = tune('u2-l2', 'claro-de-la-luna', {
  title: 'Al claro de la luna', composer: 'Tradicional francesa', level: 1, bpm: 72, rf: DO_R,
  right: `C4:1 C4 C4 D4 | E4:2 D4 | C4:1 E4 D4 D4 | C4:4 |
          C4:1 C4 C4 D4 | E4:2 D4 | C4:1 E4 D4 D4 | C4:4`,
});

const marca = tune('u2-l3', 'marca-el-uno', {
  title: 'Marca el uno', level: 1, bpm: 66, rf: DO_R,
  right: 'C4:1 E4 E4 E4 | D4 F4 F4 F4 | E4 G4 G4 G4 | F4 D4 C4:2',
});
const puntillas = tune('u2-l3', 'de-puntillas', {
  title: 'De puntillas', level: 1, bpm: 66, rf: DO_R,
  right: `C4:1 R E4 R | G4 G4 G4 R | F4 R D4 R | E4 D4 C4 R |
          E4 R G4 R | F4 F4 F4 R | E4 E4 D4 D4 | C4:2 R:2`,
});

const valsDedos = tune('u2-l4', 'vals-cinco-dedos', {
  title: 'Vals de los cinco dedos', level: 1, bpm: 76, meter: [3, 4], rf: DO_R,
  right: `C4:1 E4 E4 | D4 F4 F4 | E4 G4 G4 | F4 F4 F4 |
          E4 G4 G4 | D4 F4 F4 | E4 D4 D4 | C4 C4 C4`,
});
const valsLento = tune('u2-l4', 'vals-lento', {
  title: 'Vals lento', level: 1, bpm: 80, meter: [3, 4], rf: DO_R,
  right: `E4:2 F4:1 | G4:3 | F4:2 E4:1 | D4:3 |
          E4:2 F4:1 | G4:2 E4:1 | D4:2 D4:1 | C4:3`,
});

const gotas = tune('u2-l5', 'gotas', {
  title: 'Gotas', level: 2, bpm: 60, rf: DO_R,
  right: 'C4:1 C4 D4:.5 D4 D4:1 | E4:1 E4 F4:.5 F4 F4:1 | G4:1 F4 E4:.5 E4 D4:1 | C4:2 C4',
});
const arroyo = tune('u2-l5', 'arroyo', {
  title: 'Arroyo', level: 2, bpm: 60, rf: DO_R,
  right: `C4:.5 D4 E4 F4 G4:1 G4 | F4:.5 G4 F4 E4 D4:2 | E4:.5 F4 E4 D4 C4:1 E4 | D4:4 |
          C4:.5 D4 E4 F4 G4:1 G4 | F4:.5 G4 F4 E4 D4:2 | E4:1 C4 D4 D4 | C4:4`,
});

export const unit2: Unit = {
  id: 'u2',
  title: 'Ritmo',
  summary: 'Llevas el pulso, distingues cuánto dura cada nota y tocas a tiempo.',
  lessons: [
    {
      id: 'u2-l1',
      title: 'El pulso y la negra',
      goal: 'Tocar una nota en cada pulso, siempre a la misma velocidad',
      minutes: 5,
      steps: [
        learn('El pulso', 'Casi toda la música avanza sobre un pulso regular, como el de un reloj. Cuenta 1, 2, 3, 4 en voz alta, siempre igual de rápido, y da una palmada en cada número.'),
        pasos.wait('Aprende las notas', 'Mano derecha en posición de Do. Primero sin prisa, para que los dedos sepan adónde van.'),
        pasos.tempo('Una nota en cada pulso', 'Vuelve a contar 1, 2, 3, 4 y haz coincidir cada nota con un número.'),
        learn('La negra', 'La nota que dura un pulso se llama negra, y puede tocarse en cualquier tecla, sea blanca o negra. Se escribe con un óvalo relleno y un palito vertical, la plica.'),
        reloj.wait('Solo negras', 'Ocho compases en los que todas las notas duran lo mismo. Fíjate en los saltos del final.'),
        reloj.tempo('Como un reloj', 'Sigue contando aunque falles una nota. El pulso va por delante de los dedos.'),
      ],
    },
    {
      id: 'u2-l2',
      title: 'Blancas y redondas',
      goal: 'Sostener las notas largas todo el tiempo que duran',
      minutes: 7,
      steps: [
        learn('La blanca', 'Dura dos pulsos: tocas en el 1 y mantienes la tecla abajo mientras cuentas el 2. Se escribe como la negra, pero con el óvalo vacío.'),
        cortasLargas.wait('Dos cortas y una larga', 'Cada compás tiene dos negras y una blanca. La blanca se ve más alargada al caer.'),
        learn('La redonda', 'Dura cuatro pulsos, igual que dos blancas o cuatro negras. Es un óvalo vacío, sin plica. Tocas en el 1 y levantas el dedo cuando termina el 4.'),
        campanas.wait('Deja sonar', 'Blancas y redondas. Mantén cada tecla abajo hasta que toque la siguiente.'),
        campanas.tempo('Cuenta las largas', 'Cuenta en voz alta también mientras sostienes una nota. Ahí es donde más fácil resulta adelantarse.'),
        luna.wait('Al claro de la luna', 'Una canción francesa muy antigua que mezcla las tres duraciones. Conócela sin prisa.'),
        luna.tempo('Con pulso', 'La segunda mitad es igual que la primera. Aprovecha para escuchar si las notas largas duran lo justo.'),
      ],
    },
    {
      id: 'u2-l3',
      title: 'Compases y silencios',
      goal: 'Contar compases de cuatro y callar justo donde toca',
      minutes: 6,
      steps: [
        learn('El compás de 4/4', 'Los pulsos se agrupan en compases. En 4/4 caben cuatro negras en cada uno, y el primer pulso se siente algo más fuerte. Al llegar al 4, vuelves al 1.'),
        marca.wait('Encuentra el uno', 'En los tres primeros compases, la nota más grave cae en el 1. Tócala con un poco más de peso.'),
        marca.tempo('Marca el uno', 'Cuenta 1, 2, 3, 4 y deja caer algo más la mano en cada 1.'),
        learn('Los silencios', 'Un silencio es un hueco que también se cuenta: levantas el dedo y el pulso sigue. El silencio de negra dura un pulso, el de blanca dura dos y el de redonda, cuatro.'),
        puntillas.wait('Notas con huecos', 'Levanta el dedo después de cada nota que tenga un hueco detrás. Así oirás el silencio.'),
        puntillas.tempo('Cuenta los huecos', 'Di en voz alta también los números en los que no suena nada.'),
      ],
    },
    {
      id: 'u2-l4',
      title: 'El compás de 3/4',
      goal: 'Tocar un vals contando de tres en tres',
      minutes: 6,
      steps: [
        learn('Contar hasta tres', 'En 3/4 cada compás tiene tres negras. Cuentas 1, 2, 3 y vuelves a empezar, con el 1 más marcado. Es el compás del vals.'),
        valsDedos.wait('Un paso y dos toques', 'En muchos compases hay una nota grave y otra más aguda que se repite. Busca ese dibujo.'),
        valsDedos.tempo('A ritmo de vals', 'Apóyate en el 1 y toca el 2 y el 3 con ligereza.'),
        learn('Blanca con puntillo', 'Un puntillo a la derecha de una nota le suma la mitad de su valor. La blanca pasa de dos pulsos a tres, justo lo que dura un compás de 3/4.'),
        valsLento.wait('Notas que llenan el compás', 'Las más largas son blancas con puntillo. Los demás compases llevan una blanca y una negra.'),
        valsLento.tempo('Vals lento', 'Une cada nota con la siguiente: levanta un dedo en el momento en que baja el otro.'),
      ],
    },
    {
      id: 'u2-l5',
      title: 'Corcheas',
      goal: 'Tocar dos notas por pulso sin acelerar',
      minutes: 6,
      steps: [
        learn('Dos notas por pulso', 'La corchea dura medio pulso, así que caben dos en una negra. Cuenta «1 y 2 y 3 y 4 y»: una corchea cae en el número y la otra, en la «y».'),
        gotas.wait('Primeras corcheas', 'Las notas más cortas son corcheas y siempre vienen de dos en dos. Di el ritmo en voz alta antes de tocar.'),
        gotas.tempo('Reparte el pulso', 'Las negras siguen igual que antes. Cada pareja de corcheas se reparte un pulso a partes iguales.'),
        arroyo.wait('Corcheas que caminan', 'Ahora las corcheas pasan de un dedo al de al lado. Tócalas igual de fuertes.'),
        learn('Si te pierdes', 'Sigue contando, espera al siguiente 1 y entra ahí, sin volver atrás. Aprender a continuar te servirá en todas las piezas que toques.'),
        arroyo.tempo('Sin parar hasta el final', 'Mantén el pulso de principio a fin, aunque se escape alguna nota por el camino.'),
      ],
    },
  ],
};
