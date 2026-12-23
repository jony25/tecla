/**
 * Banco de pruebas del detector de notas.
 *
 *   node tools/eval-detector.ts            evaluación completa
 *   node tools/eval-detector.ts --prepare  solo decodifica las muestras a tools/fixtures/pcm
 *
 * Usa muestras reales de piano (Salamander en public/ y, si están en tools/fixtures/dl, los bancos
 * reservados que NO se usaron para entrenar), mezcla secuencias con sala/EQ/ruido de móvil y mide.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { NoteDetector, type DetectorParams } from '../src/audio/detector.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const FIX = path.join(ROOT, 'tools/fixtures');
export const SR = 48000;

// ---------------------------------------------------------------- bancos de muestras

export interface Sample { midi: number; vel: number; off: number; len: number; attack: number; cents: number; peak: number }
export interface Bank { name: string; notes: Sample[]; pcm: Int16Array; }

const PC: Record<string, number> = { C: 0, Cs: 1, Db: 1, D: 2, Ds: 3, Eb: 3, E: 4, F: 5, Fs: 6, Gb: 6, G: 7, Gs: 8, Ab: 8, A: 9, As: 10, Bb: 10, B: 11 };
const nameToMidi = (n: string, shift = 0): number => {
  const m = /^([A-G][sb]?)(-?\d)$/.exec(n.replace('#', 's'))!;
  return PC[m[1]] + 12 * (Number(m[2]) + 1 + shift);
};

type Src = { dir: string; parse: (f: string) => { midi: number; vel: number } | null };
const dl = (s: string) => path.join(FIX, 'dl', s);
const SOURCES: Record<string, Src> = {
  salamander: { dir: path.join(ROOT, 'public/samples/piano'), parse: (f) => ({ midi: nameToMidi(f.replace('.mp3', '')), vel: 2 }) },
  splendid: { dir: dl('splendid'), parse: (f) => { const m = /^(FF|Mp)_(\w+?-?\d)\.ogg$/.exec(f); return m && { midi: nameToMidi(m[2], 1), vel: m[1] === 'FF' ? 3 : 1 }; } },
  knight: { dir: dl('knight'), parse: (f) => { const m = /vl(\d)_rr1_(\w+?-?\d)\.ogg$/.exec(f); return m && { midi: nameToMidi(m[2], 1), vel: Number(m[1]) }; } },
  steinwayb: { dir: dl('steinwayb'), parse: (f) => { const m = /Close_(\w+?\d)_vl(\d)/.exec(f); return m && { midi: nameToMidi(m[1]), vel: Number(m[2]) - 1 }; } },
  fb: { dir: dl('fb'), parse: (f) => ({ midi: nameToMidi(f.replace('.ogg', '')), vel: 2 }) },
  yamahaup: { dir: dl('yamahaup'), parse: (f) => { const m = /Sus_(\w+?\d)_vl(\d)/.exec(f); return m && { midi: nameToMidi(m[1], 1), vel: Number(m[2]) }; } },
  kw: { dir: dl('kw/x/UprightPianoKW-small-SFZ+FLAC-20190703/samples'), parse: (f) => ({ midi: nameToMidi(f.replace('vH.flac', '')), vel: 2 }) },
  iowa: { dir: dl('iowa'), parse: (f) => { const m = /^(mf|ff)_(\d+)\.aiff$/.exec(f); return m && { midi: Number(m[2]), vel: m[1] === 'ff' ? 3 : 2 }; } },
};
export const TRAIN_BANKS = ['salamander', 'splendid', 'knight', 'steinwayb', 'fb'];
export const HELD_OUT_BANKS = ['kw', 'yamahaup', 'iowa'];

export function decode(file: string): Float32Array {
  const b = execFileSync('ffmpeg', ['-v', 'quiet', '-i', file, '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
  return new Float32Array(b.buffer, b.byteOffset, b.byteLength >> 2).slice();
}

/** Instante del ataque: la envolvente (RMS de 2 ms) llega al 15 % del máximo de los 150 ms siguientes. */
function findAttack(x: Float32Array): number {
  const w = 96, h = 24, n = Math.floor((x.length - w) / h);
  const env = new Float32Array(Math.max(1, n));
  let max = 0;
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < w; j++) s += x[i * h + j] ** 2; env[i] = Math.sqrt(s / w); if (env[i] > max) max = env[i]; }
  let k = 0; while (k < n && env[k] < 0.05 * max) k++;
  let m2 = 0; for (let i = k; i < Math.min(n, k + 300); i++) m2 = Math.max(m2, env[i]);
  while (k < n && env[k] < 0.15 * m2) k++;
  return k * h + w / 2;
}

