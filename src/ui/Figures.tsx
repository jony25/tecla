import type { ComponentChildren, JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import type { FigureId } from '../content/types.ts';
import { loadMusicFont } from '../game/score.ts';
import './figures.css';
import abierta from '../assets/manos/abierta.webp';
import palma from '../assets/manos/palma.webp';
import teclas from '../assets/manos/teclas.webp';
import paso from '../assets/manos/paso.webp';
import pasoPulgar from '../assets/manos/pasoPulgar.webp';
import perfil from '../assets/manos/perfil.webp';
import plana from '../assets/manos/plana.webp';
import hundida from '../assets/manos/hundida.webp';
import pulgar from '../assets/manos/pulgar.webp';
import pulgarMal from '../assets/manos/pulgarMal.webp';
import yema from '../assets/manos/yema.webp';

/**
 * Láminas de los pasos `learn`. Todas usan un viewBox de 340 de ancho y se piden por su nombre
 * en `FIGURES`, al final del archivo.
 */

const C = {
  ink: '#17100F', soft: '#6A5B57', line: '#DDD0CA', tint: '#F7F1EF', pale: '#F3E6DA',
  felt: '#B3142B', deep: '#8E0D20', ivory: '#FFF9F0', lip: '#E4D5C6',
  sun: '#FFC83D', sunD: '#E2A21A', sky: '#8CCBF5', skyD: '#5CA3D4',
  blush: '#F8C9C2', shade: '#E8A598', nail: '#FFE9E3', brown: '#3A2A28', stage: '#2C0D14',
};
type Side = 'R' | 'L';
const tone = (h: Side) => (h === 'R' ? C.sun : C.sky), toneD = (h: Side) => (h === 'R' ? C.sunD : C.skyD);

/** Siluetas trazadas a partir de cápsulas fundidas: un solo contorno limpio por forma. */
const P = {
  /* trazos:inicio */
  armRecto: 'M91.3 76.5C84 78.3 81.8 88 87.1 93.1C90.7 96.6 96.5 96.4 101.2 97.1C107.6 98 114.1 98.6 120.4 99.8C123.3 100.3 126 101.5 128.9 101.9C132.4 102.3 136 101.8 139.6 102.2C144 102.6 158.1 105.1 161.5 104.2C166.5 102.8 167.4 96 162.9 93.4C160.7 92.1 157.9 91.8 155.6 91.2C150.8 90 146 88.9 141.2 87.6C136.4 86.2 133.2 84.3 128 83.7C121 82.9 114.1 80.7 107.2 79C102.5 77.8 96.1 75.3 91.3 76.5Z',
  armCorto: 'M91.3 75.5C89 76.1 87 77.6 85.7 79.5C82 85.2 85.5 90.3 88.5 95.2C90.2 97.9 91.8 100.6 93.5 103.3C95.1 106 96.9 108.6 98.3 111.4C99.5 113.5 100.2 115.8 101.5 117.8C105.1 123.2 111.1 122.5 115.9 119.1C120.8 115.6 126.2 112.8 131.6 109.8C134 108.4 137.3 107.2 139.3 105C140.5 103.7 140.9 101.9 140.7 100.1C140.6 98.8 140 97.6 139 96.7C137.8 95.6 136.2 95.1 134.5 95.2C131.1 95.4 123.2 99 119.6 100.3C117.9 100.9 116 101.9 114.2 101.5C112.7 101.2 112.1 100 111.5 98.8C109.4 94.9 107.7 90.8 105.9 86.9C102.9 80.4 100.1 73.2 91.3 75.5Z',
  puno: 'M3.4 -7.4C-0.6 -6.5 -4.1 -2 -2.7 2.1C-1.2 6.3 5.1 7 8.9 6.9C14.3 6.6 16.1 2.1 14.6 -2.6C13.3 -6.6 11.7 -7 7.7 -7.3C6.3 -7.5 4.8 -7.6 3.4 -7.4Z',
  head: 'M96.6 32.8C87.7 34.3 83 44.4 87.1 52.3C87.9 53.8 89.1 55.1 90.1 56.5C94.5 62.3 99.1 64.9 106.5 65.2C109.7 65.3 112.3 63.8 113.3 60.7C113.7 59.5 113.9 58.2 114.5 57.1C115.4 55.7 117.1 54.7 117 52.8C117 50.8 115.3 48.8 114.2 47.2C112.8 44.9 112.2 42.4 111 40C108.4 34.6 102.4 31.8 96.6 32.8Z',
  neck: 'M93.8 49.5C92.3 50 91 51 90.1 52.4C88.3 55.4 87.2 64.4 86.4 68.2C85.9 70.9 85 73.7 85.2 76.5C85.5 81.2 89.7 84.4 94.4 83.7C100.3 82.8 100.9 77.4 101.4 72.6C101.6 70.2 101.9 67.8 102.1 65.4C102.6 60.5 104.7 52.8 99.3 50C97.6 49.1 95.6 49 93.8 49.5Z',
  hair: 'M98.1 26.2C95.3 26.6 87.6 30.2 85.3 32.1C83.9 33.2 82.9 34.9 81.4 35.8C78.6 37.3 76 36.1 73.4 39C69.9 43 70.4 49.8 75.7 51.9C77.4 52.6 79.5 52.3 81.2 53.2C83.3 54.4 84.9 56.9 86.6 58.6C91.7 63.3 95.7 60.6 100 56.8C103.2 53.8 105.7 51.1 107.5 47.1C108.7 44.4 110.5 41.5 110.9 38.5C111.8 31.2 105.4 25 98.1 26.2Z',
  torso: 'M90.2 69C77.1 70.9 78.8 88.7 76.9 98.1C75.6 104.1 72.7 109.5 71.7 115.5C70.7 121.5 71.5 127.7 70.6 133.8C69.6 140.1 67.1 146.5 70.1 152.7C70.7 154.1 71.6 155.3 73.2 155.8C76.1 156.5 84.1 156 87.5 156C90 156 93.7 156.7 96 155.3C100.1 152.8 99.8 141.1 100.5 136.7C100.9 133.9 101.8 131.1 102.6 128.3C104 123.4 104.8 118.5 104.4 113.3C104.2 109.8 103.5 106.2 103.8 102.6C104.1 99 105.7 95.8 106.6 92.4C107.5 89.3 108 86.1 107.3 82.9C105.8 75.9 97.8 67.9 90.2 69Z',
  leg: 'M82.7 132.5C70.5 135.2 68.3 152.1 79.1 158.1C80.6 159 82.3 159.5 84 159.8C88.1 160.4 92.4 160.1 96.5 160.1C104.3 160.2 112.2 160.2 120 160.3C123.2 160.3 131.5 159.6 134 161.3C137.8 163.9 134.7 176 134.2 180.1C134 181.8 134.1 183.6 134.4 185.4C135.1 191.1 135.2 196.7 135.3 202.5C135.3 205.9 134.8 210.7 135.9 213.9C137.1 217.1 141 218.4 143.9 216.6C145 215.9 145.8 214.8 146.3 213.5C147 211.4 147.1 208.9 147.4 206.7C148.1 201.9 148.7 197.1 149.6 192.3C150.2 188.8 151.7 185.5 152 181.8C152.2 179.7 152 177.6 152.1 175.5C152.4 171.3 153.1 166.9 153.9 162.7C154.7 158.9 156.5 155.3 156.6 151.5C156.7 149.3 156.2 147.1 155 145.3C153.7 143.2 151.7 141.6 149.4 140.9C145.6 139.7 141.6 140.3 137.7 140C131.9 139.5 126.2 138.2 120.4 137.3C113.5 136.2 106.6 135.1 99.7 134C94.3 133.2 88.2 131.3 82.7 132.5Z',
  shoe1: 'M139.6 206.8C132.5 208.2 132.9 222.4 137.3 225.1C139.8 226.7 158.8 226 163 226C164.3 226 165.7 226 167 225.9C169.2 221 166.8 219.5 162.4 218C160.4 217.3 158.4 216.6 156.5 215.9C154.4 215.2 152.3 214.4 150.5 213.1C146.9 210.3 145.2 205.7 139.6 206.8Z',
  arm: 'M134 124C134 120.2 134 116.3 134 112.5C128.5 112 123 111.7 117.5 111.3C114.8 111.1 111.8 111.2 109.2 110.6C108.3 110.3 107.5 110 107 109.3C105.7 107.7 105.9 105 105.7 103C105.3 99.1 105 95.1 104.6 91.1C103.9 83.8 103.5 74.7 93.5 75.2C88.8 75.4 84.8 78.9 84.2 83.6C83.8 87.3 85.1 91.3 85.9 94.9C87 100.2 88.2 105.6 89.3 110.9C90.1 115 89.5 120 92.3 123.5C93.6 125.1 95.6 126.2 97.7 126.5C101.1 127 104.6 125.8 108 125.6C116.2 125.1 126.1 125.5 134 124Z',
  miniHand: 'M145.1 111.1C143.2 111.4 141.6 112.4 139.8 113C136.4 114.1 129 114.7 130.1 119.9C130.4 121.3 131.4 122.4 132.8 122.8C134.6 123.4 147.1 121.8 149.1 121.1C150.8 120.5 152.3 119.3 154.2 119.5C156 119.8 161.1 125.8 161.9 121.3C162 120.3 161.6 119.5 161.3 118.7C160.2 116.1 159.1 112.6 155.9 112.1C154.4 111.9 152.9 112 151.4 111.8C149.3 111.4 147.3 110.6 145.1 111.1Z',
  shoe: 'M37.4 67.9C36.7 72.7 37.2 77.6 36.8 82.5C35.9 92.2 32.6 102.3 39 110.9C40.2 112.5 41.8 114.3 43.6 115.3C44.4 115.6 45.1 115.8 45.9 115.9C50.6 116.5 55.5 116 60.2 116C69.8 116 79.4 116 89 116C92.6 116 96.2 115.7 99.8 115.7C102.2 115.7 104.6 116 107 116C114 116.1 121 116 128 116C129.8 116 131.6 116 133.4 116C137.5 116 139.8 115.6 140.3 110.9C141 103.4 134.6 101.9 128.8 100.3C125.7 99.4 122.6 98.5 119.5 97.6C114.3 96.1 108.9 95 103.9 92.8C99.5 90.7 95.5 87.8 90.9 86C88 84.8 85 84.5 81.8 84.2C70.6 83.3 69.5 80 68 69.5C57.8 68.7 47.6 68.3 37.4 67.9Z',
  /* trazos:fin */
} as Record<string, string>;

/* ---------- Piezas ---------- */

/** Lienzo de 340 de ancho que va de `top` a `h`. */
function Fig({ label, h = 220, top = 0, children }: { label: string; h?: number; top?: number; children: ComponentChildren }) {
  useEffect(() => { void loadMusicFont(); }, []);
  return <svg class="fig" viewBox={`0 ${top} 340 ${h - top}`} role="img" aria-label={label}>{children}</svg>;
}

let seq = 0;
/** Forma plana con un solo plano de sombra: la luz llega de arriba a la izquierda. */
function Flat({ d, c, s, dx = -2.6, dy = -1.8 }: { d: string; c: string; s: string; dx?: number; dy?: number }) {
  const [id] = useState(() => `figc${++seq}`);
  return (
    <>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={s} />
      <g clip-path={`url(#${id})`}><path d={d} fill={c} transform={`translate(${dx} ${dy})`} /></g>
    </>
  );
}

const Solfa = ({ g, x, y, size = 48, fill = C.ink }: { g: string; x: number; y: number; size?: number; fill?: string }) =>
  <text class="solfa" x={x} y={y} style={{ fontSize: `${size}px`, fill }}>{g}</text>;
const N = { redonda: '\uE1D2', blanca: '\uE1D3', negra: '\uE1D5', corchea: '\uE1D7', cabeza: '\uE0A4' };

/** Dos corcheas unidas por la barra. `sp` es un espacio de pentagrama. */
function Pareja({ x, y, gap, sp = 11, fill = C.ink }: { x: number; y: number; gap: number; sp?: number; fill?: string }) {
  const s = 1.18 * sp, t = y - 3.5 * sp;
  return (
    <g fill={fill}>
      <Solfa g={N.cabeza} x={x} y={y} size={sp * 4} fill={fill} /><Solfa g={N.cabeza} x={x + gap} y={y} size={sp * 4} fill={fill} />
      <rect x={x + s - 1.4} y={t} width={1.4} height={y - t - 2} /><rect x={x + gap + s - 1.4} y={t} width={1.4} height={y - t - 2} />
      <rect x={x + s - 1.4} y={t} width={gap + 1.4} height={sp * 0.5} />
    </g>
  );
}

const Bar = ({ x, y, w, h = 24, c = C.sun, t, inv }: { x: number; y: number; w: number; h?: number; c?: string; t?: string; inv?: boolean }) => (
  <g><rect x={x + 1.5} y={y} width={w - 3} height={h} rx={6} fill={c} />
    {t && <text class={inv ? 'inv' : ''} x={x + 11} y={y + h / 2 + 5}>{t}</text>}</g>
);

const Dedo = ({ x, y, f, h, r = 12.5 }: { x: number; y: number; f: number | string; h: Side; r?: number }) => (
  <g><circle cx={x} cy={y} r={r} fill={tone(h)} /><text class="mid" x={x} y={y + r * 0.44} style={{ fontSize: `${Math.max(14, r * 1.3)}px`, fontWeight: 750 }}>{f}</text></g>
);

/** Aguja que recorre los pulsos. */
const Aguja = ({ x, y, h, w, beats, bpm = 60 }: { x: number; y: number; h: number; w: number; beats: number; bpm?: number }) => (
  <g class="fig-run" style={{ '--w': `${w}px`, '--t': `${(beats * 60) / bpm}s` }}><path d={`M${x - 5} ${y}h10l-4 7v${h - 7}h-2v-${h - 7}z`} fill={C.felt} /></g>
);

/** Flecha en arco de (x1,y1) a (x2,y2), con la punta orientada. */
function Arco({ x1, y1, x2, y2, alto, c = C.felt, w = 3, dash }: { x1: number; y1: number; x2: number; y2: number; alto: number; c?: string; w?: number; dash?: boolean }) {
  const cy = Math.min(y1, y2) - alto, dx = (x2 - x1) * 0.2;
  const ax = x1 + dx, bx = x2 - dx, a = Math.atan2(y2 - cy, x2 - bx);
  const s = w * 3.1, bk = [x2 - Math.cos(a) * s, y2 - Math.sin(a) * s], n = [-Math.sin(a) * s * 0.62, Math.cos(a) * s * 0.62];
  return (
    <g>
      <path d={`M${x1} ${y1}C${ax} ${cy} ${bx} ${cy} ${bk[0]} ${bk[1]}`} fill="none" stroke={c} stroke-width={w} stroke-linecap="round" stroke-dasharray={dash ? `0.1 ${w * 2.2}` : undefined} />
      <path d={`M${x2} ${y2}L${bk[0] + n[0]} ${bk[1] + n[1]}L${bk[0] - n[0]} ${bk[1] - n[1]}Z`} fill={c} stroke={c} stroke-width={1.5} stroke-linejoin="round" />
    </g>
  );
}

/* ---------- Teclado ---------- */

const STEP = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6], black = (m: number) => [1, 3, 6, 8, 10].includes(m % 12);
const white = (m: number) => Math.floor(m / 12) * 7 + STEP[m % 12];
interface Board { x: number; y: number; k: number; h: number; from: number; n: number }
const cx = (b: Board, m: number) => b.x + (white(m) - white(b.from) + (black(m) ? 1 : 0.5)) * b.k;

