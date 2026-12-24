import { useEffect, useMemo, useRef } from 'preact/hooks';
import type { Hand } from '../content/types.ts';
import { noteName } from '../content/names.ts';
import { held, press, release } from '../audio/input.ts';
import type { KeyLayout } from '../game/layout.ts';
import { data } from '../state/store.ts';
import { HandOver } from './HandOver.tsx';
import { canHand } from './hand3d.ts';

export interface Mark { hand: Hand; label?: string; /** La que toca ahora: late */ now?: boolean }

export interface HandOn { side: Hand; fingers: Record<number, number>; active?: number | number[] | null }

/** Manos que se dibujan sobre el teclado. Sin mano indicada, los dedos se reparten por el Do central. `only`: solo esas teclas. */
export function handsOf(hand: Hand | undefined, fingers: Record<number, number> | undefined, active?: number, only?: number[]): HandOn[] | undefined {
  if (!fingers) return undefined;
  const all = Object.entries(fingers).map(([m, f]) => [Number(m), f] as const).filter(([m]) => !only || only.includes(m));
  return (['L', 'R'] as const).flatMap((side) => {
    // Un dedo que toca varias teclas viaja: se dibuja solo donde toca ahora.
    const mine = all.filter(([m]) => (hand ?? (m < 60 ? 'L' : 'R')) === side)
      .filter(([m, f], i, a) => { const same = a.filter((x) => x[1] === f); return same.length < 2 || (same.some((x) => x[0] === active) ? m === active : a.findIndex((x) => x[1] === f) === i); });
    return mine.length ? [{ side, fingers: Object.fromEntries(mine), active: mine.some(([m]) => m === active) ? active : null }] : [];
  });
}

/** Teclado real en DOM: táctil multitoque, con glissando, y pistas de color por mano. */
export function Keyboard({ layout, marks, wrong, labels, tone = 'R', lit, handOf, hands, calm, palm }: {
  layout: KeyLayout;
  marks?: ReadonlyMap<number, Mark>;
  wrong?: ReadonlySet<number>;
  labels?: 'all' | 'do' | 'none';
  /** Mano con cuyo color se pintan las teclas sin pista */
  tone?: Hand;
  /** Teclas que toca la app */
  lit?: ReadonlyMap<number, Hand>;
  /** Mano que toca cada tecla en la pieza */
  handOf?: ReadonlyMap<number, Hand>;
  /** Manos dibujadas sobre las teclas */
  hands?: HandOn[];
  /** La mano no hace el gesto de ejemplo */
  calm?: boolean;
  /** Deja sitio debajo de las teclas para el dorso, aunque ahora no haya mano */
  palm?: boolean;
}) {
  const el = useRef<HTMLDivElement>(null);
  const fingers = useRef(new Map<number, number>());
  const down = held.value;
  const s = data.value.settings;
  const show = labels ?? s.keyLabels;

  const hit = (e: PointerEvent): number | null => {
    const r = el.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * layout.whites, y = (e.clientY - r.top) / r.height;
    if (x < 0 || x >= layout.whites || y < -0.05 || y > 1.05) return null;
    if (y < 0.63) { const b = layout.keys.find((k) => k.black && x >= k.x && x <= k.x + k.w); if (b) return b.midi; }
    return layout.keys.find((k) => !k.black && x >= k.x && x < k.x + 1)?.midi ?? null;
  };
  const start = (e: PointerEvent) => {
    e.preventDefault();
    const m = hit(e);
    if (m === null) return;
    el.current!.setPointerCapture(e.pointerId);
    fingers.current.set(e.pointerId, m);
    press(m);
  };
  const move = (e: PointerEvent) => {
    const old = fingers.current.get(e.pointerId);
    if (old === undefined) return;
    const m = hit(e);
    if (m === null || m === old) return;
    release(old);
    fingers.current.set(e.pointerId, m);
    press(m);
  };
  const end = (e: PointerEvent) => {
    const m = fingers.current.get(e.pointerId);
    if (m === undefined) return;
    fingers.current.delete(e.pointerId);
    release(m);
  };

  // Si la pantalla cambia con el dedo puesto, la tecla se suelta.
  useEffect(() => () => { for (const m of fingers.current.values()) release(m); fingers.current.clear(); }, []);

  const show3d = s.showHands && canHand(), real = show3d && !!hands?.length;
  /** El número ya se lee en la punta del dedo: no se repite en la tecla. */
  const onFinger = (m: number, label?: string) => real && hands!.some((h) => h.fingers[m] && String(h.fingers[m]) === label);

  const geometry = useMemo(() => layout.keys.map((k) => ({ k, style: { left: `${(k.x / layout.whites) * 100}%`, width: `calc(${(k.w / layout.whites) * 100}% + ${k.black ? 0 : 0.6}px)` } })), [layout]);

  return (
    <div class={show3d && (real || palm) ? 'kb palm' : 'kb'} style={{ '--wh': layout.whites }} ref={el} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
      onContextMenu={(e) => e.preventDefault()} role="group" aria-label="Teclado de piano">
      {geometry.map(({ k, style }) => {
        const mark = marks?.get(k.midi);
        const auto = lit?.get(k.midi);
        const on = down.has(k.midi);
        const cls = ['key', k.black ? 'black' : 'white', on || auto ? 'down' : '', on || auto ? `h${mark?.hand ?? auto ?? handOf?.get(k.midi) ?? tone}` : '', mark ? `mark m${mark.hand}${mark.now ? ' now' : ''}` : '', wrong?.has(k.midi) ? 'wrong' : ''].join(' ');
        const isDo = k.midi % 12 === 0;
        return (
          <div key={k.midi} class={cls} style={style} data-midi={k.midi}>
            {mark ? <i class="hint">{onFinger(k.midi, mark.label) ? '' : mark.label}</i>
              : !k.black && (show === 'all' || (show === 'do' && isDo)) ? <i class={isDo ? 'nm do' : 'nm'}>{noteName(k.midi, s.names)}{isDo && show === 'do' && s.names === 'cifrado' ? k.midi / 12 - 1 : ''}</i> : null}
          </div>
        );
      })}
      {real && [...(marks ?? [])].map(([m, x]) => { const k = layout.at.get(m); return k && x.label && !onFinger(m, x.label) ? <span key={m} class={`flag f${x.hand}${x.now ? ' now' : ''}`} style={{ left: `${((k.x + k.w / 2) / layout.whites) * 100}%` }}>{x.label}</span> : null; })}
      {real && hands!.map((h) => <HandOver key={h.side} layout={layout} side={h.side} fingers={h.fingers} active={h.active} calm={calm} />)}
    </div>
  );
}
