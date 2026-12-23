import { audio } from '../audio/piano.ts';
/** currentTime avanza a saltos (sobre todo en Android). Lo suavizamos contra performance.now(). */
let off: number | null = null;
export function clock(): number {
  const c = audio(), p = performance.now() / 1000, raw = c.currentTime - p;
  if (off === null || Math.abs(raw - off) > 0.06) off = raw; else off += (raw - off) * 0.05;
  return p + off;
}
