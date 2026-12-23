import type { INoteDetector, NoteOn } from './detector-types.ts';
import { NETWORK } from './detector-templates.ts';

/**
 * Etapa de señal del detector de notas: diezmado -> dos FFT (ventana larga y corta, asimétricas
 * para reaccionar antes) -> espectro logarítmico de 3 bandas por semitono en dB con suelo de ruido
 * adaptativo. Todo queda en un historial circular que consulta la red de decisión (detector.ts).
 *
 * Sin DOM ni dependencias, y sin reservas de memoria por trama.
 */

export const BINS_PER_SEMITONE = 3;
export const LO_MIDI = 22;
export const HI_MIDI = 124;
/** Bandas logarítmicas por espectro */
export const NB = (HI_MIDI - LO_MIDI) * BINS_PER_SEMITONE + 1;
/** Tramas guardadas en el historial (potencia de 2) */
export const HIST = 32;
/** Paso entre tramas, en segundos (512 muestras a 48 kHz) */
export const HOP_SECONDS = 512 / 48000;

const LONG_SECONDS = 4096 / 24000;
const SHORT_SECONDS = 1200 / 24000;
const DB = 10 / Math.LN10;

/** FFT real -> espectro de potencia. n potencia de 2. */
export class PowerFFT {
  readonly n: number;
  private readonly m: number;
  private readonly re: Float64Array;
  private readonly im: Float64Array;
  private readonly rev: Uint32Array;
  private readonly cos: Float64Array;
  private readonly sin: Float64Array;
  private readonly rc: Float64Array;
  private readonly rs: Float64Array;

  constructor(n: number) {
    this.n = n;
    const m = (this.m = n >> 1);
    this.re = new Float64Array(m);
    this.im = new Float64Array(m);
    this.rev = new Uint32Array(m);
    const bits = Math.log2(m);
    for (let i = 0; i < m; i++) {
      let r = 0;
      for (let b = 0; b < bits; b++) if (i & (1 << b)) r |= 1 << (bits - 1 - b);
      this.rev[i] = r;
    }
    // Giros consecutivos por etapa (acceso lineal a memoria)
    this.cos = new Float64Array(m);
    this.sin = new Float64Array(m);
    for (let half = 1; half < m; half <<= 1)
      for (let k = 0; k < half; k++) {
        const a = (-Math.PI * k) / half;
        this.cos[half + k] = Math.cos(a);
        this.sin[half + k] = Math.sin(a);
      }
    this.rc = new Float64Array(m + 1);
    this.rs = new Float64Array(m + 1);
    for (let k = 0; k <= m; k++) {
      const a = (-2 * Math.PI * k) / n;
      this.rc[k] = Math.cos(a);
      this.rs[k] = Math.sin(a);
    }
  }

  /** x: n muestras ya enventanadas. out: n/2+1 potencias |X|². */
  power(x: Float64Array, out: Float64Array): void {
    const { m, re, im, rev, cos, sin, rc, rs } = this;
    for (let i = 0; i < m; i++) {
      const j = rev[i] << 1;
      re[i] = x[j];
      im[i] = x[j + 1];
    }
    // Dos primeras etapas juntas (radix-4 sin multiplicaciones)
    for (let i = 0; i < m; i += 4) {
      const ar = re[i], ai = im[i], br = re[i + 1], bi = im[i + 1];
      const cr = re[i + 2], ci = im[i + 2], dr = re[i + 3], di = im[i + 3];
      const s0r = ar + br, s0i = ai + bi, d0r = ar - br, d0i = ai - bi;
      const s1r = cr + dr, s1i = ci + di, d1r = cr - dr, d1i = ci - di;
      re[i] = s0r + s1r; im[i] = s0i + s1i;
      re[i + 2] = s0r - s1r; im[i + 2] = s0i - s1i;
      re[i + 1] = d0r + d1i; im[i + 1] = d0i - d1r;
      re[i + 3] = d0r - d1i; im[i + 3] = d0i + d1r;
    }
    for (let half = 4; half < m; half <<= 1) {
      const step = half << 1;
      for (let i = 0; i < m; i += step)
        for (let k = 0, a = i, b = i + half; k < half; k++, a++, b++) {
          const wr = cos[half + k], wi = sin[half + k];
          const xr = re[b] * wr - im[b] * wi;
          const xi = re[b] * wi + im[b] * wr;
          re[b] = re[a] - xr;
          im[b] = im[a] - xi;
          re[a] += xr;
          im[a] += xi;
        }
    }
    out[0] = (re[0] + im[0]) ** 2;
    out[m] = (re[0] - im[0]) ** 2;
    for (let k = 1; k < m; k++) {
      const c = m - k;
      const er = 0.5 * (re[k] + re[c]), ei = 0.5 * (im[k] - im[c]);
      const or = 0.5 * (im[k] + im[c]), oi = -0.5 * (re[k] - re[c]);
      const xr = er + or * rc[k] - oi * rs[k];
      const xi = ei + or * rs[k] + oi * rc[k];
      out[k] = xr * xr + xi * xi;
    }
  }
}

