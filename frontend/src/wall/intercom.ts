/**
 * A Fermax Blue intercom (github.com/bvis/fermax-blue-hass), found from its
 * camera: every other entity of the intercom sits on the camera's device and
 * is known by its translation key, which names never change.
 */

export const FERMAX_BLUE = 'fermax_blue';

/** How long after a ring the intercom counts as ringing. */
export const RING_MS = 2 * 60 * 1000;

/** How long after "live picture" is pressed the camera may still be waking. */
export const WAKE_MS = 60 * 1000;

/** What each of the intercom's entities is, by `{domain}:{translation_key}`. */
const ROLES = {
  connection: 'binary_sensor:connection',
  wifi: 'sensor:wifi_signal',
  lastCall: 'sensor:last_call',
  lastOpening: 'sensor:last_opening',
  doorbell: 'event:doorbell',
  preview: 'button:camera_preview',
  videoSource: 'button:video_source',
  f1: 'button:f1',
  callGuard: 'button:call_guard',
  dnd: 'switch:dnd',
  notifications: 'switch:notifications',
  photoCaller: 'switch:photo_caller',
  ringPreview: 'switch:ring_preview',
} as const;

export type IntercomRole = keyof typeof ROLES;

export type IntercomEntities = Partial<Record<IntercomRole, string>> & {
  camera: string;
  /** One button per door, opening it with a single press. */
  doors: string[];
};

interface DisplayEntry {
  entity_id: string;
  device_id?: string;
  platform?: string;
  translation_key?: string;
}

/** The intercom behind a camera, or null for a camera that is not a Fermax Blue one. */
export function intercomEntities(cameraId: string, registry: Record<string, DisplayEntry>): IntercomEntities | null {
  const camera = registry[cameraId];
  if (!camera?.device_id || camera.platform !== FERMAX_BLUE) return null;
  const found: IntercomEntities = { camera: cameraId, doors: [] };
  for (const entry of Object.values(registry)) {
    if (entry.device_id !== camera.device_id || entry.platform !== FERMAX_BLUE) continue;
    const key = `${entry.entity_id.split('.')[0]}:${entry.translation_key}`;
    if (key === 'button:open_door') {
      found.doors.push(entry.entity_id);
      continue;
    }
    const role = (Object.keys(ROLES) as IntercomRole[]).find(name => ROLES[name] === key);
    if (role) found[role] = entry.entity_id;
  }
  found.doors.sort();
  return found;
}

/** A timestamp state as a date, or null for "unknown" and the like. */
export function stateTime(state: string | undefined): Date | null {
  if (!state) return null;
  const time = Date.parse(state);
  return Number.isNaN(time) ? null : new Date(time);
}

/** A timestamp state within the last `ms` (a few seconds ahead allowed, for clocks that differ). */
function within(state: string | undefined, now: number, ms: number): boolean {
  const time = stateTime(state);
  return time !== null && now - time.getTime() >= -5000 && now - time.getTime() < ms;
}

/** The doorbell rang within the last RING_MS. The event's state is the time it last fired. */
export function isRinging(doorbellState: string | undefined, now: number): boolean {
  return within(doorbellState, now, RING_MS);
}

/**
 * The camera is waking after its "live picture" button was pressed: the
 * intercom takes up to 40 seconds to answer after the request, and its
 * MJPEG shows a progress bar meanwhile. The button's state is when it was
 * last pressed.
 */
export function isWaking(previewState: string | undefined, now: number, cameraChanged?: string): boolean {
  if (!within(previewState, now, WAKE_MS)) return false;
  // The camera came and went since: it is not waking, it has gone back to sleep.
  const pressed = stateTime(previewState)!.getTime();
  const changed = cameraChanged ? Date.parse(cameraChanged) : NaN;
  return !(Number.isFinite(changed) && changed > pressed + 1000);
}

/** What an intercom's details can leave out. */
export const INTERCOM_HIDE = ['f1', 'call_guard', 'wifi', 'connection'] as const;
export type IntercomHidden = (typeof INTERCOM_HIDE)[number];

/** The list of what to leave out, from a stored option: only what can be. */
export function intercomHidden(raw: unknown): IntercomHidden[] {
  return Array.isArray(raw) ? INTERCOM_HIDE.filter(item => raw.includes(item)) : [];
}

/** The live picture's address: Home Assistant's MJPEG proxy, with the token of the still it already has. */
export function streamUrl(entityPicture: string | undefined): string | undefined {
  if (!entityPicture?.includes('/api/camera_proxy/')) return undefined;
  return entityPicture.replace('/api/camera_proxy/', '/api/camera_proxy_stream/');
}

/** The Wi-Fi icon for the intercom's 0-4 bars. */
export function wifiBarsIcon(bars: number | null): string {
  if (bars === null) return 'mdi:wifi-strength-off-outline';
  const level = Math.max(0, Math.min(4, Math.round(bars)));
  return level === 0 ? 'mdi:wifi-strength-outline' : `mdi:wifi-strength-${level}`;
}

/**
 * An entity's name without its device's: the words it shares at the start
 * with another entity of the same device. "Home Open Street", beside
 * "Home Visitor", is "Open Street".
 */
export function withoutDevice(name: string, sibling: string): string {
  const words = name.split(' ');
  const other = sibling.split(' ');
  let shared = 0;
  while (shared < words.length - 1 && shared < other.length - 1 && words[shared] === other[shared]) shared++;
  return words.slice(shared).join(' ');
}
