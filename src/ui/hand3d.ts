import url from '../assets/mano.glb?url';

/**
 * Mano humana articulada, dibujada con WebGL. El modelo es «generic-hand» de @webxr-input-profiles/assets (licencia MIT).
 *
 * Coordenadas del piano, en metros: x a la derecha, y hacia arriba, z hacia quien toca; y = 0 es la superficie de las blancas.
 * Todo se calcula para la mano derecha; la izquierda es la misma en espejo.
 */
export type V3 = [number, number, number];
type M3 = [V3, V3, V3]; // columnas

export const TECLA = 0.0235; // ancho de una blanca

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const unit = (a: V3) => mul(a, 1 / (len(a) || 1));
const orth = (v: V3, d: V3) => unit(sub(v, mul(d, dot(v, d))));
const by = (m: M3, v: V3): V3 => [m[0][0] * v[0] + m[1][0] * v[1] + m[2][0] * v[2], m[0][1] * v[0] + m[1][1] * v[1] + m[2][1] * v[2], m[0][2] * v[0] + m[1][2] * v[1] + m[2][2] * v[2]];
const times = (a: M3, b: M3): M3 => [by(a, b[0]), by(a, b[1]), by(a, b[2])];
const flip = (m: M3): M3 => [[m[0][0], m[1][0], m[2][0]], [m[0][1], m[1][1], m[2][1]], [m[0][2], m[1][2], m[2][2]]];
export const turn = (axis: V3, a: number): M3 => {
  const [x, y, z] = unit(axis), c = Math.cos(a), s = Math.sin(a), t = 1 - c;
  return [[t * x * x + c, t * x * y + s * z, t * x * z - s * y], [t * x * y - s * z, t * y * y + c, t * y * z + s * x], [t * x * z + s * y, t * y * z - s * x, t * z * z + c]];
};
/** Giro que lleva la base (dirección, arriba) a otra. */
const swing = (d: V3, up: V3, d2: V3, up2: V3): M3 => {
  const n = orth(up, d), n2 = orth(up2, d2);
  return times([d2, n2, cross(d2, n2)], flip([d, n, cross(d, n)]));
};
const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

interface Model { n: number; pos: Float32Array; nor: Float32Array; joints: Uint8Array; weights: Float32Array; index: Uint16Array; J: V3[]; own: Float32Array; nails: { c: V3; d: V3; s: V3; u: V3 }[] }
let model: Model | null = null;

/** Largo del antebrazo que se añade */
const ARM = 0.17;

/** Primer hueso de cada dedo (pulgar 1, resto 5, 10, 15, 20) */
const CHAIN = [[1, 2, 3, 4], [5, 6, 7, 8, 9], [10, 11, 12, 13, 14], [15, 16, 17, 18, 19], [20, 21, 22, 23, 24]];
const UP: V3 = [0, 1, 0];
/** Hacia dónde mira la uña del pulgar en reposo */
const THUMB_UP: V3 = unit([-0.62, 0.62, 0.3]);

function parse(buf: ArrayBuffer): Model {
  const v = new DataView(buf), jl = v.getUint32(12, true), g = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl))), bin = 28 + jl;
  const acc = (i: number) => {
    const a = g.accessors[i], b = g.bufferViews[a.bufferView], size = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }[a.type as string]!;
    const T = { 5121: Uint8Array, 5123: Uint16Array, 5126: Float32Array }[a.componentType as number]!, off = bin + (b.byteOffset ?? 0) + (a.byteOffset ?? 0);
    return new T(buf.slice(off, off + a.count * size * T.BYTES_PER_ELEMENT));
  };
  const p = g.meshes[0].primitives[0].attributes, raw = acc(p.POSITION) as Float32Array, rn = acc(p.NORMAL) as Float32Array, n = raw.length / 3;
  // Del modelo (dedos hacia -y, pulgar hacia -z) al piano.
  const turnAll = (a: Float32Array) => { const o = new Float32Array(a.length); for (let i = 0; i < a.length; i += 3) { o[i] = a[i + 2]; o[i + 1] = a[i]; o[i + 2] = a[i + 1]; } return o; };
  const skin: number[] = g.skins[0].joints, order = skin.map((k) => k), names = g.nodes as { translation: V3 }[];
  const J = names.slice(0, 25).map((x) => [x.translation[2], x.translation[0], x.translation[1]] as V3);
  const joints = Uint8Array.from(acc(p.JOINTS_0) as ArrayLike<number>, (j) => order[j]), weights = Float32Array.from(acc(p.WEIGHTS_0) as ArrayLike<number>);
  const pos = turnAll(raw);
  // El modelo acaba en la muñeca: su último tramo se estira para que haya antebrazo.
  for (let i = 2; i < pos.length; i += 3) { const k = Math.min(1, Math.max(0, (pos[i] - 0.052) / 0.02)); pos[i] += ARM * k * k; }
  const own = new Float32Array(n * 5);
  for (let i = 0; i < n * 4; i++) { const j = joints[i]; for (let f = 0; f < 5; f++) if (CHAIN[f].indexOf(j) > (f ? 0 : 0)) own[(i >> 2) * 5 + f] += weights[i]; }
  const nails = CHAIN.map((c, f) => {
    const tip = J[c[c.length - 1]], prev = J[c[c.length - 2]], d = unit(sub(tip, prev)), u = orth(f ? UP : THUMB_UP, d);
    return { c: tip, d, u, s: cross(d, u) };
  });
  return { n, pos, nor: turnAll(rn), joints, weights, index: acc(g.meshes[0].primitives[0].indices) as Uint16Array, J, own, nails };
}