/** Una resolución: ventana + FFT + banco de filtros triangulares en log-frecuencia. */
class Resolution {
  readonly len: number;
  readonly fft: PowerFFT;
  readonly power: Float64Array;
  readonly binHz: number;
  private readonly win: Float64Array;
  private readonly x: Float64Array;
  private readonly lobe: Float64Array;
  private readonly start = new Int32Array(NB);
  private readonly count = new Int32Array(NB);
  private readonly weights: Float64Array;
  private static readonly MAXW = 160;
  private static readonly LOBE_STEP = 8;
  private static readonly LOBE_BINS = 10;

  constructor(rate: number, seconds: number, fftSize: number) {
    this.len = Math.min(fftSize, Math.round(seconds * rate));
    this.fft = new PowerFFT(fftSize);
    this.power = new Float64Array(fftSize / 2 + 1);
    this.binHz = rate / fftSize;
    this.x = new Float64Array(fftSize);
    this.win = new Float64Array(this.len);
    let sum = 0;
    for (let i = 0; i < this.len; i++) {
      // seno² con el eje deformado: máximo a ~2/3, más peso a lo reciente
      const u = Math.pow((i + 0.5) / this.len, 1.7);
      this.win[i] = Math.sin(Math.PI * u) ** 2;
      sum += this.win[i];
    }
    for (let i = 0; i < this.len; i++) this.win[i] *= 2 / sum;
    // |W|² alrededor de un tono, para normalizar cada filtro (seno de amplitud 1 = 0 dB)
    const n = Resolution.LOBE_BINS * Resolution.LOBE_STEP + 1;
    this.lobe = new Float64Array(n);
    for (let j = 0; j < n; j++) {
      const w = (2 * Math.PI * j) / Resolution.LOBE_STEP / fftSize;
      const cr = Math.cos(w), ci = Math.sin(w);
      let a = 1, b = 0, re = 0, im = 0;
      for (let i = 0; i < this.len; i++) {
        re += this.win[i] * a;
        im += this.win[i] * b;
        const t = a * cr - b * ci;
        b = a * ci + b * cr;
        a = t;
      }
      this.lobe[j] = (re * re + im * im) / 4;
    }
    this.weights = new Float64Array(NB * Resolution.MAXW);
    this.tune(0);
  }

  /** Recoloca el banco de filtros para un piano desafinado `cents`. */
  tune(cents: number): void {
    const { binHz } = this;
    const last = this.power.length - 1;
    const ratio = Math.pow(2, 1 / (12 * BINS_PER_SEMITONE)) - 1;
    for (let b = 0; b < NB; b++) {
      const f = 440 * Math.pow(2, (LO_MIDI + b / BINS_PER_SEMITONE - 69 + cents / 100) / 12);
      const c = f / binHz;
      const half = Math.max(1, (f * ratio) / binHz);
      const k0 = Math.max(1, Math.ceil(c - half + 1e-9));
      const k1 = Math.min(last, Math.floor(c + half - 1e-9));
      this.start[b] = k0;
      const n = c + half > last ? 0 : Math.min(Resolution.MAXW, k1 - k0 + 1);
      this.count[b] = n;
      let resp = 0;
      const off = b * Resolution.MAXW;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(k0 + i - c);
        const w = 1 - d / half;
        this.weights[off + i] = w;
        const l = d * Resolution.LOBE_STEP;
        const li = l | 0;
        if (li + 1 < this.lobe.length) resp += w * (this.lobe[li] + (l - li) * (this.lobe[li + 1] - this.lobe[li]));
      }
      if (resp > 0) for (let i = 0; i < n; i++) this.weights[off + i] /= resp;
    }
  }

  /** ring: buffer circular (tamaño potencia de 2); end: índice tras la última muestra. */
  analyse(ring: Float64Array, end: number, out: Float64Array): void {
    const { len, x, win, power, start, count, weights } = this;
    const mask = ring.length - 1;
    for (let i = 0, j = end - len; i < len; i++, j++) x[i] = ring[j & mask] * win[i];
    this.fft.power(x, power);
    for (let b = 0; b < NB; b++) {
      const k = start[b], n = count[b], off = b * Resolution.MAXW;
      let s = 0;
      for (let i = 0; i < n; i++) s += weights[off + i] * power[k + i];
      out[b] = s;
    }
  }
}

/** Suelo de ruido por banda: mínimo móvil (~4-5 s) del espectro suavizado. */
class NoiseFloor {
  private readonly smooth = new Float64Array(NB);
  private readonly cur = new Float64Array(NB);
  /** Mínimos de los tres tramos anteriores */
  private readonly past = [new Float64Array(NB), new Float64Array(NB), new Float64Array(NB)];
  private slot = 0;
  /** Umbral en potencia por debajo del cual todo se aplana */
  readonly mask = new Float64Array(NB);
  private readonly logs = new Float64Array(NB);
  private n = 0;
  meanDb = -110;

  private readonly marginDb: number;

  constructor(marginDb: number) {
    this.marginDb = marginDb;
    this.reset();
  }

  reset(): void {
    this.smooth.fill(0);
    this.cur.fill(1e9);
    for (const p of this.past) p.fill(1e9);
    this.mask.fill(1e-11);
    this.meanDb = -110;
    this.n = 0;
  }

