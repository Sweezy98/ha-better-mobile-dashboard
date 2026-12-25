/**
 * Better Wall Dashboard's settings, carried over into this dashboard's
 * config: what the two have in common -- the status icons, the openings,
 * the weather and the sensors outside, the way to work, the system's
 * readings, the home cinema, the appliances, Better Lighting's rooms and
 * Music Assistant.
 *
 * Pure, and lenient: the wall dashboard's document as its `document`
 * command answers, read field by field; whatever is missing is left as it
 * is here. Nothing is taken away: lists gain what they lack.
 */
import type { Cinema, Config, StatusBadge } from '../layout/types';

type Raw = Record<string, unknown>;

const dict = (value: unknown): Raw => (value && typeof value === 'object' && !Array.isArray(value) ? (value as Raw) : {});
const list = (value: unknown): Raw[] => (Array.isArray(value) ? value.map(dict) : []);
const text = (value: unknown): string => (typeof value === 'string' ? value : '');
const isEntity = (value: string) => /^[a-z0-9_]+\.[a-z0-9_]+$/.test(value);
const union = (into: string[], add: string[]) => [...new Set([...into, ...add.filter(isEntity)])];

const APPLIANCES = new Set(['dishwasher', 'washer', 'dryer']);

/** The wall dashboards an admin can import from: their ids and names. */
export function wallDashboards(document: unknown): { id: string; name: string }[] {
  return Object.entries(dict(dict(document).dashboards)).map(([id, dashboard]) => ({ id, name: text(dict(dashboard).name) || id }));
}

export interface ImportSummary {
  config: Config;
  /** What came over, by the editor's screen names, for a line saying so. */
  found: string[];
}

export function importWall(config: Config, document: unknown, dashboardId?: string): ImportSummary {
  const dashboards = dict(dict(document).dashboards);
  const wall = dict(dashboards[dashboardId ?? ''] ?? dashboards.default ?? Object.values(dashboards)[0]);
  const sidebar = dict(wall.sidebar);
  const found = new Set<string>();
  const next: Config = structuredClone(config);

  // Status icons: each while its mode is on.
  const status: StatusBadge[] = list(dict(sidebar.status).icons)
    .map(item => ({ entity: text(item.entity), name: text(item.name), icon: text(item.icon), when: 'on' as const, days: 2, color: '' }))
    .filter(item => isEntity(item.entity));
  for (const badge of status) {
    if (!next.home.status.some(known => known.entity === badge.entity)) {
      next.home.status.push(badge);
      found.add('home');
    }
  }

  const openings = (Array.isArray(sidebar.openings) ? sidebar.openings : []).map(text);
  if (openings.length) {
    next.openings = union(next.openings, openings);
    found.add('openings');
  }

  const weather = dict(sidebar.weather);
  const climate = dict(sidebar.climate);
  if (isEntity(text(weather.entity)) && !next.home.weather) {
    next.home.weather = text(weather.entity);
    found.add('home');
  }
  const outside = [text(weather.temperature), text(climate.temperature), text(climate.humidity)].filter(isEntity);
  if (outside.length) {
    next.home.outside = union(next.home.outside, outside).slice(0, 6);
    found.add('home');
  }

  const travel = dict(sidebar.travel);
  if (isEntity(text(travel.entity)) && !next.home.travel.entity) {
    next.home.travel = {
      entity: text(travel.entity),
      name: text(travel.name),
      map_url: text(travel.map_url),
      maps_api_key: text(travel.maps_api_key),
      work_zone: text(travel.work_zone),
      work_address: text(travel.work_address),
    };
    found.add('home');
  }

  const quickItems = list(sidebar.quick_actions);
  const quick = quickItems.map(item => text(item.entity));
  if (quick.some(isEntity)) {
    next.home.quick_actions = union(next.home.quick_actions, quick).slice(0, 12);
    // The wall names its buttons; a name already given here stays.
    const names = { ...next.home.quick_action_names };
    for (const item of quickItems) {
      const entity = text(item.entity);
      if (next.home.quick_actions.includes(entity) && text(item.name) && !names[entity]) names[entity] = text(item.name).slice(0, 40);
    }
    next.home.quick_action_names = names;
    found.add('home');
  }

  const stats = list(sidebar.system).map(item => text(item.entity));
  if (stats.some(isEntity)) {
    next.system.stats = union(next.system.stats, stats);
    found.add('system');
  }
  const zigbee = list(sidebar.system_buttons)
    .map(item => text(item.entity))
    .filter(id => id.endsWith('permit_join'));
  if (zigbee.length) {
    next.system.zigbee = union(next.system.zigbee, zigbee);
    found.add('system');
  }

  const batteries = dict(sidebar.batteries);
  if (typeof batteries.threshold === 'number') next.battery_threshold = Math.max(5, Math.min(90, Math.round(batteries.threshold)));
  if (Array.isArray(batteries.hidden)) next.hidden_entities = union(next.hidden_entities, batteries.hidden.map(text));

  // The pages' tiles: the home cinema, Better Lighting's rooms, the appliances.
  for (const page of list(wall.pages)) {
    for (const section of list(page.sections)) {
      for (const tile of list(section.tiles)) {
        const type = text(tile.type);
        const entity = text(tile.entity);
        if (!isEntity(entity)) continue;
        const options = dict(tile.options);
        if (type === 'media' && !next.media.cinemas.some(cinema => cinema.entity === entity)) {
          const cinema: Cinema = { entity, name: text(section.name), options };
          next.media.cinemas.push(cinema);
          found.add('media');
        } else if (type === 'better_lighting' && entity.startsWith('light.')) {
          next.rooms.lighting[entity] = {
            hidden_scenes: (Array.isArray(options.hidden_scenes) ? options.hidden_scenes : []).map(text).filter(Boolean),
            button: isEntity(text(options.button_entity)) ? text(options.button_entity) : '',
          };
          found.add('rooms');
        } else if (APPLIANCES.has(type)) {
          next.appliances = union(next.appliances, [entity]);
          found.add('appliances');
        }
      }
    }
  }

  // The bar's buttons: Music Assistant's player. (The intercom is found by
  // itself, doors and all; naming its camera here would lose its doors.)
  for (const button of list(wall.buttons)) {
    const entity = text(button.entity);
    if (!isEntity(entity)) continue;
    if (button.opens === 'music_assistant' && !next.media.music_assistant) {
      next.media.music_assistant = entity;
      found.add('media');
    }
  }

  return { config: next, found: [...found] };
}
