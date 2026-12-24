import type { Hand, Note, Piece } from '../content/types.ts';

export type Mode = 'wait' | 'tempo' | 'listen';
export type Hands = 'both' | Hand;
export type NoteState = 'pending' | 'hit' | 'miss';

export interface SNote extends Note {
  you: boolean;
  /** La toca (o la calla) la app mientras tú practicas la otra mano */
  ghost?: boolean;
  state: NoteState;
  /** Desfase del ataque en segundos (solo con tempo) */
  delta?: number;
  /** Instante (reloj del juego, s) en que se acertó, para la animación */
  at?: number;
  sounded?: boolean;
}

export interface Group { t: number; notes: SNote[]; clean: boolean }

export interface Options {
  mode: Mode;
  hands: Hands;
  /** 1 = tempo original */
  speed: number;
  /** Tramo en negras */
  from?: number;
  to?: number;
  /** Margen a cada lado del pulso, s */
  window: number;
  /** Tiempo extra antes de dar una nota por perdida (la detección llega tarde), s */
  grace: number;
  /** Con tempo: tras varias notas perdidas seguidas, el reloj se para hasta que tocas la siguiente */
  patient?: boolean;
  /** Escucha por micrófono: una nota tapada por los armónicos de otra más grave que sí se oyó se da por buena */
  ear?: boolean;
}

export interface Sound { kind: 'note' | 'click'; time: number; midi?: number; dur?: number; hand?: Hand; accent?: boolean }

export interface Result {
  total: number;
  hits: number;
  wrong: number;
  /** 0-1 */
  accuracy: number;
  /** 0-1, solo con tempo: aciertos muy ajustados al pulso */
  timing: number | null;
  /** Precisión por compás practicado */
  bars: { bar: number; ok: number; total: number }[];
  stars: 0 | 1 | 2 | 3;
}

export type Verdict = { kind: 'hit'; note: SNote; delta: number } | { kind: 'wrong'; midi: number } | { kind: 'ignored' };

const EPS = 0.02;

export class Session {
  readonly notes: SNote[];
  readonly groups: Group[];
  readonly from: number;
  readonly to: number;
  readonly barLen: number;
  pos: number;
  done = false;
  running = false;
  wrong = 0;
  combo = 0;
  bestCombo = 0;
  /** Grupo que toca ahora en modo espera */
  g = 0;
  /** true cuando el modo espera está parado a falta de una nota */
  waiting = false;
  /** Con tempo: el reloj está parado esperando a que te reenganches */
  held = false;
  private lost = 0;
  /** Hasta aquí ya se había tocado antes de la pausa: repasarlo no puntúa */
  private free = -Infinity;
  private anchor = 0;
  private anchorPos = 0;
  private last = 0;
  private nextClick: number;
  private wrongBars = new Map<number, number>();
  private lastOn = new Map<number, number>();
  readonly piece: Piece;
  readonly opt: Options;

  constructor(piece: Piece, opt: Options) {
    this.piece = piece;
    this.opt = opt;
    this.barLen = (piece.meter[0] * 4) / piece.meter[1];
    this.from = opt.from ?? 0;
    this.to = opt.to ?? piece.length;
    const listen = opt.mode === 'listen';
    this.notes = piece.notes
      .filter((n) => n.t >= this.from - EPS && n.t < this.to - EPS)
      .map((n) => ({ ...n, you: !listen && (opt.hands === 'both' || opt.hands === n.h), ghost: !listen && opt.hands !== 'both' && opt.hands !== n.h, state: 'pending' }));
    this.groups = [];
    for (const n of this.notes) {
      if (!n.you) continue;
      const g = this.groups[this.groups.length - 1];
      if (g && Math.abs(g.t - n.t) < EPS) g.notes.push(n);
      else this.groups.push({ t: n.t, notes: [n], clean: true });
    }
    // Entrada: un compás de cuenta con tempo; una entrada corta en los demás modos.
    this.pos = this.from - (opt.mode === 'tempo' ? this.countIn : opt.mode === 'listen' ? 1 : 1.5);
    this.nextClick = this.beatFrom(this.pos);
  }

  /** Negras de cuenta previa. Con anacrusa se cuenta un compás completo hasta el primer tiempo fuerte. */
  get countIn(): number {
    const lead = this.from < EPS && this.piece.pickup ? this.barLen - this.piece.pickup : 0;
    return lead >= 3 ? lead : lead + this.barLen * Math.ceil(3 / this.barLen - EPS);
  }