/** Desviación en cents respecto a `midi` (autocorrelación afinada en torno al periodo esperado). */
function measureCents(x: Float32Array, at: number, midi: number): { cents: number; score: number } {
  const n = 24000, s = at + 2400;
  const seg = x.subarray(s, Math.min(x.length, s + n));
  const f0 = 440 * 2 ** ((midi - 69) / 12);
  let best = -1, bc = 0;
  for (let c = -80; c <= 80; c += 2) {
    const f = f0 * 2 ** (c / 1200);
    let e = 0;
    for (let h = 1; h <= (midi > 80 ? 1 : 3); h++) {
      const w = (2 * Math.PI * f * h) / SR; let re = 0, im = 0;
      for (let i = 0; i < seg.length; i += 1) { const g = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / seg.length); re += g * seg[i] * Math.cos(w * i); im += g * seg[i] * Math.sin(w * i); }
      e += re * re + im * im;
    }
    if (e > best) { best = e; bc = c; }
  }
  let tot = 0; for (const v of seg) tot += v * v;
  return { cents: bc, score: best / (tot * seg.length + 1e-9) };
}

export function prepareBank(name: string, force = false): void {
  const pcmDir = path.join(FIX, 'pcm');
  const js = path.join(pcmDir, name + '.json');
  if (!force && fs.existsSync(js)) return;
  const src = SOURCES[name];
  if (!fs.existsSync(src.dir)) return;
  fs.mkdirSync(pcmDir, { recursive: true });
  const notes: Sample[] = []; const parts: Int16Array[] = []; let off = 0;
  for (const f of fs.readdirSync(src.dir).sort()) {
    const p = src.parse(f); if (!p) continue;
    const x = decode(path.join(src.dir, f));
    const at = findAttack(x);
    const start = Math.max(0, at - 960);
    const seg = x.subarray(start, Math.min(x.length, start + SR * 3));
    let peak = 0; for (const v of seg) peak = Math.max(peak, Math.abs(v));
    if (seg.length < SR * 0.25 || peak < 1e-4) { console.log('descartada', name, f); continue; }
    const { cents } = measureCents(x, at, p.midi);
    const y = new Int16Array(seg.length);
    const fade = Math.min(4800, seg.length >> 2);
    for (let i = 0; i < seg.length; i++) y[i] = Math.round((seg[i] / peak) * 32000 * Math.min(1, (seg.length - i) / fade));
    notes.push({ midi: p.midi, vel: p.vel, off, len: y.length, attack: at - start, cents, peak });
    parts.push(y); off += y.length;
  }
  const all = new Int16Array(off); let o = 0; for (const p of parts) { all.set(p, o); o += p.length; }
  fs.writeFileSync(path.join(pcmDir, name + '.i16'), new Uint8Array(all.buffer));
  fs.writeFileSync(js, JSON.stringify(notes));
  console.log(name, notes.length, 'notas', (off * 2 / 1e6).toFixed(0) + ' MB');
}

export function loadBank(name: string): Bank | null {
  const base = path.join(FIX, 'pcm', name);
  if (!fs.existsSync(base + '.json')) return null;
  const b = fs.readFileSync(base + '.i16');
  const sab = new SharedArrayBuffer(b.length); new Uint8Array(sab).set(b);
  return { name, notes: JSON.parse(fs.readFileSync(base + '.json', 'utf8')), pcm: new Int16Array(sab) };
}

// ---------------------------------------------------------------- síntesis de escenas

export type Rng = () => number;
export function rng(seed: number): Rng {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const uni = (r: Rng, a: number, b: number) => a + (b - a) * r();
export const gauss = (r: Rng) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
export const pick = <T>(r: Rng, a: readonly T[]): T => a[Math.min(a.length - 1, Math.floor(r() * a.length))];

export interface Ev { midi: number; t: number; dur: number; /** ganancia lineal */ gain: number; vel?: number }

/** Suma las notas (ataque exactamente en ev.t) sobre `out`. */
export function renderNotes(out: Float32Array, evs: Ev[], bank: Bank, r: Rng, detune = 0, noteJitter = 0): void {
  for (const e of evs) {
    let best = 1e9;
    for (const n of bank.notes) { const d = Math.abs(n.midi - e.midi); if (d < best) best = d; }
    let c = bank.notes.filter((n) => Math.abs(n.midi - e.midi) === best);
    if (e.vel !== undefined) { const b = Math.min(...c.map((n) => Math.abs(n.vel - e.vel!))); c = c.filter((n) => Math.abs(n.vel - e.vel!) === b); }
    const n = pick(r, c);
    const ratio = 2 ** ((e.midi - n.midi + (detune + noteJitter * gauss(r)) / 100) / 12);
    const start = e.t * SR - n.attack / ratio;
    const i0 = Math.max(0, Math.ceil(start));
    const iRel = (e.t + e.dur) * SR;
    const tau = (e.midi >= 91 ? 3 : 0.12 - 0.07 * Math.min(1, Math.max(0, (e.midi - 30) / 50))) * SR;
    const relStep = Math.exp(-1 / tau);
    let g = e.gain / 32768;
    const pcm = bank.pcm, off = n.off, last = n.len - 3;
    for (let i = i0; i < out.length; i++) {
      const p = (i - start) * ratio;
      const k = p | 0;
      if (k >= last) break;
      if (i > iRel) { g *= relStep; if (g < 1e-9) break; }
      const f = p - k, o = off + k;
      const a = k > 0 ? pcm[o - 1] : 0, b = pcm[o], cc = pcm[o + 1], d = pcm[o + 2];
      const c1 = 0.5 * (cc - a), c2 = a - 2.5 * b + 2 * cc - 0.5 * d, c3 = 0.5 * (d - a) + 1.5 * (b - cc);
      out[i] += g * (((c3 * f + c2) * f + c1) * f + b);
    }
  }
}

function fft(re: Float64Array, im: Float64Array, inv: boolean): void {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) {
    const h = len >> 1, ang = ((inv ? 2 : -2) * Math.PI) / len;
    const cs = new Float64Array(h), sn = new Float64Array(h);
    for (let k = 0; k < h; k++) { cs[k] = Math.cos(ang * k); sn[k] = Math.sin(ang * k); }
    for (let i = 0; i < n; i += len) for (let k = 0; k < h; k++) {
      const a = i + k, b = a + h; const xr = re[b] * cs[k] - im[b] * sn[k], xi = re[b] * sn[k] + im[b] * cs[k];
      re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
    }
  }
}

