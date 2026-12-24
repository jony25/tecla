import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Hand, Piece } from '../content/types.ts';
import { held, listen, micLevel, micState, midiDevices, onPlayed, open, setExpected } from '../audio/input.ts';
import { audio, click, hush, pianoReady, play, wake } from '../audio/piano.ts';
import { clock } from '../game/clock.ts';
import { rangeFor } from '../game/layout.ts';
import { Roll } from '../game/roll.ts';
import { drawScore, engrave, loadMusicFont } from '../game/score.ts';
import { Session, type Hands, type Mode, type Result, type SNote } from '../game/session.ts';
import { spelledName } from '../game/spell.ts';
import { addPractice, data, setSettings } from '../state/store.ts';
import { Cue, IconBtn, Range, Row, Seg, Sheet, Stepper, Switch, useAnyKey } from './bits.tsx';
import { Icon, Stars } from './icons.tsx';
import { handAt } from '../game/hands.ts';
import { Keyboard, type HandOn, type Mark } from './Keyboard.tsx';
import { DARK } from './Staff.tsx';

interface Setup { mode: Mode; hands: Hands; speed: number; fromBar: number; toBar: number; loop: boolean }

/** Retardo de salida (alto con auriculares Bluetooth), s */
const latency = () => Math.min(0.4, audio().outputLatency || 0);
const focus = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

const median = (a: number[]) => [...a].sort((x, y) => x - y)[a.length >> 1];

const headline = (r: Result) =>
  r.accuracy >= 0.95 ? 'La tienes' : r.accuracy >= 0.8 ? 'Muy cerca' : r.accuracy >= 0.55 ? 'Va tomando forma' : 'Con calma, por partes';

/** Tramo de hasta 4 compases donde más se falla. */
function weakSpot(r: Result): [number, number] | null {
  if (r.bars.length < 3) return null;
  let best: [number, number] | null = null, worst = 0.88;
  const size = Math.min(4, Math.ceil(r.bars.length / 2));
  for (let i = 0; i + size <= r.bars.length; i++) {
    const w = r.bars.slice(i, i + size);
    const tot = w.reduce((a, b) => a + b.total, 0), ok = w.reduce((a, b) => a + b.ok, 0);
    if (tot && ok / tot < worst) { worst = ok / tot; best = [w[0].bar, w[size - 1].bar]; }
  }
  return best;
}

/** En una clase el resultado se comenta y se sigue: solo, al cabo de unos segundos, o en cuanto tocas una tecla. */
function LessonResult({ result, ok, fix, onFix, onAgain, onContinue }: { result: Result; ok?: string; fix: string | null; onFix: () => void; onAgain: () => void; onContinue: () => void }) {
  const name = data.value.settings.name, all = result.accuracy >= 0.95;
  const go = useRef(() => {});
  go.current = fix ? onFix : onContinue;
  const [held, hold] = useState(false);
  useAnyKey(() => go.current(), 1300);
  useEffect(() => { if (held) return; const t = setTimeout(() => go.current(), fix ? 5200 : 4200); return () => clearTimeout(t); }, [held]);
  return (
    <div class="res brief" onPointerDown={() => hold(true)}>
      {!fix && <Stars n={result.stars} size={44} />}
      <h1>{fix ? `Vamos con calma${name ? `, ${name}` : ''}` : all && ok ? ok.replace(/\.$/, '') : headline(result)}</h1>
      <p>{fix ?? (all ? 'Todas a la primera.' : result.hits === result.total ? `Has tocado todas, y ${result.wrong === 1 ? 'se ha colado una de más' : `se han colado ${result.wrong} de más`}.` : `${result.hits} de ${result.total} notas a la primera.${ok && result.accuracy >= 0.8 ? ` ${ok}` : ''}`)}</p>
      <Cue>{fix ? 'Toca una tecla y lo repasamos' : 'Toca una tecla y seguimos'}</Cue>
      {!held && <div class="fuse" style={{ '--s': fix ? '5.2s' : '4.2s' }} aria-hidden="true"><i /></div>}
      <div class="acts">
        {held && <button type="button" class="btn pri" onClick={() => go.current()}>{fix ? 'Repasar' : 'Seguir'}</button>}
        {fix ? <button type="button" class="btn" onClick={onContinue}>Seguir sin repasar</button> : <button type="button" class="btn" onClick={onAgain}>Repetir</button>}
      </div>
    </div>
  );
}