  /** Pulso del metrónomo, en negras: negra con puntillo en 6/8, 9/8 y 12/8; corchea en 3/8. */
  get beat(): number { const [n, d] = this.piece.meter; return d === 8 ? (n >= 6 && n % 3 === 0 ? 1.5 : 0.5) : 1; }
  private beatFrom(pos: number): number { const p = this.piece.pickup; return p + Math.ceil((pos - p - EPS) / this.beat) * this.beat; }
  /** Número de la cuenta: pulsos hasta el primer tiempo fuerte. */
  get count(): number | null { return this.pos < this.from - 0.001 ? Math.max(1, Math.ceil(((this.from < EPS && this.piece.pickup ? this.piece.pickup : this.from) - this.pos) / this.beat - 0.001)) : null; }

  /** Negras por segundo */
  get rate(): number { return (this.piece.bpm * this.opt.speed) / 60; }

  barOf(t: number): number {
    const p = this.piece.pickup;
    if (p && t < p - EPS) return 0;
    return Math.floor((t - p + EPS) / this.barLen) + 1;
  }

  start(now: number) {
    this.running = true;
    if (this.opt.mode === 'tempo' && this.pos > this.from) { this.free = Math.max(this.free, this.pos); this.pos -= Math.max(this.barLen, 3); }
    // Lo que se programó y se cortó al pausar vuelve a sonar.
    for (const n of this.notes) if (!n.you && n.t > Math.max(this.pos, this.free) + EPS) n.sounded = false;
    this.nextClick = this.beatFrom(this.pos);
    this.last = now;
    this.anchor = now;
    this.anchorPos = this.pos;
  }

  pause() { this.running = false; }

  setSpeed(speed: number, now: number) {
    if (this.running) { this.anchorPos = this.posAt(now); this.anchor = now; }
    this.opt.speed = speed;
  }

  posAt(time: number): number { return this.anchorPos + (time - this.anchor) * this.rate; }
  private timeAt(pos: number): number { return this.anchor + (pos - this.anchorPos) / this.rate; }

  /** Avanza el reloj y devuelve los sonidos que hay que programar. */
  tick(now: number): Sound[] {
    if (!this.running || this.done) return [];
    const out: Sound[] = [];
    const dt = Math.min(0.1, Math.max(0, now - this.last));
    this.last = now;
    if (this.opt.mode === 'wait') this.tickWait(dt, now, out);
    else this.tickClock(now, out);
    return out;
  }

  /** Octava, duodécima, doble octava...: comparten casi todos los armónicos con la grave. */
  private masked(n: SNote): boolean {
    return !!this.opt.ear && this.notes.some((q) => q.you && q.state === 'hit' && Math.abs(q.t - n.t) < EPS && [12, 19, 24, 28, 31, 36].includes(n.p - q.p));
  }

  private tickWait(dt: number, now: number, out: Sound[]) {
    const cur = this.groups[this.g];
    if (this.opt.ear && cur) {
      const left = cur.notes.filter((n) => n.state === 'pending');
      const last = Math.max(...cur.notes.map((n) => (n.state === 'hit' ? n.at ?? 0 : -Infinity)));
      if (left.length && now - last > 0.25 && left.every((n) => this.masked(n))) {
        for (const n of left) { n.state = 'hit'; n.at = now; n.delta = 0; }
        this.g++;
      }
    }
    const target = this.g < this.groups.length ? this.groups[this.g].t : this.to;
    const reached = this.g > 0 ? this.groups[this.g - 1].t : -Infinity;
    let pos = this.pos + this.rate * dt;
    // Si se ha tocado antes de que la nota llegue, la vista alcanza a los dedos con suavidad.
    if (reached > pos) pos = Math.max(pos, this.pos + (reached - this.pos) * (1 - Math.exp(-dt * 16)));
    this.pos = Math.min(pos, target);
    this.waiting = this.g < this.groups.length && this.pos >= target - 1e-6;
    for (const n of this.notes) {
      if (n.you || n.sounded || n.t > this.pos + EPS) continue;
      // La otra mano no se adelanta a un grupo que aún espera.
      if (this.g < this.groups.length && n.t > this.groups[this.g].t - EPS) continue;
      n.sounded = true; n.state = 'hit'; n.at = now;
      out.push({ kind: 'note', time: now, midi: n.p, dur: n.d / this.rate, hand: n.h });
    }
    if (this.g >= this.groups.length && this.pos >= this.to - EPS) this.finish();
  }

