/** Pasa WAV interpretados por el detector y la sesión con tempo, sin navegador: aciertos y notas falsas. node tools/test-listen.ts wav id velocidad silencio */
import { readFileSync } from 'node:fs';
import { NoteDetector } from '../src/audio/detector.ts';
import { songs } from '../src/content/songs/index.ts';
import { Session } from '../src/game/session.ts';
const [wav, id, sp, lead = '4'] = process.argv.slice(2);
const p = songs.find((s) => s.id === id)!, b = readFileSync(wav), n = (b.length - 44) >> 1, SR = 48000;
const s = new Session(p, { mode: 'tempo', hands: 'both', speed: Number(sp), window: 0.24, grace: 0.17, ear: true });
const d = new NoteDetector(SR), t0 = Number(lead) + s.pos / s.rate; // instante en que la sesión arranca para que t=0 caiga en `lead`
const block = new Float32Array(1024); const missed: string[] = [], wrong: string[] = [], lat: number[] = [];
let started = false;
for (let i = 0; i + 1024 <= n; i += 1024) {
  for (let k = 0; k < 1024; k++) block[k] = b.readInt16LE(44 + (i + k) * 2) / 32768;
  const now = (i + 1024) / SR;
  if (!started && now >= t0) { s.start(t0); started = true; }
  if (started) { d.setExpected(s.expected()); }
  for (const e of d.process(block, i / SR)) if (started) { const v = s.input(e.midi, e.time, e.confidence > 0.6); if (v.kind === 'hit') lat.push(now - e.time); if (v.kind === 'wrong') wrong.push(`${e.midi}@${s.pos.toFixed(1)}`); }
  if (started) s.tick(now);
}
for (const x of s.notes) if (x.state !== 'hit') missed.push(`${x.p}${x.h}@${x.t}`);
const r = s.result(); lat.sort((a, c) => a - c);
console.log(`${id} x${sp}: ${r.hits}/${r.total} (${(100 * r.hits / r.total).toFixed(1)} %), de más ${r.wrong}, aviso medio ${(1000 * (lat[lat.length >> 1] ?? 0)).toFixed(0)} ms\n  perdidas: ${missed.slice(0, 14).join(' ') || '-'}\n  falsas: ${wrong.slice(0, 14).join(' ') || '-'}`);
