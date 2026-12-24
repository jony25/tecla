import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Hand, Lesson, LessonStep } from '../content/types.ts';
import { noteName } from '../content/names.ts';
import { deafen, held, listen, micLevel, micState, onPlayed, open, setExpected, type Played } from '../audio/input.ts';
import { audio, hush, play, wake } from '../audio/piano.ts';
import { handAt } from '../game/hands.ts';
import { rangeFor } from '../game/layout.ts';
import { addPractice, data, recordLesson, recordWorkout, setSettings } from '../state/store.ts';
import { workout } from './workout.ts';
import { Cue, IconBtn, useAnyKey } from './bits.tsx';
import { FIGURES } from './Figures.tsx';
import { Icon, Stars } from './icons.tsx';
import { handsOf, Keyboard, type Mark } from './Keyboard.tsx';
import { canHand } from './hand3d.ts';
import { Practice } from './Practice.tsx';
import { back, go } from './router.ts';
import { allLessons } from './Screens.tsx';
import { Staff } from './Staff.tsx';

/** Dedos con nombre: el profesor no dice «el 2». */
const FINGER = ['', 'el pulgar', 'el índice', 'el corazón', 'el anular', 'el meñique'];

/** Lo que hay que tocar para pasar una explicación; vacío = cualquier tecla. */
const ticket = (s: Extract<LessonStep, { type: 'learn' }>) => s.play ?? ((s.keys?.length ?? 9) <= 3 ? s.keys! : []);

const midisOf = (s: LessonStep): number[] =>
  s.type === 'learn' ? [...(s.keys ?? []), ...(s.staff ?? []), ...(s.play ?? [])]
    : s.type === 'find' ? s.notes : s.type === 'chord' ? s.chords.flatMap((c) => c.notes) : [];

/** Sin mano indicada, se reparte por el Do central. */
const side = (hand: Hand | undefined, m: number): Hand => hand ?? (m < 60 ? 'L' : 'R');

function useWide() {
  const [w, set] = useState(innerWidth);
  useEffect(() => { const f = () => set(innerWidth); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  return w;
}

const isDeaf = () => data.value.settings.input === 'mic' && (micState.value === 'denied' || micState.value === 'unavailable');

export function LessonPlayer({ id }: { id: string }) {
  const ix = allLessons.findIndex((x) => x.lesson.id === id);
  const review = id === 'repaso';
  const { lesson, unit } = useMemo(() => (review ? { lesson: workout(), unit: { title: 'Repaso' } } : allLessons[ix]), [id]);
  const out = () => back({ at: review ? 'home' : 'course' });
  const [i, setI] = useState(0);
  const [end, setEnd] = useState(false);
  const scores = useRef<number[]>([]);
  const stars = useRef<1 | 2 | 3>(1);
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
    stars.current = a >= 0.9 ? 3 : a >= 0.7 ? 2 : 1;
    if (review) recordWorkout(); else recordLesson(id, stars.current);
    setEnd(true);
  };

  if (end) return <Finish stars={review ? stars.current : data.value.lessons[id]?.stars ?? 1} lesson={lesson} after={review ? undefined : allLessons[ix + 1]?.lesson} />;
  const prev = i ? () => setI(i - 1) : undefined;
  if (step.type === 'play') return (
    <Practice key={i} piece={step.piece} title={step.title} intro={step.body} mode={step.mode} hands={step.you ?? 'both'} speed={1} lesson withApp={!!step.you} ok={step.ok} by={step.by}
      onExit={out} onFinish={(r, whole) => { if (whole) last.current = r.accuracy; }} onContinue={(skipped) => next(skipped ? 0.5 : last.current)} />
  );
  return (
    <main class="lesson">
      <header class="top"><IconBtn n="close" label="Salir de la lección" onClick={out} />
        <div class="segs" role="progressbar" aria-valuenow={i + 1} aria-valuemin={1} aria-valuemax={lesson.steps.length} aria-label={`${unit.title}, ${lesson.title}`}>{lesson.steps.map((_, k) => <i key={k} class={k < i ? 'on' : k === i ? 'cur' : ''} />)}</div>
        <Ear />
      </header>
      {step.type === 'learn' ? <Learn key={i} step={step} layout={layout} hello={i ? undefined : lesson.title} onNext={() => next()} onBack={prev} />
        : step.type === 'find' ? <Find key={i} step={step} layout={layout} onNext={next} onBack={prev} />
          : <Chords key={i} step={step} layout={layout} onNext={next} onBack={prev} />}
    </main>
  );
}
const last = { current: 1 };

function Finish({ stars, lesson, after }: { stars: number; lesson: Lesson; after?: Lesson }) {
  const name = data.value.settings.name;
  const review = lesson.id === 'repaso', out = () => back({ at: review ? 'home' : 'course' });
  const on = () => (after ? go({ at: 'lesson', id: after.id }, true) : out());
  useAnyKey(on, 1600);
  return (
    <main class="lesson finish">
      <div class="res">
        <Stars n={stars} size={48} />
        <h1>{review ? 'Repaso hecho' : 'Lección hecha'}{name ? `, ${name}` : ''}</h1>
        <p>{review ? 'Lo que se repasa se queda. Mañana tendrás otro distinto.' : `Ya sabes hacer esto: ${lesson.goal.charAt(0).toLowerCase() + lesson.goal.slice(1).replace(/\.$/, '')}.`}</p>
        {after && <Cue>Toca una tecla y seguimos con «{after.title}»</Cue>}
        <div class="acts">
          {after && isDeaf() && <button type="button" class="btn sun" onClick={on}>Seguir</button>}
          <button type="button" class="btn ghost" onClick={out}>Lo dejo por hoy</button>
        </div>
      </div>
    </main>
  );
}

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
  return isDeaf()
    ? <button type="button" class="ear bad" onClick={() => void open()} title="Sin micrófono. Toca para reintentar."><Icon n="mic" size={18} /></button>
    : <span class="ear" title="Nivel del micrófono"><i ref={el as never} /><Icon n="mic" size={18} /></span>;
}

