import type { Hand, Note, Piece, PieceSource } from './types.ts';

/**
 * Notación de una mano:
 *   "C4:1 D4:1 E4:2 | [C4 E4 G4]:2 R:2 | F#4:.5 Bb3:1.5"
 * - Altura en cifrado (C4 = Do central), # y b para alteraciones.
 * - ":n" = duración en negras (.5 corchea, 1 negra, 1.5 negra con puntillo, 2 blanca...). Sin ":n" repite la última.
 * - "R" silencio. "[...]" acorde. "|" barra de compás (se valida la duración).
 * - "/n" tras una altura = dedo, p. ej. C4/1:1 o [C4/1 E4/3 G4/5]:2.
 * - "~" tras la duración liga con la misma altura siguiente: G4:2~ | G4:1 suena como una sola nota.
 */
const STEP: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function midi(name: string): number {
  const m = /^([A-G])(#{1,2}|b{1,2})?(-?\d)$/.exec(name);
  if (!m) throw new Error(`Altura no válida: "${name}"`);
  const acc = m[2] ? (m[2][0] === '#' ? m[2].length : -m[2].length) : 0;
  return 12 * (Number(m[3]) + 1) + STEP[m[1]] + acc;
}

export function parseHand(src: string, h: Hand, meter: [number, number], pickup = 0, label = ''): { notes: Note[]; length: number } {
  const barLen = (meter[0] * 4) / meter[1];
  const notes: Note[] = [];
  let t = 0, dur = 1, tied: Map<number, Note> = new Map();
  const bars = src.split('|').map((b) => b.trim()).filter(Boolean);
  bars.forEach((bar, i) => {
    const start = t;
    for (const tok of bar.match(/\[[^\]]+\]\S*|\S+/g) ?? []) {
      const m = /^(\[[^\]]+\]|[^:~\s]+)(?::(\d*\.?\d+))?(~)?$/.exec(tok);
      if (!m) throw new Error(`${label} ${h} compás ${i + 1}: no entiendo "${tok}"`);
      if (m[2]) dur = Number(m[2]);
      const next: Map<number, Note> = new Map();
      if (m[1] !== 'R') {
        for (const item of m[1].replace(/[[\]]/g, '').trim().split(/\s+/)) {
          const [name, finger] = item.split('/');
          const p = midi(name);
          const prev = tied.get(p);
          let note: Note;
          if (prev) { prev.d += dur; note = prev; }
          else { note = { p, t, d: dur, h, ...(finger ? { f: Number(finger) } : {}) }; notes.push(note); }
          if (m[3]) next.set(p, note);
        }
      }
      tied = next;
      t += dur;
    }
    const len = t - start;
    const want = i === 0 && pickup ? pickup : barLen;
    const lastOk = i === bars.length - 1 && len <= barLen;
    if (Math.abs(len - want) > 0.02 && !lastOk)
      throw new Error(`${label} ${h} compás ${i + 1}: dura ${len}, debería durar ${want}`);
  });
  return { notes, length: t };
}

export function compile(s: PieceSource): Piece {
  const pickup = s.pickup ?? 0;
  const r = s.right ? parseHand(s.right, 'R', s.meter, pickup, s.id) : { notes: [], length: 0 };
  const l = s.left ? parseHand(s.left, 'L', s.meter, pickup, s.id) : { notes: [], length: 0 };
  if (s.right && s.left && Math.abs(r.length - l.length) > 0.02)
    throw new Error(`${s.id}: la derecha dura ${r.length} y la izquierda ${l.length}`);
  const notes = [...r.notes, ...l.notes].sort((a, b) => a.t - b.t || a.p - b.p);
  return {
    id: s.id, title: s.title, composer: s.composer, level: s.level, bpm: s.bpm, meter: s.meter,
    pickup, key: s.key, fifths: s.fifths, length: Math.max(r.length, l.length), notes,
  };
}
