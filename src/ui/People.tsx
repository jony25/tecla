import { useState } from 'preact/hooks';
import { book, FULL, me } from '../state/people.ts';
import { join, summary, use } from '../state/profiles.ts';
import { data } from '../state/store.ts';
import { IconBtn } from './bits.tsx';
import { Icon } from './icons.tsx';
import { back, go } from './router.ts';

const Face = ({ name, tone }: { name: string; tone: string }) => <i class="face" style={{ background: tone }} aria-hidden="true">{name.trim() ? [...name.trim()][0].toUpperCase() : <Icon n="songs" size={18} />}</i>;

/** Quién está tocando, en la portada. */
export function Me() {
  const p = me(), name = data.value.settings.name ?? '';
  return <button type="button" class="ib who-now" aria-label={`Perfil${name ? ` de ${name}` : ''}. Cambiar de persona`} onClick={() => go({ at: 'people' })}><Face name={name} tone={p.tone} /></button>;
}

/** Cada persona es una tecla: la tocas y entras en lo tuyo. */
export function People({ first }: { first?: boolean }) {
  const { list, me: now } = book.value;
  const [add, setAdd] = useState(!first && list.length < 2);
  const [name, setName] = useState('');
  const [full, setFull] = useState(false);
  const home = () => go({ at: 'home' }, true), taken = list.some((p) => p.name.toLowerCase() === name.trim().toLowerCase());
  return (
    <main class="welcome people">
      <header>{first ? <strong class="logo">Tecla</strong> : <IconBtn n="back" label="Volver" onClick={() => (add && list.length > 1 ? setAdd(false) : back())} />}</header>
      {add ? (
        <section>
          <form class="who" onSubmit={(e) => { e.preventDefault(); if (!name.trim() || taken) return; if (join(name.trim().slice(0, 24))) home(); else setFull(true); }}>
            <h1>¿Quién se apunta?</h1>
            <p>Empieza el curso desde el principio, con sus propias canciones y su progreso. Lo de los demás se queda como está.</p>
            <input type="text" value={name} onInput={(e) => setName(e.currentTarget.value)} placeholder="Su nombre" aria-label="Su nombre" autocomplete="off" autocapitalize="words" enterkeyhint="go" maxLength={24} />
            {(taken && name.trim() || full) && <p role="alert">{full ? 'No queda sitio para otro perfil en este aparato.' : 'Ya hay alguien con ese nombre. Añade una inicial para distinguiros.'}</p>}
            <button type="submit" class="btn sun wide" disabled={!name.trim() || taken}>Empezar</button>
          </form>
        </section>
      ) : (
        <section>
          <h1>¿Quién va a tocar?</h1>
          <ul class="keys">
            {list.map((p) => (
              <li key={p.id}><button type="button" aria-current={!first && p.id === now ? 'true' : undefined} onClick={() => { use(p.id); home(); }}>
                <Face name={p.name} tone={p.tone} /><b>{p.name || 'Sin nombre'}</b><small>{summary(p.id)}</small>
              </button></li>
            ))}
            {list.length < FULL && <li><button type="button" class="new" onClick={() => { setName(''); setAdd(true); }}><i class="face"><Icon n="plus" size={24} /></i><b>Añadir a alguien</b></button></li>}
          </ul>
        </section>
      )}
    </main>
  );
}
