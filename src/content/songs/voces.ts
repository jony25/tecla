import { parseHand } from '../dsl.ts';
import type { Hand, Piece } from '../types.ts';

/**
 * Añade una segunda voz a una mano (p. ej. melodía sostenida sobre tresillos).
 * La notación de dsl.ts admite una sola voz por mano; esta se escribe aparte y se mezcla.
 */
export function conVoz(piece: Piece, hand: Hand, src: string): Piece {
  const voz = parseHand(src, hand, piece.meter, piece.pickup, `${piece.id} (2.ª voz)`);
  if (Math.abs(voz.length - piece.length) > 0.02)
    throw new Error(`${piece.id}: la segunda voz dura ${voz.length} y la pieza ${piece.length}`);
  return { ...piece, notes: [...piece.notes, ...voz.notes].sort((a, b) => a.t - b.t || a.p - b.p) };
}

/** Repite un fragmento de compases n veces. */
export const veces = (n: number, src: string): string => Array.from({ length: n }, () => src).join(' | ');
