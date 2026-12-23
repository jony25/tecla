import type { ComponentChildren, JSX } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { loadMusicFont } from '../game/score.ts';
import './figures.css';

/**
 * Láminas de los pasos de teoría. Todas usan un viewBox de 340 de ancho y se piden con
 * `figureFor(lección, paso)`; devuelve null cuando el teclado o el pentagrama ya lo explican.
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
  open: 'M65.6 93.2C65 92.7 64.4 92.3 64 91.6C62.2 88.8 60.2 78 59.6 74.4C59 70.5 57.6 66.8 56.7 62.9C56.2 60.5 55.6 58 55.2 55.6C54.9 53.7 54.8 51.8 54.4 49.9C53.9 47.4 53 44.9 52.4 42.4C51.6 38.8 51.3 33.5 49.1 30.5C45.9 26.1 38.4 26.6 36.1 31.7C34.4 35.7 35.8 40.8 36.1 44.9C36.3 46.7 36.3 48.6 36.3 50.4C36.4 54.6 37.7 58.7 38.3 62.9C39 67.2 39.1 71.6 39.8 75.8C40.2 78 40.9 80.1 41.3 82.3C42.3 87 43 91.9 43.8 96.6C44.3 99.4 44.7 102.2 44.8 105C44.9 108.9 44.3 112.8 45.3 116.7C45.9 119.4 47.1 121.9 47.8 124.6C48.7 128.1 50.6 138.7 47.1 141C43.1 143.6 35.3 133.2 33 130.6C27.7 124.8 23.4 118.1 19.3 111.5C18 109.6 16.6 107.8 15.4 105.8C13.4 102.7 11.7 99.3 9.9 96.1C7.2 91 4.4 85.1 -2.7 87.4C-4.1 87.8 -5.5 88.8 -6.4 90C-10.3 95.1 -6.2 102 -4.3 107.1C-3.4 109.4 -2.5 111.8 -1.8 114.2C-1.1 116.7 -0.7 119.3 0.4 121.6C1.8 124.8 4.3 127.4 6.1 130.3C8.3 134.2 10.7 138.1 12.6 142.1C13.8 144.5 14.6 147 15.9 149.3C17.5 151.9 19.6 154.2 21.2 156.8C24.9 162.5 28.2 168.5 31.6 174.4C33.2 177 34.6 179.8 36.5 182.3C39.9 186.7 45.5 188.7 49.2 192.9C52 196.1 53 200.3 54.6 204.2C56 207.9 57.8 211.4 58.8 215.2C59.9 219.7 59.9 224.3 60.1 228.8C60.4 232.3 60.8 235.8 60.9 239.2C61 243.5 60.8 247.8 60.7 252C60.5 257.3 59.9 262.8 60.8 268C79.5 268 98.1 268 116.8 268C117.2 264.3 116.6 260.6 116.2 256.9C115.6 251.4 115 245.9 114.4 240.4C114 236 114.2 231.6 114.2 227.2C114.1 224.5 113.9 221.9 113.8 219.2C113.7 209 119 200 119.9 189.9C120.5 184 120.3 178 120.3 172C120.4 163.4 120.9 154.9 121.9 146.4C122.3 142.6 122.6 138.8 123.5 135.1C124.1 132.6 125.2 130.2 125.7 127.7C126.7 123.2 126.7 118.7 128.3 114.3C129.9 110.4 131.5 106.4 133.4 102.6C134.2 101 135.1 99.5 135.9 97.9C137.3 94.6 138 91.1 139.4 87.8C140.8 84.3 142.7 81.2 143.5 77.5C144.4 73.7 146.9 68.2 147.2 64.6C147.4 61.4 145.3 58.2 142.1 57.5C135.2 56 133.3 63.5 131 68.2C130 70.4 128.7 72.3 127.7 74.5C126.1 77.8 125 81.2 123.3 84.5C122.3 86.4 121.1 88.2 120.1 90.1C118.3 93.8 117.1 98 114.5 101.3C113.8 102.2 113 102.7 112 103.3C111.5 102.8 111 102.4 110.7 101.7C109.4 98.5 111.2 92.3 111.7 88.9C112.3 85.7 112.7 82.5 113.3 79.3C113.7 77.4 114.3 75.5 114.6 73.5C115.3 69 115.5 64.4 116.2 59.9C116.7 56.7 117.8 53.6 118 50.4C118.2 48.3 118.1 46.1 118.2 44C118.4 39.8 119.9 34 118.4 30C117.4 27.6 115.1 25.9 112.5 25.6C103.1 24.4 103.3 36.7 101.6 42.9C101.1 44.7 100.5 46.5 100.1 48.5C99.4 52.1 99 55.7 98.2 59.4C97.4 63 96.2 66.6 95.4 70.2C94.3 75.6 93.4 86.9 89.6 90.8C86.9 85.2 87.7 72.1 87.7 65.6C87.6 62.7 87.1 59.7 86.9 56.8C86.8 53.3 86.6 49.9 86.7 46.4C86.7 44.5 86.9 42.7 86.8 40.8C86.7 36.8 86.2 32.8 86.1 28.8C85.9 23.4 86.7 15.8 79.7 14.4C77.6 14 75.4 14.4 73.6 15.6C68.7 18.8 69.7 29 69.1 34.3C68.8 36.5 68.3 38.6 68.2 40.8C68 44 68.4 47.2 68.3 50.4C68.2 53.2 68.2 56 68 58.8C67.8 60.8 67.4 62.8 67.4 64.8C67.3 68.3 67.7 71.7 67.6 75.2C67.5 79 68 88 66.8 91.2C66.5 92 66.1 92.5 65.6 93.2Z',
  play: 'M65.2 91.5C64.4 91.1 63.6 90.9 63 90.3C60.6 87.9 60.3 79.7 60.1 76.4C59.9 72.1 59.3 67.9 59.4 63.6C59.4 60.7 60.1 57.8 60.2 54.8C60.3 51.9 59.9 48.9 60 46C60 43 60.5 39.8 59.5 36.9C58.6 34 56 31.8 53.1 31.2C44 29.3 42.7 36.8 40.3 43.1C39.4 45.6 38.1 48 37.3 50.5C36.6 53.3 36.6 56.1 36.2 58.9C35.5 63.8 33.4 66.5 30.8 70.4C29.7 69 29.1 67.4 28.1 65.9C25.9 62.3 22.3 58.9 17.9 58.6C14.9 58.3 12 59.3 10 61.6C6.9 64.9 4.7 74.6 2.8 79.2C1.4 82.3 -0.7 85.2 -1.5 88.6C-1.9 90.6 -2 92.7 -1.6 94.7C-0.9 99 1.7 103.5 2.9 107.9C4.4 113.3 6.2 118.8 7.3 124.3C8 127.9 8.2 131.6 9.4 135C10.9 139.5 14.2 143.1 16.3 147.3C20.2 154.9 23.9 162.7 27.7 170.3C29.3 173.7 30.9 177.2 32.7 180.5C36.9 188.1 45.7 192.4 48.6 200.6C50.5 205.9 50.2 212.3 51.4 217.9C53.2 226.8 56.9 235.3 57.6 244.4C57.9 249.9 57.4 255.4 57.2 260.8C56.8 271.1 56.4 281.3 56 291.6C55.8 297.7 55.3 303.9 55.6 310C82.3 310 108.9 310 135.6 310C136.6 304.6 135.5 298.7 135.1 293.2C134.3 283.1 133.6 272.9 132.8 262.8C132.4 257 131.5 251 131.9 245.2C132.3 238.3 134.9 232 137.1 225.5C138.6 220.9 139.9 216.2 140.6 211.4C141.7 203.3 141.4 195 141.5 186.8C141.5 179.6 141.9 172.4 142.6 165.2C143.4 156.6 144.4 146.6 146.6 138.2C147.6 134 149.7 130.3 150.5 126.1C151.4 121.7 151 117.2 151.6 112.8C152.3 107.9 153.7 102.8 155.3 98.1C156.1 95.8 157.3 93.5 157.9 91.1C158.7 87.6 158.2 84 158.5 80.4C159 75.6 160.5 71.8 160.2 66.8C160 61.7 161.5 54.4 156.4 51.2C152.5 48.7 147.2 50 144.9 54.1C143.8 56.1 143.4 58.5 142.6 60.6C141.7 63.2 140.4 65.6 139.8 68.3C139.3 71 139.3 73.9 138.7 76.6C138 79.6 136.8 82.3 136 85.2C135.3 87.2 132.9 98.7 129.1 96.7C125.5 94.9 127.2 83.8 127.4 80.4C127.6 76.4 128.5 72.4 128.8 68.4C129.1 64.9 128.4 61.4 128.4 58C128.3 54.4 129.1 51 129.2 47.5C129.2 44.3 128.3 41.2 128 38C127.8 35.8 127.9 33.6 127.3 31.6C125.9 26.9 121.4 24.2 116.6 25.1C109.7 26.4 109.6 33.3 107.9 38.7C107.1 40.9 106.3 43.1 105.9 45.4C105.4 48.7 105.7 52 105.3 55.3C104.8 58.4 103.8 61.4 103.3 64.5C102.9 67.4 102.9 70.3 102.5 73.2C102.2 76.2 101.4 83.4 99.7 85.7C99.2 86.4 98.7 86.6 98 87.1C97.4 86.3 96.9 85.6 96.6 84.7C96 82.8 96.1 80.7 96 78.8C95.9 75.6 95.7 72.4 95.9 69.2C96 66.8 96.3 64.4 96.3 62C96.3 59 95.7 56.1 95.5 53.1C95.4 50.2 95.7 47.3 95.9 44.4C96.1 40.6 95.3 37.2 94.9 33.5C94.6 30.8 94.7 28.1 94.1 25.5C93.8 24.5 93.4 23.6 92.8 22.8C89 17 80 17.4 76.7 23.5C75.3 26.2 75.1 29.4 74.3 32.3C73.5 35.3 72.3 38.1 72 41.2C71.7 44.5 72 47.8 71.5 51.1C71.2 53.8 70.4 56.4 70 59.1C69.6 61.4 69.7 63.7 69.7 66C69.8 71.1 69.4 84.3 67.5 88.7C66.9 89.9 66.1 90.6 65.2 91.5ZM29.8 72.3C30.4 71.9 30.7 73.1 30.9 73.5C32.7 77.1 34.2 81.1 34.5 85.2C34.7 88.1 35.7 100.2 30.3 98.9C25.6 97.8 24.6 89 25 85.3C25.2 83 28 73.4 29.8 72.3Z',
  sideHand: 'M-42 53.2C-42 65.7 -42 78.3 -42 90.8C-34.4 91.2 -26.7 90.4 -19.2 90C-7.8 89.4 3.6 88.9 14.9 88.3C21 88 27.1 87.5 33.2 87.5C40.8 87.4 46.2 91.3 53.3 91.8C58.3 92.1 63.5 90.9 68.4 90.5C76.4 89.7 84.5 89.3 92.4 88.1C97.7 87.4 101.3 84.1 105.5 81.1C111.1 76.9 118 72.5 125.3 72.3C127 72.2 128.7 72.5 130.2 73.4C135.4 76.3 141.1 86.4 142.7 92.1C143.9 96.2 144 100.6 145.3 104.7C146.8 109.2 152.1 111.4 156.1 108.5C160.5 105.4 158.8 97.1 158.9 92.4C159.1 88.2 160.6 84 159.7 79.8C159.3 78.1 158.4 76.5 157.3 75.1C155.9 73.3 154.2 71.8 152.7 70.1C150.8 68 149.2 65.5 147.6 63.1C145.5 59.7 144.3 55.5 141.5 52.5C139.9 50.7 137.8 49.4 135.4 48.9C130.3 47.9 124.8 49.6 119.6 49.5C112.1 49.2 104.8 45.8 97.2 46.4C90.8 47 85 50.6 78.8 52C73.7 53.1 68.5 54.3 63.3 54.8C58.9 55.3 54.5 55.1 50.1 55.4C46.5 55.7 43 56.3 39.5 56.6C33.2 57 26.7 56.2 20.4 55.9C7.2 55.3 -6 54.6 -19.2 54C-26.7 53.6 -34.4 52.8 -42 53.2Z',
  sideMid: 'M139.4 42.8C135.5 43 131.8 44.4 128 44.9C121.6 45.6 115.2 45.9 108.8 46.4C104.7 46.7 100.1 46.6 96.4 48.4C89 51.9 86.8 61.7 91.9 68.1C94.1 70.8 97.4 72.6 100.8 72.8C104.7 73.2 108.7 71.8 112.5 70.9C117 69.8 121.5 68.7 126 67.6C128.5 67 131 66.2 133.6 66.2C135.2 66.2 136.8 66.6 138.2 67.4C141.1 68.9 145.7 74.3 147.9 76.9C153.3 83.3 154.6 91.1 156.1 99C156.6 101.7 156.8 104.9 158.5 107.1C161.5 111.2 168.6 110.5 170.4 105.6C171.2 103.2 170.9 100.5 170.7 98C170.6 94.5 170.3 91.1 170.3 87.6C170.3 83.3 171.7 78.8 170.2 74.6C168.8 70.5 164.8 68.2 162 65.2C159.1 62.1 156.2 58.5 153.8 55C149.9 49.3 147.8 42.5 139.4 42.8Z',
  sideRing: 'M141.9 47.6C140.1 47.8 138.3 48.2 136.5 48.4C128.7 49.2 120.6 48.7 112.8 48.9C108 48.9 101.7 48.2 97.2 50C88.5 53.4 86.4 65.3 93.3 71.5C97.9 75.8 103.5 74.9 109.2 74C112.1 73.5 115.1 73 118.1 72.5C122.4 71.7 126.8 71 131.1 70.3C133.9 69.8 136.9 69 139.8 69.2C141.7 69.3 143.5 69.9 145.2 70.8C148.6 72.7 151.4 76 154.2 78.6C161.5 85.4 163.6 90 166 99.6C166.7 102.3 167.1 105.7 168.9 107.9C171.7 111.7 178.4 111 180 106.4C180.8 104.2 180.4 101.9 180.2 99.7C179.8 96.2 179.2 92.7 179.2 89.3C179.2 85.6 180.1 81.7 178.6 78.2C176.7 74 172 71.9 168.9 68.7C165.8 65.5 162.5 62.1 159.7 58.6C154 51.4 153.1 46 141.9 47.6Z',
  sideThumb: 'M58.3 68.7C50.3 71.1 47.6 81.6 53 87.8C56.5 91.9 72.2 97 78 99.6C81.8 101.3 85 104.3 89 105.4C93.7 106.6 98.8 105.4 103.6 105.9C107.5 106.3 111.1 107.6 114.9 108.2C118 108.7 121.1 108.5 124.1 108.8C126.6 109 129.1 109.7 131.6 110C133.4 110.3 135.1 110.3 136.8 109.6C141.2 107.7 141.1 101.2 137.3 98.7C134.8 97 131.7 96.3 129 95C125.4 93.3 122.4 90.5 118.3 89.7C116.1 89.3 113.9 89.3 111.6 89.1C109.1 88.9 106.6 88.4 104.2 87.8C102 87.2 99.9 86.3 97.8 85.4C94.7 84.2 91.6 83.2 88.7 81.8C84.8 79.9 81.2 77.4 77.5 75.3C74 73.1 70.2 70.3 66.3 68.9C63.7 68 60.9 67.9 58.3 68.7Z',
  head: 'M96.6 32.8C87.7 34.3 83 44.4 87.1 52.3C87.9 53.8 89.1 55.1 90.1 56.5C94.5 62.3 99.1 64.9 106.5 65.2C109.7 65.3 112.3 63.8 113.3 60.7C113.7 59.5 113.9 58.2 114.5 57.1C115.4 55.7 117.1 54.7 117 52.8C117 50.8 115.3 48.8 114.2 47.2C112.8 44.9 112.2 42.4 111 40C108.4 34.6 102.4 31.8 96.6 32.8Z',
  neck: 'M93.8 49.5C92.3 50 91 51 90.1 52.4C88.3 55.4 87.2 64.4 86.4 68.2C85.9 70.9 85 73.7 85.2 76.5C85.5 81.2 89.7 84.4 94.4 83.7C100.3 82.8 100.9 77.4 101.4 72.6C101.6 70.2 101.9 67.8 102.1 65.4C102.6 60.5 104.7 52.8 99.3 50C97.6 49.1 95.6 49 93.8 49.5Z',
  hair: 'M98.1 26.2C95.3 26.6 87.6 30.2 85.3 32.1C83.9 33.2 82.9 34.9 81.4 35.8C78.6 37.3 76 36.1 73.4 39C69.9 43 70.4 49.8 75.7 51.9C77.4 52.6 79.5 52.3 81.2 53.2C83.3 54.4 84.9 56.9 86.6 58.6C91.7 63.3 95.7 60.6 100 56.8C103.2 53.8 105.7 51.1 107.5 47.1C108.7 44.4 110.5 41.5 110.9 38.5C111.8 31.2 105.4 25 98.1 26.2Z',
  torso: 'M90.2 69C77.1 70.9 78.8 88.7 76.9 98.1C75.6 104.1 72.7 109.5 71.7 115.5C70.7 121.5 71.5 127.7 70.6 133.8C69.6 140.1 67.1 146.5 70.1 152.7C70.7 154.1 71.6 155.3 73.2 155.8C76.1 156.5 84.1 156 87.5 156C90 156 93.7 156.7 96 155.3C100.1 152.8 99.8 141.1 100.5 136.7C100.9 133.9 101.8 131.1 102.6 128.3C104 123.4 104.8 118.5 104.4 113.3C104.2 109.8 103.5 106.2 103.8 102.6C104.1 99 105.7 95.8 106.6 92.4C107.5 89.3 108 86.1 107.3 82.9C105.8 75.9 97.8 67.9 90.2 69Z',
  leg: 'M82.7 132.5C70.5 135.2 68.3 152.1 79.1 158.1C80.6 159 82.3 159.5 84 159.8C88.1 160.4 92.4 160.1 96.5 160.1C104.3 160.2 112.2 160.2 120 160.3C123.2 160.3 131.5 159.6 134 161.3C137.8 163.9 134.7 176 134.2 180.1C134 181.8 134.1 183.6 134.4 185.4C135.1 191.1 135.2 196.7 135.3 202.5C135.3 205.9 134.8 210.7 135.9 213.9C137.1 217.1 141 218.4 143.9 216.6C145 215.9 145.8 214.8 146.3 213.5C147 211.4 147.1 208.9 147.4 206.7C148.1 201.9 148.7 197.1 149.6 192.3C150.2 188.8 151.7 185.5 152 181.8C152.2 179.7 152 177.6 152.1 175.5C152.4 171.3 153.1 166.9 153.9 162.7C154.7 158.9 156.5 155.3 156.6 151.5C156.7 149.3 156.2 147.1 155 145.3C153.7 143.2 151.7 141.6 149.4 140.9C145.6 139.7 141.6 140.3 137.7 140C131.9 139.5 126.2 138.2 120.4 137.3C113.5 136.2 106.6 135.1 99.7 134C94.3 133.2 88.2 131.3 82.7 132.5Z',
  shoe1: 'M139.6 206.8C132.5 208.2 132.9 222.4 137.3 225.1C139.8 226.7 158.8 226 163 226C164.3 226 165.7 226 167 225.9C169.2 221 166.8 219.5 162.4 218C160.4 217.3 158.4 216.6 156.5 215.9C154.4 215.2 152.3 214.4 150.5 213.1C146.9 210.3 145.2 205.7 139.6 206.8Z',
  arm: 'M134 124C134 120.2 134 116.3 134 112.5C128.5 112 123 111.7 117.5 111.3C114.8 111.1 111.8 111.2 109.2 110.6C108.3 110.3 107.5 110 107 109.3C105.7 107.7 105.9 105 105.7 103C105.3 99.1 105 95.1 104.6 91.1C103.9 83.8 103.5 74.7 93.5 75.2C88.8 75.4 84.8 78.9 84.2 83.6C83.8 87.3 85.1 91.3 85.9 94.9C87 100.2 88.2 105.6 89.3 110.9C90.1 115 89.5 120 92.3 123.5C93.6 125.1 95.6 126.2 97.7 126.5C101.1 127 104.6 125.8 108 125.6C116.2 125.1 126.1 125.5 134 124Z',
  miniHand: 'M145.1 111.1C143.2 111.4 141.6 112.4 139.8 113C136.4 114.1 129 114.7 130.1 119.9C130.4 121.3 131.4 122.4 132.8 122.8C134.6 123.4 147.1 121.8 149.1 121.1C150.8 120.5 152.3 119.3 154.2 119.5C156 119.8 161.1 125.8 161.9 121.3C162 120.3 161.6 119.5 161.3 118.7C160.2 116.1 159.1 112.6 155.9 112.1C154.4 111.9 152.9 112 151.4 111.8C149.3 111.4 147.3 110.6 145.1 111.1Z',
  shoe: 'M37.4 67.9C36.7 72.7 37.2 77.6 36.8 82.5C35.9 92.2 32.6 102.3 39 110.9C40.2 112.5 41.8 114.3 43.6 115.3C44.4 115.6 45.1 115.8 45.9 115.9C50.6 116.5 55.5 116 60.2 116C69.8 116 79.4 116 89 116C92.6 116 96.2 115.7 99.8 115.7C102.2 115.7 104.6 116 107 116C114 116.1 121 116 128 116C129.8 116 131.6 116 133.4 116C137.5 116 139.8 115.6 140.3 110.9C141 103.4 134.6 101.9 128.8 100.3C125.7 99.4 122.6 98.5 119.5 97.6C114.3 96.1 108.9 95 103.9 92.8C99.5 90.7 95.5 87.8 90.9 86C88 84.8 85 84.5 81.8 84.2C70.6 83.3 69.5 80 68 69.5C57.8 68.7 47.6 68.3 37.4 67.9Z',
  cross: 'M91.2 158.7C86.3 153.8 84.1 143 82.1 136.3C81 133.1 79.7 130 78.9 126.7C77.9 122.5 77.4 118.2 76.5 113.9C75.1 107.4 75.8 98.6 68.2 95.8C62.6 93.6 56.1 96.1 53.8 101.8C52.6 104.6 52.4 107.8 51.6 110.8C50.5 115.3 49.1 119.3 49.7 124C50.1 127 50.9 129.9 51.1 132.9C51.4 136.9 50.9 141 51.8 144.9C52.5 147.8 53.7 150.6 54.6 153.4C56.3 158.8 57.8 164.5 58.8 170C59.9 176 59.1 182.1 59.9 188.1C60.5 192.1 61.8 195.8 62.6 199.8C63.6 204.2 64 208.7 64.5 213.2C65.5 222.2 66.2 231.3 66 240.4C65.9 247.5 64.4 255 65.6 262C102.9 262 140.3 262 177.6 262C179.3 253.7 179.8 245.3 181.8 237C183.3 231.1 186.5 225.9 189.1 220.3C191 216.6 192.4 212.6 194.6 209C196.7 205.7 199.5 202.7 202.5 200.1C204.3 198.4 206.3 197 207.9 195.1C210.4 192.3 211.5 188.7 213.5 185.5C215 182.8 217.3 180.7 218.7 177.9C220.3 175 220.6 171.8 221.5 168.7C222 166.4 223 164.1 223.4 161.8C224 157.4 222 152.8 217.6 151.2C214.8 150.1 211.4 150.3 208.8 152C206.3 153.5 204.9 156.2 203.2 158.4C201.6 160.5 199.8 162.4 198.2 164.6C196.7 166.5 195.4 168.7 193.9 170.7C191.2 174.2 187.6 177.3 184.4 180.4C181.9 182.7 173.1 190 170 186C167.2 182.5 172.3 173.5 174.2 170.2C176 167.2 178.2 164.4 179.4 161C180.7 157.6 181.2 153.9 182.5 150.5C183.7 147.2 185.6 144.2 186.4 140.8C187.1 137.1 186.8 133.3 187.2 129.6C187.4 127.1 187.9 124.6 187.5 122.2C186.6 116.9 182 113.3 176.8 113.4C169.1 113.5 167.5 119.6 164.4 125.3C163.2 127.7 161.6 130 160.4 132.4C159.2 135 158.3 137.7 157 140.2C155.5 142.9 153.5 145.3 151.9 147.9C149.9 151.3 148.2 154.7 146 158C143.7 161.3 137.4 171.9 132.5 170.5C127.9 169.1 126.5 158.2 125.8 154.2C125.2 150.7 124.5 147.2 124.2 143.7C123.9 141.1 123.8 138.4 123.4 135.7C122.9 132 121.6 128.3 121 124.6C120.4 120.7 120.4 116.8 119.8 112.9C119.4 109.9 118.3 106.9 117.7 103.9C116.3 97.1 116.3 89.3 108.2 87.1C105.6 86.4 102.8 86.5 100.4 87.6C93.1 90.7 93.7 98.1 92.7 104.7C92.1 108.1 91.1 111.4 91.1 114.8C91 119.1 91.9 123.3 91.9 127.6C91.9 131.9 91.2 136.1 91.6 140.4C91.9 144.9 94 152.4 92.5 156.7C92.2 157.5 91.7 158 91.2 158.7Z',
  under: 'M143.2 120C137.7 121.7 135.1 127.7 132.2 132.2C129.6 136.3 127.2 140.5 124.3 144.3C122.1 147.4 119.4 150.1 117.2 153.2C115.6 155.6 114.2 158.1 112.5 160.5C110.1 163.9 107.3 167 104.6 170.2C102 173.4 99.4 176.8 96.6 179.8C93.6 182.9 90.1 185.6 87.5 189.1C84.9 192.5 83.3 196.6 81.2 200.4C79.2 203.9 76.8 207.2 74.6 210.6C70.9 216.2 67.2 221.9 63.5 227.5C61.2 231 58.4 234.5 56.7 238.3C55.7 240.6 55.2 243.1 55.1 245.6C54.8 260.9 72.1 270.3 84.8 261.6C88.4 259.1 90.5 255.5 92.6 251.8C98.5 241.2 104.1 230.3 110.4 220C113.1 215.5 116.5 211.6 119.1 207.1C120.4 204.7 121.6 202.2 123 199.8C126.8 193.6 131.2 187.7 135.4 181.8C140.2 175.3 145 172.5 147.4 164.2C148.3 161 148.9 157.9 150.1 154.9C151.7 150.7 153.4 146.5 155.1 142.3C156.6 138.8 158.6 135.1 158.6 131.2C158.7 123.1 150.9 117.6 143.2 120Z',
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

function Teclas({ b, on = {}, name = {} }: { b: Board; on?: Record<number, Side>; name?: Record<number, string> }) {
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
          <rect x={cx(b, m) - bw / 2 + 3} y={b.y} width={bw - 6} height={bh - 8} rx={2} fill={C.brown} /></g>
      ))}
      <rect x={b.x - 1.5} y={b.y - 4} width={w + 3} height={7} rx={2} fill={C.felt} />
    </g>
  );
}

/* ---------- Manos ---------- */

