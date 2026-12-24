import { describe, expect, it } from 'vitest';
import { controlledIds, roomLightArea, roomLightsIn } from './controlled';
import type { HassEntity } from '../ha/types';
import type { Registries } from './entities';

const state = (entity_id: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state: 'off', attributes }) as HassEntity;

// As in Graz: Better Lighting's "Wohnzimmer" has no area, its lamps do; one
// of them is a Zigbee group of three bulbs.
const states: Record<string, HassEntity> = {
  'light.wohnzimmer': state('light.wohnzimmer', {
    bl_room_id: 'r1',
    entity_id: ['light.lampe_wohnzimmer', 'light.tv_decke', 'light.tv_podest'],
  }),
  // As Zigbee2MQTT lists a group's bulbs.
  'light.lampe_wohnzimmer': state('light.lampe_wohnzimmer', { group_entities: ['light.lampe_1', 'light.lampe_2'] }),
  'light.lampe_1': state('light.lampe_1'),
  'light.lampe_2': state('light.lampe_2'),
  'light.tv_decke': state('light.tv_decke'),
  'light.tv_podest': state('light.tv_podest'),
  'light.tv_wall': state('light.tv_wall', { entity_id: ['light.tv_decke', 'light.tv_podest'] }),
  'light.stehlampe': state('light.stehlampe'),
  // A Zigbee2MQTT group, listing its bulbs as group_entities, that no
  // Better Lighting room steers.
  'light.esstisch': state('light.esstisch', { group_entities: ['light.esstisch_1', 'light.esstisch_2'] }),
  'light.esstisch_1': state('light.esstisch_1'),
  'light.esstisch_2': state('light.esstisch_2'),
  'cover.rolladen': state('cover.rolladen'),
  'cover.rolladen_managed': state('cover.rolladen_managed'),
  'button.acp_reset': state('button.acp_reset'),
  'select.wohnzimmer_scene': state('select.wohnzimmer_scene'),
};

const entry = (entity_id: string, platform: string, area_id: string | null = 'wohnzimmer') => ({ entity_id, platform, area_id });

const registries = {
  entities: {
    'light.wohnzimmer': entry('light.wohnzimmer', 'better_lighting', null),
    'light.lampe_wohnzimmer': entry('light.lampe_wohnzimmer', 'mqtt'),
    'light.lampe_1': entry('light.lampe_1', 'mqtt'),
    'light.lampe_2': entry('light.lampe_2', 'mqtt'),
    'light.tv_decke': entry('light.tv_decke', 'mqtt'),
    'light.tv_podest': entry('light.tv_podest', 'mqtt'),
    'light.tv_wall': entry('light.tv_wall', 'mqtt'),
    'light.stehlampe': entry('light.stehlampe', 'mqtt'),
    'light.esstisch': entry('light.esstisch', 'mqtt'),
    'light.esstisch_1': entry('light.esstisch_1', 'mqtt'),
    'light.esstisch_2': entry('light.esstisch_2', 'mqtt'),
    'cover.rolladen': entry('cover.rolladen', 'mqtt'),
    'cover.rolladen_managed': entry('cover.rolladen_managed', 'adaptive_cover_pro'),
    'button.acp_reset': entry('button.acp_reset', 'adaptive_cover_pro'),
    'select.wohnzimmer_scene': entry('select.wohnzimmer_scene', 'better_lighting', null),
  },
  devices: {},
  areas: {},
  floors: {},
} as unknown as Registries;

describe('controlled', () => {
  it('places a Better Lighting room without an area where its lamps are', () => {
    expect(roomLightArea('light.wohnzimmer', states, registries)).toBe('wohnzimmer');
    expect(roomLightsIn('wohnzimmer', states, registries)).toEqual(['light.wohnzimmer']);
    expect(roomLightsIn('kueche', states, registries)).toEqual([]);
  });

  it('leaves out lamps of a Better Lighting room, groups made only of them, and the integrations\u2019 own entities', () => {
    const hidden = controlledIds(states, registries);
    for (const id of [
      'light.wohnzimmer',
      'light.lampe_wohnzimmer',
      'light.lampe_1',
      'light.lampe_2',
      'light.tv_decke',
      'light.tv_podest',
      'light.tv_wall',
      'cover.rolladen_managed',
      'button.acp_reset',
      'select.wohnzimmer_scene',
    ])
      expect(hidden.has(id), id).toBe(true);
  });

  it('keeps a lamp no room steers and the cover Adaptive Cover Pro drives', () => {
    const hidden = controlledIds(states, registries);
    expect(hidden.has('light.stehlampe')).toBe(false);
    expect(hidden.has('cover.rolladen')).toBe(false);
  });

  it("shows a Zigbee group no room steers in its bulbs' place", () => {
    const hidden = controlledIds(states, registries);
    expect(hidden.has('light.esstisch')).toBe(false);
    expect(hidden.has('light.esstisch_1')).toBe(true);
    expect(hidden.has('light.esstisch_2')).toBe(true);
  });
});
