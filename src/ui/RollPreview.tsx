import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Hand, Piece } from '../content/types.ts';
import { layout as keysFor, rangeFor } from '../game/layout.ts';
import { Roll } from '../game/roll.ts';
import { Session } from '../game/session.ts';
import { Keyboard } from './Keyboard.tsx';

/** La pieza pasando en silencio: portada viva de la pantalla de inicio y de cada canción. */
export function RollPreview({ piece, right }: { piece: Piece; right?: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [lit, setLit] = useState<ReadonlyMap<number, Hand>>(new Map());
  const [wide, setWide] = useState(innerWidth > 720);
  const layout = useMemo(() => {
    const ps = piece.notes.map((n) => n.p);
    if (!ps.length) return keysFor(53, 77);
    // Con texto a la izquierda, la melodía cae por la derecha.
    if (right && wide) { const hi = Math.max(...ps) + 3; return keysFor(Math.max(21, Math.min(Math.min(...ps) - 1, hi - 38)), Math.min(108, hi)); }
    return rangeFor(ps, wide ? 21 : 12);
  }, [piece, wide, right]);
  useEffect(() => {
    const el = cv.current!;
    const roll = new Roll(el);
    roll.resize();
    let s = new Session(piece, { mode: 'listen', hands: 'both', speed: 0.8, window: 0, grace: 0 });
    for (const n of s.notes) n.you = true;
    let pos = 0.6, last = performance.now() / 1000, raf = 0, key = '', visible = true;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = performance.now() / 1000, dt = Math.min(0.05, now - last);
      last = now;
      if (!visible || !el.isConnected) return;
      if (!roll.still) pos += dt * Math.min(2.2, s.rate);
      if (pos > piece.length + 1) pos = -3;
      const on = new Map<number, Hand>();
      for (const n of s.notes) { if (n.t > pos) break; if (pos < n.t + n.d * 0.9) on.set(n.p, n.h); }
      const k = [...on].join();
      if (k !== key) { key = k; setLit(on); }
      roll.draw({ layout, notes: s.notes, pos, span: Math.max(4, el.clientHeight / 52), bars: [], label: () => '', lit: on, now, from: 0, to: piece.length });
    };
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => { roll.resize(); setWide(innerWidth > 720); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [piece, layout]);
  return <div class="preview" aria-hidden="true"><canvas ref={cv} /><Keyboard layout={layout} lit={lit} labels="none" /></div>;
}
