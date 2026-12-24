import { signal } from '@preact/signals';
import type { Hands, Mode } from '../game/session.ts';

export type Route =
  | { at: 'home' } | { at: 'course' } | { at: 'songs' } | { at: 'free' } | { at: 'settings' } | { at: 'import' } | { at: 'people' }
  | { at: 'lesson'; id: string }
  | { at: 'song'; id: string }
  | { at: 'coach'; id: string; part: number }
  | { at: 'practice'; id: string; mode: Mode; hands: Hands; speed: number };

/** Lo que se guarda en el historial: la pantalla, dónde estaba el desplazamiento y cuántas propias hay detrás. */
type Saved = Route & { y?: number; depth?: number };

const saved = history.state as Saved | null;
export const route = signal<Route>(saved?.at ? saved : { at: 'home' });
let depth = saved?.at ? saved.depth ?? 0 : 0;
history.scrollRestoration = 'manual';

export function go(r: Route, replace = false) {
  if (!replace) {
    history.replaceState({ ...route.value, y: scrollY, depth }, '');
    history.pushState({ ...r, depth: ++depth }, '');
  } else history.replaceState({ ...r, depth }, '');
  show(r, 0);
}
export function back(fallback: Route = { at: 'home' }) {
  if (depth > 0) history.back(); else go(fallback, true);
}
function show(r: Route, y: number) {
  route.value = r;
  const jump = () => scrollTo({ top: y, behavior: 'instant' });
  jump();
  if (y) requestAnimationFrame(() => requestAnimationFrame(jump));
}
addEventListener('popstate', (e) => {
  const s = (e.state as Saved | null) ?? { at: 'home' as const };
  depth = s.depth ?? 0;
  show(s, s.y ?? 0);
});

/** Android pregunta aquí antes de volver: si hay una hoja abierta, el gesto la cierra. */
(window as { __back?: () => boolean }).__back = () => {
  const d = [...document.querySelectorAll('dialog[open]')].pop();
  if (!d) return false;
  d.dispatchEvent(new Event('cancel', { cancelable: true }));
  return true;
};