type Tip = [x: number, y: number, r: number, fromX: number, fromY: number];
/** Puntas de los dedos 1 a 5 (derecha) y la articulación anterior, en las unidades de cada silueta. */
const OPEN: Tip[] = [[0, 95, 8.2, 10, 117], [43, 35, 7.7, 45.5, 52], [78, 22, 7.9, 77.5, 41], [111.5, 33, 7.6, 109, 50], [140.5, 64, 6.8, 135, 78]];
const PLAY: Tip[] = [[17, 68, 9.6, 11, 92], [51, 40, 9.2, 48.5, 54], [85, 28, 9.5, 84, 42], [118.5, 34, 9.2, 117.5, 47], [152, 58, 8.2, 150, 70]];
const CROSS: Tip[] = [[64, 106, 11.2, 63.5, 121], [105, 98, 11.5, 105.5, 115], [177, 124, 10.8, 173, 138], [214, 160, 9.7, 208, 172]];
/** Punto a distancia `d` de la punta, siguiendo el dedo hacia fuera. */
const beyond = ([x, y, , a, b]: Tip, d: number): [number, number] => { const l = Math.hypot(x - a, y - b); return [x + ((x - a) / l) * d, y + ((y - b) / l) * d]; };

function Unas({ tips }: { tips: Tip[] }) {
  return <g fill={C.nail}>{tips.map((t, i) => {
    const [x, y] = beyond(t, -t[2] * 0.12), a = (Math.atan2(t[0] - t[3], t[4] - t[1]) * 180) / Math.PI, w = t[2] * 0.6;
    return <rect key={i} x={-w} y={-t[2] * 0.72} width={w * 2} height={t[2] * 1.5} rx={w * 0.92} transform={`translate(${x} ${y}) rotate(${a})`} />;
  })}</g>;
}

