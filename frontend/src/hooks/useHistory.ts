import { useEffect, useState } from 'react';
import { getHass } from '../ha/store';

export interface Point {
  t: number;
  v: number;
}

const cache = new Map<string, { at: number; points: Point[] }>();
const FRESH_MS = 5 * 60_000;

/**
 * The last `hours` of a numeric entity, for a sparkline.
 *
 * Asked of the recorder once per entity every few minutes at most, and kept
 * for every component showing the same entity: a page of room cards would
 * otherwise ask for the same day of data a dozen times.
 */
export function useHistory(entityId: string | null | undefined, hours = 24): Point[] | null {
  const [points, setPoints] = useState<Point[] | null>(() => (entityId ? (cache.get(`${entityId}:${hours}`)?.points ?? null) : null));
  useEffect(() => {
    if (!entityId) return;
    const key = `${entityId}:${hours}`;
    const cached = cache.get(key);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (cached) setPoints(cached.points);
    if (cached && Date.now() - cached.at < FRESH_MS) return;
    const hass = getHass();
    if (!hass) return;
    let cancelled = false;
    const end = new Date();
    const start = new Date(end.getTime() - hours * 3_600_000);
    hass
      .callWS<Record<string, { s: string; lu: number }[]>>({
        type: 'history/history_during_period',
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: [entityId],
        minimal_response: true,
        no_attributes: true,
        significant_changes_only: false,
      })
      .then(result => {
        const rows = result[entityId] ?? [];
        const found = rows
          .map(row => ({ t: row.lu * 1000, v: Number(row.s) }))
          .filter(point => Number.isFinite(point.v) && Number.isFinite(point.t));
        cache.set(key, { at: Date.now(), points: found });
        if (!cancelled) setPoints(found);
      })
      .catch(() => {
        // No recorder, or not allowed: no line, nothing broken.
      });
    return () => {
      cancelled = true;
    };
  }, [entityId, hours]);
  return points;
}