  update(p: Float64Array): void {
    const { smooth, cur, mask, logs } = this;
    const a = this.n === 0 ? 1 : 0.25;
    for (let b = 0; b < NB; b++) {
      smooth[b] += a * (p[b] - smooth[b]);
      if (smooth[b] < cur[b]) cur[b] = smooth[b];
    }
    this.n++;
    if (this.n % 120 === 0) {
      this.past[this.slot].set(cur);
      this.slot = (this.slot + 1) % 3;
      cur.set(smooth);
    }
    if (this.n % 8 !== 1) return;
    // El ruido es ancho de banda: un parcial sostenido no debe subir el suelo más que sus vecinas.
    const [p0, p1, p2] = this.past;
    let sum = 0;
    for (let b = 0; b < NB; b++) sum += logs[b] = DB * Math.log(Math.min(cur[b], p0[b], p1[b], p2[b]) + 1e-11);
    this.meanDb = sum / NB;
    const W = 18;
    let acc = 0, cnt = 0;
    for (let b = 0; b < W; b++) { acc += logs[b]; cnt++; }
    for (let b = 0; b < NB; b++) {
      if (b + W < NB) { acc += logs[b + W]; cnt++; }
      if (b - W - 1 >= 0) { acc -= logs[b - W - 1]; cnt--; }
      const f = Math.min(logs[b], acc / cnt + 2);
      mask[b] = Math.exp((f + this.marginDb) / DB);
    }
  }
}

export class FrontEnd {
  readonly sampleRate: number;
  /** Frecuencia tras diezmar */
  readonly rate: number;
  /** Muestras de entrada por trama */
  readonly hopIn: number;
  /** Historial circular en dB: fila = trama & (HIST-1) */
  readonly long = new Float32Array(HIST * NB);
  readonly short = new Float32Array(HIST * NB);
  /** Máximo del espectro largo, por trama */
  readonly peak = new Float32Array(HIST).fill(-110);
  /** Nivel medio del suelo de ruido, por trama (dB) */
  readonly noise = new Float32Array(HIST).fill(-110);
  /** Energía de cada subtrama (HOP/4) en dB, para fechar ataques */
  readonly frameEnergy = new Float32Array(HIST).fill(-110);
  /** Tramas producidas */
  frames = 0;
  readonly longRes: Resolution;
  private readonly shortRes: Resolution;
  private readonly factor: number;
  private readonly hop: number;
  private readonly fir: Float64Array;
  private readonly tail: Float64Array;
  private tailPos = 0;
  private phase = 0;
  private readonly ring = new Float64Array(8192);
  private pos = 0;
  private sinceHop = 0;
  private energy = 0;
  private readonly pl = new Float64Array(NB);
  private readonly ps = new Float64Array(NB);
  private readonly nl = new NoiseFloor(7);
  private readonly ns = new NoiseFloor(7);
  /** Retardo del filtro de diezmado, en segundos */
  readonly delay: number;

  constructor(sampleRate: number) {
    this.sampleRate = sampleRate;
    this.factor = Math.max(1, Math.round(sampleRate / 24000));
    this.rate = sampleRate / this.factor;
    this.hop = Math.round(HOP_SECONDS * this.rate);
    this.hopIn = this.hop * this.factor;
    const taps = this.factor === 1 ? 1 : 20 * this.factor + 1;
    this.fir = new Float64Array(taps);
    const mid = (taps - 1) / 2;
    let sum = 0;
    for (let i = 0; i < taps; i++) {
      const t = (i - mid) / this.factor;
      const sinc = t === 0 ? 1 : Math.sin(Math.PI * t) / (Math.PI * t);
      const w = taps === 1 ? 1 : 0.42 + 0.5 * Math.cos((Math.PI * (i - mid)) / (mid + 1)) + 0.08 * Math.cos((2 * Math.PI * (i - mid)) / (mid + 1));
      sum += this.fir[i] = sinc * w;
    }
    for (let i = 0; i < taps; i++) this.fir[i] /= sum;
    this.delay = mid / sampleRate;
    this.tail = new Float64Array(64 * Math.ceil((taps + 1) / 64) * 2);
    const n = this.rate > 30000 ? 8192 : 4096;
    this.longRes = new Resolution(this.rate, LONG_SECONDS, n);
    this.shortRes = new Resolution(this.rate, SHORT_SECONDS, n / 2);
    this.reset();
  }

  reset(): void {
    this.long.fill(-110);
    this.short.fill(-110);
    this.peak.fill(-110);
    this.noise.fill(-110);
    this.frameEnergy.fill(-110);
    this.ring.fill(0);
    this.tail.fill(0);
    this.nl.reset();
    this.ns.reset();
    this.frames = 0;
    this.sinceHop = 0;
    this.energy = 0;
  }

  tune(cents: number): void {
    this.longRes.tune(cents);
    this.shortRes.tune(cents);
  }

  /**
   * Consume muestras desde `from` hasta completar una trama o agotar el bloque.
   * Devuelve el índice siguiente al último consumido; `ready` indica si hay trama nueva.
   */
  ready = false;
  feed(block: Float32Array, from: number): number {
    const { factor, fir, tail, ring, hop } = this;
    const taps = fir.length, half = tail.length >> 1;
    let tp = this.tailPos, ph = this.phase, pos = this.pos, since = this.sinceHop, en = this.energy;
    let i = from;
    const n = block.length;
    this.ready = false;
    while (i < n) {
      const v = block[i++];
      const s = v === v ? v : 0; // NaN -> 0
      // Doble escritura: la convolución lee siempre un tramo contiguo
      tail[tp] = s;
      tail[tp + half] = s;
      tp = tp + 1 === half ? 0 : tp + 1;
      if (++ph < factor) continue;
      ph = 0;
      let acc = 0;
      const base = tp + half - taps;
      for (let k = 0; k < taps; k++) acc += fir[k] * tail[base + k];
      ring[pos] = acc;
      pos = (pos + 1) & 8191;
      en += acc * acc;
      if (++since === hop) {
        this.ready = true;
        break;
      }
    }
    this.tailPos = tp;
    this.phase = ph;
    this.pos = pos;
    if (this.ready) {
      this.sinceHop = 0;
      this.energy = 0;
      this.analyse(DB * Math.log(en / hop + 1e-11));
    } else {
      this.sinceHop = since;
      this.energy = en;
    }
    return i;
  }

