import { describe, expect, it } from 'vitest';
import { climateRank, isDeviceSetting } from './deviceSettings';
import type { HassEntity } from '../ha/types';
import type { Registries } from './entities';

const state = (entity_id: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state: '1', attributes }) as HassEntity;

// As in Graz: an Aqara presence detector, a smart plug, a lamp, and a
// helper of no device.
const states: Record<string, HassEntity> = {
  'binary_sensor.presence': state('binary_sensor.presence', { device_class: 'occupancy' }),
  'sensor.presence_temperature': state('sensor.presence_temperature', { device_class: 'temperature' }),
  'sensor.presence_target_distance': state('sensor.presence_target_distance', { device_class: 'distance' }),
  'sensor.presence_illuminance': state('sensor.presence_illuminance', { device_class: 'illuminance' }),
  'sensor.presence_power_outages': state('sensor.presence_power_outages'),
  'number.presence_reporting_interval': state('number.presence_reporting_interval'),
  'select.presence_light_sampling': state('select.presence_light_sampling'),
  'switch.presence_led_at_night': state('switch.presence_led_at_night'),
  'button.presence_identify': state('button.presence_identify'),
  'switch.plug': state('switch.plug'),
  'sensor.plug_power': state('sensor.plug_power', { device_class: 'power' }),
  'number.plug_power_on_delay': state('number.plug_power_on_delay'),
  'sensor.plug_energy': state('sensor.plug_energy', { device_class: 'energy' }),
  'light.lamp': state('light.lamp'),
  'sensor.lamp_power': state('sensor.lamp_power', { device_class: 'power' }),
  'sensor.meter_power': state('sensor.meter_power', { device_class: 'power' }),
  'sensor.meter_energy': state('sensor.meter_energy', { device_class: 'energy' }),
  'sensor.switch_action': state('sensor.switch_action'),
  'sensor.switch_action_transition_time': state('sensor.switch_action_transition_time'),
  'select.lamp_power_on_behavior': state('select.lamp_power_on_behavior'),
  'input_number.target': state('input_number.target'),
  'number.standalone': state('number.standalone'),
};

const entry = (entity_id: string, device_id: string | null) => ({ entity_id, device_id, platform: 'mqtt', entity_category: null });

const registries = {
  entities: Object.fromEntries(
    Object.keys(states).map(id => [
      id,
      entry(
        id,
        id.includes('presence')
          ? 'presence'
          : id.includes('plug')
            ? 'plug'
            : id.includes('lamp')
              ? 'lamp'
              : id === 'number.standalone'
                ? 'knob'
                : null
      ),
    ])
  ),
  devices: {},
  areas: {},
  floors: {},
} as unknown as Registries;

const setting = (id: string) => isDeviceSetting(id, registries, states);

describe('isDeviceSetting', () => {
  it("takes a sensor device's numbers, selects, buttons, switches and unclassed readings for its settings", () => {
    for (const id of [
      'number.presence_reporting_interval',
      'select.presence_light_sampling',
      'switch.presence_led_at_night',
      'button.presence_identify',
      'sensor.presence_target_distance',
      'sensor.presence_power_outages',
    ])
      expect(setting(id), id).toBe(true);
  });

  it('keeps what a device is for, and what a sensor says about the room', () => {
    for (const id of ['binary_sensor.presence', 'sensor.presence_temperature', 'sensor.presence_illuminance', 'switch.plug', 'light.lamp'])
      expect(setting(id), id).toBe(false);
  });

  it("leaves a switching device's own metering to the energy page, not a meter's", () => {
    expect(setting('sensor.lamp_power')).toBe(true);
    expect(setting('sensor.plug_power')).toBe(true);
    expect(setting('sensor.plug_energy')).toBe(true);
    expect(setting('sensor.meter_power')).toBe(false);
    expect(setting('sensor.meter_energy')).toBe(false);
  });

  it("takes a button's last press for no state", () => {
    expect(setting('sensor.switch_action')).toBe(true);
    expect(setting('sensor.switch_action_transition_time')).toBe(true);
  });

  it("takes a plug's and a lamp's numbers and selects for settings, not the plug's switch", () => {
    expect(setting('number.plug_power_on_delay')).toBe(true);
    expect(setting('select.lamp_power_on_behavior')).toBe(true);
    expect(setting('switch.plug')).toBe(false);
  });

  it('keeps a helper, and a number that is all its device has', () => {
    expect(setting('input_number.target')).toBe(false);
    expect(setting('number.standalone')).toBe(false);
  });
});

describe('climateRank', () => {
  const climate = {
    ...states,
    'sensor.thermometer_temperature': state('sensor.thermometer_temperature', { device_class: 'temperature' }),
    'sensor.thermometer_humidity': state('sensor.thermometer_humidity', { device_class: 'humidity' }),
    'sensor.valve_temperature': state('sensor.valve_temperature', { device_class: 'temperature' }),
    'climate.valve': state('climate.valve'),
  };
  const withDevices = {
    ...registries,
    entities: {
      ...registries.entities,
      'sensor.thermometer_temperature': entry('sensor.thermometer_temperature', 'thermometer'),
      'sensor.thermometer_humidity': entry('sensor.thermometer_humidity', 'thermometer'),
      'sensor.valve_temperature': entry('sensor.valve_temperature', 'valve'),
      'climate.valve': entry('climate.valve', 'valve'),
    },
  } as unknown as Registries;
  const rank = (id: string) => climateRank(id, withDevices, climate);

  it('puts a thermometer before a presence detector, and that before a valve', () => {
    expect(rank('sensor.thermometer_temperature')).toBe(0);
    expect(rank('sensor.presence_temperature')).toBe(2);
    expect(rank('sensor.valve_temperature')).toBe(3);
  });
});
