import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { hush, play, wake } from '../audio/piano.ts';
import { guess, readMidi, toSong, type MidiFile, type Role } from '../content/import/midi.ts';
import { LEVELS } from '../content/names.ts';
import { addSong } from '../state/mine.ts';
import { IconBtn, Row, Seg } from './bits.tsx';
import { Icon } from './icons.tsx';
import { RollPreview } from './RollPreview.tsx';
import { back, go } from './router.ts';

const ERR: Record<string, string> = {
  'no-midi': 'Ese archivo no es un MIDI. Busca uno que acabe en .mid.',
  'sin-notas': 'Ese MIDI no trae notas que se puedan tocar. Prueba con otro.',
};
const nice = (file: string) => { const s = file.replace(/\.[^.]*$/, '').replace(/[_+]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60); return s ? s[0].toUpperCase() + s.slice(1) : 'Mi canción'; };

/** Añadir una canción propia desde un archivo MIDI. */
export function Import() {
  const [file, setFile] = useState<MidiFile | null>(null);
  const [title, setTitle] = useState('');
  const [roles, setRoles] = useState<Role[]>([]);
  const [easy, setEasy] = useState(true);
  const [err, setErr] = useState('');
  const [on, setOn] = useState(false);
  const pick = useRef<HTMLInputElement>(null);
  const id = useMemo(() => `mia-${Date.now().toString(36)}`, []);
  const song = useMemo(() => (file ? toSong(file, { title: title.trim() || 'Mi canción', roles, easy, id }) : null), [file, roles, easy, title]);

  useEffect(() => { stop(); }, [file, roles, easy]);
  useEffect(() => () => hush(), []);
  const timer = useRef(0);
  const stop = () => { clearTimeout(timer.current); hush(); setOn(false); };
  const listen = async () => {
    if (on || !song) return stop();
    const ctx = await wake(), spb = 60 / song.bpm, at = ctx.currentTime + 0.12, secs = Math.min(20, song.length * spb);
    for (const n of song.notes) { if (n.t * spb > secs) break; play(n.p, { when: at + n.t * spb, dur: n.d * spb, vel: n.h === 'R' ? 0.8 : 0.6 }); }
    setOn(true);
    timer.current = window.setTimeout(() => setOn(false), secs * 1000 + 400);
  };
  const load = async (f?: File) => {
    if (!f) return;
    try {
      if (f.size > 3e6) throw new Error('no-midi');
      const m = readMidi(await f.arrayBuffer());
      setFile(m); setRoles(guess(m)); setTitle(nice(f.name)); setErr('');
    } catch (e) { setErr(ERR[(e as Error).message] ?? ERR['no-midi']); }
  };
  const save = () => { if (!song) return; stop(); if (addSong(song)) go({ at: 'song', id }, true); else setErr('No queda sitio para guardarla. Quita alguna de tus canciones y prueba otra vez.'); };

  return (
    <main class="page import">
      <IconBtn n="back" label="Volver" onClick={() => back({ at: 'songs' })} />
      <h1>Añade una canción</h1>
      {/* Sin filtro de tipo: muchos móviles no reconocen los .mid y los dejarían en gris. */}
      <input ref={pick} type="file" hidden onChange={(e) => { void load(e.currentTarget.files?.[0]); e.currentTarget.value = ''; }} />
      {!file && (
        <>
          <p class="lead">Elige un archivo MIDI (.mid) y Tecla lo convierte en notas que caen. Después la aprendes por partes, como las demás.</p>
          <button type="button" class="btn pri" onClick={() => pick.current!.click()}><Icon n="plus" size={20} />Elegir archivo</button>
          <p class="fine">Un MIDI guarda qué notas se tocan, no el sonido. Lo exportan los programas de partituras y de música. Una grabación en MP3 no sirve. Tus canciones se quedan solo en este aparato.</p>
        </>
      )}
      {err && <p class="oops" role="alert">{err}</p>}
      {file && (
        <>
          <label class="name">Título<input class="field" value={title} maxLength={60} onInput={(e) => setTitle(e.currentTarget.value)} /></label>
          <div class="look">{song ? <RollPreview piece={song} /> : <p>Pon al menos una pista en una mano.</p>}</div>
          <Row label="Versión" hint={easy ? 'La melodía y una nota de bajo.' : 'Todas las notas que caben en dos manos.'}><Seg label="Versión" value={easy ? 'f' : 'c'} options={[['f', 'Fácil'], ['c', 'Completa']]} onChange={(v) => setEasy(v === 'f')} /></Row>
          {file.tracks.length > 1 && (
            <section class="tracks">
              <h2>Qué toca cada mano</h2>
              <p>Lo hemos repartido ya. Si no suena a la canción, pon otra pista en la derecha.</p>
              {file.tracks.map((t, i) => <Row key={i} label={t.name || t.family} hint={`${t.name ? `${t.family}, ` : ''}${t.notes.length} notas`}>
                <Seg label={`Mano para ${t.name || t.family}`} value={roles[i]} options={[['no', 'Nada'], ['L', 'Izq.'], ['R', 'Der.'], ['both', 'Las dos']]} onChange={(v) => setRoles((r) => r.map((x, k) => (k === i ? v : x)))} /></Row>)}
            </section>
          )}
          {song && <p class="fine">Nivel {LEVELS[song.level].toLowerCase()}, {song.key}, {song.bpm} pulsos por minuto.</p>}
          <button type="button" class="link" onClick={() => pick.current!.click()}>Elegir otro archivo</button>
          <div class="acts sticky">
            <button type="button" class="btn" disabled={!song} onClick={() => void listen()}><Icon n={on ? 'pause' : 'sound'} size={20} />{on ? 'Parar' : 'Escuchar'}</button>
            <button type="button" class="btn pri" disabled={!song} onClick={save}>Guardar canción</button>
          </div>
        </>
      )}
    </main>
  );
}