/**
 * Parte cada triángulo en cuatro y redondea los lados con las normales (teselado de Phong): las yemas dejan de verse angulosas.
 */
function finer(m: Model): Model {
  const pos = [...m.pos], nor = [...m.nor], own = [...m.own], joints = [...m.joints], weights = [...m.weights], index: number[] = [], done = new Map<number, number>();
  const at = (a: number[] | Float32Array, i: number): V3 => [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]];
  const mid = (a: number, b: number) => {
    const key = Math.min(a, b) * 65536 + Math.max(a, b), old = done.get(key);
    if (old !== undefined) return old;
    const A = at(m.pos, a), B = at(m.pos, b), na = unit(at(m.nor, a)), nb = unit(at(m.nor, b)), c = mul(add(A, B), 0.5);
    const flat = dot(na, nb) > 0.3, pa = sub(c, mul(na, dot(sub(c, A), na))), pb = sub(c, mul(nb, dot(sub(c, B), nb))), q = flat ? lerp(c, mul(add(pa, pb), 0.5), 0.72) : c, k = pos.length / 3;
    pos.push(...q); nor.push(...unit(add(na, nb)));
    for (let f = 0; f < 5; f++) own.push((m.own[a * 5 + f] + m.own[b * 5 + f]) / 2);
    const w = new Map<number, number>();
    for (const v of [a, b]) for (let j = 0; j < 4; j++) { const g = m.joints[v * 4 + j]; w.set(g, (w.get(g) ?? 0) + m.weights[v * 4 + j] / 2); }
    const best = [...w].sort((x, y) => y[1] - x[1]).slice(0, 4), sum = best.reduce((x, y) => x + y[1], 0);
    for (let j = 0; j < 4; j++) { joints.push(best[j]?.[0] ?? 0); weights.push((best[j]?.[1] ?? 0) / sum); }
    done.set(key, k);
    return k;
  };
  for (let i = 0; i < m.index.length; i += 3) { const [a, b, c] = [m.index[i], m.index[i + 1], m.index[i + 2]], x = mid(a, b), y = mid(b, c), z = mid(c, a); index.push(a, x, z, x, b, y, z, y, c, x, y, z); }
  return { ...m, n: pos.length / 3, pos: Float32Array.from(pos), nor: Float32Array.from(nor), own: Float32Array.from(own), joints: Uint8Array.from(joints), weights: Float32Array.from(weights), index: Uint16Array.from(index) };
}

/** Postura: a dónde va cada yema (1 a 5, índice 0 a 4) */
export interface Target { tips: V3[]; /** Altura de los nudillos */ high?: number; /** Cuánto se encoge la mano: distancia de nudillo a yema del corazón */ reach?: number; /** Inclinación de la mano: positiva, la muñeca baja */ wrist?: number; /** Giro del antebrazo respecto a la mano */ arm?: number; /** Obliga al pulgar a doblarse */ thumb?: number }

