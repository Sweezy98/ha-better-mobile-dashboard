import type { HassEntity } from '../ha/types';
import { domainOf } from './entities';

/**
 * An icon for an entity when Home Assistant's own `ha-state-icon` is not
 * there to choose one -- the dev server, a mock -- and for places that name
 * a domain rather than an entity.
 */
const BY_DOMAIN: Record<string, string> = {
  light: 'mdi:lightbulb',
  switch: 'mdi:toggle-switch-variant',
  fan: 'mdi:fan',
  input_boolean: 'mdi:toggle-switch-variant',
  climate: 'mdi:thermostat',
  humidifier: 'mdi:air-humidifier',
  water_heater: 'mdi:water-boiler',
  cover: 'mdi:window-shutter',
  valve: 'mdi:valve',
  media_player: 'mdi:speaker',
  lock: 'mdi:lock',
  alarm_control_panel: 'mdi:shield-home',
  camera: 'mdi:cctv',
  scene: 'mdi:palette',
  script: 'mdi:script-text-play',
  button: 'mdi:gesture-tap-button',
  input_button: 'mdi:gesture-tap-button',
  vacuum: 'mdi:robot-vacuum',
  lawn_mower: 'mdi:robot-mower',
  sensor: 'mdi:eye',
  binary_sensor: 'mdi:checkbox-blank-circle-outline',
  person: 'mdi:account',
  weather: 'mdi:weather-partly-cloudy',
  update: 'mdi:package-up',
  siren: 'mdi:alarm-light',
  number: 'mdi:ray-vertex',
  select: 'mdi:format-list-bulleted',
  input_select: 'mdi:format-list-bulleted',
  input_number: 'mdi:ray-vertex',
  event: 'mdi:bell-ring',
};

const BY_CLASS: Record<string, [string, string?]> = {
  temperature: ['mdi:thermometer'],
  humidity: ['mdi:water-percent'],
  battery: ['mdi:battery'],
  power: ['mdi:flash'],
  energy: ['mdi:lightning-bolt'],
  illuminance: ['mdi:brightness-5'],
  carbon_dioxide: ['mdi:molecule-co2'],
  pressure: ['mdi:gauge'],
  door: ['mdi:door-closed', 'mdi:door-open'],
  garage_door: ['mdi:garage', 'mdi:garage-open'],
  window: ['mdi:window-closed', 'mdi:window-open'],
  opening: ['mdi:square-outline', 'mdi:square-rounded-outline'],
  motion: ['mdi:motion-sensor-off', 'mdi:motion-sensor'],
  occupancy: ['mdi:home-outline', 'mdi:home'],
  presence: ['mdi:home-outline', 'mdi:home'],
  smoke: ['mdi:smoke-detector', 'mdi:smoke-detector-alert'],
  moisture: ['mdi:water-off', 'mdi:water'],
  outlet: ['mdi:power-plug-off', 'mdi:power-plug'],
  tv: ['mdi:television'],
  speaker: ['mdi:speaker'],
  blind: ['mdi:blinds', 'mdi:blinds-open'],
  shutter: ['mdi:window-shutter', 'mdi:window-shutter-open'],
  curtain: ['mdi:curtains-closed', 'mdi:curtains'],
  garage: ['mdi:garage', 'mdi:garage-open'],
  gate: ['mdi:gate', 'mdi:gate-open'],
  doorbell: ['mdi:doorbell'],
};

export function entityIcon(entity: HassEntity | undefined, entityId: string): string {
  if (entity?.attributes.icon) return entity.attributes.icon;
  const domain = domainOf(entityId);
  const deviceClass = entity?.attributes.device_class;
  if (deviceClass && BY_CLASS[deviceClass]) {
    const [closed, open] = BY_CLASS[deviceClass];
    const on = entity?.state === 'on' || entity?.state === 'open' || entity?.state === 'opening';
    return (on && open) || closed;
  }
  if (domain === 'lock') return entity?.state === 'unlocked' || entity?.state === 'open' ? 'mdi:lock-open-variant' : 'mdi:lock';
  if (domain === 'cover') return entity?.state === 'open' ? 'mdi:window-shutter-open' : 'mdi:window-shutter';
  if (domain === 'light' && entity?.state !== 'on') return 'mdi:lightbulb-outline';
  return BY_DOMAIN[domain] ?? 'mdi:help-circle-outline';
}
