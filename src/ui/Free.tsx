import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { chordName } from '../content/chords.ts';
import { noteName } from '../content/names.ts';
import { held, listen, onPlayed, setExpected } from '../audio/input.ts';
import { layout as keysFor, rangeFor } from '../game/layout.ts';
import { HAND } from '../game/roll.ts';
import { addPractice, data } from '../state/store.ts';
import { IconBtn } from './bits.tsx';
import { Keyboard } from './Keyboard.tsx';
import { back } from './router.ts';
import { DARK, Staff } from './Staff.tsx';

const HANDS = new Map(Array.from({ length: 88 }, (_, i) => [i + 21, i + 21 < 60 ? 'L' : 'R'] as const));

interface Trace { m: number; a: number; b: number | null }

/** Tocar sin partitura: lo que suena sube desde las teclas y se escribe en el pentagrama. */
export function Free() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [w, setW] = useState(innerWidth);
  const whites = w < 560 ? 14 : w < 1000 ? 22 : 36;
  /** Extremos visibles del teclado */
  const [range, setRange] = useState<[number, number]>(w < 1000 ? [53, 76] : [36, 96]);
  const [log, setLog] = useState<number[]>([]);
  const layout = useMemo(() => { const l = keysFor(...range); return l.whites >= whites ? l : rangeFor([range[0] + 1, range[1] - 1], whites); }, [range, whites]);
  const lay = useRef(layout);
  lay.current = layout;
  const traces = useRef<Trace[]>([]);
  const shift = (by: number) => setRange(() => { const a = Math.max(21, Math.min(108 - (layout.hi - layout.lo), layout.lo + by)); return [a, a + layout.hi - layout.lo]; });
  const names = data.value.settings.names;
  const now = held.value;
  const chord = chordName(now, names);
  const text = chord ?? [...now].sort((a, b) => a - b).map((m) => noteName(m, names)).join(' ');
  const [lastText, setLast] = useState('');
  useEffect(() => { if (text) setLast(text); }, [text]);

  useEffect(() => {
    setExpected(null);
    const close = listen();
    const f = () => setW(innerWidth);
    addEventListener('resize', f);
    let last = 0, active = 0;
    const recent: [number, number][] = [];
    const off = onPlayed((p) => {
      // Cuenta el rato tocado, no el rato con la pantalla abierta.
      if (last) active += Math.min(8, p.time - last);
      last = p.time;
      setLog((l) => [...l.slice(-7), p.midi]);
      recent.push([p.midi, p.time]);
      while (recent.length && p.time - recent[0][1] > 8) recent.shift();
      const l = lay.current;
      if (p.midi >= l.lo && p.midi <= l.hi) return;
      // Fuera de vista: se encuadra lo tocado en los últimos segundos, ensanchando si hace falta.
      const ms = recent.map((r) => r[0]), next = rangeFor(ms, whites);
      setRange([next.lo, next.hi]);
    });
    return () => { close(); off(); removeEventListener('resize', f); addPractice(active); };
  }, [whites]);

  useEffect(() => {
    const el = cv.current!, c = el.getContext('2d')!;
    const list = traces.current;
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const dpr = Math.min(2, devicePixelRatio || 1), W = el.clientWidth, H = el.clientHeight, t = performance.now() / 1000;
      if (el.width !== Math.round(W * dpr) || el.height !== Math.round(H * dpr)) { el.width = Math.round(W * dpr); el.height = Math.round(H * dpr); }
      const cur = held.value;
      for (const m of cur) if (!list.some((x) => x.m === m && x.b === null)) list.push({ m, a: t, b: null });
      for (const x of list) if (x.b === null && !cur.has(x.m)) x.b = t;
      while (list.length && list[0].b !== null && (t - list[0].b) * 110 > H) list.shift();
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, W, H);
      const u = W / layout.whites;
      for (const k of layout.keys) if (k.black) { c.fillStyle = 'rgba(0,0,0,.17)'; c.fillRect(k.x * u, 0, k.w * u, H); }
      for (const x of list) {
        const k = layout.at.get(x.m);
        if (!k) continue;
        const bottom = H - (x.b === null ? 0 : (t - x.b) * 110), h = Math.max(6, ((x.b ?? t) - x.a) * 110);
        const col = HAND[x.m < 60 ? 'L' : 'R'];
        c.globalAlpha = Math.max(0.12, Math.min(1, (bottom / H) * 1.3));
        c.fillStyle = k.black ? col.deep : col.fill;
        c.beginPath(); c.roundRect(k.x * u + 1.5, bottom - h, k.w * u - 3, h, Math.min(7, u * 0.3)); c.fill();
      }
      c.globalAlpha = 1;
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [layout]);

  return (
    <div class="stage free">
      <header class="hud">
        <IconBtn n="close" label="Salir" onClick={() => back()} />
        <div class="hud-t"><b>Tocar libre</b><span>{noteName(layout.lo, names)} a {noteName(layout.hi, names)}</span></div>
        <IconBtn n="back" label="Octava más grave" onClick={() => shift(-12)} />
        <IconBtn n="next" label="Octava más aguda" onClick={() => shift(12)} />
      </header>
      <div class="freeline">{<Staff notes={log} split theme={DARK} height={log.some((m) => m < 60) && log.some((m) => m >= 60) ? 132 : 110} />}</div>
      <div class="fall"><canvas ref={cv} aria-hidden="true" /><p class={now.size ? 'name on' : 'name'} role="status">{lastText || 'Toca algo'}</p></div>
      <Keyboard layout={layout} handOf={HANDS} />
    </div>
  );
}