function Teclas({ b, on = {}, name = {}, negras = {} }: { b: Board; on?: Record<number, Side>; name?: Record<number, string>; negras?: Record<number, string> }) {
  const all: number[] = [];
  for (let m = b.from; white(m) < white(b.from) + b.n; m++) all.push(m);
  const w = b.k * b.n, bw = b.k * 0.58, bh = b.h * 0.6;
  return (
    <g>
      <path d={`M${b.x - 1.5} ${b.y}h${w + 3}v${b.h - 4}q0 6 -6 6h${-(w - 9)}q-6 0 -6 -6z`} fill={C.ink} />
      {all.filter((m) => !black(m)).map((m) => {
        const x = cx(b, m) - b.k / 2 + 0.7, kw = b.k - 1.4, d = `M${x} ${b.y}h${kw}v${b.h - 5}q0 4 -4 4h${-(kw - 8)}q-4 0 -4 -4z`;
        return (
          <g key={m}>
            <path d={d} fill={on[m] ? toneD(on[m]) : C.lip} />
            <path d={`M${x} ${b.y}h${kw}v${b.h - 10}q0 4 -4 4h${-(kw - 8)}q-4 0 -4 -4z`} fill={on[m] ? tone(on[m]) : C.ivory} />
            {name[m] && <text class="mid" x={cx(b, m)} y={b.y + b.h - 17} style={{ fill: on[m] ? C.ink : C.soft }}>{name[m]}</text>}
          </g>
        );
      })}
      {all.filter((m) => black(m) && white(m) < white(b.from) + b.n - 1).map((m) => (
        <g key={m}><path d={`M${cx(b, m) - bw / 2} ${b.y}h${bw}v${bh - 4}q0 4 -4 4h${-(bw - 8)}q-4 0 -4 -4z`} fill={C.ink} />
          <rect x={cx(b, m) - bw / 2 + 3} y={b.y} width={bw - 6} height={bh - 8} rx={2} fill={negras[m] ?? C.brown} /></g>
      ))}
      <rect x={b.x - 1.5} y={b.y - 4} width={w + 3} height={7} rx={2} fill={C.felt} />
    </g>
  );
}

/* ---------- Manos ---------- */

type Tip = [x: number, y: number, r: number, fromX: number, fromY: number];
/** Manos dibujadas con el modelo 3D (hand3d.ts), en las unidades de cada lámina: [imagen, x, y, ancho, alto]. */
const FOTO = {
  abierta: [abierta, -14, 0, 210, 250], palma: [palma, -24, 0, 210, 250], teclas: [teclas, -34, -6, 240, 240], paso: [paso, -20, 40, 340, 220], pasoPulgar: [pasoPulgar, -20, 40, 340, 220],
  curva: [perfil, -90, -14, 290, 164], plana: [plana, -90, -14, 290, 164], hundida: [hundida, -90, -14, 290, 164], pulgar: [pulgar, -10, 0, 190, 128], pulgarMal: [pulgarMal, -10, 0, 190, 128], yema: [yema, -10, 0, 190, 180],
} as const;
const Foto = ({ de, opacity }: { de: keyof typeof FOTO; opacity?: number }) => { const [href, x, y, width, height] = FOTO[de]; return <image href={href} x={x} y={y} width={width} height={height} opacity={opacity} />; };
/** Puntas de los dedos 1 a 5 (derecha) y hacia dónde vuelven, en las unidades de cada imagen. */
const OPEN: Tip[] = [[-1.5, 131, 8, 32, 147], [47.6, 46.8, 8, 58, 90], [88.6, 36.2, 8, 88, 85], [129.4, 51.3, 8, 118, 95], [162.4, 86.2, 7, 138, 122]];
const PLAY: Tip[] = [[12, 72, 9, 25, 95], [50.5, 28, 9, 53, 68], [84.5, 21, 9, 85, 62], [119, 26, 9, 117.5, 66], [153.5, 43, 9, 148, 78]];
/** Punto a distancia `d` de la punta, siguiendo el dedo hacia fuera. */
const beyond = ([x, y, , a, b]: Tip, d: number): [number, number] => { const l = Math.hypot(x - a, y - b); return [x + ((x - a) / l) * d, y + ((y - b) / l) * d]; };

/** Mano vista desde arriba, con su manga si hace falta. La izquierda es la derecha en espejo. */
function Mano({ de, h, x, y, s, puno }: { de: 'abierta' | 'teclas'; h: Side; x: number; y: number; s: number; puno?: [cx: number, y: number, half: number] }) {
  const f = h === 'R' ? 1 : -1;
  return (
    <g transform={`translate(${x} ${y}) scale(${f * s} ${s})`}>
      <Foto de={de} />
      {puno && <g>
        <path d={`M${puno[0] - puno[2]} ${puno[1]}q${puno[2]} 9 ${puno[2] * 2} 0l5 90h${-(puno[2] * 2 + 10)}z`} fill={toneD(h)} />
        <path d={`M${puno[0] - puno[2]} ${puno[1]}q${puno[2]} 9 ${puno[2] * 2} 0l${f > 0 ? -5 : 5} 90h${-(puno[2] * 2)}z`} fill={tone(h)} />
        <path d={`M${puno[0] - puno[2] - 0.4} ${puno[1] + 9}q${puno[2]} 9 ${puno[2] * 2 + 0.8} 0`} fill="none" stroke={toneD(h)} stroke-width={2} />
      </g>}
    </g>
  );
}

/* ---------- El cuerpo y las manos ---------- */

const Bien = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 12})`}><circle r={12} fill={C.sun} /><path d="M-5.4 0.2l4 4.4 7-8.4" fill="none" stroke={C.ink} stroke-width={3} stroke-linecap="round" stroke-linejoin="round" /></g>
);
const Mal = ({ x, y, r = 12 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 12})`}><circle r={12} fill={C.felt} /><path d="M-4.4-4.4l8.8 8.8m0-8.8l-8.8 8.8" stroke="#fff" stroke-width={3} stroke-linecap="round" /></g>
);
const PW = 165;
/** Dos viñetas lado a lado: a la izquierda lo que se busca, a la derecha lo que hay que evitar. */
function BienMal({ label, h = 122, bien, mal, si, no }: { label: string; h?: number; bien: string; mal: string; si: ComponentChildren; no: ComponentChildren }) {
  const [id] = useState(() => `figv${++seq}`);
  return (
    <Fig h={h + 32} label={label}>
      <clipPath id={id}><rect width={PW} height={h} rx={14} /></clipPath>
      {[si, no].map((c, i) => <g key={i} transform={`translate(${i * (340 - PW)} 0)`}><g clip-path={`url(#${id})`}><rect width={PW} height={h} fill={i ? C.pale : C.tint} />{c}</g></g>)}
      <Bien x={13} y={h + 18} /><text x={32} y={h + 23}>{bien}</text>
      <Mal x={340 - PW + 13} y={h + 18} /><text x={340 - PW + 32} y={h + 23}>{mal}</text>
    </Fig>
  );
}

/** El borde del teclado visto de lado: tecla blanca, su frente y la madera de debajo. */
const Canto = ({ x, y = 111, w = 260, baja = 0 }: { x: number; y?: number; w?: number; baja?: number }) => (
  <g>
    <path d={`M${x + 9} ${y + 24}h${w}v80h${-w}z`} fill={C.ink} />
    <path d={`M${x + 112} ${y - 15}q0-3 3-3h${w}v24h${-w - 3}z`} fill={C.ink} />
    {baja > 0 && <path d={`M${x} ${y + 4}q0-4 4-4h${w}v20h${-w - 4}z`} fill={C.lip} />}
    <path d={`M${x} ${y + baja + 4}q0-4 4-4h${w}v26h${-w - 4}z`} fill={C.lip} />
    <path d={`M${x} ${y + baja + 4}q0-4 4-4h${w}v13h${-w - 4}z`} fill={C.ivory} />
    <path d={`M${x} ${y + baja + 0.8}h${w}`} stroke={C.line} stroke-width={1.6} />
  </g>
);

