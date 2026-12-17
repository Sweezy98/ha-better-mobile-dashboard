import { useMemo } from 'react';
import { useHassSelector } from '../ha/store';
import type { Hass } from '../ha/types';

/**
 * A list of entity ids worked out from the whole house, that re-renders its
 * component only when the list itself changes -- not on every state change
 * in the house, which is what selecting `states` would do. The list is
 * compared as one joined string, which is stable where an array is not.
 */
export function useIdList(find: (hass: Hass) => string[]): string[] {
  const joined = useHassSelector(hass => find(hass).join('|'), '');
  return useMemo(() => (joined ? joined.split('|') : []), [joined]);
}
