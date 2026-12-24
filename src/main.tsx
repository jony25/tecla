import '@fontsource-variable/mona-sans/standard.css';
import './styles.css';
import { Capacitor, SystemBars, SystemBarsStyle, SystemBarType } from '@capacitor/core';
import { render } from 'preact';
import { findSong } from './state/mine.ts';
import { chosen } from './state/profiles.ts';
import { data, recordSong } from './state/store.ts';
import { Free } from './ui/Free.tsx';
import { Icon, type IconName } from './ui/icons.tsx';
import { Import } from './ui/Import.tsx';
import { LessonPlayer } from './ui/LessonPlayer.tsx';
import { People } from './ui/People.tsx';
import { Practice } from './ui/Practice.tsx';
import { back, go, route, type Route } from './ui/router.ts';
import { allLessons, Course, Home, SongPage, Songs } from './ui/Screens.tsx';
import { Settings, Welcome } from './ui/Setup.tsx';
import { SongCoach } from './ui/SongCoach.tsx';

const TABS: [Route['at'], IconName, string][] = [['home', 'home', 'Inicio'], ['course', 'course', 'Curso'], ['songs', 'songs', 'Canciones'], ['free', 'keys', 'Libre']];

function App() {
  const r = route.value;
  if (!chosen.value) return <People first />;
  if (!data.value.ready || data.value.settings.name === undefined) return <Welcome />;
  if (r.at === 'people') return <People />;
  if (r.at === 'free') return <Free />;
  if (r.at === 'lesson' && (r.id === 'repaso' || allLessons.some((x) => x.lesson.id === r.id))) return <LessonPlayer key={r.id} id={r.id} />;
  const song = 'id' in r ? findSong(r.id) : undefined;
  if (r.at === 'coach' && song) return <SongCoach key={`${song.id}${r.part}`} song={song} part={r.part} />;
  if (r.at === 'practice' && song)
    return <Practice piece={song} title={song.title} mode={r.mode} hands={r.hands} speed={r.speed} onExit={() => back({ at: 'song', id: song.id })}
      onFinish={(x, whole) => { if (whole) recordSong(song.id, x.accuracy, x.stars); }} />;
  const at = (r.at === 'song' && song) || r.at === 'import' ? 'songs' : r.at;
  return (
    <div class="shell">
      {r.at === 'course' ? <Course /> : r.at === 'songs' ? <Songs /> : r.at === 'settings' ? <Settings /> : r.at === 'import' ? <Import /> : r.at === 'song' && song ? <SongPage key={song.id} id={song.id} /> : <Home />}
      <nav class="tabs" aria-label="Secciones">
        <strong class="logo">Tecla</strong>
        {TABS.map(([k, ic, t]) => <button key={k} type="button" aria-current={at === k ? 'page' : undefined} onClick={() => go({ at: k } as Route)}><Icon n={ic} /><span>{t}</span></button>)}
      </nav>
    </div>
  );
}
const root = document.getElementById('app')!;
render(<App />, root);

/** Iconos del sistema en Android: oscuros sobre las pantallas blancas, claros sobre fieltro y laca. */
if (Capacitor.isNativePlatform()) {
  let was = '';
  const paint = () => {
    const top = !!root.querySelector('.shell>.page,.lesson:not(.finish)'), foot = !!root.querySelector('.shell');
    if (was === (was = `${top}${foot}`)) return;
    const style = (white: boolean) => (white ? SystemBarsStyle.Light : SystemBarsStyle.Dark);
    void SystemBars.setStyle({ bar: SystemBarType.StatusBar, style: style(top) }).catch(() => {});
    void SystemBars.setStyle({ bar: SystemBarType.NavigationBar, style: style(foot) }).catch(() => {});
  };
  new MutationObserver(paint).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  paint();
}

if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol.startsWith('http') && !(window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.())
  void navigator.serviceWorker.register('./sw.js');
