/**
 * What the house holds, found from Home Assistant's registries.
 *
 * Pure: every function takes the registries and states it needs, so the
 * rules about what shows where are tested without a browser.
 */
import { climateRank } from './deviceSettings';
import type { AreaEntry, DeviceEntry, EntityEntry, FloorEntry, HassEntity } from '../ha/types';

export type Group =
  'lights' | 'switches' | 'climate' | 'covers' | 'media' | 'security' | 'cameras' | 'scenes' | 'appliances' | 'other' | 'sensors';

/** The order of a room's groups, top to bottom. */
export const GROUPS: Group[] = [
  'lights',
  'climate',
  'covers',
  'media',
  'switches',
  'security',
  'appliances',
  'scenes',
  'cameras',
  'other',
  'sensors',
];

export interface Registries {
  entities: Record<string, EntityEntry>;
  devices: Record<string, DeviceEntry>;
  areas: Record<string, AreaEntry>;
  floors: Record<string, FloorEntry>;
}

export const domainOf = (entityId: string): string => entityId.slice(0, entityId.indexOf('.'));

const TOGGLE = new Set(['light', 'switch', 'fan', 'input_boolean', 'siren', 'humidifier', 'automation']);
const RUN = new Set(['scene', 'script', 'button', 'input_button']);

/** One tap switches it on or off. */
export const isToggleable = (entityId: string): boolean => TOGGLE.has(domainOf(entityId));

/** One tap runs it. */
export const isRunnable = (entityId: string): boolean => RUN.has(domainOf(entityId));

const OPENING_CLASSES = new Set(['door', 'window', 'garage_door', 'opening']);
const MOTION_CLASSES = new Set(['motion', 'occupancy', 'presence']);
const OPENABLE_COVERS = new Set(['garage', 'gate', 'door']);

export function groupOf(entity: HassEntity): Group | null {
  const domain = domainOf(entity.entity_id);
  const deviceClass = entity.attributes.device_class;
  switch (domain) {
    case 'light':
      return 'lights';
    case 'switch':
    case 'input_boolean':
    case 'fan':
      return 'switches';
    case 'climate':
    case 'humidifier':
    case 'water_heater':
      return 'climate';
    case 'cover':
      return deviceClass && OPENABLE_COVERS.has(deviceClass) ? 'security' : 'covers';
    case 'valve':
      return 'covers';
    case 'media_player':
      return 'media';
    case 'lock':
    case 'alarm_control_panel':
      return 'security';
    case 'camera':
      return 'cameras';
    case 'scene':
    case 'script':
      return 'scenes';
    case 'vacuum':
    case 'lawn_mower':
      return 'appliances';
    case 'button':
    case 'input_button':
    case 'number':
    case 'input_number':
    case 'select':
    case 'input_select':
    case 'siren':
      return 'other';
    case 'sensor':
    case 'binary_sensor':
      return 'sensors';
    default:
      // Automations, updates, people, the sun, weather, events, zones: each
      // has its own place (or none) and is not a room's device.
      return null;
  }
}

export const isOpening = (entity: HassEntity): boolean => {
  const domain = domainOf(entity.entity_id);
  const deviceClass = entity.attributes.device_class ?? '';
  if (domain === 'binary_sensor') return OPENING_CLASSES.has(deviceClass);
  if (domain === 'cover') return OPENABLE_COVERS.has(deviceClass);
  return false;
};

export const isOpen = (entity: HassEntity): boolean => {
  const domain = domainOf(entity.entity_id);
  if (domain === 'binary_sensor') return entity.state === 'on';
  if (domain === 'cover') return entity.state === 'open' || entity.state === 'opening' || entity.state === 'closing';
  return false;
};

export const isMotion = (entity: HassEntity): boolean =>
  domainOf(entity.entity_id) === 'binary_sensor' && MOTION_CLASSES.has(entity.attributes.device_class ?? '');

export const isUnavailable = (entity: HassEntity | undefined): boolean =>
  !entity || entity.state === 'unavailable' || entity.state === 'unknown';