/** Mano de perfil, desde el lado del pulgar. La superficie de la tecla está en y=111 y su borde en x=92. */
const Perfil = ({ de, naranja }: { de: 'curva' | 'plana' | 'hundida'; naranja?: boolean }) => (
  <g>{naranja && <><circle cx={117} cy={80} r={29} fill={C.sunD} /><circle cx={115.5} cy={78.5} r={27} fill={C.sun} /></>}<Foto de={de} /></g>
);
const Guia = ({ d }: { d: string }) => <path d={d} fill="none" stroke={C.felt} stroke-width={3.4} stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.1 7" />;

/** Persona sentada, de perfil. Mide como si 143 unidades fueran un metro; el suelo está en y=226. */
function Persona({ brazo = P.arm, puno }: { brazo?: string; puno?: [x: number, y: number] }) {
  return (
    <g>
      <path d={P.leg} fill={C.ink} transform="translate(9 0)" /><path d={P.shoe1} fill={C.ink} transform="translate(9 0)" />
      <path d={P.neck} fill={C.shade} />
      <Flat d={P.head} c={C.blush} s={C.shade} dx={-1.6} dy={-1.4} />
      <path d={P.hair} fill={C.ink} />
      <Flat d={P.leg} c={C.brown} s={C.ink} dx={-1} dy={-2.4} />
      <path d={P.shoe1} fill={C.deep} />
      <Flat d={P.torso} c={C.sun} s={C.sunD} />
      {puno ? <g transform={`translate(${puno[0]} ${puno[1]})`}><Flat d={P.puno} c={C.blush} s={C.shade} dx={-1} dy={-1.2} /></g> : <Flat d={P.miniHand} c={C.blush} s={C.shade} dx={-1} dy={-1.2} />}
      <Flat d={brazo} c="#FFD35F" s={C.sunD} dx={-1.4} dy={-2} />
    </g>
  );
}
/** Banqueta en x..x+68, a la altura de la persona. */
const Banqueta = ({ x }: { x: number }) => (
  <g>
    <path d={`M${x + 4} 168h6l3 58h-6zM${x + 58} 168h6l-3 58h-6z`} fill={C.brown} />
    <rect x={x} y={160} width={68} height={9} rx={2} fill={C.ink} /><rect x={x} y={152} width={68} height={10} rx={5} fill={C.felt} />
  </g>
);
/** Piano vertical de perfil. `x` es el borde de las teclas; el mueble empieza 58 más allá. */
const Piano = ({ x, w = 100, movil }: { x: number; w?: number; movil?: boolean }) => (
  <g>
    <path d={`M${x + 56} 44a8 8 0 0 1 8-8h${w - 8}a8 8 0 0 1 8 8v182h${-w - 8}z`} fill={C.ink} />
    <path d={`M${x - 2} 127h60v12h-54q-6 0-6-6z`} fill={C.ink} />
    <path d={`M${x + 41} 139h9v87h-13v-4l4-4z`} fill={C.brown} />
    <path d={`M${x + 1} 122h55v5h-52q-3 0-3-3z`} fill={C.ivory} /><path d={`M${x + 28} 117h28v5h-28z`} fill={C.ink} />
    {movil && <g><path d={`M${x + 40} 106h18v5h-18z`} fill={C.brown} /><g transform={`translate(${x + 43} 105) rotate(12)`}><rect x={-0.5} y={-42} width={6} height={42} rx={2} fill={C.soft} /><rect x={-0.5} y={-39} width={2.4} height={36} rx={1} fill={C.sky} /></g></g>}
  </g>
);
const Suelo = ({ y = 226 }: { y?: number }) => <rect x={0} y={y} width={340} height={8} rx={4} fill={C.pale} />;

function Postura() {
  return (
    <Fig h={256} top={24} label="Una persona sentada al piano, de perfil. Tiene la espalda recta, ocupa la mitad delantera de la banqueta, los pies apoyados en el suelo y el codo a la misma altura que las teclas.">
      <Suelo /><Piano x={180} w={90} movil /><Banqueta x={64} />
      <g transform="translate(32 0)"><Persona /></g>
      <Guia d="M92 66V148" /><Guia d="M133 119H205" />
      <text class="soft end" x={82} y={104}>espalda</text><text class="soft end" x={82} y={121}>recta</text>
      <text class="soft" x={164} y={86}>misma</text><text class="soft" x={164} y={102}>altura</text>
      <path d="M166 230H216" stroke={C.felt} stroke-width={3.4} stroke-linecap="round" /><text class="soft mid" x={190} y={251}>pies en el suelo</text>
    </Fig>
  );
}

function Distancia() {
  const k = 0.8, v = `translate(0 ${184 - 236 * k}) scale(${k})`;
  /** El puño toca el fondo del teclado. */
  const Toca = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y - 12}l3-9M${x - 9} ${y - 11}l-3-8`} stroke={C.felt} stroke-width={3} stroke-linecap="round" />;
  return (
    <BienMal h={184} bien="llega justo" mal="demasiado cerca"
      label="Dos personas miden la distancia al piano con los brazos por delante y los puños cerrados. A la primera, con el brazo estirado, el puño le llega justo al fondo, detrás de las teclas. La segunda está tan cerca que tiene que doblar el brazo."
      si={<g transform={v}><Suelo /><Piano x={99} w={60} /><Banqueta x={6} /><g transform="translate(-26 0)"><Persona brazo={P.armRecto} puno={[163, 99]} /></g><Toca x={150} y={99} /></g>}
      no={<g transform={v}><Suelo /><Piano x={99} w={60} /><Banqueta x={38} /><g transform="translate(6 0)"><Persona brazo={P.armCorto} puno={[131, 100]} /></g><Toca x={150} y={99} /></g>} />
  );
}

/** Pantalla de la app en miniatura: notas que caen y un teclado. */
const Movil = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => {
  const b: Board = { x: x + 5, y: y + h - 30, k: (w - 10) / 6, h: 25, from: 60, n: 6 }, kx = (i: number) => b.x + i * b.k;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={C.soft} /><rect x={x + 1.6} y={y + 1.6} width={w - 3.2} height={h - 3.2} rx={7} fill={C.ink} />
      <rect x={b.x} y={y + 7} width={w - 10} height={h - 14} rx={3} fill={C.stage} />
      {[[0, 0.62, 0.2, 0], [2, 0.36, 0.2, 0], [4, 0.1, 0.2, 0], [1, 0.3, 0.32, 1]].map(([i, t, l, s]) => <rect key={i} x={kx(i) + 1} y={y + 8 + t * (h - 40)} width={b.k - 2} height={l * (h - 40)} rx={2.5} fill={s ? C.sky : C.sun} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={kx(i) + 0.4} y={b.y} width={b.k - 0.8} height={b.h - 1} rx={1.5} fill={C.ivory} />)}
      {[1, 2, 4, 5].map((i) => <rect key={i} x={kx(i) - b.k * 0.28} y={b.y} width={b.k * 0.56} height={b.h * 0.6} fill={C.ink} />)}
    </g>
  );
};

function DondeMovil() {
  const b: Board = { x: 4, y: 158, k: 23.7, h: 50, from: 48, n: 14 };
  return (
    <Fig h={212} label="El piano visto de frente. El móvil está de pie en el atril, justo encima de las teclas, con la pantalla mirando hacia ti. El sonido sube desde las teclas hasta él.">
      <path d="M2 12q0-10 10-10h316q10 0 10 10v154H2z" fill={C.ink} />
      <path d="M70 20h200l10 92H60z" fill={C.brown} />
      <Movil x={133} y={8} w={74} h={104} />
      <rect x={54} y={111} width={232} height={9} rx={3} fill={C.soft} />
      <text class="inv mid" x={98} y={72}>atril</text>
      {[11, 21, 31].map((r, i) => <path key={r} class="fig-onda" style={{ animationDelay: `${i * 0.25 - 2}s` }} d={`M${170 - r * 0.77} ${156 - r * 0.64}A${r} ${r} 0 0 1 ${170 + r * 0.77} ${156 - r * 0.64}`} fill="none" stroke={C.sun} stroke-width={3.4} stroke-linecap="round" />)}
      <Teclas b={b} />
    </Fig>
  );
}

const V68 = 'translate(20 0) scale(0.76)';
const ManoCurva = () => (
  <BienMal bien="redonda" mal="plana" label="Dos manos de perfil sobre las teclas. La primera está redonda, como si sujetara una naranja, y toca con las puntas de los dedos. La segunda tiene los nudillos hundidos y los dedos tumbados sobre la tecla."
    si={<g transform={V68}><Canto x={92} /><Perfil de="curva" naranja /></g>} no={<g transform={V68}><Canto x={92} /><Perfil de="plana" /></g>} />
);
const Muneca = () => (
  <BienMal bien="a la altura" mal="hundida" label="Dos manos de perfil. En la primera, el antebrazo, la muñeca y el dorso siguen una línea recta. En la segunda, la muñeca cae por debajo de las teclas y la mano se queda colgada."
    si={<g transform={V68}><Canto x={92} /><Perfil de="curva" /><Guia d="M-46 24L82 18" /></g>}
    no={<g transform={V68}><Canto x={92} /><Perfil de="hundida" /><Guia d="M-46 88L-4 97L80 30" /></g>} />
);

function PulgarLado() {
  return (
    <BienMal bien="de lado" mal="doblado" label="El pulgar visto de cerca, con la uña hacia ti. En la primera viñeta va estirado y toca la tecla con el borde, junto a la uña. En la segunda se dobla y pincha la tecla con la punta."
      si={<g><Canto x={60} y={108} /><ellipse cx={86} cy={108} rx={15} ry={5.5} fill={C.felt} /><Foto de="pulgar" /></g>}
      no={<g><Canto x={60} y={108} /><ellipse cx={91} cy={108} rx={8.5} ry={4.5} fill={C.felt} /><Foto de="pulgarMal" /></g>} />
  );
}

function Yemas() {
  return (
    <Fig h={204} label="A la izquierda, la palma de la mano con las cinco yemas marcadas: la parte blanda de la punta de cada dedo. A la derecha, un dedo de perfil que apoya la yema en la tecla, con la uña mirando hacia arriba.">
      <clipPath id="figPalma"><rect x={-20} y={0} width={190} height={204} /></clipPath>
      <g clip-path="url(#figPalma)"><g transform="translate(12 4) scale(0.76)">
        <Foto de="palma" />
        {OPEN.map((t, i) => <circle key={i} cx={172 - t[0]} cy={t[1] - 1} r={7} fill={C.felt} />)}
        <path d="M49 222q33 9 66 0l5 90h-76z" fill={C.sun} /><path d="M48.6 231q33 9 66.8 0" fill="none" stroke={C.sunD} stroke-width={2} />
      </g></g>
      <clipPath id="figYema"><rect x={156} y={14} width={184} height={176} rx={14} /></clipPath>
      <g clip-path="url(#figYema)">
        <rect x={156} y={14} width={184} height={176} fill={C.tint} />
        <g transform="translate(164 6)">
          <path d="M-20 144h220v60h-220z" fill={C.lip} /><path d="M-20 144h220v26h-220z" fill={C.ivory} /><path d="M-20 144.6h220" stroke={C.line} stroke-width={1.8} />
          <ellipse cx={126} cy={144} rx={25} ry={8} fill={C.felt} />
          <g transform="translate(12 6)"><Foto de="yema" /></g>
          <text class="mid" x={126} y={166.5}>yema</text>
        </g>
      </g>
    </Fig>
  );
}

function Peso() {
  return (
    <Fig h={176} top={8} label="Una mano de perfil. Primero está levantada, sin fuerza, y después cae sobre la tecla con el peso del brazo. La tecla baja sola.">
      <clipPath id="figPeso"><rect x={0} y={8} width={340} height={168} rx={14} /></clipPath>
      <g clip-path="url(#figPeso)">
        <rect y={8} width={340} height={168} fill={C.tint} />
        <g transform="translate(60 12) scale(1.02)">
          <Canto x={98} baja={6} w={240} />
          <g opacity={0.32} transform="rotate(-17 -60 78)"><Perfil de="curva" /></g>
          <g class="fig-cae" style={{ transformOrigin: '-60px 78px' }}><g transform="translate(0 6)"><Perfil de="curva" /></g></g>
          <path d="M196 34V72" stroke={C.felt} stroke-width={7} stroke-linecap="round" /><path d="M196 90l-12-17h24z" fill={C.felt} stroke={C.felt} stroke-width={3} stroke-linejoin="round" />
        </g>
      </g>
    </Fig>
  );
}

const DEDOS = ['pulgar', 'índice', 'corazón', 'anular', 'meñique'];
function DedosDe({ h }: { h: Side }) {
  const s = 0.76, f = h === 'R' ? 1 : -1, x = 170 - f * 66, y = 38;
  return (
    <Fig h={236} label={`La mano ${h === 'R' ? 'derecha' : 'izquierda'} vista desde arriba, con los dedos numerados: el pulgar es el 1, el índice el 2, el corazón el 3, el anular el 4 y el meñique el 5.`}>
      <clipPath id="figMano1"><rect y={0} width={340} height={236} /></clipPath>
      <g clip-path="url(#figMano1)"><Mano de="abierta" h={h} x={x} y={y} s={s} puno={[88, 222, 33]} /></g>
      {OPEN.map((t, i) => {
        const [a, b] = beyond(t, t[2] + 19), px = x + f * a * s, py = y + b * s, out = (i < 2 ? -1 : 1) * f;
        return <g key={i}><Dedo x={px} y={py} f={i + 1} h={h} r={14} />
          <text class={i === 2 ? 'mid' : out < 0 ? 'end' : ''} x={i === 2 ? px : px + out * 20} y={i === 2 ? py - 20 : py + 5}>{DEDOS[i]}</text></g>;
      })}
    </Fig>
  );
}

/** Las dos manos vistas desde arriba, numeradas en espejo. */
function Dedos() {
  const s = 0.72, y = 16, R = 201, L = 139;
  return (
    <Fig h={236} label="Las dos manos vistas desde arriba con los dedos numerados. En las dos, el pulgar es el 1, el índice el 2, el corazón el 3, el anular el 4 y el meñique el 5.">
      <clipPath id="figManos"><rect x={-20} y={-20} width={380} height={256} /></clipPath>
      <g clip-path="url(#figManos)">
        <Mano de="abierta" h="L" x={L} y={y} s={s} puno={[88, 222, 33]} /><Mano de="abierta" h="R" x={R} y={y} s={s} puno={[88, 222, 33]} />
      </g>
      {OPEN.map((t, i) => { const [a, b] = beyond(t, t[2] + 18); return <g key={i}><Dedo x={L - a * s} y={y + b * s} f={i + 1} h="L" /><Dedo x={R + a * s} y={y + b * s} f={i + 1} h="R" /></g>; })}
      <text class="soft" x={106} y={228}>izquierda</text><text class="soft end" x={234} y={228}>derecha</text>
    </Fig>
  );
}

/* ---------- El ritmo ---------- */

function Pulso() {
  const x0 = 150, B = 54;
  return (
    <Fig h={196} label="Un metrónomo y cuatro golpes numerados del 1 al 4, separados siempre por la misma distancia.">
      <ellipse cx={62} cy={188} rx={60} ry={5} fill={C.pale} />
      <path d="M40 14q1-6 7-6h30q6 0 7 6l28 164q1 8-7 8H19q-8 0-7-8z" fill={C.ink} />
      <path d="M46 26h32l19 110H27z" fill={C.brown} />
      <path d="M44 38h8M42 50h12M40 62h8M38 74h12M36 86h8M34 98h12M32 110h8" stroke={C.shade} stroke-width={2} stroke-linecap="round" />
      <g class="fig-swing" style={{ transformOrigin: '62px 148px' }}>
        <path d="M62 148V18" stroke={C.sunD} stroke-width={4} stroke-linecap="round" />
        <path d="M51 58h22l-4 20H55z" fill={C.sun} /><path d="M69 58h4l-4 20h-4z" fill={C.sunD} />
      </g>
      <path d="M25 140h74l7 38q0 2-2 2H20q-2 0-2-2z" fill={C.felt} /><circle cx={62} cy={148} r={6} fill={C.ivory} />
      {[1, 2, 3, 4].map((n, i) => (
        <g key={n}>
          {i < 3 && <Arco x1={x0 + i * B + 8} y1={74} x2={x0 + (i + 1) * B - 7} y2={74} alto={26} c={C.line} w={2.6} />}
          <circle class="fig-tic" cx={x0 + i * B} cy={100} r={17} fill={i ? C.sun : C.felt} style={{ transformOrigin: `${x0 + i * B}px 100px`, animationDelay: `${i + 0.5 - 4}s` }} />
          <text class={i ? 'num' : 'num inv'} x={x0 + i * B} y={106}>{n}</text>
        </g>
      ))}
      <path d={`M${x0} 138h${B * 3}`} stroke={C.line} stroke-width={2} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x0 + i * B} 132v12`} stroke={C.soft} stroke-width={2} stroke-linecap="round" />)}
      <text class="soft mid" x={x0 + B * 1.5} y={166}>siempre la misma distancia</text>
    </Fig>
  );
}

