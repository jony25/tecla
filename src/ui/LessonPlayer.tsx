import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Hand, Lesson, LessonStep } from '../content/types.ts';
import { noteName } from '../content/names.ts';
import { deafen, held, listen, micLevel, micState, onPlayed, open, setExpected } from '../audio/input.ts';
import { audio, hush, play, wake } from '../audio/piano.ts';
import { rangeFor } from '../game/layout.ts';
import { addPractice, data, recordLesson, setSettings } from '../state/store.ts';
import { IconBtn } from './bits.tsx';
import { figureFor } from './Figures.tsx';
import { Icon, Stars } from './icons.tsx';
import { Keyboard, type Mark } from './Keyboard.tsx';
import { Practice } from './Practice.tsx';
import { back, go } from './router.ts';
import { allLessons } from './Screens.tsx';
import { Staff } from './Staff.tsx';

const midisOf = (s: LessonStep): number[] =>
  s.type === 'learn' ? [...(s.keys ?? []), ...(s.staff ?? []), ...Object.keys(s.fingers ?? {}).map(Number)]
    : s.type === 'find' ? s.notes : s.type === 'chord' ? s.chords.flatMap((c) => c.notes) : [];

/** Sin mano indicada, se reparte por el Do central. */
const side = (hand: Hand | undefined, m: number): Hand => hand ?? (m < 60 ? 'L' : 'R');

