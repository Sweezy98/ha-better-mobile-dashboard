import { useConfig } from '../layout/LayoutProvider';
import { useIdList } from './useIdList';
import { HOMECONNECT_WS } from '../wall/appliance';

/**
 * The house's dishwashers, washers and dryers: the ones the admin listed,
 * each by one of its entities -- or, with none listed, every Home Connect
 * appliance by its operation state.
 */
export function useAppliances(): string[] {
  const config = useConfig();
  return useIdList(hass => {
    if (config.appliances.length) return config.appliances.filter(id => hass.states[id]);
    return Object.values(hass.entities)
      .filter(entry => entry.platform === HOMECONNECT_WS && entry.translation_key === 'sensor_operation_state' && !entry.hidden)
      .map(entry => entry.entity_id)
      .filter(id => hass.states[id])
      .sort();
  });
}