type P<T extends LessonStep['type']> = { step: Extract<LessonStep, { type: T }>; layout: ReturnType<typeof rangeFor>; onBack?: () => void };

/** Toca una frase con el piano de la app e ilumina sus teclas. El micrófono no se escucha a sí mismo. */
function usePlayback() {
  const [lit, setLit] = useState<ReadonlyMap<number, Hand>>(new Map());
  const [on, setOn] = useState(false);
  const used = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => { stop(); if (used.current) { hush(); deafen(0.4); } }, []);
  const run = (notes: number[], hand: Hand | undefined, gap = 0.5) => {
    stop(); hush(); void wake();
    used.current = true;
    setOn(true);
    deafen(notes.length * gap + 0.55);
    const t = audio().currentTime + 0.05;
    notes.forEach((m, k) => {
      play(m, { when: t + k * gap, dur: gap * 1.1, vel: 0.66 });
      timers.current.push(setTimeout(() => setLit(new Map([[m, side(hand, m)]])), k * gap * 1000 + 50));
    });
    timers.current.push(setTimeout(() => { setLit(new Map()); setOn(false); }, notes.length * gap * 1000 + 250));
  };
  return { lit, on, run };
}

function Learn({ step, layout, hello, onNext, onBack }: P<'learn'> & { hello?: string; onNext: () => void }) {
  const names = data.value.settings.names;
  const need = useMemo(() => ticket(step), [step]);
  const [left, setLeft] = useState(need);
  const [done, setDone] = useState(false);
  const miss = useRef(0), since = useRef(performance.now());
  const { lit, on, run } = usePlayback();
  const want = done ? undefined : left[0];
  const Figure = step.fig && FIGURES[step.fig];

  useEffect(() => { setExpected(want === undefined ? null : [want]); return () => setExpected(null); }, [want]);
  useEffect(() => {
    if (done) return;
    return onPlayed((p) => {
      if (performance.now() - since.current < (left.length < need.length ? 60 : 600) || p.confidence < 0.6) return;
      // En una explicación no se examina a nadie: vale la nota en cualquier octava, y tras varios intentos, cualquiera.
      // Si las pide varias, da igual el orden o que caigan juntas.
      let at = Math.max(left.indexOf(p.midi), left.findIndex((m) => m % 12 === p.midi % 12));
      if (left.length && at < 0) { if (++miss.current < 4) return; at = 0; }
      miss.current = 0;
      since.current = performance.now();
      const rest = left.filter((_, x) => x !== at);
      setLeft(rest);
      if (!rest.length) setDone(true);
    });
  }, [left, done]);

  const marks = new Map<number, Mark>();
  for (const m of new Set([...(step.keys ?? []), ...need])) {
    const f = step.fingers?.[m];
    marks.set(m, { hand: side(step.hand, m), label: step.fingers && !step.staff && !(data.value.settings.showHands && canHand()) ? String(f ?? '') : step.fingers && black(m) && !step.flats ? '' : noteName(m, names, step.flats), now: m === want });
  }
  const f = want === undefined ? undefined : step.fingers?.[want];
  return (
    <>
      <section class="say">{hello && <p class="hello">{hello}</p>}<h1>{step.title}</h1><p>{step.body}</p>
        {Figure && <Figure />}
        {step.staff && <Staff notes={step.staff} hand={step.hand} now={want === undefined ? undefined : Math.max(0, step.staff.indexOf(want))} />}
      </section>
      <Foot done={done} ok={step.ok} wait={step.ok ? 1200 : 350} onNext={onNext} onSkip={onNext} onBack={onBack}
        hear={(step.staff ?? step.keys)?.length ? () => run(step.staff ?? step.keys!, step.hand, 0.42) : undefined}
        cue={on ? 'Escucha' : want === undefined ? 'Cuando quieras, toca una tecla' : f ? `Baja ${FINGER[f]}${black(want) ? ' en la tecla marcada' : `: ${noteName(want, names, step.flats)}`}` : `Toca ${black(want) ? 'la tecla marcada' : noteName(want, names, step.flats)}`} />
      <Keyboard layout={layout} marks={marks} lit={lit} tone={step.hand ?? 'R'} hands={handsOf(step.hand, step.fingers, on ? [...lit.keys()][0] : want)} palm={!step.fig} />
    </>
  );
}
const black = (m: number) => [1, 3, 6, 8, 10].includes(m % 12);

