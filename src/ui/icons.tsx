const P = {
  home: 'M4 11.2 12 4.5l8 6.7V20h-5.6v-5.2H9.6V20H4z',
  course: 'M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12.5H7.5A2.5 2.5 0 0 1 5 17zM5 17a2.5 2.5 0 0 1 2.5-2.5H19M9 8.5h6',
  songs: 'M9 17.5V6l10-2v11.5M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  keys: 'M3.5 5h17v14h-17zM9.2 5v8M14.8 5v8M9.2 13v6M14.8 13v6',
  back: 'M14.5 5.5 8 12l6.5 6.5',
  next: 'M9.5 5.5 16 12l-6.5 6.5',
  close: 'M6 6l12 12M18 6 6 18',
  pause: 'M8.5 5.5v13M15.5 5.5v13',
  play: 'M8 5.2v13.6L18.8 12z',
  tune: 'M4 7.5h9M17 7.5h3M4 16.5h3M11 16.5h9M15 5.3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM9 14.3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z',
  mic: 'M12 3.5a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3ZM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3',
  usb: 'M12 21V5M12 3l-2.5 3.5h5zM7 10v3.5l5 3.5M17 8.5V12l-5 3',
  touch: 'M9 11.5V6a1.8 1.8 0 0 1 3.6 0v5l4.3.9a2 2 0 0 1 1.5 2.3l-.7 3.6a3 3 0 0 1-3 2.4h-2.4a3.5 3.5 0 0 1-2.7-1.3L6 14.8a1.6 1.6 0 0 1 2.4-2z',
  check: 'M5 12.5 10 17.5 19.5 7',
  again: 'M19 12a7 7 0 1 1-2.2-5.1M19.5 3.5v4.3h-4.3',
  gear: 'M10 5.6L10.4 2.8L13.6 2.8L14 5.6L15.1 6.1L17.4 4.4L19.6 6.6L17.9 8.9L18.4 10L21.2 10.4L21.2 13.6L18.4 14L17.9 15.1L19.6 17.4L17.4 19.6L15.1 17.9L14 18.4L13.6 21.2L10.4 21.2L10 18.4L8.9 17.9L6.6 19.6L4.4 17.4L6.1 15.1L5.6 14L2.8 13.6L2.8 10.4L5.6 10L6.1 8.9L4.4 6.6L6.6 4.4L8.9 6.1zM12 9.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6Z',
  sound: 'M4.5 9.5v5h3.2l4.8 4v-13l-4.8 4zM16 9a4.2 4.2 0 0 1 0 6M18.5 6.5a7.8 7.8 0 0 1 0 11',
  heart: 'M12 20S4 15.2 4 9.4A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 20 9.4C20 15.2 12 20 12 20Z',
  people: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 19.5a6.5 6.5 0 0 1 13 0M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.3',
  minus: 'M6 12h12', plus: 'M6 12h12M12 6v12',
} as const;
export type IconName = keyof typeof P;
export const Icon = ({ n, size = 24, fill }: { n: IconName; size?: number; fill?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d={P[n]} />
  </svg>
);
const STAR = 'M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z';
export const Stars = ({ n, size = 16 }: { n: number; size?: number }) => (
  <span class="stars" role="img" aria-label={`${n} de 3 estrellas`}>
    {[1, 2, 3].map((i) => <svg key={i} class={i <= n ? 'on' : ''} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>)}
  </span>
);
