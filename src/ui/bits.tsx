import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { onPlayed } from '../audio/input.ts';
import { Icon, type IconName } from './icons.tsx';

export function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div class="seg" role="radiogroup" aria-label={label}>
      {options.map(([v, t]) => <button key={v} type="button" role="radio" aria-checked={v === value} onClick={() => onChange(v)}>{t}</button>)}
    </div>
  );
}

export const Row = ({ label, hint, children }: { label: string; hint?: string; children: ComponentChildren }) => (
  <div class="row"><div class="row-t"><b>{label}</b>{hint && <span>{hint}</span>}</div>{children}</div>
);

export const Switch = ({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) => (
  <button type="button" class="switch" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}><i /></button>
);

export function Stepper({ value, min, max, onChange, label, format }: { value: number; min: number; max: number; onChange: (v: number) => void; label: string; format?: (v: number) => string }) {
  return (
    <div class="stepper" role="group" aria-label={label}>
      <button type="button" disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`${label}: menos`}><Icon n="minus" size={18} /></button>
      <output>{format ? format(value) : value}</output>
      <button type="button" disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`${label}: más`}><Icon n="plus" size={18} /></button>
    </div>
  );
}

export function Range({ value, min, max, step, onChange, label }: { value: number; min: number; max: number; step: number; onChange: (v: number) => void; label: string }) {
  const p = ((value - min) / (max - min)) * 100;
  return <input type="range" aria-label={label} min={min} max={max} step={step} value={value} style={{ '--p': `${p}%` }} onInput={(e) => onChange(Number(e.currentTarget.value))} />;
}

/** Hoja inferior. Se cierra con el fondo, con Escape o con el botón. */
export function Sheet({ title, onClose, children, dark }: { title: string; onClose: () => void; children: ComponentChildren; dark?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current!; if (!d.open) d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} class={dark ? 'sheet dark' : 'sheet'} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div class="sheet-in">
        <header><h2>{title}</h2><IconBtn n="close" label="Cerrar" onClick={onClose} /></header>
        {children}
      </div>
    </dialog>
  );
}

export const IconBtn = ({ n, label, onClick, cls = '' }: { n: IconName; label: string; onClick: () => void; cls?: string }) => (
  <button type="button" class={`ib ${cls}`} aria-label={label} title={label} onClick={onClick}><Icon n={n} /></button>
);

/** La indicación que mueve la clase: una teclita que baja y qué hay que tocar. */
export function Cue({ children }: { children: ComponentChildren }) {
  return <p class="cue" role="status"><i aria-hidden="true" /><span>{children}</span></p>;
}

/** Cualquier tecla del piano vale como «sigue». Un margen evita que cuente la nota con la que acabaste. */
export function useAnyKey(f: () => void, after = 700, on = true) {
  const g = useRef(f);
  g.current = f;
  useEffect(() => {
    if (!on) return;
    const t = performance.now();
    let gone = false;
    return onPlayed((p) => { if (!gone && performance.now() - t > after && p.confidence >= 0.6) { gone = true; g.current(); } });
  }, [on]);
}
