import { useEffect, useMemo, useState } from 'preact/hooks';
import { course } from '../content/course/index.ts';
import { songs } from '../content/songs/index.ts';
import { LEVELS, TEMPO } from '../content/names.ts';
import type { Lesson, Piece, Song, SongGenre, Unit } from '../content/types.ts';
import type { Hands, Mode } from '../game/session.ts';
import { catalog, dropSong, findSong, mine } from '../state/mine.ts';
import { data, forget, streak, today, toggleFav } from '../state/store.ts';
import { IconBtn, Range, Row, Seg, Sheet } from './bits.tsx';
import { Cover, GROUNDS } from './Cover.tsx';
import { Icon, Stars } from './icons.tsx';
import { RollPreview } from './RollPreview.tsx';
import { Me } from './People.tsx';
import { back, go } from './router.ts';
import { partsOf } from './SongCoach.tsx';

export const allLessons: { unit: Unit; lesson: Lesson; n: number }[] = course.flatMap((unit) => unit.lessons.map((lesson) => ({ unit, lesson, n: 0 }))).map((x, n) => ({ ...x, n }));
const nextLesson = () => allLessons.find((x) => !data.value.lessons[x.lesson.id]);
/** La pieza que mejor retrata una lección es la última que se toca en ella. */
function pieceOf(l: Lesson): Piece | null {
  for (let i = l.steps.length - 1; i >= 0; i--) { const s = l.steps[i]; if (s.type === 'play') return s.piece; }
  return null;
}
const mins = (s: Piece) => { const t = Math.round((s.length / s.bpm) * 60); return t < 60 ? `${t} s` : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')} min`; };

/** Que «op. 9» o «n.º 2» no se partan entre dos líneas. */
const title = (s: Song) => s.title.replace(/(n\.º|op\.|BWV|Anh\.) (?=\S)/g, '$1\u00a0');

/** Color de portada: por turno en las de la app y fijo por nombre en las tuyas. */
const tint = (id: string) => { const i = songs.findIndex((s) => s.id === id); return i >= 0 ? i : [...id].reduce((a, c) => a * 31 + c.charCodeAt(0) & 0xffff, 7); };

export function SongCard({ song }: { song: Song }) {
  const i = tint(song.id), rec = data.value.songs[song.id];
  return (
    <a class="song" href={`#${song.id}`} onClick={(e) => { e.preventDefault(); go({ at: 'song', id: song.id }); }}>
      <Cover piece={song} i={i} />
      <b>{title(song)}</b>
      <span>{song.composer}</span>
      {rec && <Stars n={rec.stars} size={15} />}
    </a>
  );
}

/** Nivel de canciones que va bien con lo que llevas del curso. */
const levelNow = () => { const n = allLessons.filter((x) => data.value.lessons[x.lesson.id]).length; return n < 27 ? 1 : n < 53 ? 2 : n < 78 ? 3 : 4; };

export function Home() {
  const d = data.value;
  const next = nextLesson();
  const doneCount = allLessons.filter((x) => d.lessons[x.lesson.id]).length;
  const piece = useMemo(() => (next && pieceOf(next.lesson)) || songs[0], [next?.lesson.id]);
  const level = levelNow();
  const picks = useMemo(() => {
    const recent = Object.entries(d.songs).filter(([, r]) => r.stars < 3).sort((a, b) => b[1].last.localeCompare(a[1].last)).map(([id]) => findSong(id)).filter((s): s is Song => !!s).slice(0, 2);
    const fresh = catalog().filter((s) => !d.songs[s.id]).sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level));
    return [...new Set([...recent, ...fresh])].slice(0, 8);
  }, [d.songs, level, mine.value]);
  const min = Math.floor(d.days[today()] ?? 0), days = streak();
  const week = Array.from({ length: 7 }, (_, i) => { const dt = new Date(); dt.setDate(dt.getDate() - 6 + i); return { l: 'DLMXJVS'[dt.getDay()], m: d.days[today(i - 6)] ?? 0, now: i === 6 }; });
  return (
    <main class="home">
      <section class="hero">
        <RollPreview piece={piece} right />
        <div class="hero-t">
          <div class="brand"><strong>Tecla</strong><span><Me /><IconBtn n="gear" label="Ajustes" onClick={() => go({ at: 'settings' })} /></span></div>
          {next ? (
            <div class="hero-c">
              <p>{d.settings.name ? `Hola, ${d.settings.name}. ` : ''}{next.unit.title}, lección {next.unit.lessons.indexOf(next.lesson) + 1}</p>
              <h1>{next.lesson.title}</h1>
              <button type="button" class="btn sun" onClick={() => go({ at: 'lesson', id: next.lesson.id })}><Icon n="play" size={20} fill />{doneCount ? 'Continuar' : 'Empezar'}<small>{next.lesson.minutes} min</small></button>
            </div>
          ) : (
            <div class="hero-c">
              <p>Has terminado el curso</p>
              <h1>Ahora, a tocar</h1>
              <button type="button" class="btn sun" onClick={() => go({ at: 'songs' })}>Ver canciones</button>
            </div>
          )}
        </div>
      </section>
      <section class="today">
        <div>
          <h2>{min >= d.settings.goal ? 'Objetivo de hoy cumplido' : min ? `Llevas ${min} de ${d.settings.goal} minutos hoy` : `Hoy, ${d.settings.goal} minutos de piano`}</h2>
          <p>{days > 1 ? `${days} días seguidos tocando.` : days === 1 ? 'Vuelve mañana y serán dos días seguidos.' : 'Un rato corto cada día rinde más que una tarde entera.'}</p>
        </div>
        <ol class="week" aria-label="Minutos de los últimos siete días">
          {week.map((w, i) => <li key={i} class={w.now ? 'now' : ''} title={`${Math.round(w.m)} min`}><i><b style={{ height: `${Math.min(100, (w.m / d.settings.goal) * 100)}%` }} /></i>{w.l}</li>)}
        </ol>
      </section>
      {doneCount >= 3 && (
        <section class="work">
          <button type="button" onClick={() => go({ at: 'lesson', id: 'repaso' })}><Icon n={d.workout === today() ? 'check' : 'play'} size={22} fill={d.workout !== today()} /><span><b>{d.workout === today() ? 'Repaso de hoy, hecho' : 'Repaso de 5 minutos'}</b><span>{d.workout === today() ? 'Puedes repetirlo cuando quieras.' : 'Ejercicios y canciones que ya conoces, distintos cada día.'}</span></span></button>
        </section>
      )}
      <section class="pick">
        <header><h2>Para tocar ahora</h2><button type="button" class="link" onClick={() => go({ at: 'songs' })}>Todas</button></header>
        <div class="shelf">{picks.map((s) => <SongCard key={s.id} song={s} />)}</div>
      </section>
      <section class="path">
        <header><h2>Tu curso</h2><button type="button" class="link" onClick={() => go({ at: 'course' })}>{doneCount} de {allLessons.length} lecciones</button></header>
        <ol>{course.map((u) => { const k = u.lessons.filter((l) => d.lessons[l.id]).length; return (
          <li key={u.id}><button type="button" onClick={() => { focusUnit.id = u.id; go({ at: 'course' }); }}><b>{u.title}</b><span class="ticks">{u.lessons.map((l) => <i key={l.id} class={d.lessons[l.id] ? 'on' : ''} />)}</span><span>{k === u.lessons.length ? 'Terminada' : `${k} de ${u.lessons.length}`}</span></button></li>); })}</ol>
      </section>
    </main>
  );
}

