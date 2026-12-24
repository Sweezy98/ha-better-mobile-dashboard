import { describe, expect, it } from 'vitest';
import { openIds, openingIds } from './openings';
import { DEFAULT_CONFIG } from '../layout/types';
import type { Hass } from '../ha/types';

const hass = {
  states: {
    'binary_sensor.front_door': { entity_id: 'binary_sensor.front_door', state: 'on', attributes: { device_class: 'door' } },
    'binary_sensor.washer_door': { entity_id: 'binary_sensor.washer_door', state: 'on', attributes: { device_class: 'door' } },
    'binary_sensor.dryer_door': { entity_id: 'binary_sensor.dryer_door', state: 'on', attributes: { device_class: 'door' } },
    'sensor.balcony_door': { entity_id: 'sensor.balcony_door', state: 'tilted', attributes: {} },
  },
  entities: {
    'binary_sensor.front_door': { entity_id: 'binary_sensor.front_door', platform: 'mqtt', device_id: 'contact' },
    'binary_sensor.washer_door': { entity_id: 'binary_sensor.washer_door', platform: 'homeconnect_ws', device_id: 'washer' },
    'binary_sensor.dryer_door': { entity_id: 'binary_sensor.dryer_door', platform: 'mqtt', device_id: 'dryer' },
    'sensor.dryer_program': { entity_id: 'sensor.dryer_program', platform: 'mqtt', device_id: 'dryer', translation_key: 'active_program' },
  },
  devices: {},
  areas: {},
  floors: {},
} as unknown as Hass;

describe('openings', () => {
  it('leaves out the doors of washers, dryers and dishwashers', () => {
    expect(openingIds(hass, DEFAULT_CONFIG, new Set())).toEqual(['binary_sensor.front_door']);
  });

  it('takes the admin\u2019s list as it is, a balcony door that is tilted counting as open', () => {
    const config = { ...DEFAULT_CONFIG, openings: ['sensor.balcony_door', 'binary_sensor.front_door'] };
    expect(openIds(hass, config, new Set())).toEqual(['sensor.balcony_door', 'binary_sensor.front_door']);
  });
});
