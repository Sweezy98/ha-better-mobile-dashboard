import { useConfig } from '../layout/LayoutProvider';
import { useIdList } from './useIdList';
import { HOMECONNECT_WS } from '../wall/appliance';
import { isPlugState, plugKind } from '../lib/plug';

/**
 * The house's dishwashers, washers and dryers: the ones the admin listed,
 * each by one of its entities -- or, with none listed, every Home Connect
 * appliance by its operation state -- and after those every one WashData
 * follows behind a smart plug, by its state sensor.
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
    const plugs = Object.values(hass.entities)
      .filter(entry => isPlugState(entry) && !entry.hidden && hass.states[entry.entity_id])
      .filter(entry => plugKind(hass.states[entry.entity_id].attributes.icon) !== null)
      .map(entry => entry.entity_id)
      .filter(id => !listed.includes(id))
      .sort();
    return [...listed, ...plugs];
  });
}