/** Convolución con una sala sintética: reflexiones tempranas + cola exponencial con absorción en agudos. */
export function applyRoom(x: Float32Array, r: Rng, rt: number, wetDb: number): Float32Array {
  const L = Math.min(40000, Math.round(rt * SR * 1.1)), N = 65536, B = N - L;
  const ir = new Float64Array(N);
  let e = 0, lp = 0;
  const damp = uni(r, 0.25, 0.7);
  for (let i = 200; i < L; i++) { lp += damp * (gauss(r) - lp); const v = lp * Math.exp((-6.9 * i) / (rt * SR)) * Math.min(1, i / 1500); ir[i] = v; e += v * v; }
  for (let k = 0; k < 9; k++) { const i = Math.round(uni(r, 60, 1700)); const v = uni(r, -1, 1) * Math.exp(-i / 900) * Math.sqrt(e / 4 + 1e-12); ir[i] += v; e += v * v; }
  const g = Math.sqrt(10 ** (wetDb / 10) / (e + 1e-12));
  for (let i = 0; i < L; i++) ir[i] *= g;
  ir[0] += 1;
  const hi = new Float64Array(N); fft(ir, hi, false);
  const out = new Float32Array(x.length), re = new Float64Array(N), im = new Float64Array(N);
  // Dos bloques reales por FFT compleja
  for (let s = 0; s < x.length; s += 2 * B) {
    re.fill(0); im.fill(0);
    for (let i = 0; i < B; i++) { if (s + i < x.length) re[i] = x[s + i]; if (s + B + i < x.length) im[i] = x[s + B + i]; }
    fft(re, im, false);
    for (let i = 0; i < N; i++) { const a = re[i] * ir[i] - im[i] * hi[i]; im[i] = re[i] * hi[i] + im[i] * ir[i]; re[i] = a; }
    fft(re, im, true);
    for (let i = 0; i < N; i++) { if (s + i < out.length) out[s + i] += re[i] / N; if (s + B + i < out.length) out[s + B + i] += im[i] / N; }
  }
  return out;
}

type BiquadType = 'hp' | 'lp' | 'peak' | 'low' | 'high';
export function biquad(x: Float32Array, type: BiquadType, f: number, q: number, db = 0): void {
  const w = (2 * Math.PI * Math.min(f, SR * 0.48)) / SR, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q), A = 10 ** (db / 40);
  let b0: number, b1: number, b2: number, a0: number, a1: number, a2: number;
  if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (type === 'peak') { b0 = 1 + al * A; b1 = -2 * c; b2 = 1 - al * A; a0 = 1 + al / A; a1 = -2 * c; a2 = 1 - al / A; }
  else {
    const k = 2 * Math.sqrt(A) * al, z = type === 'low' ? 1 : -1;
    b0 = A * (A + 1 - z * (A - 1) * c + k); b1 = 2 * z * A * (A - 1 - z * (A + 1) * c); b2 = A * (A + 1 - z * (A - 1) * c - k);
    a0 = A + 1 + z * (A - 1) * c + k; a1 = -2 * z * (A - 1 + z * (A + 1) * c); a2 = A + 1 + z * (A - 1) * c - k;
  }
  b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) { const v = x[i]; const y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = Math.abs(y) < 1e-20 ? 0 : y; x[i] = y; }
}

