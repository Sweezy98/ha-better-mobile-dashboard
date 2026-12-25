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

/**
 * The two looks, as values for the variables every colour below is read
 * from. Dark is the dashboard as it always was, value for value; light is
 * the same glass over a pale backdrop, with the text, tints and colours
 * turned to read on it. Which one shows is Home Assistant's own choice --
 * the user's profile, dark, light or as the system has it (see App).
 */
type Palette = Record<string, string>;

const DARK: Palette = {
  'surface-base': 'rgba(255, 255, 255, 0.035)',
  'surface-on': 'rgba(255, 255, 255, 0.055)',
  'surface-raised': 'rgba(255, 255, 255, 0.06)',
  'surface-icon': 'rgba(255, 255, 255, 0.08)',
  'surface-hover': 'rgba(255, 255, 255, 0.09)',
  'surface-pressed': 'rgba(255, 255, 255, 0.14)',
  'surface-sheet': 'rgba(24, 24, 28, 0.72)',
  'surface-bar': 'rgba(22, 22, 26, 0.68)',
  'text-primary': 'rgba(255, 255, 255, 0.92)',
  'text-secondary': 'rgba(255, 255, 255, 0.62)',
  'text-muted': 'rgba(255, 255, 255, 0.4)',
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
  backdrop: 'rgba(0, 0, 0, 0.6)',
  // What every faint line, track and tint is made of, as r, g, b: white on dark.
  ink: '255, 255, 255',
  // Text and icons at full strength on a tinted button.
  strong: '#fff',
  // Glass: its sheen, the light along its top edge, its shadow.
  sheen: 'rgba(255, 255, 255, 0.075)',
  highlight: 'rgba(255, 255, 255, 0.1)',
  shadow: 'rgba(0, 0, 0, 0.28)',
  // The page behind everything, and the tint over the picture there, as r, g, b.
  page: '#131313',
  dim: '10, 10, 10',
  // How much of the user's dimming the tint takes: all of it on dark.
  'dim-scale': '1',
  // Glass's hairline edge.
  edge: 'rgba(255, 255, 255, 0.08)',
  // The page fading out under the header and the bottom bar, as r, g, b.
  fade: '14, 14, 14',
  'fade-bar': '14, 14, 16',
  // A ring round a badge or a dot, the colour of what it sits on.
  ring: 'rgba(22, 22, 26, 0.9)',
  'ring-chip': 'rgba(30, 30, 34, 0.9)',
  // A dial's own marker, and the ring round it.
  marker: '#fff',
  'marker-ring': '#1c1c20',
  // The travel map's ground while it loads.
  map: '#1d2126',
  // How much of a light's own colour its text keeps, the rest black: all of it on dark.
  'tint-text': '100%',
};

const LIGHT: Palette = {
  // Glass as on dark: thin enough to show the mountains through, lit from
  // the top left, with a bright edge -- frosted white instead of smoked.
  'surface-base': 'rgba(255, 255, 255, 0.34)',
  'surface-on': 'rgba(255, 255, 255, 0.5)',
  'surface-raised': 'rgba(255, 255, 255, 0.42)',
  'surface-icon': 'rgba(0, 0, 0, 0.055)',
  'surface-hover': 'rgba(255, 255, 255, 0.55)',
  'surface-pressed': 'rgba(0, 0, 0, 0.09)',
  'surface-sheet': 'rgba(244, 246, 250, 0.68)',
  'surface-bar': 'rgba(248, 249, 252, 0.6)',
  'text-primary': 'rgba(0, 0, 0, 0.87)',
  'text-secondary': 'rgba(0, 0, 0, 0.58)',
  'text-muted': 'rgba(0, 0, 0, 0.4)',
  temperature: '#0288d1',
  humidity: '#00a85a',
  alert: '#e53935',
  accent: '#1f8bd0',
  warm: '#e8930c',
  cover: '#8a5cf0',
  success: '#2e9d55',
  heat: '#f0701e',
  cool: '#0a98d0',
  media: '#c64fba',
  backdrop: 'rgba(20, 28, 40, 0.28)',
  ink: '0, 0, 0',
  strong: 'rgba(0, 0, 0, 0.9)',
  sheen: 'rgba(255, 255, 255, 0.6)',
  highlight: 'rgba(255, 255, 255, 0.85)',
  shadow: 'rgba(30, 45, 70, 0.12)',
  page: '#e6e9ee',
  dim: '236, 239, 244',
  // The daylight mountains are pale already: a lighter veil keeps them showing.
  'dim-scale': '0.45',
  edge: 'rgba(255, 255, 255, 0.6)',
  fade: '228, 231, 237',
  'fade-bar': '228, 231, 237',
  ring: 'rgba(250, 250, 252, 0.95)',
  'ring-chip': 'rgba(250, 250, 252, 0.95)',
  marker: '#2a2a30',
  'marker-ring': '#fff',
  map: '#e8eaed',
  'tint-text': '72%',
};

/** The variables of one look, to set on the dashboard's root. */
export function themeVariables(dark: boolean): Record<string, string> {
  return Object.fromEntries(Object.entries(dark ? DARK : LIGHT).map(([name, value]) => [`--bmd-${name}`, value]));
}

const v = (name: string): string => `var(--bmd-${name})`;

/** A colour as text: as it is on dark, a shade darker on light, so it reads on pale glass. */
export const tintText = (color: string): string => `color-mix(in srgb, ${color} var(--bmd-tint-text), black)`;

/** A faint line, track or tint: the look's ink at this strength. */
export const ink = (alpha: number): string => `rgba(var(--bmd-ink), ${alpha})`;

const theme: DefaultTheme = {
  font: 'var(--ha-font-family-body, Roboto, Noto, sans-serif)',
  surface: {
    base: v('surface-base'),
    on: v('surface-on'),
    raised: v('surface-raised'),
    icon: v('surface-icon'),
    hover: v('surface-hover'),
    pressed: v('surface-pressed'),
    sheet: v('surface-sheet'),
    bar: v('surface-bar'),
  },
  text: {
    primary: v('text-primary'),
    secondary: v('text-secondary'),
    muted: v('text-muted'),
  },
  colors: {
    temperature: v('temperature'),
    humidity: v('humidity'),
    alert: v('alert'),
    accent: v('accent'),
    warm: v('warm'),
    cover: v('cover'),
    success: v('success'),
    heat: v('heat'),
    cool: v('cool'),
    media: v('media'),
  },
  backdrop: v('backdrop'),
};

export default theme;