  private analyse(energyDb: number): void {
    const row = this.frames & (HIST - 1);
    const off = row * NB;
    const { pl, ps, long, short } = this;
    this.longRes.analyse(this.ring, this.pos, pl);
    this.shortRes.analyse(this.ring, this.pos, ps);
    this.nl.update(pl);
    this.ns.update(ps);
    const ml = this.nl.mask, ms = this.ns.mask;
    let peak = -110;
    for (let b = 0; b < NB; b++) {
      const a = pl[b] > ml[b] ? pl[b] : ml[b];
      const c = ps[b] > ms[b] ? ps[b] : ms[b];
      const da = DB * Math.log(a + 1e-11);
      long[off + b] = da;
      short[off + b] = DB * Math.log(c + 1e-11);
      if (da > peak) peak = da;
    }
    this.peak[row] = peak;
    this.noise[row] = this.nl.meanDb;
    this.frameEnergy[row] = energyDb;
    this.frames++;
  }
}

// ---------------------------------------------------------------- rasgos por nota

export const PITCH_LO = 21;
export const PITCHES = 88;
export const REGIONS = 6;

/** Inarmonicidad típica de un piano según la tecla */
const inharmonicity = (m: number): number => Math.exp(0.0926 * m - 13.64) + Math.exp(-0.0847 * m - 5.82);

/** Qué mira una red: posiciones del espectro relativas a cada nota, y con qué retardos (en tramas) */
export class Layout {
  readonly lags: readonly number[];
  readonly stream: Uint8Array;
  readonly max3: Uint8Array;
  /** Banda de cada rasgo para cada nota, -1 si cae fuera del espectro */
  readonly bins: Int16Array;
  /** Rasgos espectrales por nota y trama */
  readonly nf: number;

  constructor(lags: readonly number[], add: (put: (stream: 0 | 1, h: number, offset?: number, max3?: boolean) => void) => void) {
    const spec: [number, number, number, boolean][] = [];
    add((stream, h, offset = 0, max3 = false) => spec.push([stream, h, offset, max3]));
    this.lags = lags;
    this.nf = spec.length;
    this.stream = Uint8Array.from(spec, (q) => q[0]);
    this.max3 = Uint8Array.from(spec, (q) => (q[3] ? 1 : 0));
    this.bins = new Int16Array(PITCHES * spec.length);
    for (let p = 0; p < PITCHES; p++)
      spec.forEach(([, h, offset], j) => {
        const m = PITCH_LO + p, B = inharmonicity(m);
        const stretch = Number.isInteger(h) ? 6 * Math.log2((1 + B * h * h) / (1 + B)) : 0;
        const b = Math.round((m + 12 * Math.log2(h) + stretch - LO_MIDI) * BINS_PER_SEMITONE) + offset;
        this.bins[p * spec.length + j] = b < 1 || b > NB - 2 ? -1 : b;
      });
  }
}

/** Red principal: armónicos con vecinos a ±1/3 y ±1 semitono, y submúltiplos para no confundir octavas. */
export const MAIN = new Layout([0, 2, 4, 7, 11, 16], (put) => {
  for (const h of [1, 2, 3, 4]) for (const o of [-3, -1, 0, 1, 3]) put(0, h, o);
  for (const h of [5, 6, 7, 8]) { put(0, h, -3); put(0, h, 0, true); put(0, h, 3); }
  for (const h of [9, 10, 11, 12, 14, 16]) put(0, h, 0, true);
  for (const h of [10, 12]) { put(0, h, -3); put(0, h, 3); }
  for (const h of [1 / 2, 3 / 2, 5 / 2, 7 / 2, 1 / 3, 2 / 3, 4 / 3, 5 / 3, 1 / 4, 3 / 4, 5 / 4, 1 / 5, 2 / 5, 3 / 5, 4 / 5, 6 / 5]) put(0, h, 0, true);
  for (const h of [1, 2, 3, 4]) { put(1, h, -3); put(1, h, 0, true); put(1, h, 3); }
  for (const h of [5, 6, 8]) put(1, h, 0, true);
  for (const h of [1 / 2, 3 / 2, 5 / 2, 2 / 3, 4 / 3]) put(1, h, 0, true);
});
/** Filtro previo barato: decide qué notas merece la pena evaluar con la red principal. */
export const PRE = new Layout([0, 7], (put) => {
  for (const h of [1, 2, 3, 4, 5, 6, 8, 10, 1 / 2, 1 / 3, 3 / 2, 2 / 3]) put(0, h, 0, true);
  for (const h of [1, 2, 3, 4]) put(1, h, 0, true);
});
/** Codificación suave del registro del teclado */
export const REGION = new Float32Array(PITCHES * REGIONS);
for (let p = 0; p < PITCHES; p++)
  for (let r = 0; r < REGIONS; r++) REGION[p * REGIONS + r] = Math.max(0, 1 - Math.abs((p / (PITCHES - 1)) * (REGIONS - 1) - r));

