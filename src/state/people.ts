import { signal } from '@preact/signals';

/** Quién usa la app. Cada persona guarda aparte su progreso y sus canciones. */
export interface Person { id: string; name: string; tone: string }

const KEY = 'tecla.gente', FIRST = '1';
/** Colores de cada persona: los de la app, todos con letra oscura legible encima. */
const TONES = ['#FFC83D', '#8CCBF5', '#F8C9C2', '#B7DDB0', '#D8C6F0', '#F3AE78', '#E9DFD9', '#9FD9CF'];
export const FULL = TONES.length;

interface Book { me: string; list: Person[] }
function read(): Book {
  try {
    const b = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Book | null;
    if (b?.list?.length) return { list: b.list, me: b.list.some((p) => p.id === b.me) ? b.me : b.list[0].id };
  } catch { /* libreta rota: empieza de nuevo con el primer perfil, que conserva sus datos */ }
  return { me: FIRST, list: [{ id: FIRST, name: '', tone: TONES[0] }] };
}

export const book = signal<Book>(read());
export function keepBook(b: Book): boolean {
  try { localStorage.setItem(KEY, JSON.stringify(b)); } catch { return false; }
  book.value = b;
  return true;
}
export const me = () => book.value.list.find((p) => p.id === book.value.me)!;
export const freeTone = () => TONES.find((t) => !book.value.list.some((p) => p.tone === t)) ?? TONES[0];

/** Dónde guarda cada cosa una persona. La primera conserva los nombres de siempre, así no pierde nada al actualizar. */
export const slot = (base: string, id = book.value.me) => (id === FIRST ? base : `${base}.${id}`);

export function rename(name: string) {
  if (me().name !== name) keepBook({ ...book.value, list: book.value.list.map((p) => (p.id === book.value.me ? { ...p, name } : p)) });
}
