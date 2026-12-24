import type { HassEntity } from '../../ha/types';
import { areaIdOf, type Registries } from '../../lib/entities';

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

/** The first of the outside sensors that reads a humidity, as a number. */
export function outsideHumidity(states: Record<string, HassEntity>, outside: string[]): number | null {
  for (const id of outside) {
    const entity = states[id];
    if (!entity || entity.attributes.device_class !== 'humidity' || UNAVAILABLE.has(entity.state)) continue;
    const value = Number(entity.state);
    if (Number.isFinite(value)) return value;
  }
  return null;
}

/** The ids of those two, so the row of outside readings does not show them a second time. */
export function outsideInCard(states: Record<string, HassEntity>, outside: string[]): string[] {
  const first = (deviceClass: string) =>
    outside.find(id => states[id]?.attributes.device_class === deviceClass && !UNAVAILABLE.has(states[id].state));
  return [first('temperature'), first('humidity')].filter((id): id is string => Boolean(id));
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

/** Areas that are outside the house, by their name or id, in English and German. */
const OUTSIDE_AREA =
  /(balkon|balcony|garten|garden|terrasse|terrace|patio|loggia|außen|aussen|outdoor|outside|yard|hof\b|veranda|einfahrt|driveway)/i;

/**
 * Weather services that put their readings in an area too: the house's own
 * sensor comes first, a service's only where the house has none.
 */
const PROVIDERS = new Set([
  'openweathermap',
  'met',
  'accuweather',
  'pirateweather',
  'tomorrowio',
  'zamg',
  'geosphere_austria',
  'meteoblue',
  'buienradar',
  'dwd',
  'brightsky',
  'smhi',
  'aemet',
  'ipma',
  'weatherkit',
  'nws',
  'environment_canada',
  'metoffice',
  'open_meteo',
  'openmeteo',
  'weatherflow',
  'meteo_france',
]);

/** Readings that are not the air outside, though they say temperature or humidity. */
const NOT_AIR = /(device_temperature|feels_like|dew_point|average|apparent|wind_chill|heat_index)/;

/**
 * The house's sensors outside, found when the admin picked none: a
 * temperature and a humidity in a balcony, garden or terrace area, the
 * house's own before a weather service's.
 */
let found: { states: unknown; entities: unknown; ids: string[] } | null = null;

export function findOutside(registries: Registries, states: Record<string, HassEntity>): string[] {
  if (found && found.states === states && found.entities === registries.entities) return found.ids;
  const outsideArea = (areaId: string | null) => {
    if (!areaId) return false;
    const area = registries.areas[areaId];
    return OUTSIDE_AREA.test(areaId) || (!!area && OUTSIDE_AREA.test(area.name));
  };
  const best = (deviceClass: string): string | undefined => {
    const candidates = Object.keys(states)
      .filter(id => {
        if (!id.startsWith('sensor.') || NOT_AIR.test(id)) return false;
        const entity = states[id];
        if (entity.attributes.device_class !== deviceClass || UNAVAILABLE.has(entity.state)) return false;
        if (!Number.isFinite(Number(entity.state))) return false;
        const entry = registries.entities[id];
        if (!entry || entry.hidden || entry.entity_category) return false;
        return outsideArea(areaIdOf(id, registries));
      })
      .sort();
    const own = candidates.find(id => !PROVIDERS.has(registries.entities[id]?.platform ?? ''));
    return own ?? candidates[0];
  };
  const ids = [best('temperature'), best('humidity')].filter((id): id is string => Boolean(id));
  found = { states, entities: registries.entities, ids };
  return ids;
}