/** Whether it is doing something -- what "Active now" lists and a tile lights up for. */
export function isActive(entity: HassEntity | undefined): boolean {
  if (!entity) return false;
  const domain = domainOf(entity.entity_id);
  const state = entity.state;
  switch (domain) {
    case 'light':
    case 'switch':
    case 'fan':
    case 'input_boolean':
    case 'siren':
    case 'humidifier':
    case 'automation':
      return state === 'on';
    case 'media_player':
      return state === 'playing' || state === 'buffering';
    case 'cover':
    case 'valve':
      return state === 'open' || state === 'opening' || state === 'closing';
    case 'climate': {
      const action = entity.attributes.hvac_action as string | undefined;
      if (action) return action !== 'idle' && action !== 'off';
      return state !== 'off' && !isUnavailable(entity);
    }
    case 'water_heater':
      return state !== 'off' && !isUnavailable(entity);
    case 'vacuum':
    case 'lawn_mower':
      return state === 'cleaning' || state === 'mowing' || state === 'returning';
    case 'lock':
      return state === 'unlocked' || state === 'open' || state === 'opening' || state === 'unlocking';
    case 'binary_sensor':
      return state === 'on';
    case 'alarm_control_panel':
      return state !== 'disarmed' && !isUnavailable(entity);
    default:
      return false;
  }
}

/** Shown by the dashboard at all: Home Assistant's hidden ones and the device's settings and diagnostics are not. */
export function isListed(
  entityId: string,
  registries: Registries,
  states: Record<string, HassEntity>,
  hidden: ReadonlySet<string>
): boolean {
  if (!states[entityId] || hidden.has(entityId)) return false;
  const entry = registries.entities[entityId];
  if (!entry) return true;
  return !entry.hidden && !entry.entity_category;
}

/**
 * For batteries: listed even as a device's diagnostic -- which is where
 * nearly every integration puts its battery -- but not if hidden.
 */
export function isListedDiagnostic(
  entityId: string,
  registries: Registries,
  states: Record<string, HassEntity>,
  hidden: ReadonlySet<string>
): boolean {
  if (!states[entityId] || hidden.has(entityId)) return false;
  return !registries.entities[entityId]?.hidden;
}

export function areaIdOf(entityId: string, registries: Registries): string | null {
  const entry = registries.entities[entityId];
  if (!entry) return null;
  if (entry.area_id) return entry.area_id;
  if (entry.device_id) return registries.devices[entry.device_id]?.area_id ?? null;
  return null;
}

export function deviceIdOf(entityId: string, registries: Registries): string | null {
  return registries.entities[entityId]?.device_id ?? null;
}

/**
 * A name for a tile inside a room: "Ceiling light", not "Living room
 * ceiling light". The room is already said by where it is.
 */
export function shortName(entity: HassEntity | undefined, entityId: string, strip: string[] = []): string {
  const full = (entity?.attributes.friendly_name as string | undefined) || entityId.split('.')[1].replace(/_/g, ' ');
  for (const prefix of strip) {
    if (!prefix) continue;
    if (full.length > prefix.length + 1 && full.toLowerCase().startsWith(prefix.toLowerCase() + ' ')) {
      const rest = full.slice(prefix.length + 1).trim();
      return rest.charAt(0).toLocaleUpperCase() + rest.slice(1);
    }
  }
  return full;
}

/** The names a tile's name may start with: its area's and its device's. */
export function namePrefixes(entityId: string, registries: Registries): string[] {
  const areaId = areaIdOf(entityId, registries);
  const deviceId = deviceIdOf(entityId, registries);
  const device = deviceId ? registries.devices[deviceId] : undefined;
  return [areaId ? registries.areas[areaId]?.name : '', device?.name_by_user || device?.name || ''].filter(Boolean) as string[];
}

export interface FloorGroup {
  floor: FloorEntry | null;
  areas: AreaEntry[];
}

/**
 * The rooms in the user's order. Areas they ordered come first in their
 * order; the rest by floor (top floor first, as a house is read top down
 * in Home Assistant's own area page) and then by name.
 */
export function orderedAreas(registries: Registries, order: string[], hidden: ReadonlySet<string>, includeHidden = false): AreaEntry[] {
  const areas = Object.values(registries.areas);
  const level = (area: AreaEntry) => (area.floor_id ? (registries.floors[area.floor_id]?.level ?? 0) : -1000);
  const natural = [...areas].sort((a, b) => level(b) - level(a) || a.name.localeCompare(b.name));
  const position = new Map(order.map((id, index) => [id, index]));
  const sorted = [...natural].sort((a, b) => {
    const pa = position.get(a.area_id);
    const pb = position.get(b.area_id);
    if (pa !== undefined && pb !== undefined) return pa - pb;
    if (pa !== undefined) return -1;
    if (pb !== undefined) return 1;
    return natural.indexOf(a) - natural.indexOf(b);
  });
  return includeHidden ? sorted : sorted.filter(area => !hidden.has(area.area_id));
}

