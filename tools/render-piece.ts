/** Interpreta una pieza con las muestras de piano y la guarda en WAV, para probar la app con un micrófono simulado.
 *  node tools/render-piece.ts <id> <salida.wav> [velocidad=1] [silencio inicial s=4] [ruido=0.002] [mano R|L|both] */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import type { Piece } from '../src/content/types.ts';

const [id, out, sp = '1', lead = '4', noise = '0.002', hand = 'both'] = process.argv.slice(2);
const load = async (f: string) => { try { return await import(pathToFileURL(f).href); } catch { return {}; } };
const songs: Piece[] = (await load('src/content/songs/index.ts')).songs ?? [];
const course = (await load('src/content/course/index.ts')).course ?? [];
const pieces: Piece[] = [...songs, ...course.flatMap((u: any) => u.lessons.flatMap((l: any) => l.steps.filter((s: any) => s.type === 'play').map((s: any) => s.piece)))];
const piece = pieces.find((p) => p.id === id);
if (!piece) throw new Error('No existe ' + id);
const SR = 48000, spb = 60 / (piece.bpm * Number(sp));
const files: [number, string][] = [[21, 'A0'], [108, 'C8']];
for (let o = 1; o <= 7; o++) for (const [n, s] of [['C', 0], ['Ds', 3], ['Fs', 6], ['A', 9]] as [string, number][]) files.push([12 * (o + 1) + s, n + o]);
const cache = new Map<string, Float32Array>();
const sample = (f: string) => {
  let b = cache.get(f);
  if (!b) { const r = execFileSync('ffmpeg', ['-v', 'error', '-i', `public/samples/piano/${f}.mp3`, '-ac', '1', '-ar', String(SR), '-t', '6', '-f', 'f32le', '-'], { maxBuffer: 1e8 }); b = new Float32Array(r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength)); cache.set(f, b); }
  return b;
};
const notes = piece.notes.filter((n) => hand === 'both' || n.h === hand);
const mix = new Float32Array(Math.ceil((Number(lead) + piece.length * spb + 3) * SR));
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (const n of notes) {
  const [m, f] = files.reduce((a, b) => (Math.abs(b[0] - n.p) < Math.abs(a[0] - n.p) ? b : a));
  const src = sample(f), rate = 2 ** ((n.p - m) / 12);
  const at = Math.floor((Number(lead) + n.t * spb + (rnd() - 0.5) * 0.024) * SR), hold = n.d * spb * 0.95, vel = 0.35 + rnd() * 0.25;
  for (let i = 0; at + i < mix.length; i++) {
    const x = i * rate, k = x | 0;
    if (k + 1 >= src.length) break;
    const t = i / SR, env = t < hold ? 1 : Math.exp(-(t - hold) / 0.09);
    if (env < 1e-3) break;
    mix[at + i] += (src[k] + (src[k + 1] - src[k]) * (x - k)) * vel * env;
  }
}
// Sala pequeña + ruido de fondo + micrófono de móvil (paso alto ~120 Hz)
for (const [d, g] of [[1187, 0.18], [2311, 0.13], [3673, 0.09]]) for (let i = mix.length - 1; i >= d; i--) mix[i] += mix[i - d] * g;
let lp = 0; const a = 1 - Math.exp((-2 * Math.PI * 120) / SR); let peak = 0;
for (let i = 0; i < mix.length; i++) { lp += a * (mix[i] - lp); mix[i] = mix[i] - lp; peak = Math.max(peak, Math.abs(mix[i])); }
const buf = Buffer.alloc(44 + mix.length * 2);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + mix.length * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(mix.length * 2, 40);
for (let i = 0; i < mix.length; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, ((mix[i] / peak) * 0.35 + (rnd() - 0.5) * 2 * Number(noise)) * 32767)) | 0, 44 + i * 2);
writeFileSync(out, buf);
console.log(`${piece.title}: ${notes.length} notas, ${(mix.length / SR).toFixed(1)} s`);
