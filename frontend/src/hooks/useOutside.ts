import { useConfig } from '../layout/LayoutProvider';
import { findOutside } from '../components/weather/outside';
import { useIdList } from './useIdList';

/**
 * The house's sensors outside: the admin's, or where none are picked, the
 * ones found in the balcony's or the garden's area. The weather card and
 * its sheet both read this, so they show the same temperature.
 */
export function useOutside(): string[] {
  const config = useConfig();
  return useIdList(hass => (config.home.outside.length ? config.home.outside : findOutside(hass, hass.states)));
}
