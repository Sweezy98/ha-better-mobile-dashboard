/**
 * An appliance behind a smart plug, as WashData (the ha_washdata
 * integration) tells it: it learns the runs from the plug's power and
 * keeps its own entities on one device per appliance. The dashboard only
 * reads them -- the state, the program it is taken for, the time left --
 * and draws the run's power from WashData's own websocket API.
 *
 * Pure, so the rules test without Home Assistant.
 */
import type { ApplianceKind, ApplianceStatus } from '../wall/appliance';

export const WASHDATA = 'ha_washdata';

/** Each of WashData's sensors on an appliance's device, by its translation key. */
const ROLE_KEYS = {
  washer_state: 'state',
  washer_program: 'program',
  time_remaining: 'remaining',
  total_duration: 'total',
  cycle_progress: 'progress',
  current_phase: 'phase',
  current_power: 'power',
  cycle_count: 'cycles',
  last_cycle_start: 'lastStart',
  last_cycle_duration: 'lastDuration',
  last_cycle_energy: 'lastEnergy',
} as const;

export type PlugRole = (typeof ROLE_KEYS)[keyof typeof ROLE_KEYS];

export interface PlugEntities extends Partial<Record<PlugRole, string>> {
  state: string;
  /** WashData's config entry for the appliance, which its websocket commands are addressed by. */
  entry: string | null;
}

interface RegistryEntry {
  entity_id: string;
  device_id?: string | null;
  platform?: string;
  translation_key?: string;
  hidden?: boolean;
}

interface RegistryDevice {
  config_entries?: string[];
  primary_config_entry?: string | null;
}

/** Whether a registry entry is the state sensor of a WashData appliance. */
export const isPlugState = (entry: RegistryEntry | undefined): boolean =>
  entry?.platform === WASHDATA && entry.translation_key === 'washer_state';

/** The state sensor's siblings on its device, each by what it says. */
export function plugEntities(
  entityId: string,
  entities: Record<string, RegistryEntry>,
  devices: Record<string, RegistryDevice>
): PlugEntities | null {
  const own = entities[entityId];
  if (!isPlugState(own)) return null;
  const found: PlugEntities = { state: entityId, entry: null };
  if (!own.device_id) return found;
  const device = devices[own.device_id];
  found.entry = device?.primary_config_entry ?? device?.config_entries?.[0] ?? null;
  for (const entry of Object.values(entities)) {
    if (entry.device_id !== own.device_id || entry.platform !== WASHDATA || !entry.translation_key) continue;
    const role = ROLE_KEYS[entry.translation_key as keyof typeof ROLE_KEYS];
    if (role && role !== 'state') found[role] = entry.entity_id;
  }
  return found;
}

interface StateLike {
  state: string;
  attributes: Record<string, unknown>;
  last_updated?: string;
}

/** WashData's own curve of a program, as its program sensor gives it: seconds from the start, watts. */
export interface PlugReference {
  points: [number, number][];
  seconds: number;
}

export interface PlugPhaseRange {
  name: string;
  start: number;
  end: number;
}

export interface PlugInfo {
  entities: PlugEntities;
  /** No program recognised yet: WashData is still matching, or has none learned. */
  learning: boolean;
  startedAt: Date | null;
  /** Minutes since it started, while it runs. */
  elapsed: number | null;
  /** Minutes the whole run will take, as WashData expects. */
  total: number | null;
  /** What the run will have used at the end, in kWh, as WashData projects it. */
  projected: number | null;
  cycles: number | null;
  reference: PlugReference | null;
  phases: PlugPhaseRange[];
  lastRun: { start: Date; minutes: number | null; energy: number | null } | null;
}

export interface PlugState {
  kind: ApplianceKind;
  status: ApplianceStatus;
  program: string | null;
  phase: string | null;
  progress: number | null;
  remaining: number | null;
  at: Date | null;
  info: PlugInfo;
}

/** WashData's states, as the dashboard's. A dryer's anti-crease and a dishwasher's "clean, not unloaded" are done. */
const STATUS: Record<string, ApplianceStatus> = {
  off: 'off',
  idle: 'off',
  force_stopped: 'off',
  starting: 'running',
  running: 'running',
  ending: 'running',
  paused: 'paused',
  user_paused: 'paused',
  delay_wait: 'delayed',
  interrupted: 'attention',
  finished: 'finished',
  clean: 'finished',
  anti_wrinkle: 'finished',
};