export const rms = (x: Float32Array): number => { let s = 0; for (const v of x) s += v * v; return Math.sqrt(s / Math.max(1, x.length)); };
/** Nivel de referencia: percentil 80 del RMS por tramos de 50 ms (ignora los silencios). */
export function loudness(x: Float32Array): number {
  const n = 2400, a: number[] = [];
  for (let i = 0; i + n <= x.length; i += n) { let s = 0; for (let j = 0; j < n; j++) s += x[i + j] ** 2; a.push(Math.sqrt(s / n)); }
  a.sort((p, q) => p - q); return a[Math.floor(a.length * 0.8)] ?? 0;
}
export function addNoise(x: Float32Array, r: Rng, level: number, color: 'white' | 'pink' | 'brown'): void {
  const n = new Float32Array(x.length); let a = 0, b = 0, c = 0, d = 0;
  for (let i = 0; i < n.length; i++) {
    const w = 2 * r() + 2 * r() - 2;
    if (color === 'white') n[i] = w;
    else if (color === 'pink') { a = 0.99765 * a + w * 0.099046; b = 0.963 * b + w * 0.2965164; c = 0.57 * c + w * 1.0526913; n[i] = a + b + c + w * 0.1848; }
    else { d = 0.996 * d + w * 0.09; n[i] = d; }
  }
  const g = level / (rms(n) + 1e-12); for (let i = 0; i < n.length; i++) x[i] += g * n[i];
}

// ---------------------------------------------------------------- escenas de prueba

const dB = (x: number) => 10 ** (x / 20);
export interface Scene { kind: string; evs: Ev[]; secs: number; /** notas esperadas fijas por tramo, para las trampas */ traps?: { t0: number; t1: number; expect: number[]; forbidden: number[]; type: string }[] }

const CHORDS: number[][] = [[0, 4, 7], [0, 3, 7], [0, 5, 9], [0, 4, 9], [0, 4, 7, 12], [0, 4, 7, 10], [0, 3, 7, 10], [0, 5, 7, 12], [0, 4, 7, 11]];
function scenes(seed: number): Scene[] {
  const r = rng(seed); const out: Scene[] = [];
  const h = () => gauss(r) * 0.006; const g = (a = 0) => dB(-10 + a + uni(r, -5, 5));
  const mk = (kind: string, f: (ev: Ev[]) => number, traps?: Scene['traps']) => { const evs: Ev[] = []; const secs = f(evs) + 1; out.push({ kind, evs: evs.sort((a, b) => a.t - b.t), secs, traps }); };
  mk('sueltas', (e) => { const ms = Array.from({ length: 64 }, (_, i) => 33 + i); for (let i = 63; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ms[i], ms[j]] = [ms[j], ms[i]]; } let t = 0.5; for (const m of ms) { e.push({ midi: m, t, dur: 0.55, gain: g(), vel: 1 + Math.floor(r() * 3) }); t += 0.75; } return t; });
  for (const bpm of [60, 100, 140]) mk('escalas', (e) => { let t = 0.4; const st = 30 / bpm; const root = 48 + Math.floor(r() * 12); for (const d of [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24, 23, 21, 19, 17, 16, 14, 12, 11, 9, 7, 5, 4, 2, 0]) { e.push({ midi: root + d, t: t + h(), dur: st * uni(r, 0.85, 1.1), gain: g() }); t += st; } return t; });
  mk('repetidas', (e) => { let t = 0.4; for (const [m, st] of [[60, 0.5], [67, 0.3], [48, 0.4], [76, 0.2], [55, 0.25], [72, 0.15], [84, 0.25], [43, 0.35]]) { for (let i = 0; i < 6; i++) { e.push({ midi: m, t: t + h(), dur: st * uni(r, 0.7, 0.95), gain: g() }); t += st; } t += 0.35; } return t; });
  for (const bpm of [72, 108]) mk('dos manos', (e) => { const b = 60 / bpm; let t = 0.4; const sc = [0, 2, 4, 5, 7, 9, 11]; let d = 7; const key = 60 + Math.floor(r() * 7) - 3; const prog = [0, 5, 3, 4, 0, 3, 4, 0];
    for (const p of prog) { const root = key - 24 + sc[p] - (sc[p] > 6 ? 12 : 0); const pat = bpm < 100 ? [0, 7, 12, 7] : [0, -1, 7, -1]; pat.forEach((o, i) => { if (o >= 0) e.push({ midi: root + o, t: t + i * b + h(), dur: b * 0.95, gain: g(-3) }); });
      let u = 0; while (u < 4) { const st = pick(r, [0.5, 0.5, 1, 1, 1.5]); d = Math.max(3, Math.min(14, d + Math.round(gauss(r) * 1.8))); e.push({ midi: key + sc[d % 7] + 12 * Math.floor(d / 7), t: t + u * b + h(), dur: Math.min(st, 4 - u) * b * 0.95, gain: g(1) }); u += st; } t += 4 * b; } return t; });
  mk('acordes', (e) => { let t = 0.4; for (let i = 0; i < 24; i++) { const root = 45 + Math.floor(r() * 27); const c = pick(r, CHORDS); const st = pick(r, [0.6, 0.9, 1.2]); for (const o of c) e.push({ midi: root + o, t: t + h(), dur: st * 0.9, gain: g() }); if (r() < 0.4) e.push({ midi: root - 12 - (root > 60 ? 12 : 0), t: t + h(), dur: st * 0.9, gain: g(-2) }); t += st; } return t; });
  mk('octavas', (e) => { let t = 0.4; for (let i = 0; i < 20; i++) { const m = 36 + Math.floor(r() * 44); e.push({ midi: m, t: t + h(), dur: 0.55, gain: g() }, { midi: m + 12, t: t + h(), dur: 0.55, gain: g() }); t += 0.7; } return t; });
  // Trampas: se espera X y suena otra cosa
  const traps: NonNullable<Scene['traps']> = [];
  mk('trampas', (e) => { let t = 0.5; for (let i = 0; i < 66; i++) { const x = 45 + Math.floor(r() * 36); const off = [12, -12, 1, -1, 12, -12, 1, -1, 2, 19, -19][i % 11]; const y = x + off; if (y < 33 || y > 96) continue; e.push({ midi: y, t, dur: 0.6, gain: g(3) }); traps.push({ t0: t - 0.1, t1: t + 0.8, expect: [x], forbidden: [x], type: Math.abs(off) === 12 ? 'octava' : Math.abs(off) <= 2 ? 'semitono' : 'doceava' }); t += 0.9; } return t; }, traps);
  const t2: NonNullable<Scene['traps']> = [];
  mk('trampas acorde', (e) => { let t = 0.5; for (let i = 0; i < 24; i++) { const root = 48 + Math.floor(r() * 20); const c = pick(r, [[0, 4, 7], [0, 3, 7], [0, 5, 9]]); const w = Math.floor(r() * 3); const kind = i % 3; const played = c.map((o, k) => root + o + (k === w && kind === 0 ? pick(r, [1, -1]) : 0)); if (kind === 1) played.splice(w, 1); if (kind === 2) played[w] += w === 0 ? 12 : -12;
      const bad = root + c[w]; if (played.includes(bad)) continue; for (const m of played) e.push({ midi: m, t: t + h(), dur: 0.7, gain: g(2) }); t2.push({ t0: t - 0.1, t1: t + 0.9, expect: c.map((o) => root + o), forbidden: [bad], type: ['acorde ±1', 'acorde sin nota', 'acorde ±8ª'][kind] }); t += 1; } return t; }, t2);
  return out;
}

