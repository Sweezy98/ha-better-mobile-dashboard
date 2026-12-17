/**
 * Animated weather icons: Meteocons by Bas Milius (MIT), the same as Better
 * Wall Dashboard's -- SMIL-animated SVGs that move inside a plain <img>.
 */
const ICONS = import.meta.glob('../assets/weather_icons/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<
  string,
  string
>;

const CONDITIONS = new Set([
  'clear-night',
  'cloudy',
  'exceptional',
  'fog',
  'hail',
  'lightning',
  'lightning-rainy',
  'partlycloudy',
  'pouring',
  'rainy',
  'snowy',
  'snowy-rainy',
  'sunny',
  'windy',
  'windy-variant',
]);

/** "sunny" after dark is a clear night, and "partlycloudy" gets the moon. */
export function weatherIconName(condition: string | undefined, night: boolean): string {
  if (!condition) return 'cloudy';
  if (night && condition === 'sunny') return 'clear-night';
  if (night && condition === 'partlycloudy') return 'partly-cloudy-night';
  return CONDITIONS.has(condition) ? condition : 'exceptional';
}

export function weatherIconUrl(condition: string | undefined, night: boolean): string | undefined {
  const name = weatherIconName(condition, night);
  return ICONS[`../assets/weather_icons/${name}.svg`] ?? ICONS['../assets/weather_icons/cloudy.svg'];
}
