/**
 * An appliance behind a smart plug, as the integration's status sensor
 * tells it: off, running or finished, and while it runs the program it is
 * taken for, the phase, the time left. See plug_appliance.py.
 *
 * Pure, so the rules test without Home Assistant.
 */
import type { ApplianceKind, ApplianceStatus } from '../wall/appliance';

export type PlugPhase = 'prewash' | 'wash' | 'rinse' | 'drying';

export interface PlugInfo {
  applianceId: string;
  powerEntity: string;
  /** No program recognised: none learned yet, or one not seen before. */
  learning: boolean;
  confidence: number;
  /** Minutes since it started, while it runs. */
  elapsed: number | null;
  /** Watt-hours this run so far. */
  energy: number | null;
  learnedRuns: number;
  learnedPrograms: number;
  programNumber: number | null;
  lastRun: { end: Date; minutes: number; energy: number; program: string | null; programNumber: number | null } | null;
}

export interface PlugState {
  kind: ApplianceKind;
  status: ApplianceStatus;
  program: string | null;
  phase: PlugPhase | null;
  progress: number | null;
  remaining: number | null;
  at: Date | null;
  info: PlugInfo;
}

const KINDS: ApplianceKind[] = ['dishwasher', 'washer', 'dryer'];
const PHASES: PlugPhase[] = ['prewash', 'wash', 'rinse', 'drying'];

const num = (value: unknown): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);
const date = (value: unknown): Date | null => {
  const at = typeof value === 'string' ? Date.parse(value) : NaN;
  return Number.isFinite(at) ? new Date(at) : null;
};

/** Whether a state is a plug appliance's status sensor. */
export function isPlugStatus(attributes: Record<string, unknown> | undefined): boolean {
  return typeof attributes?.appliance_id === 'string' && typeof attributes?.power_entity === 'string';
}

/** The sensor's state and attributes, read into what a tile shows. */
export function plugState(state: string, attributes: Record<string, unknown>): PlugState {
  const running = state === 'running';
  const kind = KINDS.includes(attributes.kind as ApplianceKind) ? (attributes.kind as ApplianceKind) : 'dishwasher';
  const programNumber = running ? num(attributes.program_number) : null;
  const last = attributes.last_run as Record<string, unknown> | undefined;
  const lastEnd = date(last?.end);
  const phase = running && PHASES.includes(attributes.phase as PlugPhase) ? (attributes.phase as PlugPhase) : null;
  return {
    kind,
    status: running ? 'running' : state === 'finished' ? 'finished' : state === 'unavailable' ? 'unknown' : 'off',
    program: running && typeof attributes.program === 'string' && attributes.program ? attributes.program : null,
    phase,
    progress: running ? num(attributes.progress) : state === 'finished' ? 100 : null,
    remaining: running ? num(attributes.remaining) : null,
    at: running ? date(attributes.finish) : null,
    info: {
      applianceId: String(attributes.appliance_id),
      powerEntity: String(attributes.power_entity),
      learning: running && programNumber === null,
      confidence: num(attributes.confidence) ?? 0,
      elapsed: running ? num(attributes.elapsed) : null,
      energy: running ? num(attributes.energy) : null,
      learnedRuns: num(attributes.learned_runs) ?? 0,
      learnedPrograms: num(attributes.learned_programs) ?? 0,
      programNumber,
      lastRun:
        last && lastEnd
          ? {
              end: lastEnd,
              minutes: num(last.minutes) ?? 0,
              energy: num(last.energy) ?? 0,
              program: typeof last.program === 'string' && last.program ? last.program : null,
              programNumber: num(last.program_number),
            }
          : null,
    },
  };
}

/** The scale a run's watts are drawn on: square-rooted, so fifty watts of pumping still shows beside two kilowatts of heating. */
export const powerScale = (watts: number, max: number): number => (max > 0 ? Math.sqrt(Math.max(0, watts) / max) : 0);
