import type { HassEntity } from '../../ha/types';

const UNAVAILABLE = new Set(['unavailable', 'unknown', '']);

/** The first of the outside sensors that reads a temperature, as a number: the house's own, before the provider's. */
export function outsideTemperature(states: Record<string, HassEntity>, outside: string[]): number | null {
  for (const id of outside) {
    const entity = states[id];
    if (!entity || entity.attributes.device_class !== 'temperature' || UNAVAILABLE.has(entity.state)) continue;
    const value = Number(entity.state);
    if (Number.isFinite(value)) return value;
  }
  return null;
}

/** That sensor's id, so the row of outside readings does not show it twice. */
export function outsideTemperatureId(states: Record<string, HassEntity>, outside: string[]): string | undefined {
  return outside.find(id => states[id]?.attributes.device_class === 'temperature' && !UNAVAILABLE.has(states[id].state));
}

/**
 * The weather entity to show: the admin's, or the first one that forecasts
 * and is not unavailable -- a house often has a provider or two set up once
 * and left without data, and showing one of those shows nothing.
 */
export function pickWeather(states: Record<string, HassEntity>, chosen: string): string | undefined {
  if (chosen && states[chosen]) return chosen;
  const weathers = Object.keys(states)
    .filter(id => id.startsWith('weather.'))
    .sort();
  const score = (id: string) => {
    const entity = states[id];
    const features = Number(entity.attributes.supported_features) || 0;
    return (UNAVAILABLE.has(entity.state) ? 0 : 2) + (features & 7 ? 1 : 0);
  };
  return weathers.sort((a, b) => score(b) - score(a))[0];
}
