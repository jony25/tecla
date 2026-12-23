import { useMemo } from 'preact/hooks';
import type { Piece } from '../content/types.ts';

/** Paletas de portada: fondo, mano derecha, mano izquierda. */
export const GROUNDS: [string, string, string][] = [
  ['#B3142B', '#FFC83D', '#FFD9D2'], ['#17100F', '#FF7F6E', '#8CCBF5'], ['#FFC83D', '#17100F', '#B3142B'],
  ['#8CCBF5', '#12304A', '#FFFFFF'], ['#F8C9C2', '#B3142B', '#17100F'], ['#1D4E9E', '#FFC83D', '#F8C9C2'],
];
/** Cada portada es el comienzo real de la pieza, dibujado como rollo de pianola. */
export function Cover({ piece, i }: { piece: Piece; i: number }) {
  const [bg, r, l] = GROUNDS[i % GROUNDS.length];
  const art = useMemo(() => {
    const bar = (piece.meter[0] * 4) / piece.meter[1];
    const span = Math.min(piece.length, piece.pickup + bar * Math.max(4, Math.round(16 / bar)));
    const ns = piece.notes.filter((n) => n.t < span);
    const lo = Math.min(...ns.map((n) => n.p)), hi = Math.max(...ns.map((n) => n.p));
    const rows = Math.max(12, hi - lo + 1), h = 62 / rows, y0 = 19 + (62 - (hi - lo + 1) * h) / 2;
    return ns.map((n, k) => <rect key={k} x={6 + (n.t / span) * 122} y={y0 + (hi - n.p) * h} width={Math.max(1.6, (n.d / span) * 122 - 0.9)} height={Math.max(1.8, h * 0.94)} rx={Math.min(1.6, h * 0.4)} fill={n.h === 'R' ? r : l} />);
  }, [piece, r, l]);
  return <svg class="cover" viewBox="0 0 134 100" preserveAspectRatio="xMidYMid slice" style={{ background: bg }} aria-hidden="true">{art}</svg>;
}
