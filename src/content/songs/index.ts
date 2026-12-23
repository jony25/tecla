import type { Song } from '../types.ts';
import { nivel1 } from './nivel1.ts';
import { nivel2 } from './nivel2.ts';
import { nivel3 } from './nivel3.ts';
import { nivel4 } from './nivel4.ts';
import { nivel5 } from './nivel5.ts';

/** Todas las canciones, de más fácil a más difícil. Composiciones de dominio público en arreglos propios. */
export const songs: Song[] = [...nivel1, ...nivel2, ...nivel3, ...nivel4, ...nivel5];
