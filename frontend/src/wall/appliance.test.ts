import { describe, expect, it } from 'vitest';
import {
  applianceEntities,
  applianceKind,
  applianceStatus,
  durationMinutes,
  formatDuration,
  isBusy,
  lowLevel,
  phaseName,
  programName,
  settingValue,
} from './appliance';

const entry = (entity_id: string, translation_key: string, extra: Record<string, unknown> = {}) => ({
  entity_id,
  device_id: 'dw',
  platform: 'homeconnect_ws',
  translation_key,
  ...extra,
});

describe('appliances', () => {
  const registry = Object.fromEntries(
    [
      entry('sensor.dw_state', 'sensor_operation_state'),
      entry('switch.dw_power', 'switch_power_state'),
      entry('sensor.dw_left', 'sensor_remaining_program_time'),
      entry('select.dw_program', 'select_program'),
      entry('sensor.dw_phase', 'sensor_program_phase'),
      entry('switch.dw_half', 'switch_half_load'),
      entry('switch.dw_light', 'switch_info_light', { entity_category: 'config' }),
      entry('binary_sensor.dw_connection', 'connection', { entity_category: 'diagnostic' }),
      entry('binary_sensor.dw_aqua', 'binary_sensor_aqua_stop', { entity_category: 'diagnostic' }),
      entry('sensor.spin_set', 'sensor_laundry_spin_speed'),
      entry('select.spin_set', 'select_laundry_spin_speed'),
      { entity_id: 'sensor.other', device_id: 'other', platform: 'homeconnect_ws', translation_key: 'sensor_operation_state' },
    ].map(item => [item.entity_id, item])
  );

  it('finds the appliance on the device of any of its entities, by role', () => {
    const found = applianceEntities('sensor.dw_state', registry)!;
    expect(found.operation).toBe('sensor.dw_state');
    expect(found.power).toBe('switch.dw_power');
    expect(found.remaining).toBe('sensor.dw_left');
    expect(found.program).toBe('select.dw_program');
    expect(found.phase).toBe('sensor.dw_phase');
    // The settable spin speed over the reported one.
    expect(found.spin).toBe('select.spin_set');
    // Options are the switches that are not settings; warnings the diagnostics that are not news.
    expect(found.options).toEqual(['switch.dw_half']);
    expect(found.warnings).toEqual(['binary_sensor.dw_aqua']);
    expect(applianceEntities('sensor.missing', registry)).toBeNull();
  });

  it('knows what an appliance is from its programs', () => {
    expect(applianceKind(['dishcare_dishwasher_program_eco50'], 'washer')).toBe('dishwasher');
    expect(applianceKind(['laundrycare_dryer_program_cotton_cotton_cotton'], 'washer')).toBe('dryer');
    expect(applianceKind(['laundrycare_washer_program_mix_mix_mix'], 'dryer')).toBe('washer');
    expect(applianceKind(undefined, 'dryer')).toBe('dryer');
  });

  it('reads its operation state', () => {
    expect(applianceStatus('run', true)).toBe('running');
    expect(applianceStatus('delayedstart', true)).toBe('delayed');
    expect(applianceStatus('ready', false)).toBe('off');
    expect(applianceStatus('ready', true)).toBe('ready');
    expect(applianceStatus('inactive', undefined)).toBe('off');
    expect(applianceStatus(undefined, undefined)).toBe('unknown');
    expect(isBusy('paused')).toBe(true);
    expect(isBusy('finished')).toBe(false);
  });

  it('counts time in minutes, from hours unless it says otherwise', () => {
    expect(durationMinutes('1.25', 'h')).toBe(75);
    expect(durationMinutes('5400', 's')).toBe(90);
    expect(durationMinutes('unknown', 'h')).toBeNull();
    expect(formatDuration(75)).toBe('1:15');
    expect(formatDuration(5)).toBe('0:05');
  });

  it('names programs, phases and settings as the appliance does', () => {
    expect(programName('dishcare_dishwasher_program_eco50', 'en')).toBe('Eco 50°');
    expect(programName('laundrycare_washer_program_cotton_cotton_cotton', 'de')).toBe('Baumwolle');
    expect(programName('laundrycare_washer_program_labeleu19_labeleu19_eco4060', 'en')).toBe('Eco 40–60');
    expect(programName('laundrycare_washer_program_something_new', 'en')).toBe('New');
    expect(programName('favorite_001', 'de')).toBe('Favorit');
    expect(programName('favorite_002', 'en')).toBe('Favourite 2');
    expect(programName('unknown', 'en')).toBeUndefined();
    expect(phaseName('mainwash', 'de')).toBe('Reinigen');
    expect(phaseName('nophase', 'en')).toBeUndefined();
    expect(settingValue('rpm1400', 'de')).toBe('1400 U/min');
    expect(settingValue('gc40', 'en')).toBe('40 °C');
    expect(settingValue('cupboarddry', 'en')).toBe('Cupboard dry');
    expect(lowLevel('nearly_empty')).toBe(true);
    expect(lowLevel('full')).toBe(false);
  });
});