function Negra() {
  const x0 = 140, B = 48;
  return (
    <Fig h={176} top={26} label="Una negra grande: óvalo relleno y plica. A la derecha, cuatro negras, una en cada pulso.">
      <Solfa g={N.negra} x={18} y={152} size={138} />
      <path d="M62 62h12" stroke={C.felt} stroke-width={2.4} stroke-linecap="round" /><text x={80} y={67}>plica</text>
      <path d="M62 152h8" stroke={C.felt} stroke-width={2.4} stroke-linecap="round" /><text x={76} y={150}>óvalo</text><text x={76} y={167}>relleno</text>
      {[0, 1, 2, 3].map((i) => <g key={i}><Solfa g={N.negra} x={x0 + i * B + 14} y={92} size={44} /><Bar x={x0 + i * B} y={108} w={B} /><text class={i ? 'num' : 'num uno'} x={x0 + i * B + B / 2} y={160}>{i + 1}</text></g>)}
      <Aguja x={x0} y={34} h={104} w={B * 4} beats={4} />
    </Fig>
  );
}

const GLYPH: Record<number, string> = { 1: N.negra, 2: N.blanca, 4: N.redonda };
const NAME: Record<number, string> = { 1: 'negra', 2: 'blanca', 4: 'redonda' };
/** Filas de figuras sobre barras proporcionales a lo que duran. La primera fila es la protagonista. */
function Valores({ rows, label }: { rows: number[][]; label: string }) {
  const x0 = 10, B = 80, R = 71, h = rows.length * R + 30;
  return (
    <Fig h={h} label={label}>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x0 + i * B} 8V${h - 28}`} stroke={C.line} stroke-width={1.5} />)}
      {rows.map((r, j) => {
        let t = 0;
        return r.map((d, i) => {
          const x = x0 + t * B, y = j * R; t += d;
          return (
            <g key={`${j}-${i}`}>
              <Solfa g={GLYPH[d]} x={x + 8} y={y + 40} size={42} />
              {!i && <text class={j ? 'soft halo' : 'halo'} x={x + (d === 4 ? 34 : 29)} y={y + 45}>{NAME[d]}</text>}
              <Bar x={x} y={y + 50} w={d * B} h={20} c={j ? C.pale : C.sun} t={i ? undefined : d > 1 ? `${d} pulsos` : '1 pulso'} />
            </g>
          );
        });
      })}
      {[0, 1, 2, 3].map((i) => <text key={i} class={i ? 'num' : 'num uno'} x={x0 + (i + 0.5) * B} y={h - 6}>{i + 1}</text>)}
      <Aguja x={x0} y={4} h={h - 32} w={B * 4} beats={4} />
    </Fig>
  );
}

/** Pentagrama con la cifra, y debajo el peso de cada pulso. */
function Compas({ beats, bars }: { beats: number; bars: number }) {
  const sp = 9, top = 20, x0 = 42, n = beats * bars, B = (340 - x0 - 4) / n, base = 142;
  const fig = String.fromCharCode(0xe080 + beats);
  return (
    <Fig h={197} top={11} label={`Compás de ${beats}/4: ${bars} compases con ${beats} negras cada uno. El primer pulso de cada compás es el más fuerte.`}>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M2 ${top + i * sp}H336`} stroke={C.ink} stroke-width={1.1} />)}
      <Solfa g={fig} x={9} y={top + sp} size={sp * 4} /><Solfa g={'\uE084'} x={9} y={top + sp * 3} size={sp * 4} />
      {Array.from({ length: bars }, (_, k) => {
        const a = x0 + k * beats * B, w = beats * B;
        return (
          <g key={k}>
            <path d={`M${a + w - 1} ${top - 0.5}v${sp * 4 + 1}`} stroke={C.ink} stroke-width={k === bars - 1 ? 3 : 1.6} />
            <path d={`M${a + 3} 172v5h${w - 8}v-5`} fill="none" stroke={C.soft} stroke-width={1.8} stroke-linejoin="round" />
            <text class="soft mid" x={a + w / 2 - 1} y={193}>{k ? 'otro compás' : 'un compás'}</text>
          </g>
        );
      })}
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * B, one = i % beats === 0, h = one ? 56 : 26;
        return (
          <g key={i}><Solfa g={N.negra} x={x + B / 2 - 6} y={top + sp * 3} size={sp * 4} />
            <rect x={x + 2} y={base - h} width={B - 5} height={h} rx={5} fill={one ? C.sun : C.pale} />
            <text class={one ? 'num uno' : 'num'} x={x + B / 2 - 0.5} y={base + 21}>{(i % beats) + 1}</text></g>
        );
      })}
      <Aguja x={x0} y={66} h={76} w={n * B} beats={n} bpm={beats === 3 ? 84 : 66} />
    </Fig>
  );
}

