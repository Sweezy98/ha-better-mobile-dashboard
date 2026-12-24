/**
 * A device's settings, told apart from what it is for. Zigbee2MQTT and
 * others give a presence detector a dozen numbers, selects and switches --
 * reporting intervals, sampling modes, an LED at night -- and leave them
 * without Home Assistant's "config" category, so a room would show each as
 * a tile beside the one reading that matters.
 *
 * The rules, on a device that has a real function (a light, a cover, a
 * reading with a device class, ...):
 * - its numbers, selects, texts, buttons and updates are its settings;
 * - on a sensor device -- one that senses (motion, presence, a contact) and
 *   has nothing to switch of its own -- its switches are settings too, while
 *   a plug's switch, which is what the plug is for, stays;
 * - a reading without a device class beside readings that have one is the
 *   device talking about itself: a count of power cuts;
 * - a device that switches something meters itself: its power and energy
 *   belong on the energy page, not with the room -- a meter of its own keeps
 *   them, that is what it is for;
 * - a sensor device's readings are the room's only where they say something
 *   about the room: its temperature, its light, its air -- not how far off
 *   the person it saw stands;
 * - and a remote's or a switch's last press ("action") is no state at all.
 *
 * Pure: it takes the registries and states it reads.
 */
import type { HassEntity } from '../ha/types';
import type { Registries } from './entities';

const SETTING_DOMAINS = new Set(['number', 'select', 'text', 'button', 'update', 'time', 'datetime', 'date']);

/** What a device can be for: one of these, in the entity's own domain. */
const ACTUATORS = new Set([
  'light',
  'cover',
  'climate',
  'fan',
  'lock',
  'media_player',
  'vacuum',
  'valve',
  'humidifier',
  'water_heater',
  'lawn_mower',
  'alarm_control_panel',
  'camera',
  'siren',
]);

/** How much a device draws: its own, where it switches something. */
const METERING = new Set(['power', 'energy', 'current', 'voltage', 'power_factor', 'frequency', 'apparent_power', 'reactive_power']);

/** What a sensor device says about the room it is in. */
const ROOM_READINGS = new Set([
  'temperature',
  'humidity',
  'illuminance',
  'pressure',
  'atmospheric_pressure',
  'carbon_dioxide',
  'carbon_monoxide',
  'volatile_organic_compounds',
  'volatile_organic_compounds_parts',
  'nitrogen_dioxide',
  'pm1',
  'pm25',
  'pm10',
  'aqi',
  'moisture',
  'sound_pressure',
  'gas',
  'ozone',
  'radon',
]);

const DETECTION = new Set(['motion', 'occupancy', 'presence', 'moving']);
const CLIMATE = new Set(['temperature', 'humidity', 'pressure', 'atmospheric_pressure', 'battery']);

/** Zigbee2MQTT's last press of a button: "action", "action_transition_time" and the like. */
const ACTION = /_action($|_)/;

const domainOf = (id: string) => id.slice(0, id.indexOf('.'));

interface DeviceKind {
  /** It does something, or reads something with a device class. */
  functional: boolean;
  /** It senses and has nothing to switch: its switches are settings. */
  sensorOnly: boolean;
  /** It has readings with a device class. */
  classified: boolean;
  /** It switches something -- a light, a cover, a plug's relay. */
  switches: boolean;
  /** It sees someone: motion, presence, occupancy. */
  detects: boolean;
  /** Its readings are the climate's only: temperature, humidity, pressure. */
  climateOnly: boolean;
}

let cache: { entities: unknown; states: unknown; kinds: Map<string, DeviceKind> } | null = null;

function deviceKinds(registries: Registries, states: Record<string, HassEntity>): Map<string, DeviceKind> {
  if (cache && cache.entities === registries.entities && cache.states === states) return cache.kinds;
  const byDevice = new Map<string, string[]>();
  for (const [id, entry] of Object.entries(registries.entities)) {
    if (!entry.device_id || entry.entity_category || !states[id]) continue;
    byDevice.set(entry.device_id, [...(byDevice.get(entry.device_id) ?? []), id]);
  }
  const kinds = new Map<string, DeviceKind>();
  for (const [device, ids] of byDevice) {
    const classed = (id: string) => Boolean(states[id]?.attributes.device_class);
    const actuator = ids.some(id => ACTUATORS.has(domainOf(id)));
    const senses = ids.some(id => domainOf(id) === 'binary_sensor' && classed(id));
    const reads = ids.some(id => domainOf(id) === 'sensor' && classed(id));
    kinds.set(device, {
      functional: actuator || senses || reads,
      sensorOnly: senses && !actuator,
      classified: reads || senses,
      // A sensor device's switches are its settings (an LED at night), not something it switches.
      switches: actuator || (!senses && ids.some(id => domainOf(id) === 'switch')),
      detects: ids.some(id => domainOf(id) === 'binary_sensor' && DETECTION.has(states[id]?.attributes.device_class as string)),
      climateOnly: ids
        .filter(id => domainOf(id) === 'sensor' && classed(id))
        .every(id => CLIMATE.has(states[id]?.attributes.device_class as string)),
    });
  }
  cache = { entities: registries.entities, states, kinds };
  return kinds;
}

/** Whether the entity is one of its device's settings, or its device's chatter, rather than what the device is for. */
export function isDeviceSetting(entityId: string, registries: Registries, states: Record<string, HassEntity>): boolean {
  const domain = domainOf(entityId);
  if (domain === 'sensor' && ACTION.test(entityId)) return true;
  const device = registries.entities[entityId]?.device_id;
  if (!device) return false;
  const kind = deviceKinds(registries, states).get(device);
  if (!kind?.functional) return false;
  if (SETTING_DOMAINS.has(domain)) return true;
  if (domain === 'switch') return kind.sensorOnly;
  if (domain !== 'sensor') return false;
  const deviceClass = states[entityId]?.attributes.device_class as string | undefined;
  if (!deviceClass) return kind.classified;
  if (METERING.has(deviceClass)) return kind.switches;
  if (kind.sensorOnly) return !ROOM_READINGS.has(deviceClass);
  return false;
}

/**
 * How fit a temperature or humidity reading is to stand for its room,
 * best first: 0 a sensor that is there for the climate (a Shelly H&T, an
 * Aqara thermometer), 1 another sensor device (an air monitor), 2 a
 * presence or motion detector that measures on the side, 3 a device that
 * switches something -- a thermostat's valve at the radiator, a lamp.
 */
export function climateRank(entityId: string, registries: Registries, states: Record<string, HassEntity>): number {
  const device = registries.entities[entityId]?.device_id;
  if (!device) return 1;
  const kind = deviceKinds(registries, states).get(device);
  if (!kind) return 1;
  if (kind.switches) return 3;
  if (kind.detects) return 2;
  return kind.climateOnly ? 0 : 1;
}
