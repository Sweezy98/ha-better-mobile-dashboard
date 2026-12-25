import { describe, expect, it } from 'vitest';
import { isPlugState, plugEntities, plugKind, plugState, powerScale } from './plug';

const NOW = Date.parse('2026-12-25T12:00:00Z');

// As WashData sets up an appliance: one device, its sensors on it by translation key.
const entities = {
  'sensor.geschirrspuler_state': {
    entity_id: 'sensor.geschirrspuler_state',
    device_id: 'd1',
    platform: 'ha_washdata',
    translation_key: 'washer_state',
  },
  'sensor.geschirrspuler_program': {
    entity_id: 'sensor.geschirrspuler_program',
    device_id: 'd1',
    platform: 'ha_washdata',
    translation_key: 'washer_program',
  },
  'sensor.geschirrspuler_time_remaining': {
    entity_id: 'sensor.geschirrspuler_time_remaining',
    device_id: 'd1',
    platform: 'ha_washdata',
    translation_key: 'time_remaining',
  },
  'sensor.geschirrspuler_cycle_progress': {
    entity_id: 'sensor.geschirrspuler_cycle_progress',
    device_id: 'd1',
    platform: 'ha_washdata',
    translation_key: 'cycle_progress',
  },
  'sensor.geschirrspuler_last_cycle_start': {
    entity_id: 'sensor.geschirrspuler_last_cycle_start',
    device_id: 'd1',
    platform: 'ha_washdata',
    translation_key: 'last_cycle_start',
  },
  'sensor.other_state': { entity_id: 'sensor.other_state', device_id: 'd2', platform: 'ha_washdata', translation_key: 'washer_state' },
  'sensor.plug_power': { entity_id: 'sensor.plug_power', device_id: 'd1', platform: 'mqtt', translation_key: 'power' },
};
const devices = { d1: { config_entries: ['entry1'] }, d2: { config_entries: ['entry2'], primary_config_entry: 'entry2' } };

const found = plugEntities('sensor.geschirrspuler_state', entities, devices)!;

describe('plugEntities', () => {
  it('finds the sensors on the same device, and the config entry', () => {
    expect(found).toEqual({
      state: 'sensor.geschirrspuler_state',
      entry: 'entry1',
      program: 'sensor.geschirrspuler_program',
      remaining: 'sensor.geschirrspuler_time_remaining',
      progress: 'sensor.geschirrspuler_cycle_progress',
      lastStart: 'sensor.geschirrspuler_last_cycle_start',
    });
  });

  it('is only for WashData state sensors', () => {
    expect(plugEntities('sensor.plug_power', entities, devices)).toBeNull();
    expect(isPlugState(entities['sensor.other_state'])).toBe(true);
    expect(isPlugState(entities['sensor.geschirrspuler_program'])).toBe(false);
  });
});

describe('plugKind', () => {
  it('goes by the state sensor icon, and leaves pumps out', () => {
    expect(plugKind('mdi:dishwasher')).toBe('dishwasher');
    expect(plugKind('mdi:tumble-dryer')).toBe('dryer');
    expect(plugKind('mdi:washing-machine')).toBe('washer');
    expect(plugKind('mdi:water-pump')).toBeNull();
  });
});

describe('plugState', () => {
  const running = {
    state: { state: 'running', attributes: { icon: 'mdi:dishwasher', started_at: new Date(NOW - 84 * 60_000).toISOString() } },
    program: {
      state: 'Normal 55 °C',
      attributes: {
        reference_profile: {
          points: [
            [0, 20],
            [600, 1950],
            [9180, 21],
          ],
          duration_s: 9180,
        },
        phase_ranges: [
          { name: 'Wash', start: 1200, end: 4800 },
          { name: 'Pre-wash', start: 0, end: 1200 },
        ],
      },
    },
    remaining: { state: '69', attributes: {}, last_updated: new Date(NOW).toISOString() },
    progress: { state: '55', attributes: { projected_energy_kwh: 1.05 } },
  };

  it('reads a run under way', () => {
    const view = plugState(found, running, NOW);
    expect(view.kind).toBe('dishwasher');
    expect(view.status).toBe('running');
    expect(view.program).toBe('Normal 55 °C');
    expect(view.progress).toBe(55);
    expect(view.remaining).toBe(69);
    expect(view.at?.getTime()).toBe(NOW + 69 * 60_000);
    expect(view.info.elapsed).toBe(84);
    expect(view.info.learning).toBe(false);
    expect(view.info.projected).toBe(1.05);
    expect(view.info.reference?.seconds).toBe(9180);
    expect(view.info.phases.map(phase => phase.name)).toEqual(['Pre-wash', 'Wash']);
  });

  it('is learning while WashData has no program for it', () => {
    const view = plugState(found, { ...running, program: { state: 'detecting...', attributes: {} } }, NOW);
    expect(view.program).toBeNull();
    expect(view.info.learning).toBe(true);
    expect(view.info.reference).toBeNull();
  });

  it('takes a clean dishwasher for done, with its last run', () => {
    const view = plugState(
      found,
      {
        state: { state: 'clean', attributes: { icon: 'mdi:dishwasher' } },
        program: { state: 'Normal 55 °C', attributes: {} },
        remaining: { state: 'unknown', attributes: {} },
        lastStart: { state: '2026-12-25T09:00:00+00:00', attributes: {} },
      },
      NOW
    );
    expect(view.status).toBe('finished');
    expect(view.progress).toBe(100);
    expect(view.program).toBeNull();
    expect(view.remaining).toBeNull();
    expect(view.info.lastRun?.start.toISOString()).toBe('2026-12-25T09:00:00.000Z');
  });

  it('is off when idle, and unknown without its sensor', () => {
    expect(plugState(found, { state: { state: 'idle', attributes: {} } }, NOW).status).toBe('off');
    expect(plugState(found, {}, NOW).status).toBe('unknown');
    expect(plugState(found, { state: { state: 'user_paused', attributes: {} } }, NOW).status).toBe('paused');
  });
});

describe('powerScale', () => {
  it('keeps small loads visible beside heating', () => {
    expect(powerScale(2000, 2000)).toBe(1);
    expect(powerScale(50, 2000)).toBeGreaterThan(0.15);
    expect(powerScale(-5, 2000)).toBe(0);
  });
});
