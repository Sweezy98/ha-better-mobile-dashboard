import { callService } from '../ha/store';
import { domainOf } from './entities';
import type { HassEntity } from '../ha/types';
import { getHost } from '../panel/host';

/** What a tap on a tile does. */
export function toggle(entityId: string): Promise<unknown> {
  const domain = domainOf(entityId);
  if (domain === 'scene') return callService('scene', 'turn_on', undefined, { entity_id: entityId });
  if (domain === 'script') return callService('script', 'turn_on', undefined, { entity_id: entityId });
  if (domain === 'button' || domain === 'input_button') return callService(domain, 'press', undefined, { entity_id: entityId });
  if (domain === 'automation') return callService('automation', 'trigger', undefined, { entity_id: entityId });
  if (domain === 'lock') return callService('lock', 'unlock', undefined, { entity_id: entityId });
  // The entity's own domain, not homeassistant.toggle: a group of lights
  // toggles as one, and the service shows up as the light's in the logbook.
  return callService(domain, 'toggle', undefined, { entity_id: entityId });
}

export function setBrightness(entityId: string, percent: number): Promise<unknown> {
  if (percent <= 0) return callService('light', 'turn_off', undefined, { entity_id: entityId });
  return callService('light', 'turn_on', { brightness_pct: Math.round(percent) }, { entity_id: entityId });
}

export function turn(entityIds: string[], on: boolean): Promise<unknown> {
  const byDomain = new Map<string, string[]>();
  for (const id of entityIds) byDomain.set(domainOf(id), [...(byDomain.get(domainOf(id)) ?? []), id]);
  return Promise.all([...byDomain].map(([domain, ids]) => callService(domain, on ? 'turn_on' : 'turn_off', undefined, { entity_id: ids })));
}

/** Opens Home Assistant's own more-info dialog -- history, settings and every control it has. */
export function openMoreInfo(entityId: string): void {
  (getHost() ?? document.body).dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
}

/** Opens Home Assistant's sidebar, which is a drawer on a phone. */
export function toggleHaMenu(): void {
  (getHost() ?? document.body).dispatchEvent(new CustomEvent('hass-toggle-menu', { bubbles: true, composed: true }));
}

export const supports = (entity: HassEntity | undefined, feature: number): boolean =>
  Boolean(((entity?.attributes.supported_features as number | undefined) ?? 0) & feature);