export type Cond = 'limpio' | 'móvil' | 'duro';
/** Micrófono de móvil: paso alto, inclinación, resonancias, sala y ruido. */
export function phone(x: Float32Array, r: Rng, cond: Cond): Float32Array {
  if (cond === 'limpio') { const y = x.slice(); addNoise(y, r, loudness(x) * dB(-55), 'pink'); return y; }
  const hard = cond === 'duro'; const lvl0 = loudness(x);
  const y = applyRoom(x, r, hard ? 0.6 : 0.4, hard ? -2 : -7);
  biquad(y, 'hp', hard ? 220 : 180, 0.7); if (hard) biquad(y, 'hp', 150, 0.7);
  biquad(y, 'high', 2500, 0.7, hard ? -6 : 3); biquad(y, 'peak', uni(r, 700, 1500), 1.2, 4); biquad(y, 'peak', uni(r, 2500, 5000), 2, hard ? -7 : -4);
  addNoise(y, r, (loudness(y) || lvl0) * dB(hard ? -22 : -34), 'pink');
  const gain = dB(hard ? -38 : -28) / (loudness(y) || 1); for (let i = 0; i < y.length; i++) y[i] *= gain; return y;
}

export interface Hit { midi: number; time: number; emit: number; conf: number; vel: number }
/** Pasa el audio en bloques de 1024 como lo haría el micrófono. */
export function listen(det: NoteDetector, x: Float32Array, sr: number, expectAt?: (t: number, hits: Hit[]) => number[] | null): Hit[] {
  const out: Hit[] = []; let prev = '';
  for (let i = 0; i + 1024 <= x.length; i += 1024) {
    const t = i / sr;
    if (expectAt) { const e = expectAt(t, out); const k = String(e); if (k !== prev) { det.setExpected(e); prev = k; } }
    for (const n of det.process(x.subarray(i, i + 1024), t)) out.push({ midi: n.midi, time: n.time, emit: t + 1024 / sr, conf: n.confidence, vel: n.velocity });
  }
  return out;
}
interface Score { tp: number; fp: number; fn: number; lat: number[]; latLow: number[]; dt: number[]; miss: Record<string, number>; extra: Record<string, number> }
const zero = (): Score => ({ tp: 0, fp: 0, fn: 0, lat: [], latLow: [], dt: [], miss: {}, extra: {} });
function score(s: Score, evs: Ev[], hits: Hit[]): void {
  const used = new Set<number>();
  for (const e of evs) { let b = -1, bd = 0.09; hits.forEach((h, i) => { const d = Math.abs(h.time - e.t); if (h.midi === e.midi && !used.has(i) && d < bd) { bd = d; b = i; } });
    if (b < 0) { s.fn++; const k = String(Math.floor(e.midi / 12) - 1); s.miss[k] = (s.miss[k] ?? 0) + 1; } else { used.add(b); s.tp++; (e.midi < 48 ? s.latLow : s.lat).push(hits[b].emit - e.t); s.dt.push(hits[b].time - e.t); } }
  hits.forEach((h, i) => { if (used.has(i)) return; s.fp++; const near = evs.filter((e) => e.t - 0.05 < h.time && e.t + 0.5 > h.time).map((e) => h.midi - e.midi).sort((a, b) => Math.abs(a) - Math.abs(b)); const k = near.length ? (near[0] === 0 ? 'doble' : [12, 19, 24, -12, 1, -1, 28, 31, -19, 7, -24].find((q) => near.includes(q))?.toString() ?? 'otra') : 'nada'; s.extra[k] = (s.extra[k] ?? 0) + 1; });
}