  private tickClock(now: number, out: Sound[]) {
    if (this.held) { this.anchor = now; this.anchorPos = this.pos; return; }
    this.pos = this.posAt(now);
    const ahead = this.posAt(now + 0.12);
    for (const n of this.notes) {
      if (n.t > ahead) break;
      if (!n.you && !n.sounded) {
        n.sounded = true;
        out.push({ kind: 'note', time: Math.max(now, this.timeAt(n.t)), midi: n.p, dur: n.d / this.rate, hand: n.h });
      }
      if (!n.you && n.state === 'pending' && n.t <= this.pos) { n.state = 'hit'; n.at = now; }
      if (n.you && n.state === 'pending' && now > this.timeAt(n.t) + this.opt.window + this.opt.grace) {
        if (this.masked(n)) { n.state = 'hit'; n.at = now; n.delta = 0; }
        else { n.state = 'miss'; this.combo = 0; this.lost++; }
      }
    }
    if (this.opt.patient && this.lost >= 4) {
      const next = this.notes.find((n) => n.you && n.state === 'pending' && n.t > this.pos - EPS);
      // Se para justo cuando la siguiente nota llega al teclado.
      if (next && this.pos >= next.t - 0.05) { this.pos = next.t; this.held = true; this.anchor = now; this.anchorPos = this.pos; return; }
    }
    if (this.opt.mode === 'tempo') {
      while (this.nextClick <= ahead && this.nextClick < this.to - EPS) {
        const rel = this.nextClick - this.piece.pickup, inBar = ((rel % this.barLen) + this.barLen) % this.barLen;
        out.push({ kind: 'click', time: Math.max(now, this.timeAt(this.nextClick)), accent: inBar < EPS || this.barLen - inBar < EPS });
        this.nextClick += this.beat;
      }
    }
    const tail = (this.opt.mode === 'tempo' ? this.opt.window + this.opt.grace : 0.5) * this.rate;
    if (this.pos >= this.to + tail) this.finish();
  }

  /** Notas que el oído debe esperar ahora. */
  expected(): number[] {
    const set = new Set<number>();
    if (this.opt.mode === 'wait') {
      const g = this.groups[this.g];
      if (g) for (const n of g.notes) if (n.state === 'pending') set.add(n.p);
    } else if (this.held) {
      const t = this.notes.find((n) => n.you && n.state === 'pending' && n.t > this.pos - EPS)?.t;
      for (const n of this.notes) if (n.you && n.state === 'pending' && n.t === t) set.add(n.p);
    } else if (this.opt.mode === 'tempo') {
      const reach = (this.opt.window + 0.08) * this.rate;
      const back = (this.opt.window + this.opt.grace) * this.rate;
      for (const n of this.notes) {
        if (n.t > this.pos + reach) break;
        if (n.you && n.state === 'pending' && n.t > this.pos - back) set.add(n.p);
      }
    }
    return [...set];
  }

  input(midi: number, time: number, sure = true): Verdict {
    if (!this.running || this.done || this.opt.mode === 'listen') return { kind: 'ignored' };
    const prev = this.lastOn.get(midi) ?? -9;
    if (time - prev < 0.07) return { kind: 'ignored' };
    this.lastOn.set(midi, time);
    const verdict = this.opt.mode === 'wait' ? this.inputWait(midi, time) : this.inputTempo(midi, time);
    if (verdict.kind === 'hit') {
      this.combo++;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      return verdict;
    }
    if (!sure || this.pos < Math.max(this.from - 0.5, this.free) || time - prev < 0.25) return { kind: 'ignored' };
    // Notas de la otra mano (el acompañamiento que oye el micrófono, o tú tocándola): ni suman ni restan.
    if (this.notes.some((n) => !n.you && n.p === midi && n.t < this.pos + this.rate && n.t + n.d > this.pos - this.rate)) return { kind: 'ignored' };
    this.wrong++;
    this.combo = 0;
    const t = this.opt.mode === 'wait' ? this.groups[this.g]?.t ?? this.pos : this.pos;
    const bar = this.barOf(t);
    this.wrongBars.set(bar, (this.wrongBars.get(bar) ?? 0) + 1);
    if (this.opt.mode === 'wait' && this.groups[this.g]) this.groups[this.g].clean = false;
    return { kind: 'wrong', midi };
  }