/** Rooms grouped under their floors -- only when the user kept the natural order, which groups them. */
export function groupByFloor(areas: AreaEntry[], registries: Registries): FloorGroup[] {
  const groups: FloorGroup[] = [];
  for (const area of areas) {
    const floor = area.floor_id ? (registries.floors[area.floor_id] ?? null) : null;
    const last = groups[groups.length - 1];
    if (last && last.floor?.floor_id === floor?.floor_id) last.areas.push(area);
    else groups.push({ floor, areas: [area] });
  }
  return groups;
}

/** Every listed entity of one area, by group, in a stable order. */
export function areaEntities(
  areaId: string | null,
  registries: Registries,
  states: Record<string, HassEntity>,
  hidden: ReadonlySet<string>,
  /** The area's own entities, when the caller has them indexed. */
  candidates?: string[]
): Map<Group, string[]> {
  const groups = new Map<Group, string[]>();
  for (const entityId of candidates ?? Object.keys(states)) {
    if (!states[entityId]) continue;
    if (areaIdOf(entityId, registries) !== areaId) continue;
    if (!isListed(entityId, registries, states, hidden)) continue;
    // Without a room, only what a registry knows: a phone's sensors and
    // the like have no place on a house's dashboard.
    if (areaId === null && !registries.entities[entityId]) continue;
    const group = groupOf(states[entityId]);
    if (!group) continue;
    if (group === 'sensors' && !isRoomReading(states[entityId])) continue;
    const list = groups.get(group) ?? [];
    list.push(entityId);
    groups.set(group, list);
  }
  for (const list of groups.values()) list.sort();
  return groups;
}

const READING_CLASSES = new Set([
  'temperature',
  'humidity',
  'carbon_dioxide',
  'pm25',
  'pm10',
  'volatile_organic_compounds',
  'illuminance',
  'power',
  'energy',
  'pressure',
  'moisture',
  'door',
  'window',
  'garage_door',
  'opening',
  'motion',
  'occupancy',
  'presence',
  'smoke',
  'gas',
  'carbon_monoxide',
  'problem',
  'safety',
]);

/** A sensor worth a line in a room: a measurement of the room, not of a device's insides. */
export function isRoomReading(entity: HassEntity): boolean {
  const deviceClass = entity.attributes.device_class;
  if (deviceClass) return READING_CLASSES.has(deviceClass);
  return domainOf(entity.entity_id) === 'sensor' && typeof entity.attributes.unit_of_measurement === 'string';
}

/** The room's temperature: the one its area names, else its first temperature sensor. */
const UNAVAILABLE_STATES = new Set(['unavailable', 'unknown']);

export function areaSensor(
  area: AreaEntry,
  deviceClass: 'temperature' | 'humidity',
  registries: Registries,
  states: Record<string, HassEntity>,
  /** The area's own entities, when the caller has them indexed; else every entity is looked at. */
  candidates?: string[]
): string | null {
  // The one picked in Home Assistant's area settings, where there is one.
  const own = deviceClass === 'temperature' ? area.temperature_entity_id : area.humidity_entity_id;
  if (own && states[own]) return own;
  // Else the fittest: a thermometer before a presence detector that also
  // measures, before a thermostat's valve; by name among equals.
  let best: string | null = null;
  let bestRank = Infinity;
  for (const entityId of [...(candidates ?? Object.keys(states))].sort()) {
    if (!entityId.startsWith('sensor.')) continue;
    const entity = states[entityId];
    if (!entity || entity.attributes.device_class !== deviceClass) continue;
    if (UNAVAILABLE_STATES.has(entity.state)) continue;
    if (areaIdOf(entityId, registries) !== area.area_id) continue;
    if (!isListed(entityId, registries, states, new Set())) continue;
    const rank = climateRank(entityId, registries, states);
    if (rank < bestRank) {
      best = entityId;
      bestRank = rank;
    }
  }
  return best;
}

/** Every listed entity anywhere for which `test` holds, sorted by name. */
export function findEntities(
  registries: Registries,
  states: Record<string, HassEntity>,
  hidden: ReadonlySet<string>,
  test: (entity: HassEntity) => boolean,
  listed: typeof isListed = isListed
): string[] {
  const found: string[] = [];
  for (const entityId of Object.keys(states)) {
    const entity = states[entityId];
    if (!test(entity)) continue;
    if (!listed(entityId, registries, states, hidden)) continue;
    found.push(entityId);
  }
  const name = (id: string) => (states[id].attributes.friendly_name as string | undefined) ?? id;
  return found.sort((a, b) => name(a).localeCompare(name(b)));
}

