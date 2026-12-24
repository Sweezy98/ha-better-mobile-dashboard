import { useHassSelector } from '../../ha/store';
import type { Hass } from '../../ha/types';
import type { Config, PageId } from '../../layout/types';
import { domainOf } from '../../lib/entities';
import { openIds } from '../../lib/openings';
import theme from '../../theme/theme';

/**
 * A dot on a page's button when that page has something to say: a window
 * open, the alarm going, an update waiting. Worked out as one string so the
 * bar re-renders only when a dot comes or goes.
 */
function badges(hass: Hass, config: Config, hidden: ReadonlySet<string>): string {
  let security = '';
  let system = '';
  let intercom = '';
  const now = Date.now();
  for (const id in hass.states) {
    const entity = hass.states[id];
    const domain = domainOf(id);
    if (domain === 'alarm_control_panel' && entity.state === 'triggered') security = theme.colors.alert;
    else if (domain === 'update' && entity.state === 'on' && hass.user?.is_admin && !hass.entities[id]?.hidden)
      system = theme.colors.accent;
    else if (domain === 'event' && entity.attributes.device_class === 'doorbell' && now - Date.parse(entity.state) < 5 * 60_000)
      intercom = theme.colors.alert;
  }
  if (!security && openIds(hass, config, hidden).length) security = theme.colors.warm;
  return [security, system, intercom].join(',');
}

export function usePageBadges(config: Config): Partial<Record<PageId, string>> {
  const hidden = new Set(config.hidden_entities);
  const joined = useHassSelector(hass => badges(hass, config, hidden), ',,');
  const [security, system, intercom] = joined.split(',');
  return { security, system, intercom };
}
