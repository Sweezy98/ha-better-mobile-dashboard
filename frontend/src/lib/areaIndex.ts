import type { Hass } from '../ha/types';
import { areaIdOf } from './entities';

/**
 * Which entities are in which area, worked out once per registry change
 * rather than on every state change: Home Assistant replaces `entities` and
 * `devices` only when the registries change, so they key the cache.
 */
let cache: { entities: unknown; devices: unknown; ids: number; index: Map<string, string[]> } | null = null;

export function areaIndex(hass: Hass): Map<string, string[]> {
  const ids = Object.keys(hass.states).length;
  if (cache && cache.entities === hass.entities && cache.devices === hass.devices && cache.ids === ids) return cache.index;
  const index = new Map<string, string[]>();
  for (const entityId of Object.keys(hass.states)) {
    const area = areaIdOf(entityId, hass) ?? '';
    const list = index.get(area);
    if (list) list.push(entityId);
    else index.set(area, [entityId]);
  }
  cache = { entities: hass.entities, devices: hass.devices, ids, index };
  return index;
}
