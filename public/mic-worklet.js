// Captura del micrófono: agrupa el audio en bloques de 1024 muestras y los envía al hilo principal
// con el instante (en segundos de AudioContext) de su primera muestra. No escribe nada en la salida.
const SIZE = 1024;

class MicCapture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.pool = [];
    this.block = new Float32Array(SIZE);
    this.n = 0;
    this.time = 0;
    this.open = true;
    this.port.onmessage = (e) => {
      if (e.data === 'stop') this.open = false;
      else if (e.data instanceof ArrayBuffer && this.pool.length < 8) this.pool.push(new Float32Array(e.data));
    };
  }

  process(inputs) {
    if (!this.open) return false;
    const input = inputs[0];
    const left = input && input[0];
    const right = input && input[1];
    const len = left ? left.length : 128;
    for (let i = 0; i < len; i++) {
      if (this.n === 0) this.time = (currentFrame + i) / sampleRate;
      this.block[this.n++] = left ? (right ? 0.5 * (left[i] + right[i]) : left[i]) : 0;
      if (this.n === SIZE) {
        const buffer = this.block.buffer;
        this.port.postMessage({ time: this.time, buffer }, [buffer]);
        this.block = this.pool.pop() || new Float32Array(SIZE);
        this.n = 0;
      }
    }
    return true;
  }
}

registerProcessor('mic-capture', MicCapture);