/** Mano vista desde arriba. La izquierda es la derecha en espejo, con la luz corregida. */
function Mano({ d, tips, h, x, y, s, sombra, puno }: { d: string; tips: Tip[]; h: Side; x: number; y: number; s: number; sombra?: boolean; puno?: [cx: number, y: number, half: number] }) {
  const f = h === 'R' ? 1 : -1;
  return (
    <g>
      {sombra && <path d={d} fill={C.ink} opacity={0.2} transform={`translate(${x + 5} ${y + 6}) scale(${f * s} ${s})`} />}
      <g transform={`translate(${x} ${y}) scale(${f * s} ${s})`}>
        <Flat d={d} c={C.blush} s={C.shade} dx={-2.8 * f} dy={-2} />
        <Unas tips={tips} />
        {puno && <g>
          <path d={`M${puno[0] - puno[2]} ${puno[1]}q${puno[2]} 9 ${puno[2] * 2} 0l5 90h${-(puno[2] * 2 + 10)}z`} fill={toneD(h)} />
          <path d={`M${puno[0] - puno[2]} ${puno[1]}q${puno[2]} 9 ${puno[2] * 2} 0l${f > 0 ? -5 : 5} 90h${-(puno[2] * 2)}z`} fill={tone(h)} />
          <path d={`M${puno[0] - puno[2] - 0.4} ${puno[1] + 9}q${puno[2]} 9 ${puno[2] * 2 + 0.8} 0`} fill="none" stroke={toneD(h)} stroke-width={2} />
        </g>}
      </g>
    </g>
  );
}