/** Matriz de cada hueso (giro y sitio) para que las yemas caigan en su tecla. */
function solve(m: Model, { tips, high = 0.05, reach = 0.05, wrist = 0, arm = 0, thumb }: Target): { R: M3; o: V3; at: V3 }[] {
  const { J } = m, out: { R: M3; o: V3; at: V3 }[] = [];
  // La mano entera: gira un poco hacia donde apuntan los dedos y se coloca detrás de las yemas.
  const mcp = [6, 11, 16, 21].map((i) => J[i]);
  const spread = (tips[4][0] - tips[1][0]) / 3;
  const base = turn([0, 0, 1], -0.1), tilt = times(turn([1, 0, 0], wrist), base);
  const fwd = Math.atan2(tips[4][2] - tips[1][2], Math.max(0.03, spread * 3));
  const R0 = times(turn([0, 1, 0], -clampA(fwd * 0.35 - 0.02, -0.3, 0.3)), tilt);
  const mid = mul(mcp.map((p) => by(R0, p)).reduce(add), 0.25), aim = mul(tips.slice(1).reduce(add), 0.25);
  const O: V3 = [aim[0] - mid[0] - 0.1 * (aim[0] - (tips[0][0] + tips[4][0]) / 2), high - mid[1], aim[2] + reach - mid[2]];
  const put = (p: V3) => add(by(R0, p), O);
  for (const i of [0, 5, 10, 15, 20]) out[i] = { R: i ? R0 : times(turn([1, 0, 0], arm), R0), o: J[i], at: put(J[i]) };

  for (let f = 1; f < 5; f++) {
    const [, a, b, c, t] = CHAIN[f], P = put(J[a]), T = tips[f];
    const l1 = len(sub(J[b], J[a])), l2 = len(sub(J[c], J[b])), l3 = len(sub(J[t], J[c]));
    const h = unit([T[0] - P[0], 0, T[2] - P[2]]), flat = Math.hypot(T[0] - P[0], T[2] - P[2]), down = P[1] - T[1], want = Math.min(Math.hypot(flat, down), (l1 + l2 + l3) * 0.995);
    // El dedo se dobla entero: la última falange, algo más de la mitad que la del medio.
    const end = (q: number): [number, number] => { const q2 = q * 1.55; return [l1 + l2 * Math.cos(q) + l3 * Math.cos(q2), l2 * Math.sin(q) + l3 * Math.sin(q2)]; };
    let lo = 0, hi = 1.9;
    for (let k = 0; k < 22; k++) { const q = (lo + hi) / 2; if (Math.hypot(...end(q)) > want) lo = q; else hi = q; }
    const q = lo, e = end(q), first = Math.atan2(down, flat) - Math.atan2(e[1], e[0]);
    const dir = (g: number): V3 => [h[0] * Math.cos(g), -Math.sin(g), h[2] * Math.cos(g)], up = (g: number): V3 => [h[0] * Math.sin(g), Math.cos(g), h[2] * Math.sin(g)];
    const angles = [first, first + q, first + q * 1.55, first + q * 1.55], ids = [a, b, c, t], next = [b, c, t, t];
    let at = P;
    ids.forEach((id, k) => {
      const d0 = k < 3 ? unit(sub(J[next[k]], J[id])) : unit(sub(J[t], J[c]));
      out[id] = { R: swing(d0, UP, dir(angles[k]), up(angles[k])), o: J[id], at };
      if (k < 3) at = add(at, mul(dir(angles[k]), [l1, l2, l3][k]));
    });
  }

  // Pulgar: conserva su curva natural, se dobla lo justo y gira entero desde la muñeca.
  const [a, b, c, t] = CHAIN[0], P = put(J[a]), T = tips[0];
  const rest = [sub(J[b], J[a]), sub(J[c], J[b]), sub(J[t], J[c])].map((v) => by(R0, v)), un = by(R0, THUMB_UP);
  const bend = orth(cross(unit(rest[1]), un), unit(rest[1]));
  const chain = (q: number) => { const r1 = turn(bend, -q * 0.7), r2 = turn(bend, -q * 1.5); return { r1, r2, v: [rest[0], by(r1, rest[1]), by(r2, rest[2])] as V3[] }; };
  const want = len(sub(T, P));
  let lo = -0.04, hi = 1.1;
  for (let k = 0; k < 20; k++) { const q = (lo + hi) / 2; if (len(chain(q).v.reduce(add)) > want) lo = q; else hi = q; }
  const { r1, r2, v } = chain(thumb ?? lo), from = unit(v.reduce(add)), to = unit(sub(T, P));
  const axis = cross(from, to), S = len(axis) < 1e-6 ? turn(UP, 0) : turn(axis, Math.atan2(len(axis), dot(from, to)));
  let at = P;
  [a, b, c, t].forEach((id, k) => {
    // La base gira solo en parte: la piel de la palma no se retuerce.
    out[id] = { R: times(S, times(k === 0 ? turn(UP, 0) : k === 1 ? r1 : r2, R0)), o: J[id], at };
    if (k < 3) at = add(at, by(S, v[k]));
  });
  return out;
}
const clampA = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const VS = `attribute vec3 p,n,r;attribute float t;uniform mat3 V;uniform vec3 o,s;uniform float flat_;varying vec3 vn,vr;varying float vt,vh;
void main(){vec3 q=p;if(flat_>0.){q.x+=q.y*s.x;q.z+=q.y*s.z;q.y=0.;}vec3 e=V*(q-o);gl_Position=vec4(e.xy,-e.z*.5,1.);vn=n;vr=r;vt=t;vh=p.y;}`;
const FS = `precision highp float;varying vec3 vn,vr;varying float vt,vh;uniform vec3 tint,L,E,skin;uniform float flat_,alpha;uniform vec3 nc[5],nd[5],ns[5],nu[5];uniform vec2 nz[5];uniform vec3 kc[9],kd[9],ks[9];uniform float kr[9];
void main(){if(flat_>0.){gl_FragColor=vec4(.09,.04,.03,1.)*alpha;return;}
vec3 N=normalize(vn);float d=dot(N,L),w=clamp((d+.45)/1.45,0.,1.),f=1.-max(dot(N,E),0.);
vec3 base=skin;float nail=0.,rim=0.;
for(int i=0;i<5;i++){vec3 q=vr-nc[i];float u=dot(q,nu[i]);if(u>0.){vec2 a=vec2(dot(q,ns[i])/nz[i].x,dot(q,nd[i])/nz[i].y);float k=pow(pow(abs(a.x),2.6)+pow(abs(a.y),2.6),1./2.6);nail=max(nail,1.-smoothstep(.9,1.,k));rim=max(rim,(1.-smoothstep(1.,1.22,k))*smoothstep(.86,.98,k));}}
for(int i=0;i<9;i++){vec3 q=vr-kc[i];vec2 a=vec2(dot(q,ks[i]),dot(q,kd[i]))/kr[i];float m=exp(-dot(a,a)*1.7);base*=mix(vec3(1.),i<5?vec3(.985,.87,.84):vec3(1.,.915,.89),m);if(i<5){float l=abs(fract(a.y*1.35+.5+.08*a.x*a.x)-.5);base*=1.-.16*m*(1.-smoothstep(.03,.16,l));}}
base=mix(base,tint,vt*.82);
vec3 dark=base*mix(vec3(.62,.36,.32),vec3(.60,.48,.34),vt*.8);
vec3 c=mix(dark,base,smoothstep(0.,.95,w));c+=vec3(1.,.93,.86)*.13*pow(max(d,0.),5.);
c=mix(c,c*vec3(.74,.5,.46),pow(f,2.6)*.85);
vec3 nb=mix(vec3(.985,.83,.79),tint*.35+.68,vt*.6);c=mix(c,c*vec3(.8,.62,.58),rim*.7);c=mix(c,nb*(.66+.4*w)+vec3(.16)*pow(max(dot(N,normalize(L+E)),0.),40.),nail);
gl_FragColor=vec4(c,1.)*alpha;}`;

