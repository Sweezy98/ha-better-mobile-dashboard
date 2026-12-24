import { useEffect, useMemo, useState } from 'react';
import { callWS, useHassReady, useHassSelector } from '../ha/store';
import { ADAPTIVE_COVER_PRO, acpEntities, targetSensorOf, type AcpEntities, type RegistryEntry } from '../wall/adaptiveCover';

/**
 * Adaptive Cover Pro's entities, read once from the full entity registry:
 * the display registry the frontend keeps leaves out the unique ids and
 * config entries its entities are told apart by. Admins only -- for anybody
 * else Home Assistant refuses, and the covers are plain covers.
 * (Better Wall Dashboard's useAdaptiveCover, kept.)
 */
let registry: Promise<RegistryEntry[]> | null = null;

function acpRegistry(): Promise<RegistryEntry[]> {
  registry ??= callWS<RegistryEntry[]>({ type: 'config/entity_registry/list' }).then(entries =>
    entries.filter(entry => entry.platform === ADAPTIVE_COVER_PRO)
  );
  registry.catch(() => {
    registry = null;
  });
  return registry;
}

/** The Adaptive Cover Pro instance steering a cover, or null where none does. */
export function useAdaptiveCover(coverId: string | undefined): AcpEntities | null {
  const ready = useHassReady();
  const [entries, setEntries] = useState<RegistryEntry[] | null>(null);
  const target = useHassSelector(hass => (coverId ? targetSensorOf(coverId, hass.states) : undefined), undefined);
  useEffect(() => {
    if (!ready || !target) return;
    let alive = true;
    acpRegistry()
      .then(list => alive && setEntries(list))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [ready, target]);
  return useMemo(() => {
    if (!target || !entries) return null;
    const entryId = entries.find(entry => entry.entity_id === target)?.config_entry_id;
    return entryId ? acpEntities(entries, entryId) : null;
  }, [target, entries]);
}
