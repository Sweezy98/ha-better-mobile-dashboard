import { useHassSelector } from '../ha/store';

/**
 * Dark or light as Home Assistant has it for this user -- their profile's
 * theme setting, Auto following the phone -- and so it changes the moment
 * they change it there. Dark until Home Assistant says otherwise.
 */
export function useDarkMode(): boolean {
  return useHassSelector(hass => hass.themes?.darkMode !== false, true);
}
