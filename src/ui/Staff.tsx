import { useEffect, useMemo, useRef } from 'preact/hooks';
import type { Hand, Piece } from '../content/types.ts';
import { drawScore, engrave, loadMusicFont, type Theme } from '../game/score.ts';

export const LIGHT: Theme = { line: '#17100F', ink: '#17100F', dim: '#A79C98', R: '#B3142B', L: '#1F66A8', bg: '#FFFFFF', head: '#B3142B' };
export const DARK: Theme = { line: 'rgba(255,240,232,.42)', ink: '#FFF4EC', dim: 'rgba(255,244,236,.34)', R: '#FFC83D', L: '#8CCBF5', bg: '#1C0A0E', head: 'rgba(255,200,61,.75)' };

/** Pentagrama fijo con unas pocas notas, para las lecciones. */
export function Staff({ notes, hand, split, now, done = [], theme = LIGHT, height = 132 }: {
  notes: number[]; hand?: Hand; /** Reparte las notas entre las dos claves por el Do central */ split?: boolean; now?: number; done?: number[]; theme?: Theme; height?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const h: Hand = hand ?? (notes.length && notes.reduce((a, b) => a + b, 0) / notes.length < 57 ? 'L' : 'R');
  const score = useMemo(() => {
    const src = notes.map((p, i) => ({ p, t: i, d: 1, h: split ? (p < 60 ? 'L' as const : 'R' as const) : h, state: done.includes(i) ? 'hit' as const : 'pending' as const }));
    const piece: Piece = { id: 'x', title: '', composer: '', level: 1, bpm: 60, meter: [Math.max(1, notes.length), 4], pickup: 0, key: '', fifths: 0, length: notes.length, notes: src };
    const e = engrave(piece, src);
    e.bars = [];
    if (split) e.rests = [];
    // Notas sueltas: sin plica cruzada ni ritmo que leer.
    return e;
  }, [notes.join(), h, split, done.join()]);

  useEffect(() => {
    const cv = ref.current!;
    let alive = true;
    const draw = () => {
      if (!alive) return;
      const w = cv.clientWidth, ht = cv.clientHeight, dpr = Math.min(3, devicePixelRatio || 1);
      if (!w) return;
      cv.width = w * dpr; cv.height = ht * dpr;
      const c = cv.getContext('2d')!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const u = score.units;
      const sp = Math.min(12, ht / (u.top + u.bottom));
      const room = w - sp * 7;
      const ppb = Math.min(sp * 7, Math.max(sp * 1.9, room / Math.max(1, notes.length)));
      const extra = Math.max(0, (room - ppb * notes.length) / 2);
      drawScore(c, score, w, ht, { pos: -extra / ppb, ppb, theme: now === undefined ? theme : { ...theme }, playhead: false, now: null, sp, time: false });
      if (now !== undefined && now < notes.length) {
        // Resalta la nota que toca ahora con un arco sobre el pentagrama.
        const x = sp * 4.4 + sp * 2.2 + extra + now * ppb + sp * 0.6;
        c.fillStyle = theme[h];
        c.beginPath(); c.moveTo(x - 6, 1); c.lineTo(x + 6, 1); c.lineTo(x, 9); c.fill();
      }
    };
    void loadMusicFont().then(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    return () => { alive = false; ro.disconnect(); };
  }, [score, now, theme]);
  return <canvas ref={ref} class="staff" style={{ height: `${height}px` }} role="img" aria-label="Pentagrama con notas" />;
}