// ---------------------------------------------------------------- redes de decisión

const RANGE_DB = 60;

export interface PackedWeights { h1: number; h2: number; scales: number[]; data: string }

/** Lee tensores de enteros de 16 bits en base64 y los traspone a [salida][entrada] */
class Unpacker {
  private readonly bin: string;
  private readonly scales: number[];
  private pos = 0;
  private k = 0;
  constructor(p: PackedWeights) {
    this.bin = atob(p.data);
    this.scales = p.scales;
  }
  tensor(inputs: number, outputs: number): Float64Array {
    const t = new Float64Array(inputs * outputs), scale = this.scales[this.k++], { bin } = this;
    for (let i = 0; i < inputs; i++)
      for (let j = 0; j < outputs; j++, this.pos += 2)
        t[j * inputs + i] = (((bin.charCodeAt(this.pos) | (bin.charCodeAt(this.pos + 1) << 8)) << 16) >> 16) * scale;
    return t;
  }
}

/** out[j] = relu(w[j]·x[from..from+n] + b[j]) */
function dense(w: Float64Array, b: Float64Array, x: Float64Array, from: number, n: number, out: Float64Array, to: number): void {
  const m = b.length, n4 = n - 3;
  for (let j = 0, k = 0; j < m; j++) {
    let s0 = b[j], s1 = 0, s2 = 0, s3 = 0, i = 0, q = from;
    for (; i < n4; i += 4, k += 4, q += 4) {
      s0 += w[k] * x[q];
      s1 += w[k + 1] * x[q + 1];
      s2 += w[k + 2] * x[q + 2];
      s3 += w[k + 3] * x[q + 3];
    }
    for (; i < n; i++, k++, q++) s0 += w[k] * x[q];
    const s = s0 + s1 + s2 + s3;
    out[to + j] = s > 0 ? s : 0;
  }
}

/** Estado común de la trama que se evalúa */
interface Frame { fe: FrontEnd; cur: number; k: number; c: number; snr: number }

/** Perceptrón compartido por las 88 notas: la capa 1 es común a todos los retardos y la 2 los combina. */
class PitchNet {
  private readonly layout: Layout;
  private readonly inputs: number;
  private readonly h1: number;
  private readonly w1: Float64Array;
  private readonly b1: Float64Array;
  private readonly w2: Float64Array;
  private readonly b2: Float64Array;
  private readonly w3: Float64Array;
  private readonly b3: Float64Array;
  private readonly x: Float64Array;
  private readonly i2: Float64Array;
  private readonly o2: Float64Array;
  private readonly rows: Int32Array;
  private readonly means: Float64Array;
  /** Salidas: logit de ataque, logit de "sonando", edad del ataque (en décimas de segundo) */
  onset = 0;
  sounding = 0;
  age = 0;

  constructor(layout: Layout, packed: PackedWeights) {
    this.layout = layout;
    const n = (this.inputs = layout.nf + 2 + REGIONS), nl = layout.lags.length;
    const { h1, h2 } = packed;
    this.h1 = h1;
    const n2 = nl * h1 + 1 + REGIONS;
    const u = new Unpacker(packed);
    this.w1 = u.tensor(n, h1);
    this.b1 = u.tensor(1, h1);
    this.w2 = u.tensor(n2, h2);
    this.b2 = u.tensor(1, h2);
    this.w3 = u.tensor(h2, 3);
    this.b3 = u.tensor(1, 3);
    this.x = new Float64Array(n);
    this.i2 = new Float64Array(n2);
    this.o2 = new Float64Array(h2);
    this.rows = new Int32Array(nl);
    this.means = new Float64Array(nl * 2);
  }

  /** Prepara lo que no depende de la nota */
  begin({ fe, cur, k, c }: Frame): void {
    const { rows, means } = this, { lags } = this.layout;
    const { long, short } = fe;
    for (let l = 0; l < lags.length; l++) {
      const row = (rows[l] = ((cur - lags[l]) & (HIST - 1)) * NB);
      let a = 0, b = 0;
      for (let i = row, end = row + NB; i < end; i++) {
        const u = long[i] * k + c, v = short[i] * k + c;
        if (u > 0) a += u;
        if (v > 0) b += v < 1 ? v : 1;
      }
      means[l * 2] = a / NB;
      means[l * 2 + 1] = b / NB;
    }
  }

