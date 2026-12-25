import { useMemo } from 'react';
import { useHassSelector } from '../ha/store';
import { useEntity, useLanguage, useTick } from '../wall/compat';
import { plugEntities, plugState, type PlugEntities, type PlugInfo, type PlugRole } from '../lib/plug';
import {
  applianceEntities,
  applianceKind,
  applianceStatus,
  durationMinutes,
  isBusy,
  lowLevel,
  percent,
  phaseName,
  programName,
  type ApplianceEntities,
  type ApplianceKind,
  type ApplianceStatus,
} from '../wall/appliance';

/** The appliance behind an entity, compared as text so a tile re-renders when its entities change, not on every state. */
export function useApplianceEntities(entityId: string | undefined): ApplianceEntities | null {
  const found = useHassSelector(
    hass => JSON.stringify(entityId ? applianceEntities(entityId, hass.entities as Parameters<typeof applianceEntities>[1]) : null),
    'null'
  );
  return useMemo(() => JSON.parse(found) as ApplianceEntities | null, [found]);
}

/** The WashData appliance behind its state sensor, compared as text like the others. */
function usePlugEntities(entityId: string | undefined): PlugEntities | null {
  const found = useHassSelector(hass => JSON.stringify(entityId ? plugEntities(entityId, hass.entities, hass.devices) : null), 'null');
  return useMemo(() => JSON.parse(found) as PlugEntities | null, [found]);
}

/** The states of a WashData appliance's sensors, as one text, so it re-renders when one of them changes. */
function usePlugStates(entities: PlugEntities | null) {
  const found = useHassSelector(hass => {
    if (!entities) return 'null';
    const states: Partial<Record<PlugRole, unknown>> = {};
    for (const [role, id] of Object.entries(entities)) {
      const state = role !== 'entry' && id ? hass.states[id] : undefined;
      if (state) states[role as PlugRole] = { state: state.state, attributes: state.attributes, last_updated: state.last_updated };
    }
    return JSON.stringify(states);
  }, 'null');
  return useMemo(() => JSON.parse(found) as Parameters<typeof plugState>[1] | null, [found]);
}

const valid = (state: string | undefined) => (state && !['unknown', 'unavailable', 'none'].includes(state) ? state : undefined);

export interface ApplianceView {
  entities: ApplianceEntities | null;
  kind: ApplianceKind;
  status: ApplianceStatus;
  busy: boolean;
  /** Reachable at all: the appliance's own connection, or its operation state. */
  online: boolean;
  /** The program running, or the one chosen for the next run, by name. */
  program?: string;
  phase?: string;
  /** 0..100 through the run, while it runs. */
  progress: number | null;
  /** Minutes left of the run, while it runs; until it starts, while it waits. */
  remaining: number | null;
  /** When it will be done, or start, as a time. */
  at: Date | null;
  doorOpen: boolean;
  /** Supplies that want filling: salt, rinse aid, i-DOS. */
  low: ('salt' | 'rinse_aid' | 'idos1' | 'idos2')[];
  /** Warning sensors that are on. */
  warnings: string[];
  /** For one behind a smart plug: what WashData learned of it. */
  plug?: PlugInfo;
}

/** How an appliance is, in a form a tile and its details draw. */
export function useAppliance(entityId: string | undefined, fallback: ApplianceKind): ApplianceView {
  const language = useLanguage();
  const plugs = usePlugEntities(entityId);
  const plugStates = usePlugStates(plugs);
  const entities = useApplianceEntities(plugs ? undefined : entityId);
  const operation = useEntity(entities?.operation);
  const power = useEntity(entities?.power);
  const powerState = useEntity(entities?.powerState);
  const door = useEntity(entities?.door);
  const doorState = useEntity(entities?.doorState);
  const progressEntity = useEntity(entities?.progress);
  const remainingEntity = useEntity(entities?.remaining);
  const estimated = useEntity(entities?.estimated);
  const startIn = useEntity(entities?.startIn);
  const finishIn = useEntity(entities?.finishIn);
  const active = useEntity(entities?.activeProgram);
  const selected = useEntity(entities?.program);
  const phaseEntity = useEntity(entities?.phase);
  const connection = useEntity(entities?.connection);
  const salt = useEntity(entities?.salt);
  const rinseAid = useEntity(entities?.rinseAid);
  const idos1 = useEntity(entities?.idos1);
  const idos2 = useEntity(entities?.idos2);
  // The warnings on, as one text: re-rendered when one comes or goes.
  const warningsOn = useHassSelector(hass => (entities?.warnings ?? []).filter(id => hass.states[id]?.state === 'on').join(' '), '');
  const now = useTick(30_000);

  const powerOn = power ? power.state === 'on' : powerState ? powerState.state === 'on' : undefined;
  const status = applianceStatus(valid(operation?.state), powerOn);
  const busy = isBusy(status);
  const kind = applianceKind(selected?.attributes.options ?? active?.attributes.options, fallback);
  const programKey = valid(active?.state) ?? (status === 'off' ? undefined : valid(selected?.state));
  const minutes = (entity: typeof remainingEntity) =>
    durationMinutes(valid(entity?.state), entity?.attributes.unit_of_measurement as string | undefined);
  // Home Connect counts down only while it runs; its estimate stands in where there is no count.
  const left = busy ? (minutes(remainingEntity) ?? minutes(estimated)) : null;
  const wait = status === 'delayed' ? (minutes(startIn) ?? minutes(finishIn)) : null;
  const remaining = left ?? wait;
  // The sensors' own last update is when they were counted from.
  const counted = Date.parse((busy ? (remainingEntity?.last_updated ?? estimated?.last_updated) : startIn?.last_updated) ?? '');
  const from = Number.isFinite(counted) ? Math.max(counted, now - 60_000) : now;
  const at = remaining !== null && remaining > 0 ? new Date(Math.round((from + remaining * 60_000) / 60_000) * 60_000) : null;
  const doorOpen = door?.state === 'on' || ['open', 'ajar'].includes(doorState?.state ?? '');
  const low = (
    [
      ['salt', salt],
      ['rinse_aid', rinseAid],
      ['idos1', idos1],
      ['idos2', idos2],
    ] as const
  )
    .filter(([, entity]) => lowLevel(entity?.state))
    .map(([name]) => name);

  if (plugs && plugStates) {
    // Behind a smart plug: WashData's sensors say all there is.
    const plug = plugState(plugs, plugStates, now);
    return {
      entities: null,
      kind: plug.kind,
      status: plug.status,
      busy: isBusy(plug.status),
      online: plugStates.state !== undefined && plug.status !== 'unknown',
      program: plug.program ?? undefined,
      phase: plug.phase ?? undefined,
      progress: plug.progress,
      remaining: plug.remaining,
      at: plug.at,
      doorOpen: false,
      low: [],
      warnings: [],
      plug: plug.info,
    };
  }

  return {
    entities,
    kind,
    status,
    busy,
    online: connection ? connection.state === 'on' : Boolean(operation) && operation?.state !== 'unavailable',
    program: programName(programKey, language),
    phase: busy ? phaseName(valid(phaseEntity?.state), language) : undefined,
    progress: busy ? percent(valid(progressEntity?.state)) : status === 'finished' ? 100 : null,
    remaining,
    at,
    doorOpen,
    low,
    warnings: warningsOn.split(' ').filter(Boolean),
  };
}