/** The program sensor says these while it has nothing better. */
const NO_PROGRAM = new Set(['', 'none', 'unknown', 'off', 'starting', 'detecting...', 'unavailable']);

const num = (value: unknown): number | null => {
  const parsed = typeof value === 'number' ? value : typeof value === 'string' && value.trim() ? Number(value) : NaN;
  return Number.isFinite(parsed) ? parsed : null;
};
const date = (value: unknown): Date | null => {
  const at = typeof value === 'string' ? Date.parse(value) : NaN;
  return Number.isFinite(at) ? new Date(at) : null;
};
const valid = (state: StateLike | undefined): string | null =>
  state && !['unknown', 'unavailable', ''].includes(state.state) ? state.state : null;

/** What kind of appliance WashData set it up as, by the icon its state sensor shows; a pump is none. */
export function plugKind(icon: unknown): ApplianceKind | null {
  if (icon === 'mdi:dishwasher') return 'dishwasher';
  if (icon === 'mdi:tumble-dryer') return 'dryer';
  if (icon === 'mdi:water-pump') return null;
  return 'washer';
}

function reference(value: unknown): PlugReference | null {
  const raw = value as { points?: unknown; duration_s?: unknown } | undefined;
  if (!raw || !Array.isArray(raw.points)) return null;
  const points = raw.points.filter(
    (point): point is [number, number] => Array.isArray(point) && num(point[0]) !== null && num(point[1]) !== null
  );
  const seconds = num(raw.duration_s) ?? points.at(-1)?.[0] ?? 0;
  return points.length > 1 && seconds > 0 ? { points, seconds } : null;
}

function phases(value: unknown): PlugPhaseRange[] {
  if (!Array.isArray(value)) return [];
  return value
    .map(item => item as Record<string, unknown>)
    .filter(item => typeof item?.name === 'string' && num(item.start) !== null && num(item.end) !== null)
    .map(item => ({ name: String(item.name), start: num(item.start)!, end: num(item.end)! }))
    .filter(item => item.end > item.start)
    .sort((a, b) => a.start - b.start);
}

/** WashData's entities, read into what a tile and its details show. */
export function plugState(entities: PlugEntities, states: Partial<Record<PlugRole, StateLike>>, now: number): PlugState {
  const own = states.state;
  const status: ApplianceStatus = own ? (STATUS[own.state] ?? 'unknown') : 'unknown';
  const busy = status === 'running' || status === 'paused';
  const programState = valid(states.program);
  const program = busy && programState && !NO_PROGRAM.has(programState.toLowerCase()) ? programState : null;
  const programAttributes = program ? (states.program?.attributes ?? {}) : {};
  const startedAt = busy ? date(own?.attributes.started_at) : null;
  const remaining = busy ? num(valid(states.remaining)) : null;
  // Counted from when WashData last said it, so the time stays put between its updates.
  const counted = Date.parse(states.remaining?.last_updated ?? '');
  const from = Number.isFinite(counted) ? Math.max(counted, now - 60_000) : now;
  const at = remaining !== null && remaining > 0 ? new Date(Math.round((from + remaining * 60_000) / 60_000) * 60_000) : null;
  const progress = busy ? num(valid(states.progress)) : status === 'finished' ? 100 : null;
  const lastStart = date(valid(states.lastStart));
  return {
    kind: plugKind(own?.attributes.icon) ?? 'washer',
    status,
    program,
    phase: busy ? valid(states.phase) : null,
    progress: progress === null ? null : Math.max(0, Math.min(100, progress)),
    remaining,
    at,
    info: {
      entities,
      learning: busy && !program,
      startedAt,
      elapsed: startedAt ? Math.max(0, Math.floor((now - startedAt.getTime()) / 60_000)) : null,
      total: busy ? num(valid(states.total)) : null,
      projected: busy ? num(states.progress?.attributes.projected_energy_kwh) : null,
      cycles: num(valid(states.cycles)),
      reference: reference(programAttributes.reference_profile),
      phases: phases(programAttributes.phase_ranges),
      lastRun: lastStart ? { start: lastStart, minutes: num(valid(states.lastDuration)), energy: num(valid(states.lastEnergy)) } : null,
    },
  };
}

/** The scale a run's watts are drawn on: square-rooted, so fifty watts of pumping still shows beside two kilowatts of heating. */
export const powerScale = (watts: number, max: number): number => (max > 0 ? Math.sqrt(Math.max(0, watts) / max) : 0);