  run({ fe, k, c, snr }: Frame, p: number): void {
    const { x, i2, o2, h1, w3, b3, inputs, rows, means } = this;
    const { bins, nf, stream, max3, lags } = this.layout;
    const nl = lags.length, base = p * nf, reg = p * REGIONS;
    for (let r = 0; r < REGIONS; r++) x[nf + 2 + r] = REGION[reg + r];
    for (let l = 0; l < nl; l++) {
      const row = rows[l];
      for (let j = 0; j < nf; j++) {
        const b = bins[base + j];
        if (b < 0) { x[j] = 0; continue; }
        const src = stream[j] === 1 ? fe.short : fe.long, o = row + b;
        let v = src[o];
        if (max3[j] === 1) {
          const lo = src[o - 1], hi = src[o + 1];
          if (lo > v) v = lo;
          if (hi > v) v = hi;
        }
        v = v * k + c;
        x[j] = v > 0 ? (v < 1 ? v : 1) : 0;
      }
      x[nf] = means[l * 2];
      x[nf + 1] = means[l * 2 + 1];
      dense(this.w1, this.b1, x, 0, inputs, i2, l * h1);
    }
    let q = nl * h1;
    i2[q++] = snr;
    for (let r = 0; r < REGIONS; r++) i2[q++] = REGION[reg + r];
    dense(this.w2, this.b2, i2, 0, q, o2, 0);
    let y0 = b3[0], y1 = b3[1], y2 = b3[2];
    const h2 = o2.length;
    for (let j = 0; j < h2; j++) {
      const s = o2[j];
      if (s === 0) continue;
      y0 += s * w3[j];
      y1 += s * w3[h2 + j];
      y2 += s * w3[2 * h2 + j];
    }
    this.onset = y0;
    this.sounding = y1;
    this.age = y2;
  }
}

/** Notas emparentadas (en semitonos) que mira el refinador: vecinas, armónicos y subarmónicos */
const RELATED = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 7, -7, 8, -8, 9, -9, 12, -12, 16, -16, 19, -19, 24, -24, 28, -28];

/** Segunda opinión: integra los logits de las tramas previas y los de las notas emparentadas. */
class Refiner {
  /** Historial de logits recortados a [-4, 8] y divididos entre 4 */
  readonly z = new Float32Array(HIST * PITCHES).fill(-1);
  private readonly x = new Float64Array(6 + RELATED.length * 2 + REGIONS + 2);
  private readonly w1: Float64Array;
  private readonly b1: Float64Array;
  private readonly w2: Float64Array;
  private readonly b2: Float64Array;
  private readonly h: Float64Array;
  /** Máximos por nota en las tramas t..t-2 y t-3..t-8 */
  private readonly recent = new Float64Array(PITCHES);
  private readonly before = new Float64Array(PITCHES);
  private crowd = 0;

  constructor(packed: PackedWeights) {
    const u = new Unpacker(packed);
    const n = this.x.length, { h1 } = packed;
    this.w1 = u.tensor(n, h1);
    this.b1 = u.tensor(1, h1);
    this.w2 = u.tensor(h1, 1);
    this.b2 = u.tensor(1, 1);
    this.h = new Float64Array(h1);
  }

  begin(cur: number): void {
    const { z, recent, before } = this;
    let n = 0;
    for (let p = 0; p < PITCHES; p++) {
      let a = -1, b = -1;
      for (let k = 0; k < 9; k++) {
        const v = z[((cur - k) & (HIST - 1)) * PITCHES + p];
        if (k < 3) { if (v > a) a = v; } else if (v > b) b = v;
      }
      recent[p] = a;
      before[p] = b;
      if (z[(cur & (HIST - 1)) * PITCHES + p] > 0) n++;
    }
    this.crowd = n * 0.1;
  }

  run(cur: number, p: number, snr: number): number {
    const { z, x, recent, before, h } = this;
    const at = (k: number) => z[((cur - k) & (HIST - 1)) * PITCHES + p];
    x[0] = at(0);
    x[1] = at(1);
    x[2] = at(2);
    x[3] = at(3);
    x[4] = at(5);
    let m = -1;
    for (let k = 6; k <= 10; k++) { const v = at(k); if (v > m) m = v; }
    x[5] = m;
    let q = 6;
    for (let i = 0; i < RELATED.length; i++) {
      const o = p + RELATED[i], ok = o >= 0 && o < PITCHES;
      x[q++] = ok ? recent[o] : -1;
      x[q++] = ok ? before[o] : -1;
    }
    for (let r = 0; r < REGIONS; r++) x[q++] = REGION[p * REGIONS + r];
    x[q++] = snr;
    x[q++] = this.crowd;
    dense(this.w1, this.b1, x, 0, q, h, 0);
    let y = this.b2[0];
    for (let j = 0; j < h.length; j++) y += h[j] * this.w2[j];
    return y;
  }
}

// ---------------------------------------------------------------- detector

const NONE: NoteOn[] = [];
const NEVER = -1e9;
/** Intervalos (semitonos) con los que una nota se confunde fácilmente */
const RIVALS = [1, -1, 2, -2, 12, -12, 19, -19, 24, -24, 28, -28, 7, -7, 5, -5];

/** Umbrales de decisión, en logits del refinador */
export interface DetectorParams {
  /** Escucha libre */
  free: number;
  /** Con partitura: notas esperadas y no esperadas */
  expected: number;
  unexpected: number;
  /** Por encima de umbral + strong se acepta en una sola trama; si no, hacen falta dos seguidas */
  strong: number;
  /** Separación mínima entre dos ataques de la misma nota (s) */
  minGap: number;
  /** Edad mínima (s) del ataque para aplicar el margen de nota esperada, y ventaja que anula ese margen */
  mature: number;
  rival: number;
  /** Logit mínimo del filtro previo */
  prefilter: number;
}

export class NoteDetector implements INoteDetector {
  readonly active: Set<number> = new Set();
  level = 0;
  tuningCents = 0;
  readonly params: DetectorParams = { free: 0.6, expected: -0.8, unexpected: 1.6, strong: 1.2, minGap: 0.075, mature: 0.05, rival: 0.5, prefilter: -5.2 };