export interface Wait { groups: number; stuck: number; early: number; lat: number[] }
/**
 * Modo espera del juego: solo se esperan las notas que faltan del grupo actual y el siguiente empieza en cuanto se
 * completa. stuck = grupos bien tocados que no avanzan; early = notas dadas por buenas antes de tocarlas.
 */
export function waitMode(evs: Ev[], det: NoteDetector, x: Float32Array, sr: number): Wait {
  const groups: { t: number; notes: Set<number> }[] = [];
  for (const e of evs) { const g = groups[groups.length - 1]; if (g && e.t - g.t < 0.06) g.notes.add(e.midi); else groups.push({ t: e.t, notes: new Set([e.midi]) }); }
  const w: Wait = { groups: groups.length, stuck: 0, early: 0, lat: [] }; let g = 0; let left = new Set(groups[0].notes); det.setExpected([...left]);
  const next = () => { g++; left = new Set(groups[g]?.notes ?? []); det.setExpected([...left]); };
  for (let i = 0; i + 1024 <= x.length && g < groups.length; i += 1024) {
    const now = (i + 1024) / sr; const limit = Math.max(groups[g].t + 0.35, Math.min(groups[g].t + 0.8, (groups[g + 1]?.t ?? 1e9) + 0.02));
    if (now > limit) { w.stuck++; next(); if (g >= groups.length) break; }
    for (const n of det.process(x.subarray(i, i + 1024), i / sr)) { if (!left.has(n.midi)) continue; if (now < groups[g].t - 0.02) w.early++; left.delete(n.midi); if (left.size === 0) { w.lat.push(now - groups[g].t); next(); if (g >= groups.length) break; } else det.setExpected([...left]); }
  }
  return w;
}

export interface Report { bank: string; cond: Cond; free: Record<string, Score>; exp: Record<string, Score>; wait: Record<string, Wait>; traps: Record<string, [number, number]>; ms: number; hops: number }
const TRAP_KINDS = new Set(['trampas', 'trampas acorde']);
export function evaluate(bank: Bank, cond: Cond, seed: number, sr = SR, params: Partial<DetectorParams> = {}): Report {
  const make = () => { const d = new NoteDetector(sr); Object.assign(d.params, params); return d; };
  const rep: Report = { bank: bank.name, cond, free: {}, exp: {}, wait: {}, traps: {}, ms: 0, hops: 0 }; const r = rng(seed * 7 + 5);
  for (const sc of scenes(seed)) {
    let x: Float32Array = new Float32Array(Math.ceil(sc.secs * SR)); renderNotes(x, sc.evs, bank, r, cond === 'limpio' ? 0 : uni(r, -20, 20)); x = phone(x, r, cond);
    if (sr !== SR) { const n = Math.floor((x.length * sr) / SR), y = new Float32Array(n); for (let i = 0; i < n; i++) { const p = (i * SR) / sr, k = p | 0; y[i] = x[k] + (p - k) * ((x[k + 1] ?? 0) - x[k]); } x = y; }
    if (TRAP_KINDS.has(sc.kind)) {
      const hits = listen(make(), x, sr, (t) => sc.traps!.find((q) => t >= q.t0 && t < q.t1)?.expect ?? null);
      for (const q of sc.traps!) { const c = (rep.traps[q.type] ??= [0, 0]); c[1]++; if (hits.some((h) => q.forbidden.includes(h.midi) && h.emit > q.t0 && h.emit < q.t1 + 0.05)) c[0]++; }
      continue;
    }
    const t0 = performance.now(); const free = listen(make(), x, sr); rep.ms += performance.now() - t0; rep.hops += x.length / 1024;
    score((rep.free[sc.kind] ??= zero()), sc.evs, free);
    // Con partitura, como el juego a tempo: se esperan las notas cercanas a "ahora" que aún no se han acertado
    score((rep.exp[sc.kind] ??= zero()), sc.evs, listen(make(), x, sr, (t, hits) => [...new Set(sc.evs.filter((e) => e.t - t < 0.32 && t - e.t < 0.36 && !hits.some((h) => h.midi === e.midi && Math.abs(h.time - e.t) < 0.15)).map((e) => e.midi))]));
    rep.wait[sc.kind] = waitMode(sc.evs, make(), x, sr);
  }
  return rep;
}