interface GL { gl: WebGLRenderingContext; cv: HTMLCanvasElement; pr: WebGLProgram; u: (n: string) => WebGLUniformLocation | null; bp: WebGLBuffer; bn: WebGLBuffer; bt: WebGLBuffer; cut?: boolean }
let ctx: GL | null | undefined;
function boot(m: Model): GL | null {
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const pr = gl.createProgram()!;
  for (const [k, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const s = gl.createShader(k)!; gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; } gl.attachShader(pr, s); }
  gl.linkProgram(pr); gl.useProgram(pr);
  const buf = (name: string, size: number, data?: Float32Array) => { const b = gl.createBuffer()!, a = gl.getAttribLocation(pr, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (data) gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); if (a >= 0) { gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, size, gl.FLOAT, false, 0, 0); } return b; };
  const bp = buf('p', 3), bn = buf('n', 3), bt = buf('t', 1); buf('r', 3, m.pos);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.index, gl.STATIC_DRAW);
  const u = (n: string) => gl.getUniformLocation(pr, n), pack = (k: 'c' | 'd' | 's' | 'u') => m.nails.flatMap((x) => (k === 'c' ? add(x.c, mul(x.d, -0.0035)) : x[k]));
  gl.uniform3fv(u('nc[0]'), pack('c')); gl.uniform3fv(u('nd[0]'), pack('d')); gl.uniform3fv(u('ns[0]'), pack('s')); gl.uniform3fv(u('nu[0]'), pack('u'));
  gl.uniform2fv(u('nz[0]'), [0.0066, 0.0082, 0.0052, 0.0068, 0.0054, 0.0072, 0.0052, 0.0068, 0.0043, 0.0058]);
  // Nudillos: cinco de los dedos, con sus pliegues, y cuatro en el dorso.
  const kn = [...CHAIN.map((c, f) => [c[f ? 2 : 2], c[f ? 3 : 3], f ? 0.0088 : 0.0095]), ...CHAIN.slice(1).map((c) => [c[1], c[2], 0.0125])].map(([i, j, r]) => { const d = unit(sub(m.J[j], m.J[i])), up = i < 5 ? THUMB_UP : UP; return { c: m.J[i], d, s: cross(d, orth(up, d)), r }; });
  gl.uniform3fv(u('kc[0]'), kn.flatMap((k) => k.c)); gl.uniform3fv(u('kd[0]'), kn.flatMap((k) => k.d)); gl.uniform3fv(u('ks[0]'), kn.flatMap((k) => k.s)); gl.uniform1fv(u('kr[0]'), kn.map((k) => k.r));
  gl.enable(gl.DEPTH_TEST);
  return { gl, cv, pr, u, bp, bn, bt };
}

