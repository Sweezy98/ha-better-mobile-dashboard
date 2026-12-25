import { useConfig } from '../layout/LayoutProvider';
import { useIdList } from './useIdList';
import { HOMECONNECT_WS } from '../wall/appliance';
import { isPlugStatus } from '../lib/plug';

/**
 * The house's dishwashers, washers and dryers: the ones the admin listed,
 * each by one of its entities -- or, with none listed, every Home Connect
 * appliance by its operation state -- and those behind a smart plug, by
 * the status sensor the integration made for each.
 */
export function useAppliances(): string[] {
  const config = useConfig();
  return useIdList(hass => {
    const listed = config.appliances.length
      ? config.appliances.filter(id => hass.states[id])
      : Object.values(hass.entities)
          .filter(entry => entry.platform === HOMECONNECT_WS && entry.translation_key === 'sensor_operation_state' && !entry.hidden)
          .map(entry => entry.entity_id)
          .filter(id => hass.states[id])
          .sort();
    // The ones behind a smart plug come by themselves, in the editor's order, after those.
    const plugs = config.plug_appliances
      .map(item =>
        Object.keys(hass.states).find(
          id => id.startsWith('sensor.') && isPlugStatus(hass.states[id].attributes) && hass.states[id].attributes.appliance_id === item.id
        )
      )
      .filter((id): id is string => !!id && !listed.includes(id));
    return [...listed, ...plugs];
  });
}