  private readonly fe: FrontEnd;
  private readonly pre: PitchNet;
  private readonly main: PitchNet;
  private readonly refiner: Refiner;
  private readonly view: Frame;
  private readonly candidate = new Uint8Array(PITCHES);
  private readonly age = new Float64Array(PITCHES);
  /** Logit refinado de la trama anterior y de la actual */
  private readonly prev = new Float64Array(PITCHES).fill(-9);
  readonly logit = new Float64Array(PITCHES).fill(-9);
  /** Máximo reciente del logit refinado, con caída lenta */
  private readonly peak = new Float64Array(PITCHES).fill(-9);
  private readonly lastOnset = new Float64Array(PITCHES).fill(NEVER);
  private readonly silent = new Uint8Array(PITCHES);
  private readonly expected = new Uint8Array(PITCHES);
  private hasExpected = false;
  /** Reloj del audio en la última trama, y desde cuándo se espera cada nota */
  private clock = 0;
  private readonly expectedSince = new Float64Array(PITCHES);
  private readonly firedAt = new Float64Array(PITCHES).fill(NEVER);
  private readonly firedExpected = new Uint8Array(PITCHES);
  private nextTime = NaN;
  private meanLevel = NaN;
  // Afinación
  private readonly devs = new Float64Array(15);
  private readonly sorted = new Float64Array(15);
  private devCount = 0;
  private applied = 0;
  private probe = -1;
  private probeFrame = 0;

  constructor(sampleRate: number) {
    this.fe = new FrontEnd(sampleRate);
    this.pre = new PitchNet(PRE, NETWORK.pre);
    this.main = new PitchNet(MAIN, NETWORK.main);
    this.refiner = new Refiner(NETWORK.refiner);
    this.view = { fe: this.fe, cur: 0, k: 1 / RANGE_DB, c: 0, snr: 0 };
  }

  setExpected(midis: number[] | null): void {
    const { expected, expectedSince } = this;
    this.hasExpected = midis !== null;
    for (let p = 0; p < PITCHES; p++) {
      const now = midis !== null && midis.includes(PITCH_LO + p) ? 1 : 0;
      if (now === 1 && expected[p] === 0) expectedSince[p] = this.clock;
      expected[p] = now;
    }
  }

  /** Olvida el audio anterior. Conserva la afinación aprendida y las notas esperadas. */
  reset(): void {
    this.fe.reset();
    this.refiner.z.fill(-1);
    this.prev.fill(-9);
    this.logit.fill(-9);
    this.peak.fill(-9);
    this.lastOnset.fill(NEVER);
    this.firedAt.fill(NEVER);
    this.expectedSince.fill(NEVER);
    this.active.clear();
    this.level = 0;
    this.probe = -1;
    this.nextTime = NaN;
  }

  process(block: Float32Array, time: number): NoteOn[] {
    const { fe } = this, n = block.length;
    // Un salto en el tiempo (pestaña dormida, micro reconectado) invalida el historial
    if (Math.abs(time - this.nextTime) > 0.25) this.reset();
    this.nextTime = time + n / fe.sampleRate;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += block[i] * block[i];
    const db = 10 * Math.log10(sum / Math.max(1, n) + 1e-12);
    const target = Math.min(1, Math.max(0, (db + 65) / 55));
    this.level += (target > this.level ? 0.6 : 0.12) * (target - this.level);
    let out = NONE;
    let i = 0;
    while (i < n) {
      i = fe.feed(block, i);
      if (fe.ready && fe.frames > 16) out = this.frame(time + i / fe.sampleRate - fe.delay, out);
    }
    return out;
  }

