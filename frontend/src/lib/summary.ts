import type { Hass } from '../ha/types';
import { areaIndex } from './areaIndex';
import { areaSensor, domainOf, isListed, isMotion, isOpen, isOpening } from './entities';
import { controlledIds, roomLightsIn } from './controlled';

export interface RoomSummary {
  temperature: string | null;
  humidity: string | null;
  lights: number;
  open: number;
  playing: number;
  motion: boolean;
  climate: number;
  /** The room has lights to switch at all. */
  hasLights: boolean;
}

/**
 * A room's lights as its page shows them: Better Lighting's rooms, and the
 * lamps none of them steers -- what one tap on the room switches.
 */
export function roomLightIds(hass: Hass, areaId: string, hidden: ReadonlySet<string>): string[] {
  const controlled = controlledIds(hass.states, hass);
  const own = (areaIndex(hass).get(areaId) ?? []).filter(
    id => domainOf(id) === 'light' && !controlled.has(id) && isListed(id, hass, hass.states, hidden)
  );
  return [...roomLightsIn(areaId, hass.states, hass).filter(id => !hidden.has(id)), ...own];
}

/** What a room's card says about it, as one string a selector can compare. */
export function roomSummaryKey(hass: Hass, areaId: string, hidden: ReadonlySet<string>): string {
  const area = hass.areas[areaId];
  if (!area) return '';
  const ids = areaIndex(hass).get(areaId) ?? [];
  const temperature = areaSensor(area, 'temperature', hass, hass.states, ids);
  const humidity = areaSensor(area, 'humidity', hass, hass.states, ids);
  const roomLights = roomLightIds(hass, areaId, hidden);
  const lights = roomLights.filter(id => hass.states[id]?.state === 'on').length;
  let open = 0;
  let playing = 0;
  let motion = 0;
  let climate = 0;
  for (const id of ids) {
    const entity = hass.states[id];
    if (!entity || !isListed(id, hass, hass.states, hidden)) continue;
    const domain = domainOf(id);
    if (domain === 'light') continue;
    if (domain === 'media_player' && entity.state === 'playing') playing++;
    else if (isOpening(entity) && isOpen(entity)) open++;
    else if (isMotion(entity) && entity.state === 'on') motion = 1;
    else if (domain === 'climate') {
      const action = entity.attributes.hvac_action;
      if (action === 'heating' || action === 'cooling') climate++;
    }
  }
  return [temperature ?? '', humidity ?? '', lights, open, playing, motion, climate, roomLights.length ? 1 : 0].join('|');
}

export function parseSummary(key: string): RoomSummary {
  const [temperature, humidity, lights, open, playing, motion, climate, hasLights] = key.split('|');
  return {
    temperature: temperature || null,
    humidity: humidity || null,
    lights: Number(lights) || 0,
    open: Number(open) || 0,
    playing: Number(playing) || 0,
    motion: motion === '1',
    climate: Number(climate) || 0,
    hasLights: hasLights === '1',
  };
}