/* ---------- Unidad 1 ---------- */

function Postura() {
  const k = 0.62, o = [192, 78];
  return (
    <Fig h={234} top={24} label="Una persona sentada al piano, de perfil. Usa solo la mitad delantera de la banqueta, tiene los pies en el suelo y el codo a la altura de las teclas. En detalle, la mano curvada como si sujetara una naranja.">
      <rect x={0} y={226} width={340} height={8} rx={4} fill={C.pale} />
      {/* piano */}
      <path d="M176 44a8 8 0 0 1 8-8h148a8 8 0 0 1 8 8v182H176z" fill={C.ink} />
      <path d="M118 127h60v12h-54q-6 0-6-6z" fill={C.ink} />
      <path d="M161 139h9v87h-13v-4l4-4z" fill={C.brown} />
      <path d="M121 122h55v5h-52q-3 0-3-3z" fill={C.ivory} /><path d="M148 117h28v5h-28z" fill={C.ink} />
      {/* banqueta */}
      <path d="M8 168h6l3 58h-6zM62 168h6l-3 58h-6z" fill={C.brown} />
      <rect x={4} y={160} width={68} height={9} rx={2} fill={C.ink} /><rect x={4} y={152} width={68} height={10} rx={5} fill={C.felt} />
      {/* persona */}
      <g transform="translate(-28 0)">
        <path d={P.leg} fill={C.ink} transform="translate(9 0)" /><path d={P.shoe1} fill={C.ink} transform="translate(9 0)" />
        <path d={P.neck} fill={C.shade} />
        <Flat d={P.head} c={C.blush} s={C.shade} dx={-1.6} dy={-1.4} />
        <path d={P.hair} fill={C.ink} />
        <Flat d={P.leg} c={C.brown} s={C.ink} dx={-1} dy={-2.4} />
        <path d={P.shoe1} fill={C.deep} />
        <Flat d={P.torso} c={C.sun} s={C.sunD} />
        <Flat d={P.miniHand} c={C.blush} s={C.shade} dx={-1} dy={-1.2} />
        <Flat d={P.arm} c="#FFD35F" s={C.sunD} dx={-1.4} dy={-2} />
      </g>
      {/* línea de altura */}
      <path d="M71 119H146" stroke={C.felt} stroke-width={2.4} stroke-linecap="round" stroke-dasharray="0.1 5.4" />
      <text class="soft" x={104} y={86}>misma</text><text class="soft" x={104} y={102}>altura</text>
      {/* detalle */}
      <clipPath id="figLupa"><circle cx={258} cy={118} r={70} /></clipPath>
      <g clip-path="url(#figLupa)">
        <rect x={180} y={40} width={160} height={160} fill={C.felt} />
        <g transform={`translate(${o[0]} ${o[1]}) scale(${k})`}>
          <Flat d={P.sideRing} c="#DD9B8F" s="#C98578" /><Flat d={P.sideMid} c="#ECB3A8" s="#D8958A" />
          <circle cx={120} cy={92} r={24} fill={C.sun} />
          <Flat d={P.sideHand} c={C.blush} s={C.shade} /><Flat d={P.sideThumb} c={C.blush} s={C.shade} />
          <path d="M-60 111h270v60h-270z" fill={C.ivory} /><path d="M-60 124h270v60h-270z" fill={C.lip} />
        </g>
      </g>
      <circle cx={258} cy={118} r={70} fill="none" stroke={C.ivory} stroke-width={3} />
    </Fig>
  );
}

