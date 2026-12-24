/**
 * The house's openings: the ones the admin listed -- a balcony door's
 * template sensor that says "tilted", a garage contact -- or, with none
 * listed, every door, window and garage contact found by itself.
 *
 * Whether each is open is Better Wall Dashboard's rule (wall/openings.ts),
 * so both dashboards agree on what counts as open.
 */
import type { Hass } from '../ha/types';
import type { Config } from '../layout/types';
import { isListed, isOpening } from './entities';
import { isOpen } from '../wall/openings';

export { isOpen };

/**
 * Integrations of household appliances: their "door" is a washer's porthole
 * or a dishwasher's front, which says nothing about whether the house is shut.
 */
const APPLIANCE_PLATFORMS = new Set([
  'homeconnect_ws',
  'home_connect',
  'home_connect_alt',
  'miele',
  'lg_thinq',
  'smartthings',
  'electrolux_status',
  'candy',
  'haier',
  'hon',
  'whirlpool',
  'aeg',
]);

/** A door that belongs to an appliance: by its integration, or by a device that also runs programs. */
export function isApplianceDoor(hass: Hass, entityId: string): boolean {
  const entry = hass.entities[entityId];
  if (!entry) return false;
  if (entry.platform && APPLIANCE_PLATFORMS.has(entry.platform)) return true;
  const device = entry.device_id;
  if (!device) return false;
  return Object.values(hass.entities).some(
    other =>
      other.device_id === device &&
      other.entity_id !== entityId &&
      /program|operation_state|washer|dryer|dishwasher/.test(other.translation_key ?? other.entity_id)
  );
}

export function openingIds(hass: Hass, config: Config, hidden: ReadonlySet<string>): string[] {
  if (config.openings.length) return config.openings.filter(id => hass.states[id]);
  return Object.keys(hass.states)
    .filter(id => isOpening(hass.states[id]) && isListed(id, hass, hass.states, hidden) && !isApplianceDoor(hass, id))
    .sort();
}

/** Of those, the ones open now. */
export function openIds(hass: Hass, config: Config, hidden: ReadonlySet<string>): string[] {
  return openingIds(hass, config, hidden).filter(id => isOpen(id, hass.states[id]?.state) === true);
}
