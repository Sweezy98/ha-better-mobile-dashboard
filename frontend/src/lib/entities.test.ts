import { describe, expect, it } from 'vitest';
import type { HassEntity } from '../ha/types';
import {
  areaEntities,
  areaIdOf,
  batteryLevel,
  findDoorbells,
  groupByFloor,
  groupOf,
  isActive,
  isListed,
  isListedDiagnostic,
  orderedAreas,
  shortName,
  systemStats,
  type Registries,
} from './entities';

const entity = (entity_id: string, state: string, attributes: HassEntity['attributes'] = {}): HassEntity => ({
  entity_id,
  state,
  attributes,
  last_changed: '',
  last_updated: '',
});

const registries = (): Registries => ({
  floors: {
    up: { floor_id: 'up', name: 'Upstairs', level: 1, icon: null },
    down: { floor_id: 'down', name: 'Ground', level: 0, icon: null },
  },
  areas: {
    kitchen: { area_id: 'kitchen', name: 'Kitchen', icon: null, floor_id: 'down', picture: null },
    bedroom: { area_id: 'bedroom', name: 'Bedroom', icon: null, floor_id: 'up', picture: null },
    attic: { area_id: 'attic', name: 'Attic', icon: null, floor_id: null, picture: null },
  },
  devices: { dev: { id: 'dev', area_id: 'kitchen', name: 'Kitchen hub', name_by_user: null } },
  entities: {
    'light.kitchen': { entity_id: 'light.kitchen', device_id: 'dev' },
    'light.bed': { entity_id: 'light.bed', area_id: 'bedroom', device_id: 'dev' },
    'sensor.kitchen_temperature': { entity_id: 'sensor.kitchen_temperature', device_id: 'dev' },
    'sensor.kitchen_rssi': { entity_id: 'sensor.kitchen_rssi', device_id: 'dev', entity_category: 'diagnostic' },
    'switch.hidden': { entity_id: 'switch.hidden', device_id: 'dev', hidden: true },
  },
});

describe('where an entity is', () => {
  it('takes its own area over its device’s', () => {
    expect(areaIdOf('light.bed', registries())).toBe('bedroom');
    expect(areaIdOf('light.kitchen', registries())).toBe('kitchen');
    expect(areaIdOf('light.unknown', registries())).toBeNull();
  });
});

describe('what is listed', () => {
  const states = {
    'light.kitchen': entity('light.kitchen', 'on'),
    'sensor.kitchen_rssi': entity('sensor.kitchen_rssi', '-60'),
    'switch.hidden': entity('switch.hidden', 'off'),
  };
  it('leaves out Home Assistant’s hidden, a device’s diagnostics and the user’s hidden', () => {
    expect(isListed('light.kitchen', registries(), states, new Set())).toBe(true);
    expect(isListed('light.kitchen', registries(), states, new Set(['light.kitchen']))).toBe(false);
    expect(isListed('sensor.kitchen_rssi', registries(), states, new Set())).toBe(false);
    expect(isListed('switch.hidden', registries(), states, new Set())).toBe(false);
  });
  it('lists a battery even though it is a diagnostic', () => {
    expect(isListedDiagnostic('sensor.kitchen_rssi', registries(), states, new Set())).toBe(true);
    expect(isListedDiagnostic('switch.hidden', registries(), states, new Set())).toBe(false);
  });
});

describe('groups', () => {
  it('puts each domain where a room shows it', () => {
    expect(groupOf(entity('light.a', 'on'))).toBe('lights');
    expect(groupOf(entity('cover.garage', 'closed', { device_class: 'garage' }))).toBe('security');
    expect(groupOf(entity('cover.blind', 'open', { device_class: 'blind' }))).toBe('covers');
    expect(groupOf(entity('automation.a', 'on'))).toBeNull();
    expect(groupOf(entity('update.a', 'on'))).toBeNull();
  });

  it('gives a room its devices by group, without diagnostics', () => {
    const states = {
      'light.kitchen': entity('light.kitchen', 'on'),
      'sensor.kitchen_temperature': entity('sensor.kitchen_temperature', '21', { device_class: 'temperature', unit_of_measurement: '°C' }),
      'sensor.kitchen_rssi': entity('sensor.kitchen_rssi', '-60', { unit_of_measurement: 'dBm' }),
    };
    const groups = areaEntities('kitchen', registries(), states, new Set());
    expect(groups.get('lights')).toEqual(['light.kitchen']);
    expect(groups.get('sensors')).toEqual(['sensor.kitchen_temperature']);
  });
});

