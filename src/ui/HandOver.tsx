import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Hand } from '../content/types.ts';
import { fits } from '../game/hands.ts';
import type { KeyLayout } from '../game/layout.ts';
import { drawHand, handReady, lerp3, loadHand, TECLA, type V3 } from './hand3d.ts';
import './handover.css';

/** Una mano de verdad sobre el teclado, con cada yema en su tecla. Se monta dentro de `.kb` y sigue por debajo de él. */

/** Hasta dónde entra cada yema en una blanca, en anchos de tecla (con el teclado bajo se queda más cerca del borde). */
const HONDO = [0, 0.45, 1.6, 1.84, 1.66, 1.2];
const TINTE: Record<Hand, V3> = { R: [1, 0.76, 0.2], L: [0.47, 0.76, 0.96] };

/** Sitio de cada yema, en metros desde la esquina delantera izquierda. Null si los dedos no caben en una postura. */
function place(layout: KeyLayout, side: Hand, fingers: Record<number, number>, front: number): { tips: V3[]; used: boolean[]; open: number } | null {
  const at: ({ x: number; black: boolean; midi: number } | undefined)[] = [];
  for (const [m, f] of Object.entries(fingers)) {
    const key = layout.at.get(+m);
    if (!key || f < 1 || f > 5 || at[f]) return null;
    const x = key.x + key.w / 2;
    at[f] = { x: side === 'R' ? x : -x, black: key.black, midi: +m };
  }
  const used = [1, 2, 3, 4, 5].filter((f) => at[f]);
  if (!used.length) return null;
  for (const a of used) for (const b of used) if (a < b && !fits(side, a, at[a]!.midi, b, at[b]!.midi)) return null;
  const lo = used[0], hi = used[used.length - 1], open = lo === hi ? 1 : (at[hi]!.x - at[lo]!.x) / (hi - lo);
  const blacks = used.filter((f) => at[f]!.black).length / used.length;
  const tips = [1, 2, 3, 4, 5].map((f): V3 => {
    const u = at[f];
    let x = u?.x;
    // Los dedos sin tecla se reparten entre sus vecinos o siguen la apertura de la mano.
    if (x === undefined) {
      const a = used.filter((q) => q < f).pop(), b = used.find((q) => q > f);
      const n = (a ?? b)!;
      x = a && b ? at[a]!.x + ((at[b]!.x - at[a]!.x) * (f - a)) / (b - a) : at[n]!.x + (f - n) * Math.min(1.06, Math.max(0.86, open));
    }
    const near = Math.min(1, front / 2.1);
    const z = u?.black ? front + (f === 1 ? 0.25 : f === 5 ? 0.32 : 0.62) : HONDO[f] * near + blacks * (f === 1 ? 0.25 : 0.45);
    return [x * TECLA, (u?.black ? 0.012 : 0) + (u ? 0.007 : 0.013), -z * TECLA];
  });
  return { tips, used: [1, 2, 3, 4, 5].map((f) => !!at[f]), open };
}

const ease = (t: number) => 1 - (1 - t) ** 3;

export function HandOver({ layout, side, fingers, active, calm }: {
  layout: KeyLayout;
  side: Hand;
  /** Tecla MIDI -> dedo (1 a 5) */
  fingers: Record<number, number>;
  /** Teclas que tocan ahora */
  active?: number | number[] | null;
  /** Sin el gesto de ejemplo: en las piezas, el dedo solo se enciende y baja */
  calm?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), tags = useRef<(HTMLElement | null)[]>([]);
  const [size, setSize] = useState<[w: number, h: number, kb: number]>([0, 0, 0]);
  const [ready, setReady] = useState(handReady());
  const [W, H, KB] = size;
  const now = active === null || active === undefined ? [] : Array.isArray(active) ? active : [active];

  useEffect(() => { if (!ready) void loadHand().then(setReady); }, []);
  useLayoutEffect(() => {
    const e = box.current!, kb = e.parentElement!, read = () => setSize((b) => { const n: typeof b = [e.clientWidth, e.clientHeight, kb.clientHeight]; return n.every((v, i) => v === b[i]) ? b : n; });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(e); ro.observe(kb);
    return () => ro.disconnect();
  }, []);

  const px = W / layout.whites, sig = JSON.stringify(fingers), hot = now.map((m) => fingers[m]).filter(Boolean).join();
  const pose = useMemo(() => (W && KB ? place(layout, side, fingers, (KB * 0.38) / px) : null), [layout, side, sig, W, KB]);
  /** Lo que se está viendo; cada cambio parte de aquí. */
  const seen = useRef<{ tips: V3[]; glow: number[]; open: number } | null>(null);

  useEffect(() => {
    if (!pose || !ready || !cv.current) return;
    const c = cv.current, g = c.getContext('2d')!, dpr = Math.min(2, devicePixelRatio || 1), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const on = [1, 2, 3, 4, 5].map((f) => hot.split(',').includes(String(f)));
    // La primera vez la mano entra desde abajo.
    const from = seen.current ?? { tips: pose.tips.map(([x, y, z]): V3 => [x, y + 0.03, z + 0.075]), glow: [0, 0, 0, 0, 0], open: pose.open };
    const t0 = performance.now(), dur = still ? 1 : seen.current ? (calm ? 190 : 260) : 420, tap = !calm && !still && on.some(Boolean);
    let raf = 0, skip = false;
    const frame = () => {
      const t = performance.now() - t0, k = ease(Math.min(1, t / dur));
      if (t < dur || tap) raf = requestAnimationFrame(frame);
      // El gesto de ejemplo va a media velocidad de refresco: basta y gasta menos.
      if (t > dur && (skip = !skip)) return;
      const beat = tap && t > dur ? ((t - dur) % 1500) / 1500 : 0, lift = beat < 0.5 ? Math.sin((beat / 0.5) * Math.PI) ** 1.4 : 0;
      const tips = pose.tips.map((p, f): V3 => { const q = lerp3(from.tips[f], on[f] ? [p[0], p[1] - (calm ? 0.004 : 0), p[2]] : calm && on.some(Boolean) ? [p[0], p[1] + 0.003, p[2]] : p, k); return on[f] ? [q[0], q[1] + lift * 0.017, q[2] - lift * 0.003] : q; });
      const glow = on.map((v, f) => from.glow[f] + ((v ? 1 : 0) - from.glow[f]) * k), open = from.open + (pose.open - from.open) * k;
      seen.current = { tips, glow, open };
      const s = (px / TECLA) * dpr, wide = Math.max(0, open - 1.05);
      const pts = drawHand(g, { tips, high: 0.045 - Math.min(0.014, wide * 0.03), reach: 0.048 - Math.min(0.006, wide * 0.016) }, { w: c.width, h: c.height, scale: s, center: [(W / 2 / px) * TECLA, 0, ((H / 2 - KB) / px) * TECLA], side, glow, tint: TINTE[side], shadow: 0.42 });
      pts?.forEach(([x, y], f) => { const e = tags.current[f]; if (e) e.style.transform = `translate(${(x / dpr).toFixed(1)}px,${(y / dpr).toFixed(1)}px)`; });
    };
    frame();
    return () => cancelAnimationFrame(raf);
  }, [pose, ready, hot, W, H, calm]);

  return (
    <div ref={box} class={`handover ho${side}`} aria-hidden="true">
      <canvas ref={cv} hidden={!pose || !ready} />
      {pose && ready && pose.used.map((u, f) => u && <span key={f} ref={(e) => { tags.current[f] = e; }} class={hot.split(',').includes(String(f + 1)) ? 'on' : ''}><b>{f + 1}</b></span>)}
    </div>
  );
}