/** Falsas notas por minuto con sonidos que no son piano */
export function rejections(params: Partial<DetectorParams> = {}): Record<string, [number, number]> {
  const out: Record<string, [number, number]> = {}; const r = rng(4242);
  const run = (name: string, x: Float32Array) => { const d = new NoteDetector(SR); Object.assign(d.params, params); const h = listen(d, x, SR); const c = (out[name] ??= [0, 0]); c[0] += h.length; c[1] += x.length / SR; };
  const lvl = (x: Float32Array, db: number) => { const g = dB(db) / (loudness(x) || rms(x) || 1); return x.map((v) => Math.max(-1, Math.min(1, v * g))); };
  run('silencio digital', new Float32Array(SR * 20));
  { const x = new Float32Array(SR * 40); addNoise(x, r, dB(-58), 'pink'); run('ruido de sala', x); }
  { const x = new Float32Array(SR * 40); addNoise(x, r, dB(-35), 'white'); run('ruido fuerte', x); }
  { const x = new Float32Array(SR * 20); addNoise(x, r, dB(-60), 'pink'); for (let h = 1; h < 10; h++) for (let i = 0; i < x.length; i++) x[i] += (0.01 / h) * Math.sin((2 * Math.PI * 50 * h * i) / SR + h); run('zumbido 50 Hz', x); }
  for (const f of [1000, 1500, 2093]) { const x = new Float32Array(SR * 15); addNoise(x, r, dB(-60), 'pink'); for (let t = 0.5; t < 14; t += 0.5) for (let i = 0; i < 1400; i++) x[Math.floor(t * SR) + i] += 0.1 * Math.sin((2 * Math.PI * f * i) / SR) * Math.exp(-i / 380); run('metrónomo', x); }
  { const x = new Float32Array(SR * 20); addNoise(x, r, dB(-60), 'pink'); let k = 0; for (let t = 0.5; t < 19; t += 0.5, k++) { const f = k % 4 ? 1500 : 2100; for (let i = 0; i < 2200; i++) x[Math.floor(t * SR) + i] += 0.12 * (2 / Math.PI) * Math.asin(Math.sin((2 * Math.PI * f * i) / SR)) * Math.min(1, i / 96) * 10 ** (-3.6 * Math.max(0, i - 96) / 2060) ; } run('metrónomo de la app', x); }
  { const x = new Float32Array(SR * 20); addNoise(x, r, dB(-60), 'pink'); for (let t = 0.5; t < 19; t += 0.45) { const c = uni(r, 900, 2500); const b = new Float32Array(4800); for (let i = 0; i < b.length; i++) b[i] = gauss(r) * Math.exp(-i / 500); biquad(b, 'peak', c, 1.5, 14); for (let i = 0; i < b.length; i++) x[Math.floor(t * SR) + i] += 0.05 * b[i]; } run('palmadas sint.', x); }
  const files = (d: string) => { const q = dl(d); return fs.existsSync(q) ? fs.readdirSync(q).filter((f) => /\.(mp3|wav|ogg)$/.test(f)).map((f) => path.join(q, f)) : []; };
  for (const f of files('speech')) { const x = lvl(decode(f), -26); run('voz real', x.slice(0, SR * 60)); run('voz con sala', phone(x.slice(0, SR * 40), r, 'móvil')); }
  for (const f of files('esc')) run('ruidos ESC-50', lvl(decode(f), -26));
  return out;
}

// ---------------------------------------------------------------- informe