describe('active', () => {
  it('reads each domain’s own idea of on', () => {
    expect(isActive(entity('light.a', 'on'))).toBe(true);
    expect(isActive(entity('media_player.a', 'paused'))).toBe(false);
    expect(isActive(entity('climate.a', 'heat', { hvac_action: 'idle' }))).toBe(false);
    expect(isActive(entity('climate.a', 'heat', { hvac_action: 'heating' }))).toBe(true);
    expect(isActive(entity('lock.a', 'unlocked'))).toBe(true);
    expect(isActive(undefined)).toBe(false);
  });
});

describe('names', () => {
  it('drops the room from the front of a name, and only a whole word of it', () => {
    expect(shortName(entity('light.a', 'on', { friendly_name: 'Kitchen ceiling light' }), 'light.a', ['Kitchen'])).toBe('Ceiling light');
    expect(shortName(entity('light.a', 'on', { friendly_name: 'Kitchenette lamp' }), 'light.a', ['Kitchen'])).toBe('Kitchenette lamp');
    expect(shortName(entity('light.a', 'on', { friendly_name: 'Kitchen' }), 'light.a', ['Kitchen'])).toBe('Kitchen');
  });
});

describe('rooms', () => {
  it('orders top floor first, then by name, areas without a floor last', () => {
    expect(orderedAreas(registries(), [], new Set()).map(a => a.area_id)).toEqual(['bedroom', 'kitchen', 'attic']);
  });
  it('puts the user’s order first and the rest after, leaving out hidden ones', () => {
    expect(orderedAreas(registries(), ['kitchen'], new Set(['attic'])).map(a => a.area_id)).toEqual(['kitchen', 'bedroom']);
    expect(orderedAreas(registries(), ['kitchen'], new Set(['attic']), true).map(a => a.area_id)).toEqual(['kitchen', 'bedroom', 'attic']);
  });
  it('groups consecutive rooms under their floor', () => {
    const r = registries();
    const groups = groupByFloor(orderedAreas(r, [], new Set()), r);
    expect(groups.map(g => g.floor?.floor_id ?? null)).toEqual(['up', 'down', null]);
  });
});

describe('doorbells', () => {
  const r: Registries = {
    floors: {},
    areas: {},
    devices: { bell: { id: 'bell', area_id: null, name: 'Front door', name_by_user: null } },
    entities: {
      'event.ring': { entity_id: 'event.ring', device_id: 'bell' },
      'camera.door': { entity_id: 'camera.door', device_id: 'bell' },
      'lock.door': { entity_id: 'lock.door', device_id: 'bell' },
      'camera.garden': { entity_id: 'camera.garden' },
    },
  };
  const states = {
    'event.ring': entity('event.ring', '2026-12-17T10:00:00Z', { device_class: 'doorbell' }),
    'camera.door': entity('camera.door', 'idle'),
    'lock.door': entity('lock.door', 'locked'),
    'camera.garden': entity('camera.garden', 'idle'),
  };
  it('finds a doorbell with its camera and its opener', () => {
    expect(findDoorbells(r, states, [], [])).toEqual([
      { key: 'bell', name: 'Front door', event: 'event.ring', cameras: ['camera.door'], doors: ['lock.door'] },
    ]);
  });
  it('uses the user’s own cameras and doors instead, when there are any', () => {
    expect(findDoorbells(r, states, ['camera.garden'], [])[0].cameras).toEqual(['camera.garden']);
  });
});

describe('batteries and system', () => {
  it('reads a percentage, and a low-battery binary sensor as empty or full', () => {
    expect(batteryLevel(entity('sensor.b', '15', { device_class: 'battery', unit_of_measurement: '%' }))).toBe(15);
    expect(batteryLevel(entity('binary_sensor.b', 'on', { device_class: 'battery' }))).toBe(0);
    expect(batteryLevel(entity('sensor.v', '3.1', { device_class: 'battery', unit_of_measurement: 'V' }))).toBeNull();
  });
  it('finds System Monitor’s readings by translation key, in a fixed order', () => {
    const r: Registries = {
      floors: {},
      areas: {},
      devices: {},
      entities: {
        'sensor.disk': { entity_id: 'sensor.disk', platform: 'systemmonitor', translation_key: 'disk_use_percent' },
        'sensor.cpu': { entity_id: 'sensor.cpu', platform: 'systemmonitor', translation_key: 'processor_use' },
        'sensor.other': { entity_id: 'sensor.other', platform: 'systemmonitor', translation_key: 'network_in' },
      },
    };
    const states = {
      'sensor.disk': entity('sensor.disk', '1'),
      'sensor.cpu': entity('sensor.cpu', '1'),
      'sensor.other': entity('sensor.other', '1'),
    };
    expect(systemStats(r, states)).toEqual(['sensor.cpu', 'sensor.disk']);
  });
});