function Silencios() {
  const x0 = 12, B = 45, sp = 10, top = 26;
  const it = [{ d: 1, t: 0, n: 'negra', g: '\uE4E5', dx: 5, line: 2 }, { d: 2, t: 1, n: 'blanca', g: '\uE4E4', dx: 6, line: 2 }, { d: 4, t: 3, n: 'redonda', g: '\uE4E3', dx: 6, line: 1 }];
  return (
    <Fig h={168} top={16} label="Los tres silencios en el pentagrama. El de negra ocupa un pulso; el de blanca se apoya en la tercera línea y ocupa dos; el de redonda cuelga de la cuarta línea y ocupa cuatro.">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M4 ${top + i * sp}H327`} stroke={C.ink} stroke-width={1.1} />)}
      {it.map((r) => {
        const x = x0 + r.t * B, w = r.d * B;
        return (
          <g key={r.n}>
            <path d={`M${x + w} ${top - 0.5}v${sp * 4 + 1}`} stroke={C.ink} stroke-width={r.d === 4 ? 3 : 1.6} />
            <Solfa g={r.g} x={x + w / 2 - r.dx} y={top + r.line * sp} size={sp * 4} fill={C.felt} />
            <text class="mid" x={x + w / 2} y={96}>{r.n}</text>
            <rect x={x + 3} y={108} width={w - 6} height={28} rx={6} fill="none" stroke={C.soft} stroke-width={1.8} stroke-dasharray="4 4" />
            {Array.from({ length: r.d }, (_, i) => <text key={i} class="num" x={x + (i + 0.5) * B} y={128}>{i + 1}</text>)}
            <text class="soft mid" x={x + w / 2} y={160}>{r.d === 1 ? 'pulso' : 'pulsos'}</text>
          </g>
        );
      })}
    </Fig>
  );
}

const Punto = ({ x, y, r = 3.6, c = C.felt }: { x: number; y: number; r?: number; c?: string }) => <circle cx={x} cy={y} r={r} fill={c} />;

function BlancaPuntillo() {
  const x0 = 14, B = 104;
  return (
    <Fig h={206} label="La blanca dura dos pulsos. Con puntillo se le suma la mitad, un pulso más, y dura tres: un compás de 3/4 entero.">
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x0 + i * B} 8V176`} stroke={C.line} stroke-width={1.5} />)}
      <Solfa g={N.blanca} x={x0 + 10} y={50} size={48} /><text x={x0 + 38} y={54}>blanca</text>
      <Bar x={x0} y={62} w={B * 2} t="2 pulsos" c={C.pale} />
      <Solfa g={N.blanca} x={x0 + 10} y={136} size={48} /><Punto x={x0 + 34} y={132} /><text class="halo" x={x0 + 46} y={140}>blanca con puntillo</text>
      <Bar x={x0} y={148} w={B * 2} t="2 pulsos" /><Bar x={x0 + B * 2} y={148} w={B} t="+ 1" c={C.felt} inv />
      {[0, 1, 2].map((i) => <text key={i} class={i ? 'num' : 'num uno'} x={x0 + (i + 0.5) * B} y={199}>{i + 1}</text>)}
      <Aguja x={x0} y={4} h={168} w={B * 3} beats={3} bpm={72} />
    </Fig>
  );
}

function Corcheas() {
  const x0 = 10, B = 80;
  return (
    <Fig h={206} label="En cada pulso cabe una negra o dos corcheas. Se cuenta 1 y 2 y 3 y 4 y.">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x0 + i * B} 8V172`} stroke={C.line} stroke-width={1.5} />)}
      {[0, 1, 2, 3].map((i) => {
        const x = x0 + i * B;
        return (
          <g key={i}>
            <Pareja x={x + 11} y={52} gap={B / 2} sp={11.5} />
            <Bar x={x} y={66} w={B / 2} /><Bar x={x + B / 2} y={66} w={B / 2} c="#FFDB82" />
            <Solfa g={N.negra} x={x + 11} y={134} size={42} /><Bar x={x} y={146} w={B} h={20} c={C.pale} />
            <text class={i ? 'num' : 'num uno'} x={x + B / 4} y={194}>{i + 1}</text><text class="num y" x={x + B * 0.75} y={194}>y</text>
          </g>
        );
      })}
      <Aguja x={x0} y={4} h={168} w={B * 4} beats={4} bpm={54} />
    </Fig>
  );
}

function Perdido() {
  const x0 = 14, B = 39;
  return (
    <Fig h={186} label="Dos compases. Fallas en el 3, sigues contando sin tocar y vuelves a entrar en el 1 del compás siguiente.">
      <path d={`M${x0 + 4 * B} 62V150`} stroke={C.ink} stroke-width={1.8} />
      {Array.from({ length: 8 }, (_, i) => {
        const x = x0 + i * B, ok = i < 2 || i > 3;
        return (
          <g key={i}>
            {ok ? <><Solfa g={N.negra} x={x + 12} y={100} size={38} /><Bar x={x} y={112} w={B} h={20} c={i === 4 ? C.felt : C.sun} /></>
              : <><rect x={x + 3} y={113} width={B - 6} height={18} rx={6} fill="none" stroke={C.soft} stroke-width={1.8} stroke-dasharray="4 4" />
                {i === 2 && <path d={`M${x + 12} 80l14 14m0-14l-14 14`} stroke={C.felt} stroke-width={4} stroke-linecap="round" />}</>}
            <text class={i % 4 ? 'num' : 'num uno'} x={x + B / 2} y={156}>{(i % 4) + 1}</text>
          </g>
        );
      })}
      <Arco x1={x0 + 2.5 * B} y1={66} x2={x0 + 4.62 * B} y2={56} alto={34} />
      <text class="mid" x={x0 + 3.55 * B} y={14}>sigue contando</text>
      <text class="soft mid" x={x0 + 2.5 * B} y={178}>fallas</text><text class="mid" x={x0 + 4.5 * B} y={178}>entras</text>
    </Fig>
  );
}

/** Tres notas de carrerilla antes del primer uno. */
function Anacrusa() {
  const sp = 9, top = 24, x0 = 42, B = 42, base = 146, y = (g: number) => top + sp * 4 - (g * sp) / 2;
  return (
    <Fig h={201} top={11} label="Una melodía en 4/4 que empieza antes del primer compás completo: tres notas de carrerilla en los pulsos 2, 3 y 4, y la cuarta, la que pesa, cae en el 1.">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M2 ${top + i * sp}H336`} stroke={C.ink} stroke-width={1.1} />)}
      {[1, 3].map((i) => <Solfa key={i} g={'\uE084'} x={9} y={top + sp * i} size={sp * 4} />)}
      {[3, 7].map((i) => <path key={i} d={`M${x0 + i * B - 1} ${top - 0.5}v${sp * 4 + 1}`} stroke={C.ink} stroke-width={i === 7 ? 3 : 1.6} />)}
      {[-2, 0, 1, 2].map((g, i) => (
        <g key={i}>{i === 0 && <path d={`M${x0 + B / 2 - 10} ${y(-2)}h20`} stroke={C.ink} stroke-width={1.3} />}
          <Solfa g={i === 3 ? N.redonda : N.negra} x={x0 + (i + 0.5) * B - (i === 3 ? 7.5 : 5.5)} y={y(g)} size={sp * 4} fill={i === 3 ? C.ink : C.felt} /></g>
      ))}
      {Array.from({ length: 7 }, (_, i) => {
        const x = x0 + i * B, uno = i === 3, h = uno ? 56 : 26;
        return <g key={i}><rect x={x + 2} y={base - h} width={B - 5} height={h} rx={5} fill={i < 3 ? C.blush : uno ? C.sun : C.pale} /><text class={uno ? 'num uno' : 'num'} x={x + B / 2 - 0.5} y={base + 21}>{((i + 1) % 4) + 1}</text></g>;
      })}
      {([[0, 3, 'carrerilla'], [3, 4, 'primer compás']] as const).map(([i, n, t]) => (
        <g key={t}><path d={`M${x0 + i * B + 3} 176v5h${n * B - 8}v-5`} fill="none" stroke={i ? C.soft : C.felt} stroke-width={1.8} stroke-linejoin="round" /><text class={i ? 'soft mid' : 'mid'} x={x0 + (i + n / 2) * B - 1} y={197}>{t}</text></g>
      ))}
      <Aguja x={x0} y={74} h={72} w={B * 7} beats={7} bpm={84} />
    </Fig>
  );
}

const Mini = ({ h, x, y }: { h: Side; x: number; y: number }) => <Mano de="abierta" h={h} x={x} y={y} s={0.3} puno={[88, 214, 33]} />;
function Turnos() {
  const x0 = 70, W = 67;
  return (
    <Fig h={150} label="Primero toca la mano derecha mientras la izquierda espera; después toca la izquierda y espera la derecha, y así por turnos.">
      <clipPath id="figTur"><rect x={-10} y={0} width={80} height={70} /></clipPath>
      <g clip-path="url(#figTur)"><Mini h="R" x={6} y={0} /></g><g transform="translate(0 79)"><g clip-path="url(#figTur)"><Mini h="L" x={54} y={0} /></g></g>
      {[0, 1].map((f) => [0, 1, 2, 3].map((i) => {
        const x = x0 + i * W, y = f ? 94 : 14, on = i % 2 === f;
        return <g key={`${f}${i}`}>{on ? <rect x={x + 2} y={y} width={W - 4} height={42} rx={9} fill={f ? C.sky : C.sun} /> : <rect x={x + 4} y={y + 2} width={W - 8} height={38} rx={8} fill="none" stroke="#B9A9A3" stroke-width={1.8} stroke-dasharray="4 5" />}
          <text class={on ? 'mid' : 'soft mid'} x={x + W / 2} y={y + 26}>{on ? 'toca' : 'espera'}</text></g>;
      }))}
      <Aguja x={x0} y={4} h={142} w={W * 4} beats={8} bpm={66} />
    </Fig>
  );
}

/* ---------- Las manos en su sitio ---------- */

const NOTAS = ['Do', 'Re', 'Mi', 'Fa', 'Sol'], BLANCAS = [0, 2, 4, 5, 7];
/** Nombres sobre las cinco teclas de la mano, alineados con cada dedo. */
const Nombres = ({ b, desde, y, central }: { b: Board; desde: number; y: number; central?: boolean }) => (
  <g>{BLANCAS.map((n, i) => <text key={n} class={central && !i ? 'end' : 'mid'} x={cx(b, desde + n) + (central && !i ? 11 : 0)} y={y} style={i ? undefined : { fill: C.felt, fontWeight: 800 }}>{central && !i ? 'Do central' : NOTAS[i]}</text>)}</g>
);
/** Una mano apoyada en Do, Re, Mi, Fa y Sol. `s` = ancho de tecla / 34. */
function EnDo({ b, h, y, solo }: { b: Board; h: Side; y: number; solo?: number[] }) {
  const f = h === 'R' ? 1 : -1, s = b.k / 34, x = h === 'R' ? cx(b, 60) - b.k / 2 : cx(b, 55) + b.k / 2;
  return (
    <g><Mano de="teclas" h={h} x={x} y={y} s={s} />
      {PLAY.map((t, i) => { const [a, c] = beyond(t, -27); return (!solo || solo.includes(i + 1)) && <Dedo key={i} x={x + f * a * s} y={y + c * s} f={i + 1} h={h} r={b.k * 0.35} />; })}</g>
  );
}

function IzquierdaEnDo() {
  const b: Board = { x: 5, y: 28, k: 30, h: 124, from: 48, n: 11 };
  return (
    <Fig h={236} label="La mano izquierda sobre el teclado: el meñique, dedo 5, en el Do; el 4 en el Re, el 3 en el Mi, el 2 en el Fa y el pulgar, dedo 1, en el Sol. El Do central queda más a la derecha.">
      <Teclas b={b} /><Nombres b={b} desde={48} y={17} />
      <clipPath id="figIzq"><rect x={-20} y={0} width={380} height={236} /></clipPath>
      <g clip-path="url(#figIzq)"><EnDo b={b} h="L" y={78} /></g>
      <path d={`M${cx(b, 60)} 160v13`} stroke={C.felt} stroke-width={2.4} stroke-linecap="round" /><text class="mid" x={cx(b, 60)} y={190}>Do central</text>
    </Fig>
  );
}
function DerechaEnDo() {
  const b: Board = { x: 5, y: 28, k: 30, h: 124, from: 53, n: 11 };
  return (
    <Fig h={236} label="La mano derecha sobre el teclado: el pulgar, dedo 1, en el Do central; el 2 en el Re, el 3 en el Mi, el 4 en el Fa y el meñique, dedo 5, en el Sol.">
      <Teclas b={b} /><Nombres b={b} desde={60} y={17} central />
      <clipPath id="figDer"><rect x={-20} y={0} width={380} height={236} /></clipPath>
      <g clip-path="url(#figDer)"><EnDo b={b} h="R" y={78} /></g>
    </Fig>
  );
}
function DosManosEnDo() {
  const b: Board = { x: 2, y: 30, k: 28, h: 118, from: 48, n: 12 };
  return (
    <Fig h={228} label="Las dos manos en su sitio. La izquierda va del Do grave al Sol, con el meñique en el Do. La derecha va del Do central al Sol, con el pulgar en el Do. Entre los dos pulgares quedan libres el La y el Si.">
      <Teclas b={b} /><Nombres b={b} desde={48} y={18} /><Nombres b={b} desde={60} y={18} />
      <clipPath id="figDos"><rect x={-20} y={0} width={380} height={228} /></clipPath>
      <g clip-path="url(#figDos)"><EnDo b={b} h="L" y={75} /><EnDo b={b} h="R" y={75} /></g>
      <path d="M170 160V222" stroke={C.felt} stroke-width={2.4} stroke-linecap="round" stroke-dasharray="0.1 6" />
    </Fig>
  );
}