  /** Desfase respecto a la única nota posible de esa altura en ±0,6 s, acierte o no. null si hay dudas. */
  offset(midi: number, time: number): number | null {
    let d: number | null = null;
    for (const n of this.notes) {
      if (!n.you || n.p !== midi) continue;
      const x = time - this.timeAt(n.t);
      if (Math.abs(x) > 0.6) continue;
      if (d !== null) return null;
      d = x;
    }
    return d;
  }

  private inputWait(midi: number, time: number): Verdict {
    const g = this.groups[this.g];
    if (!g) return { kind: 'ignored' };
    const n = g.notes.find((x) => x.p === midi && x.state === 'pending');
    if (!n) return g.notes.some((x) => x.p === midi) ? { kind: 'ignored' } : { kind: 'wrong', midi };
    // Unísono de las dos manos: una tecla vale por todas sus notas.
    for (const x of g.notes) if (x.p === midi && x.state === 'pending') { x.state = 'hit'; x.at = this.last; x.delta = 0; }
    if (g.notes.every((x) => x.state === 'hit')) this.g++;
    return { kind: 'hit', note: n, delta: 0 };
  }

  private inputTempo(midi: number, time: number): Verdict {
    if (this.held) {
      const wait = this.notes.filter((n) => n.you && n.state === 'pending' && Math.abs(n.t - this.pos) < EPS), n = wait.find((x) => x.p === midi);
      if (!n) return { kind: 'ignored' };
      n.state = 'hit'; n.at = this.last; n.delta = 0;
      // Con la primera nota acertada, la música sigue desde ahí.
      this.held = false; this.lost = 0; this.anchor = this.last; this.anchorPos = this.pos;
      this.nextClick = this.beatFrom(this.pos + EPS);
      return { kind: 'hit', note: n, delta: 0 };
    }
    let best: SNote | null = null, bd = Infinity;
    for (const n of this.notes) {
      if (!n.you || n.p !== midi || n.state !== 'pending') continue;
      const d = time - this.timeAt(n.t);
      if (Math.abs(d) < Math.abs(bd)) { bd = d; best = n; }
    }
    if (!best || Math.abs(bd) > this.opt.window) return { kind: 'wrong', midi };
    this.lost = 0;
    for (const n of this.notes) if (n.you && n.p === midi && n.state === 'pending' && Math.abs(n.t - best.t) < EPS) { n.state = 'hit'; n.at = this.last; n.delta = bd; }
    return { kind: 'hit', note: best, delta: bd };
  }

  private finish() { this.done = true; this.running = false; }

  get progress(): number { return Math.min(1, Math.max(0, (this.pos - this.from) / (this.to - this.from))); }

  result(): Result {
    const bars = new Map<number, { bar: number; ok: number; total: number }>();
    const at = (t: number) => {
      const b = this.barOf(t);
      let e = bars.get(b);
      if (!e) bars.set(b, (e = { bar: b, ok: 0, total: 0 }));
      return e;
    };
    let total = 0, hits = 0, tight = 0;
    if (this.opt.mode === 'wait') {
      for (const g of this.groups) { const e = at(g.t); e.total++; total++; if (g.clean) { e.ok++; hits++; } }
    } else {
      for (const n of this.notes) if (n.you) {
        const e = at(n.t); e.total++; total++;
        if (n.state === 'hit') { e.ok++; hits++; if (Math.abs(n.delta ?? 0) < 0.09) tight++; }
      }
    }
    // Las notas de más restan un poco, sin castigar en exceso un falso positivo del micrófono.
    const extra = this.opt.mode === 'tempo' ? Math.max(0, this.wrong - total * 0.05) * 0.25 : 0;
    const accuracy = total ? Math.max(0, (hits - extra) / total) : 1;
    return {
      total, hits, wrong: this.wrong, accuracy,
      timing: this.opt.mode === 'tempo' && hits ? tight / hits : null,
      bars: [...bars.values()].sort((a, b) => a.bar - b.bar),
      stars: accuracy >= 0.95 ? 3 : accuracy >= 0.8 ? 2 : accuracy >= 0.55 ? 1 : 0,
    };
  }
}
