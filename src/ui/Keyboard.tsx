import { useEffect, useMemo, useRef } from 'preact/hooks';
import type { Hand } from '../content/types.ts';
import { noteName } from '../content/names.ts';
import { held, press, release } from '../audio/input.ts';
import type { KeyLayout } from '../game/layout.ts';
import { data } from '../state/store.ts';

export interface Mark { hand: Hand; label?: string }

/** Teclado real en DOM: táctil multitoque, con glissando, y pistas de color por mano. */
export function Keyboard({ layout, marks, wrong, labels, tone = 'R', lit, handOf }: {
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

  const geometry = useMemo(() => layout.keys.map((k) => ({ k, style: { left: `${(k.x / layout.whites) * 100}%`, width: `calc(${(k.w / layout.whites) * 100}% + ${k.black ? 0 : 0.6}px)` } })), [layout]);

  return (
    <div class="kb" style={{ '--wh': layout.whites }} ref={el} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
      onContextMenu={(e) => e.preventDefault()} role="group" aria-label="Teclado de piano">
      {geometry.map(({ k, style }) => {
        const mark = marks?.get(k.midi);
        const auto = lit?.get(k.midi);
        const on = down.has(k.midi);
        const cls = ['key', k.black ? 'black' : 'white', on || auto ? 'down' : '', on || auto ? `h${mark?.hand ?? auto ?? handOf?.get(k.midi) ?? tone}` : '', mark ? `mark m${mark.hand}` : '', wrong?.has(k.midi) ? 'wrong' : ''].join(' ');
        const isDo = k.midi % 12 === 0;
        return (
          <div key={k.midi} class={cls} style={style} data-midi={k.midi}>
            {mark ? <i class="hint">{mark.label}</i>
              : !k.black && (show === 'all' || (show === 'do' && isDo)) ? <i class={isDo ? 'nm do' : 'nm'}>{noteName(k.midi, s.names)}{isDo && show === 'do' && s.names === 'cifrado' ? k.midi / 12 - 1 : ''}</i> : null}
          </div>
        );
      })}
    </div>
  );
}