/** Llave que abraza un grupo de teclas negras, con su número. */
const Grupo = ({ b, a, z, n, c }: { b: Board; a: number; z: number; n: number; c: string }) => {
  const x1 = cx(b, a) - b.k * 0.3, x2 = cx(b, z) + b.k * 0.3, y = b.y - 10;
  return <g><path d={`M${x1} ${y}v-7h${x2 - x1}v7`} fill="none" stroke={c} stroke-width={2.6} stroke-linejoin="round" stroke-linecap="round" /><text class="num" x={(x1 + x2) / 2} y={y - 14} style={{ fill: c, fontSize: '22px', fontWeight: 800 }}>{n}</text></g>;
};
function GruposNegras() {
  const b: Board = { x: 2, y: 48, k: 24, h: 118, from: 48, n: 14 }, dos = C.felt, tres = C.sunD;
  const t = Object.fromEntries([49, 51, 61, 63].map((m) => [m, dos]).concat([54, 56, 58, 66, 68, 70].map((m) => [m, tres])));
  return (
    <Fig h={172} label="Un teclado con las teclas negras marcadas en grupos: dos, tres, dos, tres. El dibujo se repite por todo el piano, y a la izquierda de cada grupo de dos hay siempre un Do.">
      <Teclas b={b} negras={t} on={{ 48: 'R', 60: 'R' }} name={{ 48: 'Do', 60: 'Do' }} />
      {[0, 12].map((o) => <g key={o}><Grupo b={b} a={49 + o} z={51 + o} n={2} c={dos} /><Grupo b={b} a={54 + o} z={58 + o} n={3} c="#9A6400" /></g>)}
    </Fig>
  );
}
function DondeEstaDo() {
  const b: Board = { x: 4, y: 52, k: 23.7, h: 122, from: 48, n: 14 };
  return (
    <Fig h={218} label="Un teclado con los grupos de dos teclas negras marcados. La tecla blanca que queda justo a la izquierda de cada grupo es un Do. El del centro del piano es el Do central.">
      <Teclas b={b} negras={{ 49: C.felt, 51: C.felt, 61: C.felt, 63: C.felt }} on={{ 48: 'R', 60: 'R' }} name={{ 48: 'Do', 60: 'Do' }} />
      {[48, 60].map((m) => <g key={m}><text class="num" x={cx(b, m + 2)} y={26} style={{ fill: C.felt, fontSize: '24px', fontWeight: 800 }}>2</text>
        <path d={`M${cx(b, m) + 13} 18Q${cx(b, m) - 1} 18 ${cx(b, m) - 1} 34`} fill="none" stroke={C.felt} stroke-width={3} stroke-linecap="round" /><path d={`M${cx(b, m) - 1} ${b.y - 6}l-6-9h12z`} fill={C.felt} stroke={C.felt} stroke-width={1.5} stroke-linejoin="round" /></g>)}
      <path d={`M${cx(b, 60)} 180v12`} stroke={C.felt} stroke-width={2.4} stroke-linecap="round" /><text class="mid" x={cx(b, 60)} y={209}>Do central</text>
    </Fig>
  );
}

/** Flecha recta hacia abajo. */
const Baja = ({ x, y, l = 14, c = C.felt }: { x: number; y: number; l?: number; c?: string }) => (
  <g><path d={`M${x} ${y}v${l}`} stroke={c} stroke-width={3.4} stroke-linecap="round" /><path d={`M${x} ${y + l + 8}l-6-8h12z`} fill={c} stroke={c} stroke-width={1.5} stroke-linejoin="round" /></g>
);
function Acorde() {
  const b: Board = { x: 4, y: 48, k: 33.2, h: 112, from: 47, n: 10 };
  return (
    <Fig h={236} label="La mano izquierda toca el acorde de Do: el meñique en Do, el corazón en Mi y el pulgar en Sol. Las tres teclas bajan a la vez, y los otros dos dedos descansan.">
      <Teclas b={b} on={{ 48: 'L', 52: 'L', 55: 'L' }} />
      {[48, 52, 55].map((m, i) => <g key={m}><text class="mid" x={cx(b, m)} y={14}>{['Do', 'Mi', 'Sol'][i]}</text><Baja x={cx(b, m)} y={22} l={10} /></g>)}
      <clipPath id="figAco"><rect x={-20} y={0} width={380} height={236} /></clipPath>
      <g clip-path="url(#figAco)"><EnDo b={b} h="L" y={82} solo={[1, 3, 5]} /></g>
      <text x={246} y={190}>las tres</text><text x={246} y={208}>a la vez</text>
    </Fig>
  );
}
function PulgarQuieto() {
  const A: Board = { x: 58, y: 8, k: 31, h: 84, from: 47, n: 9 }, B: Board = { ...A, y: 134 }, x = cx(A, 55);
  const Paso = ({ a, z }: { a: number; z: number }) => <g><path d={`M${cx(A, a) - 2} ${A.y + A.h + 5}L${cx(A, z) + 5} ${B.y - 15}`} stroke={C.felt} stroke-width={3} stroke-linecap="round" /><path d="M0 0l-6-10h12z" fill={C.felt} stroke={C.felt} stroke-width={1.5} stroke-linejoin="round" transform={`translate(${cx(A, z)} ${B.y - 7}) rotate(42)`} /></g>;
  return (
    <Fig h={222} label="El acorde de Do, con Do, Mi y Sol, y debajo el de Sol, con Si, Re y Sol. El pulgar se queda en el Sol. Los otros dos dedos bajan una tecla: de Do a Si y de Mi a Re.">
      <Teclas b={A} on={{ 48: 'L', 52: 'L', 55: 'L' }} name={{ 48: 'Do', 52: 'Mi', 55: 'Sol' }} /><Teclas b={B} on={{ 47: 'L', 50: 'L', 55: 'L' }} name={{ 47: 'Si', 50: 'Re', 55: 'Sol' }} />
      <text x={0} y={46}>acorde</text><text x={0} y={64}>de Do</text><text x={0} y={172}>acorde</text><text x={0} y={190}>de Sol</text>
      <Paso a={48} z={47} /><Paso a={52} z={50} />
      <path d={`M${x} ${A.y + A.h + 2}V${B.y - 4}`} stroke={C.skyD} stroke-width={5} /><Dedo x={x} y={111} f={1} h="L" r={12} /><text x={x + 18} y={116}>quieto</text>
    </Fig>
  );
}
function Arpegio() {
  const b: Board = { x: 2, y: 78, k: 37.3, h: 116, from: 48, n: 9 }, n = [48, 52, 55, 60], y = 40;
  return (
    <Fig h={198} label="Las notas de un acorde tocadas una detrás de otra, de la más grave a la más aguda: Do, Mi, Sol y el Do siguiente.">
      <Teclas b={b} on={{ 48: 'L', 52: 'L', 55: 'L', 60: 'L' }} name={{ 48: 'Do', 52: 'Mi', 55: 'Sol', 60: 'Do' }} />
      {n.map((m, i) => <g key={m}>{i > 0 && <Arco x1={cx(b, n[i - 1]) + 11} y1={y - 12} x2={cx(b, m) - 9} y2={y - 14} alto={17} />}
        <circle cx={cx(b, m)} cy={y} r={14} fill={C.felt} /><text class="num inv" x={cx(b, m)} y={y + 6}>{i + 1}</text><path d={`M${cx(b, m)} ${y + 18}v10`} stroke={C.felt} stroke-width={3} stroke-linecap="round" /></g>)}
    </Fig>
  );
}

function Flecha({ x1, x2, y, c = C.felt }: { x1: number; x2: number; y: number; c?: string }) {
  const s = x2 > x1 ? 1 : -1;
  return <g><path d={`M${x1} ${y}H${x2 - s * 8}`} stroke={c} stroke-width={3} stroke-linecap="round" /><path d={`M${x2} ${y}l${-s * 10} -6v12z`} fill={c} stroke={c} stroke-width={1.5} stroke-linejoin="round" /></g>;
}

function SostieneCanta() {
  const x0 = 80, B = 64;
  return (
    <Fig h={216} label="La derecha toca cuatro negras mientras la izquierda mantiene una redonda. Solo coinciden en el primer pulso.">
      <rect x={x0 - 4} y={2} width={B + 6} height={184} rx={10} fill={C.tint} />
      <text x={0} y={84}>derecha</text><text x={0} y={162}>izquierda</text>
      {[0, 1, 2, 3].map((i) => <g key={i}><Solfa g={N.negra} x={x0 + i * B + 10} y={54} size={44} /><Bar x={x0 + i * B} y={67} w={B} /><text class={i ? 'num' : 'num uno'} x={x0 + (i + 0.5) * B} y={204}>{i + 1}</text></g>)}
      <Solfa g={N.redonda} x={x0 + 10} y={132} size={44} /><Bar x={x0} y={145} w={B * 4} c={C.sky} t="abajo los cuatro pulsos" />
      <Aguja x={x0} y={6} h={176} w={B * 4} beats={4} bpm={66} />
    </Fig>
  );
}

/* ---------- Acordes ---------- */

/** Saltitos de tecla en tecla (blancas y negras) para medir la distancia entre dos notas. */
function Saltos({ b, a, z, c }: { b: Board; a: number; z: number; c: string }) {
  const y = b.y - 10, m = Array.from({ length: z - a }, (_, i) => a + i);
  return (
    <g>
      {m.map((k) => <path key={k} d={`M${cx(b, k) + 1.5} ${y}Q${(cx(b, k) + cx(b, k + 1)) / 2} ${y - 19} ${cx(b, k + 1) - 1.5} ${y}`} fill="none" stroke={c} stroke-width={2.6} stroke-linecap="round" />)}
      <text class="num" x={(cx(b, a) + cx(b, z)) / 2} y={y - 18} style={{ fill: c, fontSize: '20px' }}>{z - a}</text>
    </g>
  );
}

function MayorMenor() {
  const A: Board = { x: 3, y: 56, k: 31, h: 112, from: 60, n: 5 }, M: Board = { ...A, x: 182, from: 57 };
  return (
    <Fig h={200} label="Do mayor y La menor comparados. De Do a Mi hay cuatro teclas de distancia contando las negras; de La a Do, solo tres.">
      <Teclas b={A} on={{ 60: 'R', 64: 'R', 67: 'R' }} name={{ 60: 'Do', 64: 'Mi', 67: 'Sol' }} /><Teclas b={M} on={{ 57: 'R', 60: 'R', 64: 'R' }} name={{ 57: 'La', 60: 'Do', 64: 'Mi' }} />
      <Saltos b={A} a={60} z={64} c={C.felt} /><Saltos b={A} a={64} z={67} c={C.soft} /><Saltos b={M} a={57} z={60} c={C.felt} /><Saltos b={M} a={60} z={64} c={C.soft} />
      <text class="mid" x={80} y={193}>Do mayor</text><text class="mid" x={260} y={193}>La menor</text>
    </Fig>
  );
}

