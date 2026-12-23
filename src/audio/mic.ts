import { NoteDetector } from './detector.ts';
import type { MicState, NoteOn } from './detector-types.ts';

const BLOCK = 1024;

/** Contextos en los que ya se cargó el worklet (addModule falla si se registra dos veces) */
const loaded = new WeakMap<BaseAudioContext, Promise<boolean>>();
function loadWorklet(ctx: AudioContext): Promise<boolean> {
  let p = loaded.get(ctx);
  if (!p) {
    p = ctx.audioWorklet
      ? ctx.audioWorklet.addModule(import.meta.env.BASE_URL + 'mic-worklet.js').then(
          () => true,
          () => {
            loaded.delete(ctx);
            return false;
          },
        )
      : Promise.resolve(false);
    loaded.set(ctx, p);
  }
  return p;
}

/**
 * Micrófono -> detector de notas. `start()` debe llamarse desde un gesto del usuario.
 * El sonido del micrófono nunca llega a los altavoces.
 */
export class MicInput {
  onNote?: (n: NoteOn) => void;
  onState?: (s: MicState) => void;

  private _state: MicState = 'off';
  private _detector: NoteDetector | null = null;
  private _context: AudioContext | null;
  private stream: MediaStream | null = null;
  private nodes: AudioNode[] = [];
  private port: MessagePort | null = null;
  private script: ScriptProcessorNode | null = null;
  private starting: Promise<MicState> | null = null;
  /** Cambia en cada start/stop: lo que quede pendiente de un arranque anterior se descarta */
  private run = 0;

  constructor(context?: AudioContext) {
    this._context = context ?? null;
  }

  get state(): MicState {
    return this._state;
  }

  /** null hasta el primer start() con éxito; después se conserva (y su setExpected también) */
  get detector(): NoteDetector | null {
    return this._detector;
  }

  get context(): AudioContext | null {
    return this._context;
  }

  /** Latencia de captura que declara el navegador, en segundos (0 si no la da). No se descuenta de NoteOn.time. */
  get inputLatency(): number {
    const s = this.stream?.getAudioTracks()[0]?.getSettings() as { latency?: number } | undefined;
    return s?.latency ?? 0;
  }

  start(): Promise<MicState> {
    if (this._state === 'on') return Promise.resolve('on');
    if (this.starting) return this.starting;
    const run = ++this.run;
    const p = this.open(run).finally(() => {
      if (this.starting === p) this.starting = null;
    });
    return (this.starting = p);
  }

  stop(): void {
    this.run++;
    this.starting = null;
    this.release();
    this.setState('off');
  }

  private async open(run: number): Promise<MicState> {
    this.setState('starting');
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) return this.fail(run, 'unavailable');
    let stream: MediaStream;
    try {
      // Dentro del gesto del usuario, antes de cualquier espera
      this._context ??= new AudioContext({ latencyHint: 'interactive' });
      void this._context.resume().catch(() => {});
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 },
        video: false,
      });
    } catch (e) {
      const name = (e as { name?: string } | null)?.name;
      return this.fail(run, name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError' ? 'denied' : 'unavailable');
    }
    if (run !== this.run) {
      stopTracks(stream);
      return this._state;
    }
    this.stream = stream;
    try {
      const ctx = this._context;
      const worklet = await loadWorklet(ctx);
      if (run !== this.run) return this._state;
      if (!this._detector) this._detector = new NoteDetector(ctx.sampleRate);
      else this._detector.reset();
      this.connect(ctx, stream, worklet, run);
      void ctx.resume().catch(() => {});
    } catch {
      return this.fail(run, 'unavailable');
    }
    for (const track of stream.getAudioTracks())
      track.addEventListener('ended', () => {
        if (this.stream === stream) this.fail(this.run, 'unavailable');
      });
    this.setState('on');
    return 'on';
  }

  private connect(ctx: AudioContext, stream: MediaStream, worklet: boolean, run: number): void {
    const source = ctx.createMediaStreamSource(stream);
    // El procesador solo emite silencio; pasa por una ganancia 0 para que el grafo lo mantenga activo.
    const mute = ctx.createGain();
    mute.gain.value = 0;
    mute.connect(ctx.destination);
    this.nodes = [source, mute];
    if (worklet) {
      const node = new AudioWorkletNode(ctx, 'mic-capture', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
      this.port = node.port;
      node.port.onmessage = (e: MessageEvent<{ time: number; buffer: ArrayBuffer }>) => {
        if (run !== this.run) return;
        const { time, buffer } = e.data;
        this.feed(new Float32Array(buffer), time);
        node.port.postMessage(buffer, [buffer]);
      };
      this.nodes.push(node);
      source.connect(node).connect(mute);
      return;
    }
    const node = ctx.createScriptProcessor(BLOCK, 1, 1);
    const dur = BLOCK / ctx.sampleRate;
    let next = -1;
    node.onaudioprocess = (e) => {
      if (run !== this.run) return;
      // El evento llega con fluctuación: se cuenta por muestras y solo se corrige si se desvía
      const guess = ctx.currentTime - dur;
      if (next < 0 || Math.abs(guess - next) > 0.06) next = guess;
      this.feed(e.inputBuffer.getChannelData(0), next);
      next += dur;
    };
    this.script = node;
    this.nodes.push(node);
    source.connect(node).connect(mute);
  }

  private feed(block: Float32Array, time: number): void {
    const notes = this._detector?.process(block, time);
    if (notes) for (const n of notes) this.onNote?.(n);
  }

  private fail(run: number, state: MicState): MicState {
    if (run !== this.run) return this._state;
    this.run++;
    this.release();
    this.setState(state);
    return state;
  }

  private release(): void {
    this.port?.postMessage('stop');
    if (this.port) this.port.onmessage = null;
    if (this.script) this.script.onaudioprocess = null;
    for (const n of this.nodes) n.disconnect();
    if (this.stream) stopTracks(this.stream);
    this.nodes = [];
    this.port = null;
    this.script = null;
    this.stream = null;
  }

  private setState(s: MicState): void {
    if (s === this._state) return;
    this._state = s;
    this.onState?.(s);
  }
}

function stopTracks(stream: MediaStream): void {
  for (const t of stream.getTracks()) t.stop();
}
