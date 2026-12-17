import type { Hass } from '../ha/types';
import { areaIndex } from './areaIndex';
import { areaSensor, domainOf, isListed, isMotion, isOpen, isOpening } from './entities';

export interface RoomSummary {
  temperature: string | null;
  humidity: string | null;
  lights: number;
  open: number;
  playing: number;
  motion: boolean;
  climate: number;
}

/** What a room's card says about it, as one string a selector can compare. */
export function roomSummaryKey(hass: Hass, areaId: string, hidden: ReadonlySet<string>): string {
  const area = hass.areas[areaId];
  if (!area) return '';
  const ids = areaIndex(hass).get(areaId) ?? [];
  const temperature = areaSensor(area, 'temperature', hass, hass.states, ids);
  const humidity = areaSensor(area, 'humidity', hass, hass.states, ids);
  let lights = 0;
  let open = 0;
  let playing = 0;
  let motion = 0;
  let climate = 0;
  for (const id of ids) {
    const entity = hass.states[id];
    if (!entity || !isListed(id, hass, hass.states, hidden)) continue;
    const domain = domainOf(id);
    if (domain === 'light' && entity.state === 'on') lights++;
    else if (domain === 'media_player' && entity.state === 'playing') playing++;
    else if (isOpening(entity) && isOpen(entity)) open++;
    else if (isMotion(entity) && entity.state === 'on') motion = 1;
    else if (domain === 'climate') {
      const action = entity.attributes.hvac_action;
      if (action === 'heating' || action === 'cooling') climate++;
    }
  }
  return [temperature ?? '', humidity ?? '', lights, open, playing, motion, climate].join('|');
}

export function parseSummary(key: string): RoomSummary {
  const [temperature, humidity, lights, open, playing, motion, climate] = key.split('|');
  return {
    temperature: temperature || null,
    humidity: humidity || null,
    lights: Number(lights) || 0,
    open: Number(open) || 0,
    playing: Number(playing) || 0,
    motion: motion === '1',
    climate: Number(climate) || 0,
  };
}
