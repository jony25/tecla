import { signal } from '@preact/signals';
import { reloadMine } from './mine.ts';
import { book, freeTone, FULL, keepBook, slot } from './people.ts';
import { data, peek, reload, start } from './store.ts';

/** Con varias personas, al abrir la app se pregunta quién va a tocar. Recargar la página no vuelve a preguntar. */
const SEEN = 'tecla.elegido';
export const chosen = signal(book.value.list.length < 2 || !!globalThis.sessionStorage?.getItem(SEEN));
const pick = () => { chosen.value = true; try { sessionStorage.setItem(SEEN, '1'); } catch { /* da igual */ } };

/** Cambia de persona. El piano de casa es el mismo: la entrada y el retardo del micrófono se quedan. */
export function use(id: string) {
  if (id !== book.value.me) {
    const { input, micDelay } = data.value.settings;
    if (!keepBook({ ...book.value, me: id })) return;
    reload({ input, micDelay });
    reloadMine();
  }
  pick();
}

/** Añade a alguien y pasa a tocar esa persona. Hereda los ajustes de sonido y lectura, no el progreso. */
export function join(name: string): boolean {
  if (book.value.list.length >= FULL) return false;
  const id = `p${crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10)}`, { settings } = data.value;
  if (!keepBook({ me: id, list: [...book.value.list, { id, name, tone: freeTone() }] })) return false;
  start({ ...settings, name });
  reloadMine();
  pick();
  return true;
}

/** Quita a la persona que está tocando, con todo lo suyo, y pasa a otra. */
export function leave() {
  const { me: id, list } = book.value, rest = list.filter((p) => p.id !== id);
  if (!rest.length) return;
  use(rest[0].id);
  if (book.value.me === id) return;
  keepBook({ ...book.value, list: rest });
  for (const k of ['tecla.v1', 'tecla.mias']) localStorage.removeItem(slot(k, id));
}

/** Lo que lleva hecho cada persona, para reconocerse en la lista. */
export function summary(id: string): string {
  const d = id === book.value.me ? data.value : peek(id), n = Object.keys(d.lessons).length, m = Object.keys(d.songs).length;
  if (!n && !m) return 'Aún sin empezar';
  return [n && `${n} ${n === 1 ? 'lección' : 'lecciones'}`, m && `${m} ${m === 1 ? 'canción' : 'canciones'}`].filter(Boolean).join(', ');
}