function Find({ step, layout, onNext, onBack }: P<'find'> & { onNext: (score: number) => void }) {
  const names = data.value.settings.names;
  const [k, setK] = useState(0);
  const [miss, setMiss] = useState(0);
  const [bad, setBad] = useState<number | null>(null);
  const [say, setSay] = useState('');
  const { lit, on, run } = usePlayback();
  const clean = useRef(0), dirty = useRef(false), at = useRef(performance.now() + 150);
  const want = step.notes[k], done = k >= step.notes.length;
  const hand = side(step.hand, want ?? step.notes[0]);
  const byFinger = step.by === 'finger';
  const call = (m: number) => (byFinger ? String(step.fingers?.[m] ?? '') : noteName(m, names, step.flats));

  useEffect(() => { if (step.listen) { const t = setTimeout(() => run(step.notes, step.hand), 500); return () => clearTimeout(t); } }, []);
  useEffect(() => { setExpected(done || on ? null : [want]); return () => setExpected(null); }, [want, done, on]);
  useEffect(() => {
    if (done || on) return;
    return onPlayed((p: Played) => {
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
      const way = p.midi > want ? 'a la izquierda' : 'a la derecha';
      setSay(p.midi % 12 === want % 12 ? `Es la nota, en otra octava. Prueba más ${way}.`
        : miss >= 2 ? 'Sin prisa. Mira la tecla iluminada y baja solo ese dedo.'
          : byFinger ? `Casi. La tuya está más ${way}.`
            : `Eso es ${noteName(p.midi, names, step.flats)}. ${step.show === 'staff' ? `La que buscas está más ${way}.` : `Busca ${noteName(want, names, step.flats)}, más ${way}.`}`);
    });
  }, [want, done, on, miss]);

  const marks = new Map<number, Mark>();
  if (!done && !on && (step.show === 'keys' || miss >= 2)) marks.set(want, { hand, label: call(want), now: true });
  const f = step.fingers?.[want];
  // La mano acompaña a la frase: si el pulgar pasa por debajo o cambia de sitio, se mueve con él.
  const line = useMemo(() => step.notes.map((p, t) => ({ p, t, d: 1, h: side(step.hand, p), f: step.fingers?.[p] })), [step]);
  const at0 = on ? Math.max(0, step.notes.indexOf([...lit.keys()][0])) : Math.min(k, step.notes.length - 1);
  const hands = useMemo(() => (['L', 'R'] as const).flatMap((h) => { const x = handAt(line, h, at0); return Object.keys(x).length ? [{ side: h, fingers: x }] : []; }), [line, at0]);
  return (
    <>
      <section class="say"><h1>{step.title}</h1><p>{step.body}</p>
        <div class="ask">
          {step.show === 'staff' ? <Staff notes={step.notes} hand={step.hand} now={done ? undefined : k} done={step.notes.map((_, x) => x).filter((x) => x < k)} height={150} />
            : <ol class={`trail h${hand}`}>{step.notes.map((n, x) => <li key={x} class={x < k ? 'on' : x === k ? 'cur' : ''}>{call(n)}</li>)}</ol>}
        </div>
      </section>
      <Foot done={done} ok={step.ok} onNext={() => onNext(clean.current / step.notes.length)} onSkip={() => onNext(0.5)} onBack={onBack}
        hear={step.listen ? () => run(step.notes, step.hand) : undefined}
        cue={on ? 'Escucha' : say || (k === 0 ? (step.listen ? 'Ahora tú' : step.show === 'staff' ? 'Toca la nota señalada' : f ? `Empieza con ${FINGER[f]}` : `Toca ${call(want)}`) : '')} />
      <Keyboard layout={layout} marks={marks} lit={lit} wrong={new Set(bad === null ? [] : [bad])} tone={hand} labels={step.show === 'keys' ? undefined : 'none'} palm
        hands={hands.map((h) => ({ ...h, active: on ? [...lit.keys()] : step.show === 'keys' || miss >= 2 ? [want] : [] }))} />
    </>
  );
}