const focusUnit: { id: string | null } = { id: null };

export function Course() {
  const d = data.value, next = nextLesson();
  // Solo se despliega la unidad en la que estás (o la que se pide desde Inicio): el curso es largo.
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set([focusUnit.id ?? next?.unit.id ?? course[0].id]));
  useEffect(() => { const id = focusUnit.id; focusUnit.id = null; if (id) document.getElementById(id)?.scrollIntoView(); }, []);
  const flip = (id: string) => setOpen((o) => { const n = new Set(o); if (!n.delete(id)) n.add(id); return n; });
  return (
    <main class="course page">
      <h1>Curso</h1>
      {course.map((u, ui) => (
        <section key={u.id} id={u.id} class="unit">
          <header><button type="button" class="fold" aria-expanded={open.has(u.id)} onClick={() => flip(u.id)}><span class="num" aria-hidden="true">{ui + 1}</span><span class="fold-t"><h2>{u.title}</h2><p>{u.summary}</p></span><small>{u.lessons.filter((l) => d.lessons[l.id]).length} de {u.lessons.length}</small></button></header>
          {open.has(u.id) && <ol>
            {u.lessons.map((l) => {
              const rec = d.lessons[l.id], now = next?.lesson.id === l.id;
              return (
                <li key={l.id}>
                  <button type="button" class={now ? 'les now' : rec ? 'les did' : 'les'} onClick={() => go({ at: 'lesson', id: l.id })}>
                    <span class="dot">{rec ? <Icon n="check" size={18} /> : now ? <Icon n="play" size={16} fill /> : null}</span>
                    <span class="les-t"><b>{l.title}</b><span>{l.goal}</span></span>
                    <span class="les-m">{rec ? <Stars n={rec.stars} size={14} /> : `${l.minutes} min`}</span>
                  </button>
                </li>
              );
            })}
          </ol>}
        </section>
      ))}
    </main>
  );
}