  private frame(now: number, out: NoteOn[]): NoteOn[] {
    const { fe, pre, main, refiner, view, params, candidate, prev, logit, age } = this;
    const cur = fe.frames - 1, row = (cur & (HIST - 1)) * PITCHES;
    this.clock = now;
    prev.set(logit);
    logit.fill(-9);
    refiner.z.fill(-1, row, row + PITCHES);
    let ref = -75;
    for (let k = 0; k <= 16; k++) {
      const v = fe.peak[(cur - k) & (HIST - 1)];
      if (v > ref) ref = v;
    }
    const snr = (ref - fe.noise[cur & (HIST - 1)]) / RANGE_DB;
    view.cur = cur;
    view.c = 1 - ref * view.k;
    view.snr = Math.min(1.5, Math.max(0, snr));

    const { peak } = this;
    // 1) Filtro previo sobre las 88 notas
    pre.begin(view);
    let count = 0;
    for (let p = 0; p < PITCHES; p++) {
      pre.run(view, p);
      count += candidate[p] = pre.onset > params.prefilter ? 1 : 0;
      if (candidate[p] === 0 && peak[p] > -9) peak[p] -= 0.4;
    }
    // 2) Red principal solo en las candidatas (y, de vez en cuando, en las que ya suenan)
    const check = this.active.size > 0 && cur % 6 === 0;
    if (count > 0 || check) main.begin(view);
    if (count > 0) {
      for (let p = 0; p < PITCHES; p++) {
        if (candidate[p] === 0) continue;
        main.run(view, p);
        age[p] = main.age * 0.1;
        const y = main.onset;
        refiner.z[row + p] = (y < -4 ? -4 : y > 8 ? 8 : y) * 0.25;
      }
      // 3) Refinado y decisión
      refiner.begin(cur);
      for (let p = 0; p < PITCHES; p++) {
        if (candidate[p] === 0 || refiner.z[row + p] <= -1) continue;
        const y = (logit[p] = refiner.run(cur, p, view.snr));
        peak[p] = Math.max(y, peak[p] - 0.4);
        const t = now - Math.min(0.15, Math.max(0.015, age[p]));
        const thr = this.hasExpected ? this.threshold(p, y, t, age[p]) : params.free;
        if (y < thr || (y < thr + params.strong && prev[p] < thr)) continue;
        if (t - this.lastOnset[p] < params.minGap) continue;
        this.lastOnset[p] = t;
        this.firedAt[p] = now;
        this.firedExpected[p] = this.expected[p];
        if (out === NONE) out = [];
        out.push({ midi: PITCH_LO + p, time: t, confidence: 1 / (1 + Math.exp(-y)), velocity: this.velocity(p) });
        this.active.add(PITCH_LO + p);
        this.silent[p] = 0;
        if (this.probe < 0 && p >= 27 && p <= 63 && y > 2) {
          this.probe = p;
          this.probeFrame = cur + 6;
        }
      }
    }
    if (check)
      for (const m of this.active) {
        const p = m - PITCH_LO;
        if (now - this.lastOnset[p] < 0.15) continue;
        main.run(view, p);
        this.silent[p] = main.sounding < -0.5 ? this.silent[p] + 1 : 0;
        if (this.silent[p] >= 2) this.active.delete(m);
      }
    if (this.probe >= 0 && cur >= this.probeFrame) {
      this.measureTuning(this.probe);
      this.probe = -1;
    }
    this.onFrame?.(now, logit);
    return out;
  }

  /**
   * Umbral con partitura. Una nota esperada solo recibe margen si las pruebas están maduras y ninguna
   * nota confundible (octava, vecina, armónico) que no se esperaba junto a ella explica mejor el sonido.
   */
  private threshold(p: number, y: number, t: number, age: number): number {
    const { params, expected, expectedSince, firedAt, firedExpected, lastOnset, peak } = this;
    if (expected[p] === 0) return params.unexpected;
    let rival = false;
    for (const d of RIVALS) {
      const q = p + d;
      if (q < 0 || q >= PITCHES || expected[q] === 1) continue;
      // Ya acertada en el mismo acorde: el juego la quita de las esperadas, pero no compite con p
      if (firedExpected[q] === 1 && expectedSince[p] <= firedAt[q]) continue;
      // Sonó a la vez que p cuando p aún no se esperaba: casi seguro es su armónico
      if (Math.abs(lastOnset[q] - t) < 0.06) return params.unexpected;
      if (peak[q] > y + params.rival && peak[q] > 0) rival = true;
    }
    return rival || age < params.mature ? Math.max(params.free, params.expected) : params.expected;
  }

  /** Solo para las pruebas */
  onFrame: ((time: number, logit: Float64Array) => void) | null = null;

  /** Intensidad relativa al nivel medio de lo tocado hasta ahora */
  private velocity(p: number): number {
    const { fe } = this, row = ((fe.frames - 1) & (HIST - 1)) * NB;
    let e = -110;
    for (let j = MAIN.nf * p, end = j + 20; j < end; j++) {
      const b = MAIN.bins[j];
      if (b >= 0 && fe.short[row + b] > e) e = fe.short[row + b];
    }
    if (Number.isNaN(this.meanLevel)) this.meanLevel = e;
    const v = 0.6 + (e - this.meanLevel) / 36;
    this.meanLevel += 0.08 * (e - this.meanLevel);
    return Math.min(1, Math.max(0.05, v));
  }

  /** Desviación del pico real de un armónico entre 400 y 1600 Hz; se usa la mediana de las últimas notas. */
  private measureTuning(p: number): void {
    const { power, binHz } = this.fe.longRes;
    const f0 = 440 * Math.pow(2, (PITCH_LO + p - 69 + this.applied / 100) / 12);
    const h = Math.max(1, Math.ceil(400 / f0));
    const c = (f0 * h) / binHz, span = c * 0.032;
    let best = -1, k = 0;
    for (let i = Math.max(2, Math.round(c - span)); i <= Math.round(c + span); i++) if (power[i] > best) { best = power[i]; k = i; }
    if (best <= 0 || power[k - 1] > best || power[k + 1] > best) return;
    const a = Math.log(power[k - 1] + 1e-20), b = Math.log(best), d = Math.log(power[k + 1] + 1e-20);
    const den = a - 2 * b + d;
    const peak = k + (den < 0 ? (0.5 * (a - d)) / den : 0);
    this.devs[this.devCount++ % this.devs.length] = this.applied + 1200 * Math.log2(peak / c);
    const n = Math.min(this.devCount, this.devs.length);
    if (n < 6) return;
    const s = this.sorted;
    s.fill(Infinity);
    for (let i = 0; i < n; i++) s[i] = this.devs[i];
    s.sort();
    const target = Math.min(50, Math.max(-50, s[n >> 1]));
    this.tuningCents += 0.3 * (target - this.tuningCents);
    if (Math.abs(this.tuningCents - this.applied) > 4) {
      this.applied = this.tuningCents;
      this.fe.tune(this.applied);
    }
  }
}
