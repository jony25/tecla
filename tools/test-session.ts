import assert from 'node:assert/strict';
import { compile } from '../src/content/dsl.ts';
import { Session } from '../src/game/session.ts';
import { spelledName } from '../src/game/spell.ts';
import { rangeFor } from '../src/game/layout.ts';

const p = compile({ id: 't', title: '', composer: '', level: 1, bpm: 120, meter: [4, 4], key: '', fifths: 0, right: 'C4:1 C4 E4 [E4 G4] | C4:4', left: 'C3:4 | G2:4' });
const base = { hands: 'both' as const, speed: 1, window: 0.2, grace: 0.1 };
const run = (s: Session, plan: [number, number][], end: number) => {
  const snd: { kind: string; time: number; midi?: number; accent?: boolean }[] = [];
  let k = 0; const ev = [...plan].sort((a, b) => a[0] - b[0]);
  for (let t = 0; t <= end; t += 1 / 60) { while (k < ev.length && ev[k][0] <= t) s.input(ev[k][1], ev[k++][0]); snd.push(...s.tick(t)); if (s.done) break; }
  return snd;
};
// Espera: no avanza sin tocar
let s = new Session(p, { ...base, mode: 'wait' }); s.start(0); run(s, [], 5);
assert.equal(s.pos, 0); assert.ok(s.waiting); assert.deepEqual(s.expected().sort(), [48, 60]);
// Espera: completa, con un error en el tercer grupo
s = new Session(p, { ...base, mode: 'wait' }); s.start(0);
run(s, [[1, 48], [1.02, 60], [2, 60], [2.5, 65], [3, 64], [4, 64], [4.1, 67], [5, 43], [5, 60]], 20);
assert.ok(s.done); let r = s.result(); assert.equal(r.total, 5); assert.equal(r.hits, 4); assert.equal(r.wrong, 1); assert.deepEqual(r.bars.map((b) => b.ok), [3, 1]);
// Una sola pulsación no cuenta para dos notas repetidas
s = new Session(p, { ...base, mode: 'wait', hands: 'R' }); s.start(0); run(s, [[1, 60], [1.03, 60]], 3); assert.equal(s.g, 1);
// Tempo: 4 pulsos de cuenta a 120 = 2 s; notas en 2, 2.5, 3, 3.5, 4
s = new Session(p, { ...base, mode: 'tempo' }); s.start(0);
const snd = run(s, [[2.02, 60], [1.95, 48], [2.5, 60], [3.1, 64], [3.5, 64], [3.52, 67], [4, 60], [4.5, 43]], 20);
assert.ok(s.done); r = s.result(); assert.equal(r.total, 8); assert.equal(r.hits, 7); assert.equal(r.wrong, 1);
const clicks = snd.filter((x) => x.kind === 'click'); assert.equal(clicks.length, 12); assert.deepEqual(clicks.filter((c) => c.accent).map((c) => Math.round(c.time * 100) / 100), [0, 2, 4]);
// Tempo sin tocar nada: 0 aciertos
s = new Session(p, { ...base, mode: 'tempo' }); s.start(0); run(s, [], 20); assert.equal(s.result().hits, 0); assert.equal(s.result().stars, 0);
// Escuchar: suenan todas las notas, a su hora
s = new Session(p, { ...base, mode: 'listen' }); s.start(0); const l = run(s, [], 20).filter((x) => x.kind === 'note');
assert.equal(l.length, p.notes.length); assert.ok(Math.abs(l[0].time - 0.5) < 0.02);
// Acompañamiento con una mano, en espera: no se adelanta a la nota pendiente
s = new Session(p, { ...base, mode: 'wait', hands: 'R' }); s.start(0);
assert.equal(run(s, [], 3).length, 0);
const more: unknown[] = []; for (let t = 3; t < 9; t += 1 / 60) { for (const e of s.expected()) s.input(e, t); more.push(...s.tick(t)); }
assert.equal(more.length, 2); assert.ok(s.done);
// Anacrusa: la cuenta deja el primer tiempo fuerte en su sitio
const el = compile({ id: 'e', title: '', composer: '', level: 1, bpm: 60, meter: [3, 8], pickup: 0.5, key: '', fifths: 0, right: 'E5:.25 D#5 | E5:1.5' });
s = new Session(el, { ...base, mode: 'tempo' }); assert.equal(s.barOf(0), 0); assert.equal(s.barOf(0.5), 1); s.start(0);
const c = run(s, [], 20).filter((x) => x.kind === 'click'); assert.ok(c.some((x) => x.accent && Math.abs(x.time - s.countIn - 0.5) < 0.02));
// Tramo
s = new Session(p, { ...base, mode: 'wait', from: 4, to: 8 }); assert.equal(s.groups.length, 1); assert.equal(s.barOf(4), 2);
// Grafías
assert.equal(spelledName(75, 0, 'solfeo'), 'Re♯'); assert.equal(spelledName(70, 0, 'solfeo'), 'Si♭'); assert.equal(spelledName(66, 1, 'solfeo'), 'Fa♯'); assert.equal(spelledName(63, -3, 'solfeo'), 'Mi♭'); assert.equal(spelledName(70, -1, 'cifrado'), 'B♭');
assert.ok(rangeFor([60, 67], 10).whites >= 10);
console.log('sesión: todo correcto');

// Octava tapada: con micrófono, la grave arrastra a la aguda; una tercera no
{
  const o = compile({ id: 'o', title: '', composer: '', level: 1, bpm: 120, meter: [4, 4], key: '', fifths: 0, right: 'G4:4 | B4:4', left: 'G3:4 | G3:4' });
  const x = new Session(o, { ...base, mode: 'wait', ear: true }); x.start(0); run(x, [[1, 55], [3, 55]], 8);
  assert.equal(x.g, 1); assert.deepEqual(x.expected(), [71]);
  const y = new Session(o, { ...base, mode: 'wait' }); y.start(0); run(y, [[1, 55]], 8); assert.equal(y.g, 0);
  console.log('octavas: correcto');
}

// Paciencia: sin tocar nada, la música se para en la quinta nota y sigue al acertarla
{
  const o = compile({ id: 'p', title: '', composer: '', level: 1, bpm: 60, meter: [4, 4], key: '', fifths: 0, right: 'C4:1 D4 E4 F4 | G4 F4 E4 D4 | C4:4' });
  const x = new Session(o, { ...base, mode: 'tempo', patient: true }); x.start(0); run(x, [], 20);
  assert.equal(x.held, true); assert.equal(x.done, false); assert.equal(x.expected().length, 1);
  const p = x.expected()[0], at = x.pos; x.input(p, 20.05); assert.equal(x.held, false);
  for (let t = 20.05; t < 21; t += 0.016) x.tick(t);
  assert.ok(x.pos > at + 0.7 && x.pos < at + 1.1, String(x.pos - at));
  console.log('paciencia: correcto');
}
