import { useMemo, useState } from 'preact/hooks';
import type { Hand, Song } from '../content/types.ts';
import type { Hands, Mode } from '../game/session.ts';
import { recordPart, recordSong } from '../state/store.ts';
import { Practice } from './Practice.tsx';
import { back } from './router.ts';

export interface Part { from: number; to: number }

/** Trozos de una canción, en compases: de dos en dos si es muy corta, de cuatro en cuatro o de ocho en ocho si es larga. */
export function partsOf(s: Song): Part[] {
  const bar = (s.meter[0] * 4) / s.meter[1], bars = Math.max(1, Math.ceil((s.length - s.pickup - 0.05) / bar));
  const size = bars <= 6 ? 2 : bars <= 24 ? 4 : 8, out: Part[] = [];
  for (let a = 1; a <= bars; a += size) out.push({ from: a, to: Math.min(bars, a + size - 1) });
  // Un resto de un compás se queda con el trozo anterior.
  if (out.length > 1 && out.at(-1)!.to === out.at(-1)!.from) { const l = out.pop()!; out.at(-1)!.to = l.to; }
  return out;
}

interface Stage extends Part { part: number; last?: boolean; mode: Mode; hands: Hands; speed: number; title: string; intro?: string; ok?: string }

function plan(s: Song, start: number): Stage[] {
  const parts = partsOf(s), bar = (s.meter[0] * 4) / s.meter[1], out: Stage[] = [];
  const has = (p: Part, h: Hand) => { const a = p.from === 1 ? 0 : s.pickup + (p.from - 1) * bar, b = s.pickup + p.to * bar; return s.notes.some((n) => n.h === h && n.t >= a - 0.02 && n.t < b - 0.02); };
  parts.forEach((p, k) => {
    if (k < start) return;
    const name = parts.length > 1 ? `Parte ${k + 1} de ${parts.length}` : s.title, two = has(p, 'R') && has(p, 'L');
    const add = (x: Omit<Stage, 'part' | 'from' | 'to' | 'title'> & Partial<Stage>) => out.push({ part: k, ...p, title: name, ...x });
    add({ mode: 'listen', hands: 'both', speed: 0.85 });
    if (two) {
      add({ mode: 'wait', hands: 'R', speed: 1, intro: 'Primero la derecha, a tu ritmo.', ok: 'La derecha ya se la sabe.' });
      add({ mode: 'wait', hands: 'L', speed: 1, intro: 'Ahora la izquierda sola.', ok: 'La izquierda también.' });
    }
    add({ mode: 'wait', hands: 'both', speed: 1, intro: two ? 'Las dos manos juntas. Cada nota te espera.' : 'Te toca. Cada nota te espera.', ok: two ? 'Las dos manos ya van juntas.' : 'Las notas ya están en los dedos.' });
    add({ mode: 'tempo', hands: 'both', speed: 0.7, last: true, intro: 'El mismo trozo con el pulso, despacio. Si te pierdes, te espero.', ok: parts.length > 1 ? `Parte ${k + 1} aprendida.` : 'La tienes.' });
    if (k > 0) out.push({ part: k, from: parts[k - 1].from, to: p.to, title: `Partes ${k} y ${k + 1}`, mode: 'wait', hands: 'both', speed: 1, intro: 'Une este trozo con el anterior.', ok: 'Ya se pegan solas.' });
  });
  if (parts.length > 1) out.push({ part: parts.length, from: 1, to: parts.at(-1)!.to, title: 'Entera', mode: 'tempo', hands: 'both', speed: 0.8, intro: 'La canción entera, de principio a fin.', ok: 'Canción aprendida.' });
  return out;
}

/** Aprender una canción por partes: escuchar, cada mano, las dos, con pulso, y unirla a lo anterior. Se avanza tocando. */
export function SongCoach({ song, part }: { song: Song; part: number }) {
  const stages = useMemo(() => plan(song, part), [song, part]);
  const [i, setI] = useState(0);
  const st = stages[i], leave = () => back({ at: 'song', id: song.id });
  if (!st) return null;
  return (
    <Practice key={i} piece={song} title={st.title} intro={st.intro} ok={st.ok} mode={st.mode} hands={st.hands} speed={st.speed} fromBar={st.from} toBar={st.to} lesson onExit={leave}
      onFinish={(r, whole) => { if (!whole) return; if (st.last && r.accuracy >= 0.7) recordPart(song.id, st.part); if (stages.length === i + 1 && st.mode === 'tempo') recordSong(song.id, r.accuracy, r.stars); }}
      onContinue={() => { if (i + 1 < stages.length) setI(i + 1); else leave(); }} />
  );
}
