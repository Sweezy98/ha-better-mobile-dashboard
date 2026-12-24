/**
 * What another integration already steers, so a room shows it once: a
 * Better Lighting room is one card, not that card and every lamp in it; a
 * cover Adaptive Cover Pro drives is its own tile, not that tile and the
 * proxy cover, buttons and sensors Adaptive Cover Pro adds beside it.
 *
 * Pure: it takes the states and registries it reads.
 */
import type { HassEntity } from '../ha/types';
import { ADAPTIVE_COVER_PRO } from '../wall/adaptiveCover';
import { isRoomLight } from '../wall/betterLighting';
import { areaIdOf, type Registries } from './entities';

export const BETTER_LIGHTING = 'better_lighting';

type States = Record<string, HassEntity>;

/** A light group's members, and theirs in turn: a Zigbee group inside a Better Lighting room counts by its lamps too. */
export function lightMembers(entityId: string, states: States, seen = new Set<string>()): Set<string> {
  const members = states[entityId]?.attributes.entity_id;
  if (!Array.isArray(members)) return seen;
  for (const member of members) {
    if (typeof member !== 'string' || seen.has(member)) continue;
    seen.add(member);
    lightMembers(member, states, seen);
  }
  return seen;
}

/**
 * The room a Better Lighting room light belongs in: its own area where it
 * has one, otherwise the one most of its lamps are in -- Better Lighting
 * makes its lights without an area.
 */
export function roomLightArea(entityId: string, states: States, registries: Registries): string | null {
  const own = areaIdOf(entityId, registries);
  if (own) return own;
  const counts = new Map<string, number>();
  for (const member of lightMembers(entityId, states)) {
    const area = areaIdOf(member, registries);
    if (area) counts.set(area, (counts.get(area) ?? 0) + 1);
  }
  let best: string | null = null;
  for (const [area, count] of counts) if (best === null || count > counts.get(best)!) best = area;
  return best;
}

let byArea: { states: States; entities: unknown; map: Map<string, string[]> } | null = null;

/** Better Lighting's room lights in an area; worked out once per state change for every room. */
export function roomLightsIn(areaId: string | null, states: States, registries: Registries): string[] {
  if (areaId === null) return [];
  if (!byArea || byArea.states !== states || byArea.entities !== registries.entities) {
    const map = new Map<string, string[]>();
    for (const id of Object.keys(states).sort()) {
      if (!isRoomLight(id, states[id]?.attributes)) continue;
      const area = roomLightArea(id, states, registries);
      if (area) map.set(area, [...(map.get(area) ?? []), id]);
    }
    byArea = { states, entities: registries.entities, map };
  }
  return byArea.map.get(areaId) ?? [];
}

/**
 * Every entity a room leaves out because something else shows it already:
 * the lamps of Better Lighting rooms (and light groups made only of them),
 * the rest of Better Lighting's and Adaptive Cover Pro's own entities, and
 * Better Lighting's room lights themselves, which come as cards.
 */
let cache: { states: States; entities: unknown; hidden: Set<string> } | null = null;

export function controlledIds(states: States, registries: Registries): Set<string> {
  if (cache && cache.states === states && cache.entities === registries.entities) return cache.hidden;
  const hidden = new Set<string>();
  const roomLights = Object.keys(states).filter(id => isRoomLight(id, states[id]?.attributes));
  for (const id of roomLights) {
    hidden.add(id);
    for (const member of lightMembers(id, states)) hidden.add(member);
  }
  // A group light whose lamps all belong to Better Lighting rooms.
  for (const id of Object.keys(states)) {
    if (!id.startsWith('light.') || hidden.has(id)) continue;
    const members = lightMembers(id, states);
    if (members.size && [...members].every(member => hidden.has(member))) hidden.add(id);
  }
  for (const [id, entry] of Object.entries(registries.entities)) {
    if (entry.platform === BETTER_LIGHTING || entry.platform === ADAPTIVE_COVER_PRO) hidden.add(id);
  }
  cache = { states, entities: registries.entities, hidden };
  return hidden;
}