function Inversion() {
  const b: Board = { x: 2, y: 78, k: 42, h: 126, from: 48, n: 8 };
  return (
    <Fig h={210} top={18} label="El acorde de Fa mayor, Fa, La y Do. Si el Do de arriba pasa abajo, queda Do, Fa y La: es el mismo acorde.">
      <Teclas b={b} on={{ 48: 'L', 53: 'L', 57: 'L' }} name={{ 48: 'Do', 53: 'Fa', 57: 'La', 60: 'Do' }} />
      <rect x={cx(b, 60) - 17} y={b.y + 80} width={34} height={36} rx={5} fill="none" stroke={C.skyD} stroke-width={2.4} stroke-dasharray="4 4" />
      <Arco x1={cx(b, 60)} y1={68} x2={cx(b, 48)} y2={68} alto={56} /><text class="mid" x={170} y={62}>el Do pasa abajo</text>
    </Fig>
  );
}

/** Notas que caen, como en la práctica, para ver el orden de un acorde repartido. */
function Reparto({ notes, label }: { notes: [midi: number, name: string][]; label: string }) {
  const b: Board = { x: 3, y: 134, k: 37, h: 84, from: 48, n: 9 }, row = 122 / notes.length;
  const on = Object.fromEntries(notes.map(([m]) => [m, 'L' as Side])), name = Object.fromEntries(notes);
  return (
    <Fig h={222} label={label}>
      <path d="M1 12Q1 2 11 2H328Q338 2 338 12V134H1z" fill={C.stage} />
      {notes.map(([m, n], i) => {
        const y = 130 - (i + 1) * row;
        return (
          <g key={i}>{i > 0 && <path d={`M1 ${y + row}H338`} stroke="#54262F" stroke-width={1.4} />}
            <rect x={cx(b, m) - 16} y={y + 3} width={32} height={row - 5} rx={6} fill={C.sky} /><text class="mid" x={cx(b, m)} y={y + row / 2 + 6}>{n}</text>
            <text class="num inv" x={317} y={y + row / 2 + 7}>{i + 1}</text></g>
        );
      })}
      <Teclas b={b} on={on} name={name} />
    </Fig>
  );
}

/** Los acordes con número y la rueda 1, 5, 6, 4. */
function Grados() {
  const b: Board = { x: 2, y: 40, k: 42, h: 112, from: 48, n: 8 }, rueda = [[1, 'Do'], [5, 'Sol'], [6, 'La'], [4, 'Fa']] as const, X = (i: number) => 40 + i * 86;
  const Num = ({ x, y, n }: { x: number; y: number; n: number }) => <g><circle cx={x} cy={y} r={14} fill={C.felt} /><text class="num inv" x={x} y={y + 6}>{n}</text></g>;
  return (
    <Fig h={222} label="La escala de Do numerada: Do es el 1, Fa el 4, Sol el 5 y La el 6. Debajo, el orden de los cuatro acordes: 1, 5, 6 y 4, es decir, Do, Sol, La y Fa.">
      <Teclas b={b} on={{ 48: 'L', 53: 'L', 55: 'L', 57: 'L' }} name={{ 48: 'Do', 53: 'Fa', 55: 'Sol', 57: 'La' }} />
      {[48, 50, 52, 53, 55, 57, 59].map((m, i) => (i === 0 || (i > 2 && i < 6) ? <Num key={m} x={cx(b, m)} y={16} n={i + 1} /> : <text key={m} class="num y" x={cx(b, m)} y={22}>{i + 1}</text>))}
      {rueda.map(([n, t], i) => <g key={n}><Num x={X(i)} y={182} n={n} /><text class="mid" x={X(i)} y={216}>{t}</text>{i > 0 && <Flecha x1={X(i - 1) + 25} x2={X(i) - 23} y={182} />}</g>)}
    </Fig>
  );
}

/* ---------- El camino por el teclado ---------- */

function Paso({ h }: { h: Side }) {
  const b: Board = { x: 2, y: 36, k: 42, h: 116, from: h === 'R' ? 60 : 48, n: 8 }, R = h === 'R';
  const dedos = R ? [1, 2, 3, 1, 2, 3, 4, 5] : [5, 4, 3, 2, 1, 3, 2, 1], clave = R ? 3 : 5, ty = 16;
  const tf = R ? `translate(${b.x} ${ty})` : `translate(${b.x + 336} ${ty}) scale(-1 1)`;
  return (
    <Fig h={236} label={R ? 'La escala de Do con la derecha: 1, 2, 3 y, después del Mi, el pulgar pasa por debajo de la mano hasta el Fa. Siguen 2, 3, 4 y 5.'
      : 'La escala de Do con la izquierda: 5, 4, 3, 2, 1 hasta el Sol. Después el dedo 3 cruza por encima del pulgar hasta el La, y siguen 2 y 1.'}>
      <Teclas b={b} />
      <clipPath id="figPaso"><rect x={-20} y={0} width={380} height={236} /></clipPath>
      <g clip-path="url(#figPaso)">
        <linearGradient id="figPasoG" x1="0" y1="0" x2="0" y2="1"><stop offset="0.48" stop-color="#fff" /><stop offset="0.7" stop-color="#000" /></linearGradient>
        <mask id="figPasoM"><rect x={-20} y={40} width={340} height={220} fill="url(#figPasoG)" /></mask>
        {/* El pulgar se ve a través de la mano que lo tapa. */}
        <g transform={tf}><Foto de="paso" /><g mask="url(#figPasoM)"><Foto de="pasoPulgar" opacity={0.8} /></g></g>
      </g>
      {dedos.map((f, i) => (
        <g key={i}><Dedo x={b.x + (i + 0.5) * b.k} y={17} f={f} h={h} r={13} />{i === clave && <circle cx={b.x + (i + 0.5) * b.k} cy={17} r={14.6} fill="none" stroke={C.felt} stroke-width={3} />}</g>
      ))}
    </Fig>
  );
}

function Armadura() {
  const sp = 11, top = 62, y = (g: number) => top + sp * 4 - (g * sp) / 2; // g: grados desde la primera línea
  const n: [g: number, name: string][] = [[2, 'Sol'], [1, 'Fa#'], [3, 'La'], [8, 'Fa#'], [9, 'Sol']], x = (i: number) => 106 + i * 47;
  return (
    <Fig h={184} top={10} label="Un pentagrama en Sol mayor. El sostenido aparece una sola vez, junto a la clave, y vale para todos los Fa, agudos o graves.">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M2 ${top + i * sp}H338`} stroke={C.ink} stroke-width={1.2} />)}
      <Solfa g={'\uE050'} x={8} y={y(2)} size={sp * 4} />
      <rect x={42} y={y(8) - 17} width={22} height={34} rx={7} fill={C.blush} /><Solfa g={'\uE262'} x={47} y={y(8)} size={sp * 4} fill={C.felt} />
      {n.map(([g, t], i) => {
        const f = t === 'Fa#';
        return <g key={i}><Solfa g={g > 3 ? '\uE1D6' : N.negra} x={x(i)} y={y(g)} size={sp * 4} fill={f ? C.felt : C.ink} /><text class="mid" x={x(i) + 6} y={148} style={{ fill: f ? C.felt : C.soft }}>{t}</text></g>;
      })}
      <Arco x1={56} y1={y(8) - 23} x2={x(3) + 8} y2={y(8) - 10} alto={30} />
      <text class="soft mid" x={170} y={178}>un solo # al principio, para todos los Fa</text>
    </Fig>
  );
}

function NegraPuntillo() {
  const x0 = 14, B = 156, H = B / 2;
  return (
    <Fig h={206} label="La negra dura un pulso. Con puntillo dura uno y medio, y la corchea completa el segundo pulso. Se cuenta 1, 2 y: la corchea cae en la y.">
      {[0, 1, 2].map((i) => <path key={i} d={`M${x0 + i * B} 8V176`} stroke={C.line} stroke-width={1.5} />)}
      <Solfa g={N.negra} x={x0 + 10} y={50} size={48} /><text x={x0 + 36} y={54}>negra</text><Bar x={x0} y={62} w={B} t="1 pulso" c={C.pale} />
      <Solfa g={N.negra} x={x0 + 10} y={136} size={48} /><Punto x={x0 + 33} y={132} /><text x={x0 + 44} y={140}>con puntillo</text>
      <Solfa g={N.corchea} x={x0 + 3 * H + 10} y={136} size={48} />
      <Bar x={x0} y={148} w={B} t="1 pulso" /><Bar x={x0 + B} y={148} w={H} t="+ ½" c={C.felt} inv /><Bar x={x0 + 3 * H} y={148} w={H} t="½" c="#FFDB82" />
      <text class="num uno" x={x0 + H / 2} y={200}>1</text><text class="num" x={x0 + 2.5 * H} y={200}>2</text><text class="num" x={x0 + 3.5 * H} y={200}>y</text>
      <Aguja x={x0} y={4} h={168} w={B * 2} beats={2} bpm={48} />
    </Fig>
  );
}

/* ---------- Expresión y estudio ---------- */

/** Ondas de sonido que salen de la tecla. */
const Ondas = ({ x, y, n, w }: { x: number; y: number; n: number; w: number }) => <g>{Array.from({ length: n }, (_, i) => { const r = 11 + i * 9; return <path key={i} d={`M${x + r * 0.6} ${y - r * 0.8}A${r} ${r} 0 0 1 ${x + r * 0.6} ${y + r * 0.8}`} fill="none" stroke={C.sun} stroke-width={w} stroke-linecap="round" />; })}</g>;
function FuerteSuave() {
  const v = 'translate(30 24) scale(0.56)', id = 'figFs';
  const caso = (g: number, l: number, w: number) => (
    <g transform={v}><Canto x={92} w={300} /><g opacity={0.32} transform={`rotate(${g} -60 78)`}><Perfil de="curva" /></g><Perfil de="curva" />
      <path d={`M186 ${88 - l}V84`} stroke={C.felt} stroke-width={w} stroke-linecap="round" /><path d={`M186 ${88 + w * 1.6}l${-w * 1.9} ${-w * 2}h${w * 3.8}z`} fill={C.felt} stroke={C.felt} stroke-width={2} stroke-linejoin="round" /></g>
  );
  return (
    <Fig h={174} label="Dos manos de perfil. Para tocar suave, el dedo cae desde cerca y el sonido es pequeño. Para tocar fuerte, cae desde más arriba con el peso del brazo y el sonido es grande.">
      <clipPath id={id}><rect width={PW} height={142} rx={14} /></clipPath>
      <g clip-path={`url(#${id})`}><rect width={PW} height={142} fill={C.tint} />{caso(-6, 20, 4)}<Ondas x={100} y={121} n={1} w={3} /></g>
      <g transform={`translate(${340 - PW} 0)`}><g clip-path={`url(#${id})`}><rect width={PW} height={142} fill={C.tint} />{caso(-20, 62, 8.5)}<Ondas x={100} y={121} n={3} w={4.4} /></g></g>
      <text class="mid" x={PW / 2} y={165}>suave</text><text class="mid" x={340 - PW / 2} y={165} style={{ fontWeight: 800 }}>fuerte</text>
    </Fig>
  );
}

/** Un dedo visto de frente, con la punta en (x, y). */
const DedoFrente = ({ x, y, f, l = 60 }: { x: number; y: number; f: number; l?: number }) => (
  <g transform={`translate(${x} ${y})`}><Flat d={`M-12 ${-l}V-12a12 12 0 0 0 24 0V${-l}z`} c={C.blush} s={C.shade} dx={-2.4} dy={0} /><rect x={-7} y={-18} width={14} height={14} rx={6} fill={C.nail} /><Dedo x={0} y={-36} f={f} h="R" r={10.5} /></g>
);
/** Tecla vista de frente, a la altura de reposo o bajada. */
const Frente = ({ x, y, w, baja }: { x: number; y: number; w: number; baja?: boolean }) => (
  <g><rect x={x + 1} y={y + (baja ? 9 : 0)} width={w - 2} height={34} rx={3} fill={baja ? C.sunD : C.lip} /><rect x={x + 1} y={y + (baja ? 9 : 0)} width={w - 2} height={7} rx={2.5} fill={baja ? C.sun : C.ivory} /></g>
);
function Toque({ ligado }: { ligado: boolean }) {
  const x0 = 10, B = 80, ny = (i: number) => 56 - i * 5, ky = 188, kx = 14, kw = 38;
  return (
    <Fig h={226} label={ligado ? 'Cuatro notas unidas por una línea curva. Cada una dura hasta que empieza la siguiente: un dedo no se levanta hasta que el otro ha bajado.'
      : 'Cuatro notas con un punto encima o debajo. Cada una es corta y deja un hueco antes de la siguiente: el dedo toca la tecla y la suelta enseguida.'}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}><Solfa g={N.negra} x={x0 + i * B + 9} y={ny(i)} size={46} />
          {!ligado && <Punto x={x0 + i * B + 16} y={ny(i) + 14} r={3.4} />}
          <Bar x={x0 + i * B} y={88} w={ligado ? B + 2.4 : B * 0.36} h={22} c={i % 2 ? '#FFDB82' : C.sun} /></g>
      ))}
      {ligado && <path d={`M${x0 + 16} ${ny(0) + 13}C${x0 + 80} ${ny(0) + 32} ${x0 + 190} ${ny(3) + 34} ${x0 + 3 * B + 17} ${ny(3) + 13}C${x0 + 190} ${ny(3) + 28} ${x0 + 80} ${ny(0) + 25} ${x0 + 16} ${ny(0) + 13}z`} fill={C.felt} stroke={C.felt} stroke-width={1.4} stroke-linejoin="round" />}
      <clipPath id="figToq"><rect x={0} y={121} width={340} height={105} /></clipPath>
      <g clip-path="url(#figToq)">
        {[0, 1, 2].map((i) => <Frente key={i} x={kx + i * kw} y={ky} w={kw} baja={i === 1} />)}
        {ligado ? <><DedoFrente x={kx + kw * 0.5} y={ky - 11} f={2} /><DedoFrente x={kx + kw * 1.5} y={ky + 9} f={3} l={80} /></>
          : <><g opacity={0.35}><DedoFrente x={kx + kw * 1.5} y={ky + 9} f={2} l={80} /></g><DedoFrente x={kx + kw * 1.5} y={ky - 17} f={2} /></>}
      </g>
      {ligado ? <><path d="M144 184v-22m-5 6l5-6 5 6" fill="none" stroke={C.soft} stroke-width={3} stroke-linecap="round" stroke-linejoin="round" /><path d="M144 198v20m-5-6l5 6 5-6" fill="none" stroke={C.felt} stroke-width={3} stroke-linecap="round" stroke-linejoin="round" />
        <text class="soft" x={160} y={179}>uno se levanta</text><text x={160} y={214}>cuando el otro baja</text></>
        : <><path d="M144 160v24q0 9 8 9t8-9v-24m-5 6l5-6 5 6" fill="none" stroke={C.felt} stroke-width={3.4} stroke-linecap="round" stroke-linejoin="round" /><text x={180} y={174}>toca y suelta,</text><text x={180} y={193}>como un rebote</text></>}
    </Fig>
  );
}

