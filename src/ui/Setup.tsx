import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { noteName } from '../content/names.ts';
import { held, listen, micLevel, micState, midiDevices, onPlayed, open, setExpected } from '../audio/input.ts';
import { midiSupported } from '../audio/midi.ts';
import { wake } from '../audio/piano.ts';
import { layout } from '../game/layout.ts';
import { book } from '../state/people.ts';
import { leave } from '../state/profiles.ts';
import { data, finishSetup, resetProgress, setSettings, type InputKind } from '../state/store.ts';
import { IconBtn, Range, Row, Seg, Sheet, Stepper, Switch } from './bits.tsx';
import { Icon, type IconName } from './icons.tsx';
import { Keyboard } from './Keyboard.tsx';
import { back, go } from './router.ts';

const KINDS: [InputKind, IconName, string, string][] = [
  ['mic', 'mic', 'Mi piano, por el micrófono', 'Acústico o digital. Deja el móvil o la tableta en el atril.'],
  ['midi', 'usb', 'Mi piano digital, por cable USB', 'Conexión MIDI directa, la más precisa.'],
  ['touch', 'touch', 'Todavía no tengo piano', 'Tocas en el teclado de la pantalla.'],
];
const KB = layout(60, 76);
/** En pantallas anchas entran más octavas, para que las teclas no salgan gigantes. */
function useKeys() {
  const [w, set] = useState(innerWidth);
  useEffect(() => { const f = () => set(innerWidth); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  return useMemo(() => (w < 640 ? KB : w < 1000 ? layout(53, 77) : layout(48, 84)), [w]);
}

/** Comprueba en vivo que la app reconoce lo que tocas. */
export function Test({ onReady }: { onReady?: () => void } = {}) {
  const [last, setLast] = useState<number | null>(null);
  const [n, setN] = useState(0);
  const m = useRef<HTMLElement>(null);
  const kind = data.value.settings.input, names = data.value.settings.names;
  useEffect(() => {
    setExpected(null);
    const close = listen(), off = onPlayed((p) => { setLast(p.midi); setN((x) => x + 1); });
    let r = 0;
    const f = () => { r = requestAnimationFrame(f); if (m.current) m.current.style.transform = `scaleX(${Math.min(1, micLevel() * 1.3)})`; };
    r = requestAnimationFrame(f);
    return () => { close(); off(); cancelAnimationFrame(r); };
  }, []);
  useEffect(() => { void open(); }, [kind]);
  // Tres notas reconocidas bastan: se entra sin tocar nada más.
  useEffect(() => { if (n < 3 || !onReady) return; const t = setTimeout(onReady, 1100); return () => clearTimeout(t); }, [n >= 3]);
  const bad = kind === 'mic' && (micState.value === 'denied' || micState.value === 'unavailable');
  const none = kind === 'midi' && !midiDevices.value.length;
  return (
    <div class="test">
      <output key={n} class={last === null ? 'big wait' : 'big'}>{last === null ? '?' : noteName(last, names)}</output>
      <p role="status">{bad ? (micState.value === 'denied' ? 'El micrófono está bloqueado. Actívalo en los permisos de la app y vuelve a probar.' : 'Este navegador no deja usar el micrófono aquí.')
        : none ? (midiSupported ? 'Conecta el piano con un cable USB. Aparecerá aquí al momento.' : 'Aquí no se puede usar MIDI. Elige el micrófono o usa la app de Android.')
          : last === null ? (kind === 'mic' ? 'Toca una tecla cualquiera de tu piano.' : kind === 'midi' ? `Conectado: ${midiDevices.value.join(', ')}. Toca una tecla.` : 'Toca una tecla de aquí abajo.')
            : n < 3 ? 'Te oigo. Prueba con otra.' : 'Todo listo.'}</p>
      {kind === 'mic' && !bad && <div class="lvl"><i ref={m as never} /></div>}
      {bad && <button type="button" class="btn" onClick={() => void open()}>Volver a probar</button>}
    </div>
  );
}

/** La clase es para alguien: se pregunta el nombre una vez y se queda en el móvil. */
function AskName({ onDone }: { onDone: () => void }) {
  const [v, set] = useState(data.value.settings.name ?? '');
  const save = (name: string) => { setSettings({ name: name.trim().slice(0, 24) }); onDone(); };
  return (
    <form class="who" onSubmit={(e) => { e.preventDefault(); save(v); }}>
      <h1>¿Cómo te llamas?</h1>
      <p>Así las clases te hablan a ti. Se guarda solo en este aparato.</p>
      <input type="text" value={v} onInput={(e) => set(e.currentTarget.value)} placeholder="Tu nombre" aria-label="Tu nombre" autocomplete="given-name" autocapitalize="words" enterkeyhint="go" maxLength={24} />
      <button type="submit" class="btn sun wide" disabled={!v.trim()}>Seguir</button>
      <button type="button" class="link" onClick={() => save('')}>Prefiero no decirlo</button>
    </form>
  );
}

export function Welcome() {
  const known = data.value.ready;
  const [step, setStep] = useState(-1);
  const kind = data.value.settings.input, keys = useKeys();
  return (
    <main class="welcome">
      <header><strong class="logo">Tecla</strong></header>
      {step === -1 ? <section><AskName onDone={() => { if (!known) setStep(0); }} /></section> : step === 0 ? (
        <section>
          <h1>¿Con qué vas a tocar?</h1>
          <div class="kinds" role="radiogroup" aria-label="Instrumento">
            {KINDS.map(([k, ic, t, sub]) => (
              <button key={k} type="button" role="radio" aria-checked={k === kind} onClick={() => setSettings({ input: k })}><Icon n={ic} size={28} /><span><b>{t}</b><span>{sub}</span></span></button>
            ))}
          </div>
          <button type="button" class="btn sun wide" onClick={() => { void wake(); setStep(1); }}>Seguir</button>
        </section>
      ) : (
        <section class="try">
          <h1>Vamos a probarlo</h1>
          <Test onReady={finishSetup} />
          <button type="button" class="btn sun wide" onClick={finishSetup}>Entrar</button>
          <button type="button" class="link" onClick={() => setStep(0)}>Cambiar de instrumento</button>
        </section>
      )}
      <div class={step === 1 && kind === 'touch' ? 'foot live' : 'foot'}><Keyboard layout={keys} labels={step === 1 ? 'all' : 'none'} lit={step === 1 ? new Map([...held.value].map((m) => [m, 'R' as const])) : undefined} /></div>
    </main>
  );
}

export function Settings() {
  const s = data.value.settings;
  const [test, setTest] = useState(false);
  const [wipe, setWipe] = useState(false);
  const [bye, setBye] = useState(false);
  const many = book.value.list.length > 1;
  return (
    <main class="page settings">
      <header class="bare"><IconBtn n="back" label="Volver" onClick={() => back()} /><h1>Ajustes</h1></header>
      <section>
        <h2>Tu piano</h2>
        <Row label="Entrada" hint={KINDS.find((k) => k[0] === s.input)![3]}><Seg label="Entrada" value={s.input} options={[['mic', 'Micrófono'], ['midi', 'MIDI'], ['touch', 'Pantalla']]} onChange={(v) => setSettings({ input: v })} /></Row>
        <button type="button" class="btn" onClick={() => setTest(true)}>Probar la entrada</button>
      </section>
      <section>
        <h2>Tu perfil</h2>
        <Row label="Tu nombre"><input type="text" class="field" value={s.name ?? ''} onChange={(e) => setSettings({ name: e.currentTarget.value.trim().slice(0, 24) })} placeholder="Sin nombre" aria-label="Tu nombre" autocapitalize="words" maxLength={24} /></Row>
        <Row label="Quién toca" hint={many ? 'Cada persona tiene sus clases, sus canciones y su progreso.' : '¿La usáis varios? Añade a alguien y cada cual llevará lo suyo.'}><button type="button" class="btn" onClick={() => go({ at: 'people' })}><Icon n="people" size={20} />{many ? 'Cambiar de persona' : 'Añadir a alguien'}</button></Row>
        <Row label="Mano sobre las teclas" hint="Dibuja tu mano en su sitio durante las clases."><Switch label="Mano sobre las teclas" on={s.showHands} onChange={(v) => setSettings({ showHands: v })} /></Row>
      </section>
      <section>
        <h2>Lectura</h2>
        <Row label="Nombre de las notas"><Seg label="Nombre de las notas" value={s.names} options={[['solfeo', 'Do Re Mi'], ['cifrado', 'C D E']]} onChange={(v) => setSettings({ names: v })} /></Row>
        <Row label="Nombres en las teclas"><Seg label="Nombres en las teclas" value={s.keyLabels} options={[['all', 'Todas'], ['do', 'Solo Do'], ['none', 'Ninguna']]} onChange={(v) => setSettings({ keyLabels: v })} /></Row>
      </section>
      <section>
        <h2>Sonido</h2>
        <Row label="Volumen del piano"><Range label="Volumen del piano" value={s.volume} min={0} max={1.2} step={0.05} onChange={(v) => setSettings({ volume: v })} /></Row>
        <Row label="Volumen del metrónomo"><Range label="Volumen del metrónomo" value={s.metronome} min={0} max={1} step={0.05} onChange={(v) => setSettings({ metronome: v })} /></Row>
      </section>
      <section>
        <h2>Rutina</h2>
        <Row label="Objetivo diario"><Stepper label="Objetivo diario" value={s.goal / 5} min={1} max={12} format={(v) => `${v * 5} min`} onChange={(v) => setSettings({ goal: v * 5 })} /></Row>
        <Row label="Progreso" hint="Estrellas, lecciones hechas y minutos.">{wipe ? <span class="pair"><button type="button" class="btn" onClick={() => setWipe(false)}>Conservar</button><button type="button" class="btn pri" onClick={() => { resetProgress(); setWipe(false); }}>Sí, borrar</button></span> : <button type="button" class="btn" onClick={() => setWipe(true)}>Borrar progreso</button>}</Row>
        {many && <Row label="Perfil" hint="Desaparece de la lista, con todo lo que ha hecho."><button type="button" class="btn" onClick={() => setBye(true)}>Quitar este perfil</button></Row>}
      </section>
      <p class="credits">Sonido: Salamander Grand Piano, de Alexander Holm (CC BY 3.0). Signos musicales: Bravura, de Steinberg (OFL). Letra: Mona Sans, de GitHub (OFL). Mano: modelo de WebXR Input Profiles, © 2019 Amazon (MIT). Tu audio se analiza en este aparato y no sale de él.</p>
      {bye && <Sheet title={`Quitar el perfil${s.name ? ` de ${s.name}` : ''}`} onClose={() => setBye(false)}>
        <p>Se borran sus lecciones, sus estrellas y las canciones que ha añadido. No se puede deshacer.</p>
        <div class="acts"><button type="button" class="btn" onClick={() => setBye(false)}>Conservarlo</button><button type="button" class="btn pri" onClick={() => { leave(); go({ at: 'home' }, true); }}>Quitarlo</button></div>
      </Sheet>}
      {test && <Sheet title="Probar la entrada" onClose={() => setTest(false)}><Test />{s.input === 'touch' && <Keyboard layout={KB} labels="all" />}</Sheet>}
    </main>
  );
}
