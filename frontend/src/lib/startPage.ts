/**
 * "Open on start" for this device alone: a flag in this browser's or app's
 * own storage, read by the start script the integration loads into every
 * Home Assistant page (custom_components/.../www/better_mobile_dashboard_start.js).
 * The key is shared with that script; a test keeps the two in step.
 */
export const START_HERE_KEY = 'better-mobile-dashboard:start-here';

export function startsHere(): boolean {
  try {
    return window.localStorage.getItem(START_HERE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setStartsHere(value: boolean): boolean {
  try {
    if (value) window.localStorage.setItem(START_HERE_KEY, '1');
    else window.localStorage.removeItem(START_HERE_KEY);
    return value;
  } catch {
    return false;
  }
}