const GENRES: SongGenre[] = ['Mías', 'Pop', 'Juegos', 'Cine', 'Popular', 'Infantil', 'Clásica', 'Navidad'];
/** Cuántas se ven de cada nivel antes de pedir el resto. */
const FEW = 6;

export function Songs() {
  const [g0, setG] = useState<'Todas' | SongGenre>(() => (sessionStorage.getItem('g') as SongGenre) ?? 'Todas');
  const g = g0 === 'Mías' && !mine.value.length ? 'Todas' : g0;
  const [q, setQ] = useState('');
  const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const [whole, setWhole] = useState<ReadonlySet<number>>(new Set());
  const songs = catalog(), genres = ['Todas', ...GENRES.filter((x) => songs.some((s) => s.genre === x))] as ('Todas' | SongGenre)[];
  const d = data.value, lv0 = levelNow();
  // Las que no se ven ya en la primera fila de su nivel van delante.
  const mineNow = songs.filter((s) => s.level === lv0), now = [...mineNow.slice(FEW), ...mineNow.slice(0, FEW)].filter((s) => !d.songs[s.id]).slice(0, 8);
  const almost = songs.filter((s) => d.songs[s.id] && d.songs[s.id].stars < 3 || d.parts[s.id]?.length && !d.songs[s.id]).slice(0, 8);
  const favs = songs.filter((s) => d.favs.includes(s.id));
  const words = norm(q).split(/\s+/).filter(Boolean);
  const list = songs.filter((s) => (g === 'Todas' || s.genre === g) && words.every((w) => norm(`${s.title} ${s.composer} ${s.genre} ${s.blurb}`).includes(w)));
  return (
    <main class="page songs">
      <header class="top"><h1>Canciones</h1><button type="button" class="btn" onClick={() => go({ at: 'import' })}><Icon n="plus" size={18} />Añadir</button></header>
      <div class="filters">
        <input id="q" type="search" placeholder="Buscar canción, autor o juego" aria-label="Buscar canción, autor o juego" value={q} onInput={(e) => setQ(e.currentTarget.value)} />
        <div class="chips" role="group" aria-label="Género">{genres.map((x) => <button key={x} type="button" aria-pressed={x === g} onClick={() => { setG(x); sessionStorage.setItem('g', x); }}>{x}</button>)}</div>
      </div>
      {g === 'Todas' && !q && [['Te van bien ahora', now], ['Casi las tienes', almost], ['Tus favoritas', favs]].map(([t, l]) => (l as Song[]).length > 0 && (
        <section key={t as string} class="row-s"><h2>{t as string}</h2><div class="shelf">{(l as Song[]).map((s) => <SongCard key={s.id} song={s} />)}</div></section>))}
      {[1, 2, 3, 4, 5].map((lv) => { const l = list.filter((s) => s.level === lv), cut = !q && !whole.has(lv) && l.length > FEW + 2; return l.length ? (
        <section key={lv}><h2>{LEVELS[lv]}</h2><div class="grid">{(cut ? l.slice(0, FEW) : l).map((s) => <SongCard key={s.id} song={s} />)}</div>
          {cut && <button type="button" class="btn more-s" onClick={() => setWhole((w) => new Set(w).add(lv))}>Ver las {l.length}</button>}</section>) : null; })}
      {!list.length && <div class="empty"><p>No hay canciones con “{q}”{g === 'Todas' ? '' : ` en ${g}`}.</p><button type="button" class="link" onClick={() => { setQ(''); setG('Todas'); sessionStorage.removeItem('g'); }}>Ver todas las canciones</button></div>}
    </main>
  );
}

