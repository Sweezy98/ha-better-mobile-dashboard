import { describe, expect, it } from 'vitest';
import { outsideHumidity, outsideInCard, outsideTemperature, pickWeather } from './outside';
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
