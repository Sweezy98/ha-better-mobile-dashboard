import type { DefaultTheme } from 'styled-components';

/**
 * Every length is a multiple of one unit, `--u`, set from the width of the
 * screen (see `useUnit`): about 11 px on a small phone, 12.5 on a large one,
 * never more than 14 on a tablet -- where the content keeps a phone's width
 * instead of stretching.
 *
 * The colours are Better Wall Dashboard's, so a house with both reads as one.
 */
export const u = (n: number): string => `calc(var(--u) * ${n})`;

/**
 * The room the screen's edges leave -- status bar, gesture bar, notch -- as
 * Home Assistant knows it. Its Android app draws the page under the bars and
 * passes their size in --app-safe-area-inset-*, which Home Assistant's own
 * --safe-area-inset-* take first; env() alone reads 0 in older web views,
 * and a sheet then sat under the gesture bar with its foot out of reach.
 */
export const safeArea = (side: 'top' | 'right' | 'bottom' | 'left'): string =>
  `var(--safe-area-inset-${side}, env(safe-area-inset-${side}, 0px))`;

const theme: DefaultTheme = {
  font: 'var(--ha-font-family-body, Roboto, Noto, sans-serif)',
  surface: {
    base: 'rgba(255, 255, 255, 0.035)',
    on: 'rgba(255, 255, 255, 0.055)',
    raised: 'rgba(255, 255, 255, 0.06)',
    icon: 'rgba(255, 255, 255, 0.08)',
    hover: 'rgba(255, 255, 255, 0.09)',
    pressed: 'rgba(255, 255, 255, 0.14)',
    sheet: 'rgba(24, 24, 28, 0.72)',
    bar: 'rgba(22, 22, 26, 0.68)',
  },
  text: {
    primary: 'rgba(255, 255, 255, 0.92)',
    secondary: 'rgba(255, 255, 255, 0.62)',
    muted: 'rgba(255, 255, 255, 0.4)',
  },
  colors: {
    temperature: '#03a9f4',
    humidity: '#00ff70',
    alert: '#ff4d4d',
    accent: '#4aa8e0',
    warm: '#ffb43c',
    cover: '#b388ff',
    success: '#5fce7e',
    heat: '#ff8a3d',
    cool: '#4fc3f7',
    media: '#e57bd8',
  },
  backdrop: 'rgba(0, 0, 0, 0.6)',
};

export default theme;
