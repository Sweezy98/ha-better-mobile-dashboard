/**
 * Whether a window or door is open, from whatever entity reports it.
 *
 * `null` when it cannot be told -- unavailable or unknown -- because "no
 * idea" is not "closed", and counting it as closed would show a green
 * all-clear for a sensor whose battery died last week.
 */
export function isOpen(entityId: string, state: string | undefined): boolean | null {
  if (state === undefined || state === 'unavailable' || state === 'unknown') return null;
  const domain = entityId.split('.')[0];
  switch (domain) {
    case 'binary_sensor':
    case 'input_boolean':
    case 'switch':
      return state === 'on';
    case 'cover':
      return state === 'open' || state === 'opening' || state === 'closing';
    case 'lock':
      return state === 'unlocked' || state === 'open' || state === 'opening';
    default:
      // A template sensor like the reference config's `sensor.openwindows`
      // reports a count, not a state.
      if (state.trim() !== '' && Number.isFinite(Number(state))) return Number(state) > 0;
      // Anything else that is not closed is open: a sensor for a door with a
      // handle says `tilted` or `ajar` as well as `open`, and each is a gap.
      return state !== 'closed' && state !== 'off';
  }
}

/**
 * How many things are open. A sensor that reports a number contributes that
 * number, so a single "open windows" template sensor works as well as a list
 * of contacts.
 */
export function countOpen(items: { entityId: string; state: string | undefined }[]): number {
  let total = 0;
  for (const { entityId, state } of items) {
    if (entityId.startsWith('sensor.') && state !== undefined && Number.isFinite(Number(state))) {
      total += Math.max(0, Math.round(Number(state)));
    } else if (isOpen(entityId, state)) {
      total += 1;
    }
  }
  return total;
}