function Chords({ step, layout, onNext, onBack }: P<'chord'> & { onNext: (score: number) => void }) {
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
        // Por el micrófono, la octava de una nota grave que sí suena queda tapada: se da por buena.
        if (p.source === 'mic') for (const m of chord.notes) if (chord.notes.some((q) => n.has(q) && [12, 19, 24].includes(m - q))) n.set(m, p.time);
        if (chord.notes.every((m) => n.has(m))) setTimeout(() => setK((x) => (x === k ? x + 1 : x)), 260);
        return n;
      });
    });
  }, [k, done]);
  const marks = new Map<number, Mark>();
  if (!done) for (const m of chord.notes) if (!got.has(m)) marks.set(m, { hand: side(step.hand, m), label: noteName(m, names, step.flats), now: true });
  return (
    <>
      <section class="say"><h1>{step.title}</h1><p>{step.body}</p>
        <div class="ask"><ol class={`trail big h${hand}`}>{step.chords.map((c, x) => <li key={x} class={x < k ? 'on' : x === k ? 'cur' : ''}>{c.name}</li>)}</ol></div>
      </section>
      <Foot done={done} ok={step.ok} onNext={() => onNext(Math.max(0.5, 1 - tries.current * 0.08))} onSkip={() => onNext(0.5)} onBack={onBack}
        cue={got.size ? 'Falta alguna. Todas a la vez.' : 'Baja las teclas marcadas a la vez'} />
      <Keyboard layout={layout} marks={marks} wrong={new Set(bad === null ? [] : [bad])} tone={hand} hands={done ? undefined : handsOf(step.hand, chord.fingers)?.map((h) => ({ ...h, active: chord.notes }))} palm />
    </>
  );
}

/** Pie de cada paso. No hay botón de siguiente: al conseguirlo, el profesor lo dice y la clase sigue sola. */
function Foot({ done, ok, cue, wait = 1300, onNext, onSkip, onBack, hear }: {
  done: boolean; ok?: string; cue?: string; wait?: number; onNext: () => void; onSkip: () => void; onBack?: () => void; hear?: () => void;
}) {
  const go = useRef(onNext);
  go.current = onNext;
  useEffect(() => { if (!done) return; const t = setTimeout(() => go.current(), wait); return () => clearTimeout(t); }, [done]);
  const deaf = isDeaf();
  return (
    <footer class="nav">
      {done ? <p class="cue ok" role="status"><Icon n="check" size={22} /><span>{ok ?? 'Eso es.'}</span></p> : <Cue>{cue}</Cue>}
      <div class="more">
        {onBack && <button type="button" class="link" onClick={onBack}>Atrás</button>}
        {hear && <button type="button" class="link" onClick={hear}><Icon n="sound" size={18} />Escuchar</button>}
        {deaf && !done && <button type="button" class="link" onClick={() => setSettings({ input: 'touch' })}>Tocar aquí abajo</button>}
        {!done && <button type="button" class="link skip" onClick={onSkip}>Saltar</button>}
      </div>
    </footer>
  );
}
export type { Lesson };
