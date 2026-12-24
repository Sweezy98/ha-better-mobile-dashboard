import { useHassSelector } from '../ha/store';

/** Home Assistant's Moon sensor, if the integration is set up: found, not configured. */
export function useMoonSensor(): string | undefined {
  return useHassSelector(
    hass => Object.values(hass.entities).find(entry => entry.platform === 'moon' && entry.entity_id.startsWith('sensor.'))?.entity_id,
    undefined
  );
}
