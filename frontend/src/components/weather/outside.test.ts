import { describe, expect, it } from 'vitest';
import { findOutside, outsideHumidity, outsideInCard, outsideTemperature, pickWeather } from './outside';
import type { Registries } from '../../lib/entities';
import type { HassEntity } from '../../ha/types';

const entity = (entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity =>
  ({ entity_id, state, attributes, last_changed: '', last_updated: '' }) as unknown as HassEntity;

describe('outside', () => {
  it('picks the weather that forecasts over one left without data', () => {
    const states = {
      'weather.graz_strassgang': entity('weather.graz_strassgang', 'unknown'),
      'weather.openweathermap': entity('weather.openweathermap', 'cloudy'),
      'weather.forecast_home': entity('weather.forecast_home', 'cloudy', { supported_features: 3 }),
    };
    expect(pickWeather(states, '')).toBe('weather.forecast_home');
    expect(pickWeather(states, 'weather.openweathermap')).toBe('weather.openweathermap');
  });

  it("reads the house's own temperature before the provider's", () => {
    const states = {
      'sensor.humidity': entity('sensor.humidity', '86', { device_class: 'humidity' }),
      'sensor.outside': entity('sensor.outside', '3.4', { device_class: 'temperature' }),
    };
    expect(outsideTemperature(states, ['sensor.humidity', 'sensor.outside'])).toBe(3.4);
    expect(outsideTemperature(states, [])).toBeNull();
    expect(outsideHumidity(states, ['sensor.humidity', 'sensor.outside'])).toBe(86);
    expect(outsideInCard(states, ['sensor.humidity', 'sensor.outside', 'sensor.wind'])).toEqual(['sensor.outside', 'sensor.humidity']);
  });
});

describe('findOutside', () => {
  // As in Bad Aussee: the garden holds an Aqara sensor, the weather
  // services' readings and a spotlight's own temperature.
  const states = {
    'sensor.aqara_temperature': entity('sensor.aqara_temperature', '2.8', { device_class: 'temperature' }),
    'sensor.aqara_humidity': entity('sensor.aqara_humidity', '97.9', { device_class: 'humidity' }),
    'sensor.bad_aussee_temperature': entity('sensor.bad_aussee_temperature', '2.3', { device_class: 'temperature' }),
    'sensor.openweathermap_humidity': entity('sensor.openweathermap_humidity', '90', { device_class: 'humidity' }),
    'sensor.spot_device_temperature': entity('sensor.spot_device_temperature', '23', { device_class: 'temperature' }),
    'sensor.wohnzimmer_temperature': entity('sensor.wohnzimmer_temperature', '23.6', { device_class: 'temperature' }),
  };
  const entry = (entity_id: string, platform: string, area_id: string, entity_category: 'diagnostic' | null = null) => ({
    entity_id,
    platform,
    area_id,
    entity_category,
  });
  const registries = {
    entities: {
      'sensor.aqara_temperature': entry('sensor.aqara_temperature', 'mqtt', 'garten'),
      'sensor.aqara_humidity': entry('sensor.aqara_humidity', 'mqtt', 'garten'),
      'sensor.bad_aussee_temperature': entry('sensor.bad_aussee_temperature', 'zamg', 'garten'),
      'sensor.openweathermap_humidity': entry('sensor.openweathermap_humidity', 'openweathermap', 'garten'),
      'sensor.spot_device_temperature': entry('sensor.spot_device_temperature', 'mqtt', 'garten', 'diagnostic'),
      'sensor.wohnzimmer_temperature': entry('sensor.wohnzimmer_temperature', 'mqtt', 'wohnzimmer'),
    },
    devices: {},
    areas: { garten: { area_id: 'garten', name: 'Garten' }, wohnzimmer: { area_id: 'wohnzimmer', name: 'Wohnzimmer' } },
    floors: {},
  } as unknown as Registries;

  it("finds the house's own sensors in the garden before a weather service's", () => {
    expect(findOutside(registries, states)).toEqual(['sensor.aqara_temperature', 'sensor.aqara_humidity']);
  });

  it("takes a weather service's reading where the house has none of its own", () => {
    const without = { ...states } as Record<string, HassEntity>;
    delete without['sensor.aqara_temperature'];
    delete without['sensor.aqara_humidity'];
    expect(findOutside(registries, without)).toEqual(['sensor.bad_aussee_temperature', 'sensor.openweathermap_humidity']);
  });
});