function useWide() {
  const [w, set] = useState(innerWidth);
  useEffect(() => { const f = () => set(innerWidth); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  return w;
}

export function LessonPlayer({ id }: { id: string }) {
  const ix = allLessons.findIndex((x) => x.lesson.id === id);
  const { lesson, unit } = allLessons[ix];
  const [i, setI] = useState(0);
  const [end, setEnd] = useState(false);
  const scores = useRef<number[]>([]);
  const t0 = useRef(performance.now());
  const w = useWide();
  const step = lesson.steps[i];

  const layout = useMemo(() => {
    const all = lesson.steps.flatMap(midisOf), mine = midisOf(step), min = w < 560 ? 10 : w < 1000 ? 17 : 22;
    const full = rangeFor(all.length ? all : [60, 67], min);
    return full.whites <= Math.max(min, 15) || !mine.length ? full : rangeFor(mine, min);
  }, [lesson, i, w]);

  useEffect(() => { void wake(); return listen(); }, []);
  // El tiempo de los ejercicios con notas que caen lo suma la propia práctica.
  useEffect(() => { t0.current = performance.now(); return () => { if (step.type !== 'play') addPractice(Math.min(180, (performance.now() - t0.current) / 1000)); }; }, [i]);

  const next = (score?: number) => {
    if (score !== undefined) scores.current.push(score);
    if (i < lesson.steps.length - 1) { setI(i + 1); return; }
    const a = scores.current.length ? scores.current.reduce((x, y) => x + y, 0) / scores.current.length : 1;
    recordLesson(id, a >= 0.9 ? 3 : a >= 0.7 ? 2 : 1);
    setEnd(true);
  };

  if (end) {
    const after = allLessons[ix + 1];
    return (
      <main class="lesson finish">
        <div class="res">
          <Stars n={data.value.lessons[id]?.stars ?? 1} size={48} />
          <h1>Lección terminada</h1>
          <p>Ya sabes hacer esto: {lesson.goal.charAt(0).toLowerCase() + lesson.goal.slice(1).replace(/\.$/, '')}.</p>
          <div class="acts">
            {after && <button type="button" class="btn sun" onClick={() => go({ at: 'lesson', id: after.lesson.id }, true)}>Siguiente: {after.lesson.title}</button>}
            <button type="button" class="btn ghost" onClick={() => back({ at: 'course' })}>Volver al curso</button>
          </div>
        </div>
      </main>
    );
  }
  if (step.type === 'play') return (
    <Practice key={i} piece={step.piece} title={step.title} intro={step.body} mode={step.mode} hands="both" speed={1} lesson
      onExit={() => back({ at: 'course' })} onFinish={(r) => { last.current = r.accuracy; }} onContinue={() => next(last.current)} />
  );
  return (
    <main class="lesson">
      <header class="top"><IconBtn n="close" label="Salir de la lección" onClick={() => back({ at: 'course' })} />
        <div class="segs" role="progressbar" aria-valuenow={i + 1} aria-valuemin={1} aria-valuemax={lesson.steps.length} aria-label={`${unit.title}, ${lesson.title}`}>{lesson.steps.map((_, k) => <i key={k} class={k < i ? 'on' : k === i ? 'cur' : ''} />)}</div>
        <Ear />
      </header>
      {step.type === 'learn' ? <Learn key={i} step={step} layout={layout} fig={figureFor(id, i)} onNext={() => next()} onBack={i ? () => setI(i - 1) : undefined} />
        : step.type === 'find' ? <Find key={i} step={step} layout={layout} onNext={next} />
          : <Chords key={i} step={step} layout={layout} onNext={next} />}
    </main>
  );
}
const last = { current: 1 };

function Ear() {
  const el = useRef<HTMLElement>(null);
  const on = data.value.settings.input === 'mic';
  useEffect(() => {
    if (!on) return;
    let r = 0;
    const f = () => { r = requestAnimationFrame(f); if (el.current) el.current.style.transform = `scaleY(${Math.min(1, micLevel() * 1.4)})`; };
    r = requestAnimationFrame(f);
    return () => cancelAnimationFrame(r);
  }, [on]);
  if (!on) return <span class="ear off" />;
  const bad = micState.value === 'denied' || micState.value === 'unavailable';
  return bad
    ? <button type="button" class="ear bad" onClick={() => void open()} title="Sin micrófono. Toca para reintentar."><Icon n="mic" size={18} /></button>
    : <span class="ear" title="Nivel del micrófono"><i ref={el as never} /><Icon n="mic" size={18} /></span>;
}

type P<T extends LessonStep['type']> = { step: Extract<LessonStep, { type: T }>; layout: ReturnType<typeof rangeFor> };

function Learn({ step, layout, fig: Figure, onNext, onBack }: P<'learn'> & { fig: ReturnType<typeof figureFor>; onNext: () => void; onBack?: () => void }) {
  const names = data.value.settings.names;
  const hand: Hand = step.hand ?? 'R';
  const marks = useMemo(() => {
    const m = new Map<number, Mark>();
    for (const k of step.keys ?? []) m.set(k, { hand: side(step.hand, k), label: noteName(k, names) });
    for (const [k, f] of Object.entries(step.fingers ?? {})) m.set(Number(k), { hand: side(step.hand, Number(k)), label: String(f) });
    return m;
  }, [step, names]);
  useEffect(() => () => { hush(); deafen(0.4); }, []);
  const demo = () => [...(step.staff ?? step.keys ?? [])].forEach((m, k) => play(m, { when: 0, dur: 0.7, vel: 0.65, ...(k ? { when: soon(k * 0.42) } : {}) }));
  return (
    <>
      <section class="say"><h1>{step.title}</h1><p>{step.body}</p>
        {Figure && <Figure />}
        {step.staff && <Staff notes={step.staff} hand={step.hand} />}
      </section>
      <footer class="nav">{!!(step.staff ?? step.keys)?.length && <button type="button" class="link" onClick={demo}><Icon n="sound" size={20} />Escuchar</button>}{onBack && <button type="button" class="btn" onClick={onBack}>Atrás</button>}<button type="button" class="btn pri" onClick={onNext}>Siguiente</button></footer>
      <Keyboard layout={layout} marks={marks} tone={hand} />
    </>
  );
}
const soon = (s: number) => audio().currentTime + s;

function Find({ step, layout, onNext }: P<'find'> & { onNext: (score: number) => void }) {
  const names = data.value.settings.names;
  const [k, setK] = useState(0);
  const [miss, setMiss] = useState(0);
  const [bad, setBad] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const clean = useRef(0), dirty = useRef(false), at = useRef(0);
  const want = step.notes[k], done = k >= step.notes.length;
  const hand = side(step.hand, want ?? step.notes[0]);

  useEffect(() => { setExpected(done ? null : [want]); return () => setExpected(null); }, [want, done]);
  useEffect(() => {
    if (done) return;
    return onPlayed((p) => {
      if (performance.now() - at.current < 180) return;
      if (p.midi === want) {
        at.current = performance.now();
        if (!dirty.current) clean.current++;
        dirty.current = false;
        setMiss(0); setSay(''); setBad(null); setK((x) => x + 1);
        return;
      }
      if (p.source === 'mic' && p.confidence < 0.6) return;
      dirty.current = true;
      setMiss((x) => x + 1);
      setBad(p.midi);
      setTimeout(() => setBad((b) => (b === p.midi ? null : b)), 500);
      const hidden = step.show === 'staff';
      setSay(p.midi % 12 === want % 12 ? `Es la nota, en otra octava. Prueba más ${p.midi > want ? 'a la izquierda' : 'a la derecha'}.`
        : `Eso es ${noteName(p.midi, names)}. ${hidden ? `La que buscas está más ${p.midi > want ? 'a la izquierda' : 'a la derecha'}.` : `Busca ${noteName(want, names)}.`}`);
    });
  }, [want, done]);

  const marks = new Map<number, Mark>();
  if (!done && (step.show === 'keys' || miss >= 2)) marks.set(want, { hand: side(step.hand, want), label: noteName(want, names) });
  return (
    <>
      <section class="say"><h1>{step.title}</h1><p>{step.body}</p>
        <div class="ask">
          {step.show === 'staff' ? <Staff notes={step.notes} hand={step.hand} now={k} done={step.notes.map((_, x) => x).filter((x) => x < k)} height={150} />
            : <ol class={`trail h${hand}`}>{step.notes.map((n, x) => <li key={x} class={x < k ? 'on' : x === k ? 'cur' : ''}>{noteName(n, names)}</li>)}</ol>}
          <p class="tip" role="status">{done ? 'Hecho.' : say || (k === 0 && step.show !== 'staff' ? `Toca ${noteName(want, names)}` : '')}</p>
        </div>
      </section>
      <Foot done={done} onNext={() => onNext(clean.current / step.notes.length)} onSkip={() => onNext(0.5)} />
      <Keyboard layout={layout} marks={marks} wrong={new Set(bad === null ? [] : [bad])} tone={hand} labels={step.show === 'keys' ? undefined : 'none'} />
    </>
  );
}

function Chords({ step, layout, onNext }: P<'chord'> & { onNext: (score: number) => void }) {
  const names = data.value.settings.names;
  const [k, setK] = useState(0);
  const [got, setGot] = useState<Map<number, number>>(new Map());
  const [bad, setBad] = useState<number | null>(null);
  const tries = useRef(0);
  const chord = step.chords[k], done = k >= step.chords.length;
  const hand = side(step.hand, Math.min(...(chord ?? step.chords[0]).notes));
  useEffect(() => { setExpected(done ? null : chord.notes); setGot(new Map()); return () => setExpected(null); }, [k]);
  useEffect(() => {
    if (done) return;
    return onPlayed((p) => {
      if (!chord.notes.includes(p.midi)) {
        if (p.confidence < 0.6) return;
        tries.current++; setBad(p.midi); setTimeout(() => setBad(null), 400);
        return;
      }
      setGot((g) => {
        // Cuentan juntas las notas atacadas en el mismo gesto (o que siguen pulsadas).
        const n = new Map([...g].filter(([m, t]) => p.time - t < 1.2 || held.value.has(m)));
        n.set(p.midi, p.time);
        if (chord.notes.every((m) => n.has(m))) setTimeout(() => setK((x) => (x === k ? x + 1 : x)), 260);
        return n;
      });
    });
  }, [k, done]);
  const marks = new Map<number, Mark>();
  if (!done) for (const m of chord.notes) if (!got.has(m)) marks.set(m, { hand: side(step.hand, m), label: noteName(m, names) });
  return (
    <>
      <section class="say"><h1>{step.title}</h1><p>{step.body}</p>
        <div class="ask">
          <ol class={`trail big h${hand}`}>{step.chords.map((c, x) => <li key={x} class={x < k ? 'on' : x === k ? 'cur' : ''}>{c.name}</li>)}</ol>
          <p class="tip" role="status">{done ? 'Hecho.' : 'Pulsa las teclas marcadas a la vez.'}</p>
        </div>
      </section>
      <Foot done={done} onNext={() => onNext(Math.max(0.5, 1 - tries.current * 0.08))} onSkip={() => onNext(0.5)} />
      <Keyboard layout={layout} marks={marks} wrong={new Set(bad === null ? [] : [bad])} tone={hand} />
    </>
  );
}

function Foot({ done, onNext, onSkip }: { done: boolean; onNext: () => void; onSkip: () => void }) {
  const deaf = data.value.settings.input === 'mic' && (micState.value === 'denied' || micState.value === 'unavailable');
  useEffect(() => { if (!done) return; const t = setTimeout(onNext, 900); return () => clearTimeout(t); }, [done]);
  return (
    <footer class="nav">
      {deaf && !done && <button type="button" class="link" onClick={() => setSettings({ input: 'touch' })}>Sin micrófono: tocar en pantalla</button>}
      {done ? <button type="button" class="btn pri" onClick={onNext}>Siguiente</button> : <button type="button" class="btn quiet" onClick={onSkip}>Saltar</button>}
    </footer>
  );
}
export type { Lesson };