export interface Doorbell {
  /** The device the doorbell is; its id, or the camera's for one found by camera alone. */
  key: string;
  name: string;
  event: string | null;
  cameras: string[];
  doors: string[];
}

/**
 * The doorbells: devices with a doorbell event, or with a camera and a door
 * opener (a lock, or a button), or from Fermax Blue. Each with the cameras
 * and openers on the same device. A layout that names its own cameras and
 * doors gets one doorbell of those instead.
 */
export function findDoorbells(registries: Registries, states: Record<string, HassEntity>, cameras: string[], doors: string[]): Doorbell[] {
  if (cameras.length || doors.length) {
    return [{ key: 'custom', name: '', event: null, cameras: cameras.filter(id => states[id]), doors: doors.filter(id => states[id]) }];
  }
  const byDevice = new Map<string, { event: string | null; cameras: string[]; doors: string[]; fermax: boolean }>();
  for (const entry of Object.values(registries.entities)) {
    if (!entry.device_id || !states[entry.entity_id] || entry.hidden) continue;
    const domain = domainOf(entry.entity_id);
    const entity = states[entry.entity_id];
    const item = byDevice.get(entry.device_id) ?? { event: null, cameras: [], doors: [], fermax: false };
    if (entry.platform === 'fermax_blue') item.fermax = true;
    if (domain === 'event' && entity.attributes.device_class === 'doorbell') item.event = entry.entity_id;
    else if (domain === 'camera' && !entry.entity_category) item.cameras.push(entry.entity_id);
    else if ((domain === 'lock' || domain === 'button') && !entry.entity_category) item.doors.push(entry.entity_id);
    byDevice.set(entry.device_id, item);
  }
  const found: Doorbell[] = [];
  for (const [deviceId, item] of byDevice) {
    const doorbell = item.event !== null || item.fermax || (item.cameras.length > 0 && item.doors.some(id => id.startsWith('lock.')));
    if (!doorbell) continue;
    const device = registries.devices[deviceId];
    // A Fermax door opener is a lock or a button; its other buttons (F1,
    // the concierge) are not doors, so a doorbell without a lock keeps
    // only buttons that say they open something.
    const doors = item.doors.some(id => id.startsWith('lock.'))
      ? item.doors.filter(id => id.startsWith('lock.'))
      : item.doors.filter(id => /door|open|tür|öffn/i.test(id + ' ' + (states[id].attributes.friendly_name ?? '')));
    found.push({
      key: deviceId,
      name: device?.name_by_user || device?.name || '',
      event: item.event,
      cameras: item.cameras.sort(),
      doors: doors.sort(),
    });
  }
  return found.sort((a, b) => a.name.localeCompare(b.name));
}

/** A battery's charge in percent, or null for one that does not report it (a binary low-battery sensor is 0 or 100). */
export function batteryLevel(entity: HassEntity): number | null {
  if (entity.attributes.device_class !== 'battery') return null;
  if (domainOf(entity.entity_id) === 'binary_sensor') return entity.state === 'on' ? 0 : entity.state === 'off' ? 100 : null;
  if (entity.attributes.unit_of_measurement !== '%') return null;
  const value = Number(entity.state);
  return Number.isFinite(value) ? value : null;
}

/**
 * System Monitor's processor, memory and disk readings, found by their
 * translation keys -- entity ids differ per language and per install.
 */
export function systemStats(registries: Registries, states: Record<string, HassEntity>): string[] {
  const wanted = ['processor_use', 'memory_use_percent', 'disk_use_percent', 'processor_temperature', 'load_15m'];
  const found: { id: string; rank: number }[] = [];
  for (const entry of Object.values(registries.entities)) {
    if (entry.platform !== 'systemmonitor' || !states[entry.entity_id]) continue;
    const rank = wanted.indexOf(entry.translation_key ?? '');
    if (rank >= 0) found.push({ id: entry.entity_id, rank });
  }
  return found.sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id)).map(item => item.id);
}

/** Whether a weather entity looks after dark, from the sun. */
export const isNight = (states: Record<string, HassEntity>): boolean => states['sun.sun']?.state === 'below_horizon';