export function SongPage({ id }: { id: string }) {
  const song = findSong(id)!, own = song.genre === 'Mías';
  const [sure, setSure] = useState(false);
  const i = tint(id), rec = data.value.songs[id];
  const two = new Set(song.notes.map((n) => n.h)).size === 2;
  const [hands, setHands] = useState<Hands>(two && !rec ? 'R' : 'both');
  const [mode, setMode] = useState<Mode>('wait');
  const [speed, setSpeed] = useState(rec && rec.best > 0.9 ? 1 : 0.7);
  const start = (m: Mode) => go({ at: 'practice', id, mode: m, hands: m === 'listen' ? 'both' : hands, speed: m === 'listen' ? 1 : speed });
  const bars = Math.ceil((song.length - song.pickup - 0.05) / ((song.meter[0] * 4) / song.meter[1]));
  const ground = GROUNDS[i % GROUNDS.length][0];
  const parts = partsOf(song), got = data.value.parts[id] ?? [], next = parts.findIndex((_, k) => !got.includes(k)), fav = data.value.favs.includes(id);
  const learn = (k: number) => go({ at: 'coach', id, part: k });
  return (
    <main class="songpage">
      <section class="hero low" style={{ background: ground === '#FFC83D' || ground === '#8CCBF5' || ground === '#F8C9C2' ? '#B3142B' : ground }}>
        <RollPreview piece={song} />
        <div class="hero-t"><div class="brand"><IconBtn n="back" label="Volver" onClick={() => back({ at: 'songs' })} /><button type="button" class="ib heart" aria-pressed={fav} aria-label={fav ? 'Quitar de favoritas' : 'Añadir a favoritas'} onClick={() => toggleFav(id)}><Icon n="heart" fill={fav} /></button></div></div>
      </section>
      <div class="page">
        <header class="song-h"><h1>{title(song)}</h1><p>{song.composer}</p>{rec && <div class="rec"><Stars n={rec.stars} size={20} /><span>Mejor intento: {Math.round(rec.best * 100)} %</span></div>}</header>
        <p class="blurb">{song.blurb}</p>
        <dl class="facts"><div><dt>Nivel</dt><dd>{LEVELS[song.level]}</dd></div><div><dt>Tonalidad</dt><dd>{song.key}</dd></div><div><dt>Tempo</dt><dd>{TEMPO(song.bpm)}</dd></div><div><dt>Duración</dt><dd>{bars} compases, {mins(song)}</dd></div></dl>
        <div class="parts">
          <h2>Apréndela por partes</h2>
          <p>{next < 0 ? 'Todas aprendidas. Repite la que quieras.' : 'Escuchas un trozo, lo tocas con cada mano y luego lo unes al anterior.'}</p>
          <ol>{parts.map((p, k) => <li key={k}><button type="button" class={got.includes(k) ? 'got' : k === next ? 'nxt' : ''} aria-label={`Parte ${k + 1}, compases ${p.from} a ${p.to}${got.includes(k) ? ', aprendida' : ''}`} onClick={() => learn(k)}><b>{got.includes(k) ? <Icon n="check" size={20} /> : k + 1}</b><span>{p.from}{p.to > p.from ? ` a ${p.to}` : ''}</span></button></li>)}</ol>
        </div>
        <div class="setup">
          <h2>Tócala entera</h2>
          {two && <Row label="Manos"><Seg label="Manos" value={hands} options={[['L', 'Izquierda'], ['both', 'Las dos'], ['R', 'Derecha']]} onChange={setHands} /></Row>}
          <Row label="Modo" hint={mode === 'wait' ? 'Cada nota espera a que la toques.' : 'Las notas no paran: sigue el metrónomo.'}><Seg label="Modo" value={mode} options={[['wait', 'A tu ritmo'], ['tempo', 'Con tempo']]} onChange={setMode} /></Row>
          <Row label="Velocidad" hint={`${Math.round(speed * 100)} % · ${Math.round(song.bpm * speed)} pulsos por minuto`}><Range label="Velocidad" value={speed} min={0.4} max={1.2} step={0.05} onChange={setSpeed} /></Row>
          {next >= 0 && <div class="tour"><button type="button" class="btn wide" onClick={() => start(mode)}>Tocar entera</button></div>}
          {own && <button type="button" class="link drop" onClick={() => setSure(true)}>Quitar esta canción</button>}
        </div>
        <div class="acts sticky">
          <button type="button" class="btn" onClick={() => start('listen')}><Icon n="sound" size={20} />Escuchar</button>
          {next >= 0 ? <button type="button" class="btn pri" onClick={() => learn(next)}><Icon n="play" size={20} fill />{next ? `Seguir en la ${next + 1}` : 'Aprenderla'}</button>
            : <button type="button" class="btn pri" onClick={() => start(mode)}><Icon n="play" size={20} fill />Tocar entera</button>}
        </div>
      </div>
      {sure && <Sheet title="Quitar la canción" onClose={() => setSure(false)}>
        <p>Se borran “{song.title}” y lo que llevas aprendido de ella. El archivo MIDI no se toca.</p>
        <div class="acts"><button type="button" class="btn" onClick={() => setSure(false)}>Dejarla</button><button type="button" class="btn pri" onClick={() => { back({ at: 'songs' }); setTimeout(() => { dropSong(id); forget(id); }, 60); }}>Quitarla</button></div>
      </Sheet>}
    </main>
  );
}