function Pedal() {
  const x0 = 62, W = 92, ch = ['Do', 'Fa', 'Sol'];
  return (
    <Fig h={238} label="Arriba, el pie derecho con el talón apoyado en el suelo y la punta en el pedal. Abajo, cada vez que cambia el acorde el pedal se levanta un instante y se vuelve a pisar.">
      <rect x={0} y={122} width={340} height={8} rx={4} fill={C.pale} />
      <g class="fig-lever" style={{ transformOrigin: '262px 108px' }}><path d="M172 110q0-6 8-6h84v9h-80q-12 3-12-3z" fill={C.sunD} /><path d="M172 109q0-6 8-6h84v5h-80q-12 3-12 1z" fill={C.sun} /></g>
      <path d="M250 0h90v122h-90z" fill={C.ink} /><path d="M250 84h90v6h-90z" fill={C.brown} />
      <clipPath id="figPie"><rect width={340} height={130} /></clipPath>
      <g clip-path="url(#figPie)"><g class="fig-foot" style={{ transformOrigin: '92px 120px' }}>
        <g transform="translate(46 11) rotate(-6 50 112)"><Flat d="M33-24H74L77 73Q54 78 30 73Z" c={C.brown} s={C.ink} /><Flat d={P.shoe} c={C.felt} s={C.deep} /><path d="M41 111H136q3 0 3 3t-3 3H46q-5 0-5-6z" fill={C.ink} /></g>
      </g></g>
      <text class="soft end" x={76} y={114}>talón</text>
      <text x={0} y={166}>acorde</text><text x={0} y={202}>pedal</text>
      {ch.map((c, i) => (
        <g key={c}><Bar x={x0 + i * W} y={149} w={W} c={i % 2 ? '#FFDB82' : C.sun} t={c} />
          <rect x={x0 + i * W + 13} y={185} width={W - 12} height={24} rx={6} fill={C.felt} /></g>
      ))}
      {[1, 2].map((i) => <path key={i} d={`M${x0 + i * W + 7} 215v-22m-4.5 5l4.5-5 4.5 5`} fill="none" stroke={C.ink} stroke-width={2.2} stroke-linecap="round" stroke-linejoin="round" />)}
      <text class="soft mid" x={x0 + 1.5 * W + 7} y={232}>sube y vuelve</text>
      <Aguja x={x0} y={140} h={74} w={W * 3} beats={7.5} />
    </Fig>
  );
}

const Tres = ({ x, h }: { x: number; h: Side }) => <g>{[-1, 0, 1].map((i) => <g key={i} transform={`translate(${x + i * 24} 196)`}><circle r={9} fill={tone(h)} /><path d="M-4 0l3 3.4 5.4-6.4" fill="none" stroke={C.ink} stroke-width={2.4} stroke-linecap="round" stroke-linejoin="round" /></g>)}</g>;
function Metodo() {
  return (
    <Fig h={212} label="Primero la mano derecha sola, tres veces bien. Después la izquierda sola, tres veces bien. Al final, las dos juntas.">
      <clipPath id="figMet"><rect x={-20} y={0} width={380} height={150} /></clipPath>
      <g clip-path="url(#figMet)">
        <Mano de="abierta" h="R" x={12} y={2} s={0.56} puno={[88, 214, 33]} /><Mano de="abierta" h="L" x={208} y={2} s={0.56} puno={[88, 214, 33]} />
        <Mano de="abierta" h="L" x={277} y={56} s={0.33} puno={[88, 214, 33]} /><Mano de="abierta" h="R" x={284} y={56} s={0.33} puno={[88, 214, 33]} />
      </g>
      <text class="mid" x={54} y={174}>derecha</text><text class="mid" x={168} y={174}>izquierda</text><text class="mid" x={282} y={174}>juntas</text>
      <Tres x={54} h="R" /><Tres x={168} h="L" />
      <Flecha x1={97} x2={121} y={169} /><Flecha x1={217} x2={243} y={169} />
    </Fig>
  );
}

const MELO = [[2, 4, 5, 4], [3, 5, 6], [4, 2, 3], [7, 5, 8, 3], [6, 2, 7, 4], [5, 3, 4], [2, 4, 3], [4, 1]];
function Pauta({ y, hot, warm }: { y: number; hot: number[]; warm: number[] }) {
  const w = 42, sp = 6;
  return (
    <g>
      {warm.map((m) => <rect key={m} x={2 + m * w} y={y - 12} width={w} height={sp * 4 + 24} fill={C.sun} opacity={0.45} />)}
      {hot.map((m) => <rect key={m} x={2 + m * w} y={y - 12} width={w} height={sp * 4 + 24} fill={C.blush} />)}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M2 ${y + i * sp}H338`} stroke={C.ink} stroke-width={1} />)}
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${2 + i * w} ${y}v${sp * 4}`} stroke={C.ink} stroke-width={i === 8 ? 3 : 1.4} />)}
      {MELO.map((b, m) => b.map((g, i) => {
        const x = 2 + m * w + ((i + 0.6) * w) / (b.length + 0.2), ny = y + sp * 4 - (g * sp) / 2, up = g < 5, c = hot.includes(m) ? C.felt : C.ink;
        return <g key={`${m}-${i}`} fill={c}><ellipse cx={x} cy={ny} rx={3.6} ry={2.7} transform={`rotate(-20 ${x} ${ny})`} /><rect x={up ? x + 2.2 : x - 3.4} y={up ? ny - 17 : ny} width={1.2} height={17} /></g>;
      }))}
    </g>
  );
}
function Bucle() {
  return (
    <Fig h={214} label="Una pieza de ocho compases. Primero se repiten en bucle los dos difíciles; después se añaden el compás de antes y el de después.">
      <Pauta y={62} hot={[3, 4]} warm={[]} />
      <path d="M212 50V38q0-9-9-9H137q-9 0-9 9v4" fill="none" stroke={C.felt} stroke-width={3} stroke-linecap="round" /><path d="M128 51l-6-10h12z" fill={C.felt} stroke={C.felt} stroke-width={1.5} stroke-linejoin="round" />
      <text class="mid" x={170} y={18}>en bucle, despacio</text>
      <Pauta y={150} hot={[3, 4]} warm={[2, 5]} />
      <text class="mid" x={170} y={208}>después, con sus vecinos</text>
      <Flecha x1={107} x2={90} y={129} c={C.sunD} /><Flecha x1={233} x2={250} y={129} c={C.sunD} />
    </Fig>
  );
}

/* ---------- Índice ---------- */

export const FIGURES: Record<FigureId, () => JSX.Element> = {
  postura: Postura,
  distancia: Distancia,
  movil: DondeMovil,
  manoCurva: ManoCurva,
  muneca: Muneca,
  yemas: Yemas,
  pulgarLado: PulgarLado,
  peso: Peso,
  dedosDerecha: () => <DedosDe h="R" />,
  dedosIzquierda: () => <DedosDe h="L" />,
  espejo: Dedos,
  derechaEnDo: DerechaEnDo,
  izquierdaEnDo: IzquierdaEnDo,
  dosManosEnDo: DosManosEnDo,
  gruposNegras: GruposNegras,
  dondeEstaDo: DondeEstaDo,

  pulso: Pulso,
  negra: Negra,
  blanca: () => <Valores rows={[[2, 2], [1, 1, 1, 1]]} label="Una blanca dura dos pulsos, lo mismo que dos negras." />,
  redonda: () => <Valores rows={[[4], [2, 2], [1, 1, 1, 1]]} label="Una redonda dura cuatro pulsos, lo mismo que dos blancas o cuatro negras." />,
  silencios: Silencios,
  compas4: () => <Compas beats={4} bars={2} />,
  compas3: () => <Compas beats={3} bars={3} />,
  blancaPuntillo: BlancaPuntillo,
  corcheas: Corcheas,
  negraPuntillo: NegraPuntillo,
  anacrusa: Anacrusa,
  perdido: Perdido,

  turnos: Turnos,
  sostieneCanta: SostieneCanta,
  acorde: Acorde,
  mayorMenor: MayorMenor,
  pulgarQuieto: PulgarQuieto,
  inversion: Inversion,
  reparto: () => <Reparto notes={[[48, 'Do'], [55, 'Sol'], [52, 'Mi'], [55, 'Sol']]} label="El acorde de Do repartido en cuatro pulsos: Do, Sol, Mi, Sol." />,
  arpegio: Arpegio,
  grados: Grados,
  pasoDerecha: () => <Paso h="R" />,
  pasoIzquierda: () => <Paso h="L" />,
  armadura: Armadura,

  fuerteSuave: FuerteSuave,
  ligado: () => <Toque ligado />,
  picado: () => <Toque ligado={false} />,
  pedal: Pedal,
  metodo: Metodo,
  bucle: Bucle,
};