export function Practice({ piece, title, intro, mode, hands, speed, lesson, ok, by, withApp, fromBar = 1, toBar, onExit, onFinish, onContinue }: {
  piece: Piece; title: string; intro?: string; mode: Mode; hands: Hands; speed: number;
  /** Dentro de una lección: sin ajustes de modo y con botón de continuar */
  lesson?: boolean;
  /** Lo que dice el profesor si sale bien */
  ok?: string;
  /** La app toca la otra mano */
  withApp?: boolean;
  /** Tramo, en compases */
  fromBar?: number;
  toBar?: number;
  /** En las notas se escribe el dedo */
  by?: 'finger';
  onExit: () => void;
  onFinish?: (r: Result, whole: boolean) => void;
  onContinue?: (skipped?: boolean) => void;
}) {
  const s = data.value.settings;
  const barLen = (piece.meter[0] * 4) / piece.meter[1];
  const bars = Math.max(1, Math.ceil((piece.length - piece.pickup - 0.05) / barLen));
  const two = useMemo(() => new Set(piece.notes.map((n) => n.h)).size === 2, [piece]);
  const [setup, setSetup] = useState<Setup>({ mode, hands: two ? hands : 'both', speed, fromBar, toBar: toBar ?? bars, loop: false });
  const [run, setRun] = useState(0);
  const [state, setState] = useState<'ready' | 'run' | 'pause' | 'done'>(intro ? 'ready' : 'run');
  const [result, setResult] = useState<Result | null>(null);
  const [sheet, setSheet] = useState(false);
  const [marks, setMarks] = useState<ReadonlyMap<number, Mark>>(new Map());
  /** Pulso al que mira la mano dibujada */
  const [handT, setHandT] = useState(-1);
  const [lit, setLit] = useState<ReadonlyMap<number, Hand>>(new Map());
  const [wrong, setWrong] = useState<ReadonlySet<number>>(new Set());
  const [count, setCount] = useState<number | null>(null);
  const [size, setSize] = useState({ w: innerWidth, h: innerHeight });
  const cv = useRef<HTMLCanvasElement>(null), sv = useRef<HTMLCanvasElement>(null);
  const bar = useRef<HTMLDivElement>(null), meter = useRef<HTMLElement>(null);
  const ses = useRef<Session | null>(null);
  // Con las notas en espera se empieza tocando la primera; con tempo, cualquier tecla arranca la cuenta.
  const paused = useRef(!!intro && mode === 'tempo');
  const opening = useRef(!!intro);
  /** En clase: se está oyendo la pieza antes de tocarla */
  const demo = useRef(false);
  const fixes = useRef(0);
  const roll = useRef<Roll | null>(null);
  const hands0 = useRef(new Map<number, Hand>());

  const from0 = lesson ? fromBar : 1, to0 = lesson ? toBar ?? bars : bars;
  const whole = setup.fromBar === from0 && setup.toBar === to0;
  const [waits, setWaits] = useState(false);
  const listening = setup.mode === 'listen';
  const short = size.h < 500;
  const showStaff = short ? s.staffWide : s.staff;

  const layout = useMemo(() => {
    const p = piece.notes.filter((n) => setup.hands === 'both' || n.h === setup.hands || s.accompany).map((n) => n.p);
    return rangeFor(p, size.w < 560 ? 10 : size.w < 1000 ? 17 : 24);
  }, [piece, setup.hands, s.accompany, size.w]);

  // Girar el móvil o cambiar el acompañamiento redibuja, pero no reinicia la pieza.
  const lay = useRef(layout);
  lay.current = layout;

  const score = useMemo(() => engrave({ ...piece, notes: [] }, piece.notes), [piece]);
  const single = score.hands.length === 1;

  useEffect(() => {
    const f = () => setSize({ w: innerWidth, h: innerHeight });
    addEventListener('resize', f);
    return () => removeEventListener('resize', f);
  }, []);

  // Entrada abierta mientras dure la pantalla
  useEffect(() => {
    void wake();
    void loadMusicFont();
    const close = listen(!listening);
    return () => { close(); hush(); };
  }, [listening]);

  // Una pasada: crear sesión, reloj y dibujo
  useEffect(() => {
    const from = setup.fromBar === 1 ? 0 : piece.pickup + (setup.fromBar - 1) * barLen;
    const to = Math.min(piece.length, piece.pickup + setup.toBar * barLen);
    const mic = s.input === 'mic';
    const session = new Session(piece, { mode: setup.mode, hands: setup.hands, speed: setup.speed, from, to, patient: true, window: mic ? 0.24 : 0.17, grace: (mic ? 0.12 + data.value.settings.micDelay : 0.03) + latency(), ear: mic });
    ses.current = session;
    // La vista de partitura comparte estado con la sesión.
    const view = engrave(piece, piece.notes.map((n) => session.notes.find((x) => x.t === n.t && x.p === n.p && x.h === n.h) ?? { ...n, ghost: true }));
    // Las figuras cortas necesitan más aire en el pentagrama.
    const wide = Math.max(5.6, Math.min(10.5, 2.6 / Math.min(1, ...piece.notes.map((n) => n.d))));
    setResult(null); setState(opening.current ? 'ready' : paused.current ? 'pause' : 'run');
    const el = cv.current!;
    const r = (roll.current = new Roll(el));
    r.resize();
    const accompany = () => listening || withApp || data.value.settings.accompany;
    let stuck = false;
    // Lo que toca la app por el altavoz también entra por el micrófono: no es un error tuyo.
    const own = new Map<number, number>();
    const echo = (m: number, at: number) => [...own].some(([q, until]) => at < until && (m - q) % 12 === 0);
    let raf = 0, active = 0, lastInput = clock(), prev = clock(), markKey = '', litKey = '', handAtT = NaN, lastCount: number | null = null;
    const deltas: number[] = [], born = clock();
    const handOf = hands0.current;
    handOf.clear();
    for (const n of session.notes) if (n.you) handOf.set(n.p, n.h);

    // El retardo del micrófono de este móvil se aprende mientras tocas, aunque al principio sea tan grande que no se acierte nada.
    const learn = (d: number | null) => {
      if (d === null) return;
      deltas.push(d);
      if (deltas.length > 24) deltas.shift();
      if (deltas.length < 6) return;
      const med = median(deltas);
      if (median(deltas.map((x) => Math.abs(x - med))) > 0.06) return;
      const old = data.value.settings.micDelay, next = Math.max(0, Math.min(0.45, med));
      if (Math.abs(next - old) < 0.015) return;
      setSettings({ micDelay: Math.abs(next - old) > 0.12 ? next : old + (next - old) * 0.3 });
      session.opt.grace = 0.12 + data.value.settings.micDelay + latency();
    };
    const off = onPlayed((p) => {
      lastInput = p.time;
      if (opening.current && paused.current) { if (p.confidence >= 0.6 && clock() - born > 0.7) { opening.current = false; pauseRef.current(false); } return; }
      if (p.source === 'mic' && own.size && echo(p.midi, p.time) && !session.expected().includes(p.midi)) return;
      const delay = p.source === 'mic' ? data.value.settings.micDelay : 0;
      // Con auriculares Bluetooth el pulso se oye tarde: se juzga contra lo que has oído.
      const heard = session.opt.mode === 'tempo' ? latency() : 0;
      const v = session.input(p.midi, p.time - delay - heard, p.source !== 'mic' || p.confidence > 0.6);
      if (p.source === 'mic' && session.opt.mode === 'tempo' && p.confidence > 0.5) learn(session.offset(p.midi, p.time - heard));
      if (v.kind === 'hit') {
        if (opening.current) { opening.current = false; setState('run'); }
        r.burst(lay.current, v.note.p, v.note.h);
        handOf.set(p.midi, v.note.h);
      } else if (v.kind === 'wrong') {
        setWrong((w) => new Set(w).add(v.midi));
        setTimeout(() => setWrong((w) => { const n = new Set(w); n.delete(v.midi); return n; }), 380);
      }
    });

    const label = (n: SNote) => {
      const m = data.value.settings;
      if (by === 'finger') return n.f ? String(n.f) : '';
      if (m.noteLabels === 'none') return '';
      if (m.noteLabels === 'finger') return n.f ? String(n.f) : '';
      return spelledName(n.p, piece.fifths, m.names);
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = clock();
      if (!session.running && !session.done && ses.current === session && !paused.current && audio().state === 'running' && (listening ? pianoReady.value : micState.value !== 'starting')) { session.start(now); prev = now; }
      // Una llamada o Siri cortan el audio: se pausa en lugar de seguir a ciegas.
      if (session.running && audio().state !== 'running') { pauseRef.current(true); return; }
      for (const x of session.tick(now)) {
        if (x.kind === 'click') { if (data.value.settings.metronome > 0) click(x.time, !!x.accent); }
        else if (accompany()) { own.set(x.midi!, x.time + Math.min(1.2, x.dur!) + 0.4); play(x.midi!, { when: x.time, dur: x.dur, vel: listening ? 0.72 : 0.42 }); }
      }
      if (session.running) { if (now - lastInput < 25 || listening) active += Math.min(0.1, now - prev); }
      prev = now;
      setExpected(listening ? null : session.expected());

      // Pistas sobre las teclas
      const next = new Map<number, Mark>();
      if (setup.mode === 'wait' && session.groups[session.g] && session.groups[session.g].t - session.pos < 1.6) {
        for (const n of session.groups[session.g].notes) if (n.state === 'pending') next.set(n.p, { hand: n.h, label: n.f ? String(n.f) : spelledName(n.p, piece.fifths, data.value.settings.names) });
      } else if (setup.mode === 'tempo') {
        for (const n of session.notes) if (n.you && n.state === 'pending' && n.t > session.pos - 0.4 && n.t - session.pos < 0.45) next.set(n.p, { hand: n.h, label: n.f ? String(n.f) : '' });
      }
      const k = [...next].map(([m, x]) => m + x.hand + x.label).join();
      if (k !== markKey) { markKey = k; setMarks(next); }
      if (lesson) {
        // La mano va ya hacia la nota siguiente; al escuchar, sigue a la que suena.
        const to = listening ? session.notes.filter((n) => n.t <= session.pos + 0.05).at(-1)?.t ?? 0 : setup.mode === 'wait' ? session.groups[session.g]?.t : session.notes.find((n) => n.you && n.state === 'pending')?.t;
        if (to !== undefined && to !== handAtT) { handAtT = to; setHandT(to); }
      }

      const auto = new Map<number, Hand>();
      for (const n of session.notes) { if (n.t > session.pos) break; if (!n.you && accompany() && session.pos < n.t + n.d * 0.92) auto.set(n.p, n.h); }
      const lk = [...auto].join();
      if (lk !== litKey) { litKey = lk; setLit(auto); }
      const glow = new Map(auto);
      for (const m of held.value) glow.set(m, handOf.get(m) ?? (m < 60 ? 'L' : 'R'));

      // La vista va con lo que se oye, no con lo que se programa.
      const at = setup.mode === 'wait' ? session.pos : session.pos - latency() * session.rate;
      const h = el.clientHeight;
      const span = Math.max(3, Math.min(9, h / 74));
      r.draw({ layout: lay.current, notes: session.notes, pos: at, span, bars: score.bars, label, lit: glow, now, from, to });

      const c2 = sv.current;
      if (c2) {
        const w = c2.clientWidth, sh = c2.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
        if (c2.width !== Math.round(w * dpr) || c2.height !== Math.round(sh * dpr)) { c2.width = Math.round(w * dpr); c2.height = Math.round(sh * dpr); }
        const c = c2.getContext('2d')!;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.clearRect(0, 0, w, sh);
        const u = view.units;
        const sp = Math.min(9.5, sh / (u.top + u.bottom));
        const cur = listening ? [...auto.keys()] : setup.mode === 'wait' ? session.groups[session.g]?.notes.filter((n) => n.state === 'pending').map((n) => n.p) ?? [] : session.expected();
        drawScore(c, view, w, sh, { pos: at, ppb: sp * wide, theme: DARK, playhead: true, now: cur, until: setup.mode === 'wait' ? session.groups[session.g]?.t : listening ? session.pos : undefined, sp });
      }
      if (bar.current) bar.current.style.transform = `scaleX(${session.progress})`;
      if (meter.current) meter.current.style.transform = `scaleY(${Math.min(1, micLevel() * 1.4)})`;
      if (session.held !== stuck) { stuck = session.held; setWaits(stuck); }
      const beatsLeft = setup.mode === 'tempo' ? session.count : null;
      if (beatsLeft !== lastCount) { lastCount = beatsLeft; setCount(beatsLeft); }

      if (session.done) {
        cancelAnimationFrame(raf);
        setExpected(null);
        if (demo.current) { ready(); return; }
        if (listening) { if (lesson && onContinue) onContinue(); else onDone.current(null, 0); return; }
        onDone.current(session.result(), active);
      }
    };
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => r.resize());
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf); off(); ro.disconnect(); setExpected(null); setMarks(new Map()); setLit(new Map());
      if (!session.done && !listening) addPractice(active);
      hush();
    };
  }, [run, setup.mode, setup.hands, setup.fromBar, setup.toBar, piece]);

  const onDone = useRef<(r: Result | null, t: number) => void>(() => {});
  onDone.current = (r, t) => {
    if (r) { addPractice(t); onFinish?.(r, whole && (!two || setup.hands === (lesson ? hands : 'both'))); }
    if (setup.loop) { setTimeout(() => setRun((x) => x + 1), 350); return; }
    setResult(r); setState('done');
  };

  const pause = (on: boolean) => {
    paused.current = on;
    opening.current = false;
    if (on) { ses.current?.pause(); hush(); } else void wake();
    setState(on ? 'pause' : 'run');
  };
  // Vuelve a la presentación del ejercicio después de oírlo.
  const ready = () => { demo.current = false; opening.current = true; paused.current = mode === 'tempo'; setSetup((x) => ({ ...x, mode })); setState('ready'); };
  const pauseRef = useRef(pause);
  pauseRef.current = pause;
  const again = (patch: Partial<Setup> = {}) => { paused.current = false; opening.current = false; setSetup((x) => ({ ...x, ...patch })); setSheet(false); setState('run'); setRun((x) => x + 1); };
  useEffect(() => {
    const f = () => { if (document.hidden && state === 'run') pause(true); };
    document.addEventListener('visibilitychange', f);
    return () => document.removeEventListener('visibilitychange', f);
  });

  const setSpeed = (v: number) => { ses.current?.setSpeed(v, clock()); setSetup((x) => ({ ...x, speed: v })); };
  const spot = result && weakSpot(result);
  const deaf = !listening && s.input === 'mic' && (micState.value === 'denied' || micState.value === 'unavailable');
  const nomidi = !listening && s.input === 'midi' && midiDevices.value.length === 0;

  // La mano dibujada va por la pieza con sus dedos, también cuando cambia de posición.
  const over = useMemo<HandOn[] | undefined>(() => {
    if (!lesson || !s.showHands) return undefined;
    const t = handT < 0 ? piece.notes.find((n) => setup.hands === 'both' || n.h === setup.hands || listening)?.t ?? 0 : handT;
    return (['L', 'R'] as const).filter((h) => listening || setup.hands === 'both' || h === setup.hands).flatMap((side) => {
      const fingers = handAt(piece.notes, side, t);
      return Object.keys(fingers).length ? [{ side, fingers }] : [];
    });
  }, [piece, lesson, s.showHands, handT, setup.hands, listening]);
  const press = (h: HandOn) => Object.keys(h.fingers).map(Number).filter((m) => (listening ? lit.get(m) : marks.get(m)?.hand) === h.side);
  const first = useMemo(() => { const at = fromBar === 1 ? 0 : piece.pickup + (fromBar - 1) * barLen, mine = piece.notes.filter((n) => n.t >= at - 0.02 && (setup.hands === 'both' || n.h === setup.hands)), t = mine[0]?.t; return mine.filter((n) => n.t === t).map((n) => (by === 'finger' ? `el dedo ${n.f}` : spelledName(n.p, piece.fifths, s.names))).join(' y '); }, [piece]);

  const slow = result && lesson && fixes.current < 1 && setup.mode === 'tempo' && result.accuracy < 0.6;
  const redo = result && lesson && fixes.current < 1 && setup.mode === 'wait' && result.accuracy < 0.7 && whole ? (spot ?? [from0, to0]) : null;

  return (
    <div class={`stage ${short ? 'short' : ''}`}>
      <header class="hud">
        <IconBtn n="close" label="Salir" onClick={onExit} />
        <div class="hud-t"><b>{title}</b><span>{listening ? 'Escuchando' : setup.mode === 'wait' ? 'A tu ritmo' : `Con tempo, ${Math.round(piece.bpm * setup.speed)} pulsos`}{(!whole || lesson && (from0 > 1 || to0 < bars)) && ` · compases ${setup.fromBar} a ${setup.toBar}`}</span></div>
        {!listening && s.input === 'mic' && <span class="ear" title="Nivel del micrófono"><i ref={meter as never} /><Icon n="mic" size={18} /></span>}
        <IconBtn n={state === 'pause' ? 'play' : 'pause'} label={state === 'pause' ? 'Seguir' : 'Pausa'} onClick={() => pause(state !== 'pause')} />
        <IconBtn n="tune" label="Ajustes de práctica" onClick={() => { if (state === 'run') pause(true); setSheet(true); }} />
        <div class="bar"><i ref={bar} /></div>
      </header>
      {(deaf || nomidi) && (
        <div class="notice" role="alert">
          <span>{deaf ? 'No puedo oír tu piano: falta el permiso del micrófono.' : 'No encuentro ningún piano MIDI conectado.'}</span>
          <button type="button" onClick={() => void open()}>Reintentar</button>
          <button type="button" onClick={() => setSettings({ input: 'touch' })}>Tocar en pantalla</button>
        </div>
      )}
      {showStaff && <canvas ref={sv} class={single ? 'sheetline one' : 'sheetline'} aria-hidden="true" />}
      <div class="fall">
        <canvas ref={cv} aria-hidden="true" />
        {waits && state === 'run' && <p class="turn stay">Te espero aquí. Toca esta nota y seguimos.</p>}
        {count !== null && state === 'run' && <div class="count" key={count}>{count}</div>}
        {layout.whites > 22 && size.w < 560 && state === 'run' && <p class="turn">Gira la pantalla para ver mejor las teclas</p>}
        {state === 'ready' && <div class="intro" onClick={() => { if (setup.mode === 'tempo') pause(false); }}><p>{intro}</p><Cue>{setup.mode === 'tempo' ? 'Toca una tecla y empieza la cuenta' : `Empieza con ${first}`}</Cue><div class="more"><button type="button" class="link" onClick={(e) => { e.stopPropagation(); demo.current = true; again({ mode: 'listen' }); }}><Icon n="sound" size={18} />Escucharla antes</button><button type="button" class="link skip" onClick={(e) => { e.stopPropagation(); onContinue?.(true); }}>Saltar</button></div></div>}
        {listening && lesson && state === 'run' && <p class="turn stay">{demo.current ? 'Así suena. Luego te toca a ti.' : 'Escucha este trozo. Después te toca a ti.'}</p>}
        {state === 'pause' && !sheet && <button type="button" class="resume" onClick={() => pause(false)}><Icon n="play" size={34} fill /><span>Seguir</span></button>}
      </div>
      <Keyboard layout={layout} marks={marks} wrong={wrong} lit={lit} tone={single ? score.hands[0] : setup.hands === 'L' ? 'L' : 'R'} handOf={hands0.current} hands={over?.map((h) => ({ ...h, active: press(h) }))} calm palm={!!over?.length} />

      {state === 'done' && (
        <div class="over" role="dialog" aria-label="Resultado" tabIndex={-1} ref={focus}>
          {result && lesson && onContinue ? (
            <LessonResult key={run} result={result} ok={ok} fix={slow ? 'Otra vez, un poco más despacio. Si se escapa una nota, sigue con la siguiente.' : redo ? (redo[0] === redo[1] ? `Repasamos el compás ${redo[0]}.` : `Repasamos del compás ${redo[0]} al ${redo[1]}.`) : null}
              onFix={() => { fixes.current++; again(slow ? { speed: Math.max(0.6, setup.speed - 0.2) } : { fromBar: Math.max(1, redo![0]), toBar: redo![1] }); }}
              onAgain={() => again({ fromBar: from0, toBar: to0 })} onContinue={() => onContinue()} />
          ) : result ? (
            <div class="res">
              <Stars n={result.stars} size={44} />
              <h1>{headline(result)}</h1>
              <dl>
                <div><dt>{setup.mode === 'wait' ? 'A la primera' : 'Notas acertadas'}</dt><dd>{Math.round(result.accuracy * 100)}<small>%</small></dd></div>
                {result.timing !== null && <div><dt>Clavadas al pulso</dt><dd>{Math.round(result.timing * 100)}<small>%</small></dd></div>}
                <div><dt>Notas de más</dt><dd>{result.wrong}</dd></div>
              </dl>
              {result.bars.length > 2 && (
                <figure>
                  <div class="heat">{result.bars.map((b) => { const p = b.ok / b.total; return <i key={b.bar} class={p >= 0.95 ? 'ok' : p >= 0.6 ? 'mid' : 'bad'} style={{ height: `${18 + 82 * p}%` }} title={`Compás ${b.bar}: ${b.ok} de ${b.total}`} />; })}</div>
                  <figcaption><span>Compás {result.bars[0].bar}</span><span>{result.bars[result.bars.length - 1].bar}</span></figcaption>
                </figure>
              )}
              <div class="acts">
                {spot && !lesson && <button type="button" class="btn pri" onClick={() => again({ fromBar: Math.max(1, spot[0]), toBar: spot[1], mode: 'wait' })}>Repasar compases {Math.max(1, spot[0])} a {spot[1]}</button>}
                {!spot && !lesson && !whole && <button type="button" class="btn pri" onClick={() => again({ fromBar: 1, toBar: bars })}>Tocarla entera</button>}
                {!spot && !lesson && whole && two && setup.hands !== 'both' && <button type="button" class="btn pri" onClick={() => again({ hands: setup.hands === 'R' ? 'L' : 'both' })}>{setup.hands === 'R' ? 'Ahora, la izquierda' : 'Junta las dos manos'}</button>}
                {!spot && !lesson && whole && (!two || setup.hands === 'both') && setup.mode === 'wait' && <button type="button" class="btn pri" onClick={() => again({ mode: 'tempo', speed: 0.7 })}>Ahora con tempo, al 70 %</button>}
                {!spot && !lesson && whole && (!two || setup.hands === 'both') && setup.mode === 'tempo' && setup.speed < 0.99 && <button type="button" class="btn pri" onClick={() => again({ speed: Math.min(1, Math.round((setup.speed + 0.1) * 20) / 20) })}>Subir al {Math.round(Math.min(1, setup.speed + 0.1) * 100)} %</button>}
                <button type="button" class="btn" onClick={() => again()}>Repetir</button>
                {!lesson && <button type="button" class="btn" onClick={onExit}>Salir</button>}
              </div>
            </div>
          ) : (
            <div class="res">
              <h1>Tu turno</h1>
              <p>Empieza a tu ritmo: las notas te esperan.</p>
              <div class="acts">
                <button type="button" class="btn pri" onClick={() => again({ mode: 'wait' })}>Practicar</button>
                <button type="button" class="btn" onClick={() => again()}>Escuchar otra vez</button>
                <button type="button" class="btn" onClick={onExit}>Salir</button>
              </div>
            </div>
          )}
        </div>
      )}

      {sheet && (
        <Sheet title="Ajustes de práctica" dark onClose={() => setSheet(false)}>
          {!lesson && <Row label="Modo"><Seg label="Modo" value={setup.mode} options={[['wait', 'A tu ritmo'], ['tempo', 'Con tempo'], ['listen', 'Escuchar']]} onChange={(v) => again({ mode: v })} /></Row>}
          {two && <Row label="Manos"><Seg label="Manos" value={setup.hands} options={[['L', 'Izquierda'], ['both', 'Las dos'], ['R', 'Derecha']]} onChange={(v) => again({ hands: v })} /></Row>}
          <Row label="Velocidad" hint={`${Math.round(setup.speed * 100)} % · ${Math.round(piece.bpm * setup.speed)} pulsos por minuto`}><Range label="Velocidad" value={setup.speed} min={0.4} max={1.2} step={0.05} onChange={setSpeed} /></Row>
          {bars > 2 && <Row label="Tramo" hint="Compases que se practican"><div class="pair">
            <Stepper label="Desde" value={setup.fromBar} min={1} max={setup.toBar} format={(v) => `Del ${v}`} onChange={(v) => setSetup((x) => ({ ...x, fromBar: v }))} />
            <Stepper label="Hasta" value={setup.toBar} min={setup.fromBar} max={bars} format={(v) => `al ${v}`} onChange={(v) => setSetup((x) => ({ ...x, toBar: v }))} /></div></Row>}
          <Row label="Repetir en bucle"><Switch label="Repetir en bucle" on={setup.loop} onChange={(v) => setSetup((x) => ({ ...x, loop: v }))} /></Row>
          {lesson && <Row label="Mano sobre las teclas"><Switch label="Mano sobre las teclas" on={s.showHands} onChange={(v) => setSettings({ showHands: v })} /></Row>}
          <Row label="Pentagrama"><Switch label="Pentagrama" on={showStaff} onChange={(v) => setSettings(short ? { staffWide: v } : { staff: v })} /></Row>
          <Row label="En las notas"><Seg label="En las notas" value={s.noteLabels} options={[['name', 'Nombre'], ['finger', 'Dedo'], ['none', 'Nada']]} onChange={(v) => setSettings({ noteLabels: v })} /></Row>
          {two && <Row label="Acompañarme" hint="La app toca la otra mano. Con micrófono, usa auriculares."><Switch label="Acompañarme" on={s.accompany} onChange={(v) => { setSettings({ accompany: v }); }} /></Row>}
          <button type="button" class="btn pri wide" onClick={() => { setSheet(false); pause(false); }}>Seguir tocando</button>
        </Sheet>
      )}
    </div>
  );
}