const med = (a: number[], q = 0.5) => { if (!a.length) return NaN; const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(b.length * q))]; };
const f3 = (x: number) => (Number.isNaN(x) ? '  -  ' : x.toFixed(3)); const ms = (x: number) => (x * 1000).toFixed(0).padStart(4);
const prf = (s: Score) => { const p = s.tp / (s.tp + s.fp || 1), rr = s.tp / (s.tp + s.fn || 1); return [p, rr, (2 * p * rr) / (p + rr || 1)]; };
function merge(a: Score[]): Score { const o = zero(); for (const s of a) { o.tp += s.tp; o.fp += s.fp; o.fn += s.fn; o.lat.push(...s.lat); o.latLow.push(...s.latLow); o.dt.push(...s.dt); for (const k in s.miss) o.miss[k] = (o.miss[k] ?? 0) + s.miss[k]; for (const k in s.extra) o.extra[k] = (o.extra[k] ?? 0) + s.extra[k]; } return o; }
export { merge, prf, med };
export function print(reps: Report[], label: string): void {
  if (!reps.length) return;
  console.log('\n### ' + label);
  console.log('escena          | libre  P     R     F1   | esperado P    R     F1   | lat med p95  graves | dt med |p95|');
  const kinds = Object.keys(reps[0].free);
  for (const k of [...kinds, 'TOTAL']) { const a = merge(reps.flatMap((q) => (k === 'TOTAL' ? Object.values(q.free) : [q.free[k]]))), b = merge(reps.flatMap((q) => (k === 'TOTAL' ? Object.values(q.exp) : [q.exp[k]]))); const [p, rr, f] = prf(a), [p2, r2, f2] = prf(b);
    console.log(`${k.padEnd(15)} | ${f3(p)} ${f3(rr)} ${f3(f)}   | ${f3(p2)} ${f3(r2)} ${f3(f2)}    | ${ms(med(b.lat))} ${ms(med(b.lat, 0.95))}  ${ms(med(b.latLow))}  | ${ms(med(b.dt))} ${ms(med(b.dt.map(Math.abs), 0.95))}`);
    if (k === 'TOTAL') { console.log('  fallos por octava (libre/esp):', JSON.stringify(a.miss), JSON.stringify(b.miss)); console.log('  notas de más por intervalo (libre/esp):', JSON.stringify(a.extra), JSON.stringify(b.extra)); } }
  const wt = kinds.map((k) => { const a = reps.map((q) => q.wait[k]); return { k, g: a.reduce((s, q) => s + q.groups, 0), st: a.reduce((s, q) => s + q.stuck, 0), ea: a.reduce((s, q) => s + q.early, 0) }; });
  console.log('  modo espera (atascos, adelantos / grupos):', wt.map((q) => `${q.k} ${q.st},${q.ea}/${q.g}`).join(' · '), `=> atasco ${((100 * wt.reduce((s, q) => s + q.st, 0)) / wt.reduce((s, q) => s + q.g, 0)).toFixed(1)} % adelanto ${((100 * wt.reduce((s, q) => s + q.ea, 0)) / wt.reduce((s, q) => s + q.g, 0)).toFixed(1)} %`);
  const tr: Record<string, [number, number]> = {}; for (const q of reps) for (const k in q.traps) { (tr[k] ??= [0, 0])[0] += q.traps[k][0]; tr[k][1] += q.traps[k][1]; }
  const tot = Object.values(tr).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
  console.log('  trampas aceptadas:', Object.entries(tr).map(([k, v]) => `${k} ${v[0]}/${v[1]}`).join(', '), `=> ${((100 * tot[0]) / tot[1]).toFixed(1)} %`);
}

const isMain = isMainThread && process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
const arg = (n: string, d: string) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };

if (!isMainThread && workerData?.evalJob) {
  const w = workerData as { banks: Bank[] };
  parentPort!.on('message', (j: { bank: number; cond: Cond; seed: number; sr: number } | 'rej' | null) => {
    if (j === null) { parentPort!.close(); return; }
    parentPort!.postMessage(j === 'rej' ? { rej: rejections() } : { rep: evaluate(w.banks[j.bank], j.cond, j.seed, j.sr) });
  });
} else if (isMain) {
  if (process.argv.includes('--prepare')) for (const n of Object.keys(SOURCES)) prepareBank(n, process.argv.includes('--force'));
  else {
    const t0 = performance.now(); const names = arg('banks', ['salamander', ...HELD_OUT_BANKS].join(',')).split(','); for (const n of names) prepareBank(n);
    const banks = names.map(loadBank).filter((b): b is Bank => b !== null); const seeds = Number(arg('seeds', '1')); const conds = arg('conds', 'limpio,móvil,duro').split(',') as Cond[];
    const jobs: unknown[] = ['rej']; banks.forEach((_, b) => { for (const cond of conds) for (let s = 1; s <= seeds; s++) jobs.push({ bank: b, cond, seed: s * 31 + b * 7 + Number(arg('seed', '0')), sr: s % 2 || seeds < 2 ? 48000 : 44100 }); });
    const reps: Report[] = []; let rej: Record<string, [number, number]> = {};
    await Promise.all(Array.from({ length: Number(arg('threads', '6')) }, () => new Promise<void>((ok, bad) => {
      const w = new Worker(new URL(import.meta.url), { workerData: { evalJob: true, banks } }); const next = () => w.postMessage(jobs.length ? jobs.shift() : null);
      w.on('message', (m) => { if (m.rej) rej = m.rej; else reps.push(m.rep); next(); }).on('error', bad).on('exit', () => ok()); next();
    })));
    if (process.argv.includes('--each')) for (const b of banks) for (const c of conds) print(reps.filter((q) => q.bank === b.name && q.cond === c), b.name + ' / ' + c);
    print(reps.filter((q) => TRAIN_BANKS.includes(q.bank)), 'Piano visto al entrenar (Salamander)');
    for (const c of conds) print(reps.filter((q) => !TRAIN_BANKS.includes(q.bank) && q.cond === c), 'Pianos reservados / ' + c);
    if (conds.length > 1) print(reps.filter((q) => !TRAIN_BANKS.includes(q.bank)), 'Pianos reservados / todo');
    console.log('\nfalsas notas con otros sonidos (n en s):', Object.entries(rej).map(([k, v]) => `${k} ${v[0]} en ${v[1].toFixed(0)}s`).join(' | '));
    console.log(`CPU por bloque de 1024: ${(reps.reduce((a, q) => a + q.ms, 0) / reps.reduce((a, q) => a + q.hops, 0)).toFixed(2)} ms (con ${arg('threads', '6')} hilos a la vez) · total ${((performance.now() - t0) / 1000).toFixed(0)} s`);
  }
}
