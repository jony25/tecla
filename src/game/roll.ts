import type { Hand } from '../content/types.ts';
import { isBlack, type KeyLayout } from './layout.ts';
import type { SNote } from './session.ts';

/** Notas que caen. Una sola pasada por fotograma, sin sombras ni filtros para no castigar al móvil. */
export const HAND = {
  R: { fill: '#FFC83D', deep: '#E0A012', text: '#3A2500' },
  L: { fill: '#8CCBF5', deep: '#5AA5D8', text: '#06263B' },
} as const;

export interface RollView {
  layout: KeyLayout;
  notes: SNote[];
  pos: number;
  /** Negras visibles en vertical */
  span: number;
  bars: { t: number; n: number }[];
  label: (n: SNote) => string;
  /** Teclas encendidas ahora, con su mano */
  lit: ReadonlyMap<number, Hand>;
  now: number;
  from: number;
  to: number;
}

interface Spark { x: number; y: number; vx: number; vy: number; life: number; r: number; color: string }

export class Roll {
  private sparks: Spark[] = [];
  private c: CanvasRenderingContext2D;
  private w = 0; private h = 0; private dpr = 1;
  private lastT = 0;
  private canvas: HTMLCanvasElement;
  still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.c = canvas.getContext('2d', { alpha: true })!;
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(2, devicePixelRatio || 1);
    this.w = r.width; this.h = r.height;
    this.canvas.width = Math.round(r.width * this.dpr);
    this.canvas.height = Math.round(r.height * this.dpr);
  }

  burst(l: KeyLayout, midi: number, hand: Hand) {
    const k = l.at.get(midi);
    if (!k || this.still) return;
    const u = this.w / l.whites, x = (k.x + k.w / 2) * u;
    for (let i = 0; i < 9; i++) this.sparks.push({
      x: x + (Math.random() - 0.5) * k.w * u * 0.7, y: this.h, vx: (Math.random() - 0.5) * 130, vy: -90 - Math.random() * 190,
      life: 0.45 + Math.random() * 0.25, r: 1.6 + Math.random() * 2.2, color: HAND[hand].fill,
    });
  }

  draw(v: RollView) {
    const { c, w, h } = this;
    const dt = Math.min(0.05, v.now - this.lastT || 0);
    this.lastT = v.now;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    const u = w / v.layout.whites, ppb = h / v.span;
    const Y = (t: number) => h - (t - v.pos) * ppb;

    for (const k of v.layout.keys) {
      if (k.black) { c.fillStyle = 'rgba(0,0,0,.17)'; c.fillRect(k.x * u, 0, k.w * u, h); continue; }
      const pc = k.midi % 12;
      if ((pc === 0 || pc === 5) && k.x > 0) { c.fillStyle = pc === 0 ? 'rgba(255,240,235,.13)' : 'rgba(255,240,235,.05)'; c.fillRect(Math.round(k.x * u), 0, 1, h); }
    }
    c.font = "600 11px 'Mona Sans Variable', sans-serif";
    c.textAlign = 'left'; c.textBaseline = 'bottom';
    for (const b of v.bars) {
      const y = Y(b.t);
      if (y < -2 || y > h + 2) continue;
      c.fillStyle = 'rgba(255,240,235,.16)'; c.fillRect(0, Math.round(y), w, 1);
      if (b.t < v.to - 0.01) { c.fillStyle = 'rgba(255,240,235,.45)'; c.fillText(String(b.n), 8, y - 4); }
    }
    for (const [m, hand] of v.lit) {
      const k = v.layout.at.get(m);
      if (!k) continue;
      const g = c.createLinearGradient(0, h, 0, h - Math.min(180, h * 0.55));
      g.addColorStop(0, HAND[hand].fill + '66'); g.addColorStop(1, HAND[hand].fill + '00');
      c.fillStyle = g; c.fillRect(k.x * u, 0, k.w * u, h);
    }

    const gap = Math.min(3, ppb * 0.05);
    for (let pass = 0; pass < 2; pass++) for (const n of v.notes) {
      const black = isBlack(n.p);
      if (black !== (pass === 1)) continue;
      const bottom = Y(n.t), top = Y(n.t + n.d) + gap;
      if (bottom < -4 || top > h + 4) continue;
      const k = v.layout.at.get(n.p);
      if (!k) continue;
      const pad = black ? 0.5 : Math.min(3, u * 0.08);
      const x = k.x * u + pad, bw = k.w * u - pad * 2;
      const col = HAND[n.h];
      const bh = Math.max(5, bottom - top);
      const r = Math.min(7, bw / 2.6, bh / 2);
      const hit = n.state === 'hit' && !n.ghost;
      c.globalAlpha = n.state === 'miss' ? 0.28 : n.ghost ? 0.34 : 1;
      c.fillStyle = black ? col.deep : col.fill;
      c.beginPath(); c.roundRect(x, bottom - bh, bw, bh, r); c.fill();
      if (hit) {
        const age = Math.max(0, v.now - (n.at ?? 0));
        c.fillStyle = `rgba(255,255,255,${0.3 + 0.55 * Math.exp(-age * 5)})`;
        c.beginPath(); c.roundRect(x, bottom - bh, bw, bh, r); c.fill();
      }
      const text = v.label(n);
      if (text && bw > 13 && bh > 14 && !n.ghost) {
        const size = Math.max(9, Math.min(15, bh * 0.68, bw * (text.length > 2 ? 0.42 : 0.52)));
        c.font = `700 ${size}px 'Mona Sans Variable', sans-serif`;
        c.textAlign = 'center'; c.textBaseline = 'alphabetic';
        c.fillStyle = col.text;
        c.fillText(text, x + bw / 2, Math.min(bottom, h + bh) - Math.min(Math.max(5, size * 0.45), (bh - size * 0.72) / 2 + 0.5));
        c.textAlign = 'left'; c.textBaseline = 'bottom';
      }
      c.globalAlpha = 1;
    }
    if (this.sparks.length) {
      for (const s of this.sparks) {
        s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 420 * dt;
        c.globalAlpha = Math.max(0, Math.min(1, s.life * 3)); c.fillStyle = s.color;
        c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill();
      }
      c.globalAlpha = 1;
      this.sparks = this.sparks.filter((s) => s.life > 0);
    }
  }
}