function Dedos() {
  const s = 0.8, y = 20, R = 198, L = 142;
  return (
    <Fig h={236} label="Las dos manos vistas desde arriba con los dedos numerados. En las dos, el pulgar es el 1, el índice el 2, el corazón el 3, el anular el 4 y el meñique el 5.">
      <clipPath id="figManos"><rect x={-20} y={-20} width={380} height={256} /></clipPath>
      <g clip-path="url(#figManos)">
        <Mano d={P.open} tips={OPEN} h="L" x={L} y={y} s={s} puno={[88, 222, 33]} /><Mano d={P.open} tips={OPEN} h="R" x={R} y={y} s={s} puno={[88, 222, 33]} />
      </g>
      {OPEN.map((t, i) => { const [a, b] = beyond(t, t[2] + 18); return <g key={i}><Dedo x={L - a * s} y={y + b * s} f={i + 1} h="L" /><Dedo x={R + a * s} y={y + b * s} f={i + 1} h="R" /></g>; })}
      <text class="soft" x={106} y={228}>izquierda</text><text class="soft end" x={234} y={228}>derecha</text>
    </Fig>
  );
}

/* ---------- Unidad 2 ---------- */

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

/* ---------- Unidad 4 ---------- */

function ManoIzquierda() {
  const b: Board = { x: 5, y: 6, k: 30, h: 128, from: 48, n: 11 }, s = 30 / 34, y = 60;
  return (
    <Fig h={232} label="La mano izquierda sobre el teclado: el meñique, dedo 5, en el Do; el 4 en el Re, el 3 en el Mi, el 2 en el Fa y el pulgar, dedo 1, en el Sol. El Do central queda más a la derecha.">
      <Teclas b={b} />
      <clipPath id="figIzq"><rect x={-20} y={0} width={380} height={232} /></clipPath>
      <g clip-path="url(#figIzq)"><Mano d={P.play} tips={PLAY} h="L" x={b.x + 5 * b.k} y={y} s={s} sombra /></g>
      {PLAY.map((t, i) => { const [a, c] = beyond(t, -27); return <Dedo key={i} x={b.x + 5 * b.k - a * s} y={y + c * s} f={i + 1} h="L" r={10.5} />; })}
      <path d={`M${cx(b, 60)} 142v13`} stroke={C.felt} stroke-width={2.4} stroke-linecap="round" /><text class="mid" x={cx(b, 60)} y={172}>Do central</text>
    </Fig>
  );
}