export interface View {
  /** Tamaño del dibujo en píxeles reales */
  w: number; h: number;
  /** Píxeles reales por metro */
  scale: number;
  /** Punto del piano que cae en el centro del dibujo */
  center: V3;
  /** Giro de la cámara; sin él, desde arriba */
  turn?: M3;
  side?: 'L' | 'R';
  /** Cuánto se tiñe cada dedo, 0 a 1 */
  glow?: number[];
  tint?: V3;
  shadow?: number;
  skin?: V3;
  /** Solo este dedo (1 a 5) */
  only?: number;
  light?: V3;
}

/** Desde arriba: x a la derecha, z hacia abajo, y hacia el ojo. */
const TOP: M3 = [[1, 0, 0], [0, 0, 1], [0, -1, 0]];

/** Dibuja la mano en `out` y devuelve dónde ha quedado cada uña (en píxeles reales). */
export function drawHand(out: CanvasRenderingContext2D, target: Target, view: View): [number, number][] | null {
  const m = model;
  if (!m) return null;
  // El sistema puede quitarnos la gráfica con la app en segundo plano: se vuelve a preparar.
  if (ctx === undefined || ctx?.gl.isContextLost()) ctx = boot(m);
  if (!ctx) return null;
  const { gl, cv, u } = ctx, L = view.side === 'L', bones = solve(m, target);
  const P = new Float32Array(m.n * 3), N = new Float32Array(m.n * 3), T = new Float32Array(m.n), glow = view.glow ?? [];
  for (let i = 0; i < m.n; i++) {
    let x = 0, y = 0, z = 0, a = 0, b = 0, c = 0;
    for (let k = 0; k < 4; k++) {
      const w = m.weights[i * 4 + k];
      if (!w) continue;
      const g = bones[m.joints[i * 4 + k]], R = g.R, px = m.pos[i * 3] - g.o[0], py = m.pos[i * 3 + 1] - g.o[1], pz = m.pos[i * 3 + 2] - g.o[2], nx = m.nor[i * 3], ny = m.nor[i * 3 + 1], nz = m.nor[i * 3 + 2];
      x += w * (R[0][0] * px + R[1][0] * py + R[2][0] * pz + g.at[0]); y += w * (R[0][1] * px + R[1][1] * py + R[2][1] * pz + g.at[1]); z += w * (R[0][2] * px + R[1][2] * py + R[2][2] * pz + g.at[2]);
      a += w * (R[0][0] * nx + R[1][0] * ny + R[2][0] * nz); b += w * (R[0][1] * nx + R[1][1] * ny + R[2][1] * nz); c += w * (R[0][2] * nx + R[1][2] * ny + R[2][2] * nz);
    }
    P[i * 3] = L ? -x : x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; N[i * 3] = L ? -a : a; N[i * 3 + 1] = b; N[i * 3 + 2] = c;
    let t = 0;
    for (let f = 0; f < 5; f++) t += m.own[i * 5 + f] * (glow[f] ?? 0);
    T[i] = t;
  }
  if (cv.width !== view.w || cv.height !== view.h) { cv.width = view.w; cv.height = view.h; }
  gl.viewport(0, 0, view.w, view.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.bindBuffer(gl.ARRAY_BUFFER, ctx.bp); gl.bufferData(gl.ARRAY_BUFFER, P, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, ctx.bn); gl.bufferData(gl.ARRAY_BUFFER, N, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, ctx.bt); gl.bufferData(gl.ARRAY_BUFFER, T, gl.DYNAMIC_DRAW);
  const V = view.turn ?? TOP, k: V3 = [(2 * view.scale) / view.w, (2 * view.scale) / view.h, 4];
  gl.uniformMatrix3fv(u('V'), false, V.flatMap((c) => [c[0] * k[0], c[1] * k[1], c[2] * k[2]]));
  gl.uniform3fv(u('o'), view.center);
  // El ojo, en coordenadas del piano, es la tercera fila del giro.
  const E: V3 = unit([V[0][2], V[1][2], V[2][2]]);
  gl.uniform3fv(u('E'), E); gl.uniform3fv(u('L'), unit(view.light ?? [-0.55, 0.8, -0.45]));
  gl.uniform3fv(u('tint'), view.tint ?? [1, 0.78, 0.24]); gl.uniform3fv(u('skin'), view.skin ?? [0.955, 0.735, 0.625]);
  let all = m.index.length;
  if (view.only || ctx.cut) {
    const f = view.only, ix = f ? m.index.filter((_, i) => { const t = i - (i % 3); return [0, 1, 2].every((q) => m.own[m.index[t + q] * 5 + f - 1] > 0.35); }) : m.index;
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW); ctx.cut = !!f; all = ix.length;
  }
  if (view.shadow) {
    // Sombra blanda: la silueta proyectada varias veces, muy tenue.
    gl.uniform1f(u('flat_'), 1); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.STENCIL_TEST);
    for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.05 * Math.sqrt(i); gl.uniform3f(u('s'), 0.3 + Math.cos(a) * r, 0, 0.26 + Math.sin(a) * r); gl.uniform1f(u('alpha'), view.shadow / 9); gl.drawElements(gl.TRIANGLES, all, gl.UNSIGNED_SHORT, 0); }
    gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
  }
  gl.uniform1f(u('flat_'), 0); gl.uniform1f(u('alpha'), 1);
  gl.drawElements(gl.TRIANGLES, all, gl.UNSIGNED_SHORT, 0);
  out.clearRect(0, 0, view.w, view.h); out.drawImage(cv, 0, 0);
  return m.nails.map((x, f) => {
    const g = bones[CHAIN[f].at(-1)!], p = add(by(g.R, sub(add(x.c, add(mul(x.u, 0.006), mul(x.d, -0.0035))), g.o)), g.at);
    const q: V3 = [L ? -p[0] : p[0], p[1], p[2]], e = sub(q, view.center);
    return [view.w / 2 + dot([V[0][0], V[1][0], V[2][0]], e) * view.scale, view.h / 2 - dot([V[0][1], V[1][1], V[2][1]], e) * view.scale];
  });
}

let loading: Promise<boolean> | null = null;
export const handReady = () => !!model;
let can: boolean | undefined;
/** Sin WebGL no hay mano: el teclado vuelve a poner el dedo escrito en la tecla. */
export const canHand = () => (can ??= (() => { try { const gl = document.createElement('canvas').getContext('webgl'); gl?.getExtension('WEBGL_lose_context')?.loseContext(); return !!gl; } catch { return false; } })());
export const loadHand = () => (loading ??= fetch(url).then((r) => r.arrayBuffer()).then((b) => { model = finer(parse(b)); return true; }).catch(() => false));
export { lerp as lerp3 };