function Espejo() {
  const b: Board = { x: 2, y: 34, k: 28, h: 118, from: 48, n: 12 }, s = 28 / 34, y = 79, rx = b.x + 7 * b.k, lx = b.x + 5 * b.k;
  return (
    <Fig h={232} label="Las dos manos en posición de Do. Los pulgares quedan en el centro y los dedos con el mismo número tocan a la vez, así que las manos se mueven en direcciones contrarias.">
      <Teclas b={b} />
      <clipPath id="figEsp"><rect x={-20} y={0} width={380} height={232} /></clipPath>
      <g clip-path="url(#figEsp)"><Mano d={P.play} tips={PLAY} h="L" x={lx} y={y} s={s} sombra /><Mano d={P.play} tips={PLAY} h="R" x={rx} y={y} s={s} sombra /></g>
      {PLAY.map((t, i) => { const [a, c] = beyond(t, -28); return <g key={i}><Dedo x={lx - a * s} y={y + c * s} f={i + 1} h="L" r={10} /><Dedo x={rx + a * s} y={y + c * s} f={i + 1} h="R" r={10} /></g>; })}
      <path d="M170 164V226" stroke={C.felt} stroke-width={2.4} stroke-linecap="round" stroke-dasharray="0.1 6" />
      <Flecha x1={152} x2={36} y={14} /><Flecha x1={188} x2={304} y={14} />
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

/* ---------- Unidad 5 ---------- */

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

function Pulgar() {
  const b: Board = { x: 2, y: 78, k: 42, h: 122, from: 53, n: 8 }, y = 66;
  return (
    <Fig h={206} top={22} label="El camino del pulgar: del Do baja al La, del La al Fa, y del Fa sube al Sol.">
      <Teclas b={b} on={{ 60: 'R', 57: 'R', 53: 'R', 55: 'R' }} name={{ 60: 'Do', 57: 'La m', 53: 'Fa', 55: 'Sol' }} />
      <circle cx={cx(b, 60)} cy={y} r={5} fill={C.felt} />
      <Arco x1={cx(b, 60) - 3} y1={y} x2={cx(b, 57) + 5} y2={y} alto={48} /><Arco x1={cx(b, 57) - 5} y1={y} x2={cx(b, 53) + 1} y2={y} alto={48} /><Arco x1={cx(b, 53) + 9} y1={y} x2={cx(b, 55)} y2={y} alto={22} />
      <text x={cx(b, 60) + 13} y={y + 1}>empieza aquí</text>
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

function Grados() {
  const b: Board = { x: 2, y: 84, k: 42, h: 116, from: 48, n: 8 }, y = 74;
  return (
    <Fig h={224} label="La escala de Do numerada. El I es Do y suena a reposo; el IV es Fa y se aleja; el V es Sol y pide volver al I.">
      <Teclas b={b} on={{ 48: 'L', 53: 'L', 55: 'L' }} name={{ 48: 'I', 50: 'II', 52: 'III', 53: 'IV', 55: 'V', 57: 'VI', 59: 'VII', 60: 'I' }} />
      <Arco x1={cx(b, 55)} y1={y} x2={cx(b, 48) - 3} y2={y} alto={64} /><Arco x1={cx(b, 48) + 11} y1={y} x2={cx(b, 53) - 3} y2={y} alto={24} c={C.soft} />
      <text class="mid" x={106} y={15}>pide volver</text><text class="soft mid" x={90} y={73}>se aleja</text>
      <text x={8} y={219}>Do, reposo</text><text class="mid" x={cx(b, 53)} y={219}>Fa</text><text class="mid" x={cx(b, 55)} y={219}>Sol</text>
    </Fig>
  );
}

/* ---------- Unidad 6 ---------- */

function Paso({ h }: { h: Side }) {
  const b: Board = { x: 2, y: 36, k: 42, h: 116, from: h === 'R' ? 60 : 48, n: 8 }, R = h === 'R';
  const dedos = R ? [1, 2, 3, 1, 2, 3, 4, 5] : [5, 4, 3, 2, 1, 3, 2, 1], clave = R ? 3 : 5, ty = 16;
  const tf = R ? `translate(${b.x} ${ty})` : `translate(${b.x + 336} ${ty}) scale(-1 1)`, sx = R ? -2.8 : 2.8;
  return (
    <Fig h={236} label={R ? 'La escala de Do con la derecha: 1, 2, 3 y, después del Mi, el pulgar pasa por debajo de la mano hasta el Fa. Siguen 2, 3, 4 y 5.'
      : 'La escala de Do con la izquierda: 5, 4, 3, 2, 1 hasta el Sol. Después el dedo 3 cruza por encima del pulgar hasta el La, y siguen 2 y 1.'}>
      <Teclas b={b} />
      <clipPath id="figPaso"><rect x={-20} y={0} width={380} height={236} /></clipPath>
      <g clip-path="url(#figPaso)">
        <path d={P.cross} fill={C.ink} opacity={0.18} transform={`translate(5 6) ${tf}`} />
        <g transform={tf}>
          <Flat d={P.under} c={C.shade} s="#D08A7D" dx={sx} dy={-2} />
          <Unas tips={[[147, 131, 11.8, 131, 162]]} />
          <Flat d={P.cross} c={C.blush} s={C.shade} dx={sx} dy={-2} />
          <Unas tips={CROSS} />
          {R ? <path d="M64 232C86 204 104 180 122 160" fill="none" stroke={C.felt} stroke-width={3} stroke-linecap="round" stroke-dasharray="0.1 7" /> : null}
        </g>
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
        <Mano d={P.open} tips={OPEN} h="R" x={12} y={2} s={0.56} puno={[88, 214, 33]} /><Mano d={P.open} tips={OPEN} h="L" x={208} y={2} s={0.56} puno={[88, 214, 33]} />
        <Mano d={P.open} tips={OPEN} h="L" x={278} y={48} s={0.37} puno={[88, 214, 33]} /><Mano d={P.open} tips={OPEN} h="R" x={285} y={48} s={0.37} puno={[88, 214, 33]} />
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

const FIGS: Record<string, () => JSX.Element> = {
  'u1-l1/0': Postura,
  'u1-l3/0': Dedos,
  'u2-l1/0': Pulso,
  'u2-l1/3': Negra,
  'u2-l2/0': () => <Valores rows={[[2, 2], [1, 1, 1, 1]]} label="Una blanca dura dos pulsos, lo mismo que dos negras." />,
  'u2-l2/2': () => <Valores rows={[[4], [2, 2], [1, 1, 1, 1]]} label="Una redonda dura cuatro pulsos, lo mismo que dos blancas o cuatro negras." />,
  'u2-l3/0': () => <Compas beats={4} bars={2} />,
  'u2-l3/3': Silencios,
  'u2-l4/0': () => <Compas beats={3} bars={3} />,
  'u2-l4/3': BlancaPuntillo,
  'u2-l5/0': Corcheas,
  'u2-l5/4': Perdido,
  'u4-l1/0': ManoIzquierda,
  'u4-l4/0': Espejo,
  'u4-l4/4': SostieneCanta,
  'u5-l3/0': MayorMenor,
  'u5-l3/2': Pulgar,
  'u5-l4/0': Inversion,
  'u5-l5/0': () => <Reparto notes={[[48, 'Do'], [55, 'Sol'], [52, 'Mi'], [55, 'Sol']]} label="El acorde de Do repartido en cuatro pulsos: Do, Sol, Mi, Sol." />,
  'u5-l5/4': Grados,
  'u6-l1/0': () => <Paso h="R" />,
  'u6-l1/4': () => <Paso h="L" />,
  'u6-l2/4': Armadura,
  'u6-l3/0': NegraPuntillo,
  'u6-l4/0': () => <Reparto notes={[[48, 'Do'], [55, 'Sol'], [60, 'Do']]} label="Un arpegio con la izquierda: Do, Sol y el Do siguiente, uno tras otro." />,
  'u6-l4/3': Pedal,
  'u6-l5/0': Metodo,
  'u6-l5/3': Bucle,
};

/** Lámina de un paso `learn` (índice desde 0 en `lesson.steps`), o null si no la necesita. */
export function figureFor(lessonId: string, stepIndex: number): (() => JSX.Element) | null {
  return FIGS[`${lessonId}/${stepIndex}`] ?? null;
}
