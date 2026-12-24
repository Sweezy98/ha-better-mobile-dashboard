/**
 * The few hooks and formatters Better Wall Dashboard's components use, on
 * this dashboard's own store -- so components ported from it (the weather
 * sheet's barometer, moon and lightning) keep their code as it is there.
 */
import { useEffect, useState } from 'react';
import { callWS, useHassReady, useHassSelector } from '../ha/store';
import { useNow } from '../hooks/useNow';

export { useEntity, useLanguage } from '../ha/store';
export { useT } from '../lib/i18n';
export { formatNumber } from './support';

export const useTick = (ms: number): number => useNow(ms);

export const useLatitude = (): number | undefined => useHassSelector(hass => hass.config?.latitude as number | undefined, undefined);

const UNAVAILABLE = new Set(['unavailable', 'unknown', '']);

export function toNumber(state: string | undefined | null): number | null {
  if (state == null || UNAVAILABLE.has(state)) return null;
  const value = Number(state);
  return Number.isFinite(value) ? value : null;
}

export function formatTime(date: Date, language: string, hour12?: boolean): string {
  return new Intl.DateTimeFormat(language, { hour: '2-digit', minute: '2-digit', hour12 }).format(date);
}

export function formatWeekday(date: Date, language: string, style: 'short' | 'long' = 'short'): string {
  return new Intl.DateTimeFormat(language, { weekday: style }).format(date).replace(/\.$/, '');
}

export function formatRelative(date: Date, language: string, now = Date.now()): string {
  const seconds = Math.round((date.getTime() - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(language, { numeric: 'auto' });
  const abs = Math.abs(seconds);
  if (abs < 60) return rtf.format(seconds, 'second');
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), 'minute');
  if (abs < 86400) return rtf.format(Math.round(seconds / 3600), 'hour');
  return rtf.format(Math.round(seconds / 86400), 'day');
}

export function startOfDay(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

/**
 * The lowest and highest value an attribute had over the last `hours` -- a
 * weather entity's pressure, which is no sensor of its own. Asked once.
 */
export function useAttributeRange(entityId: string, attribute: string, hours: number): { min: number; max: number } | null {
  const ready = useHassReady();
  const [range, setRange] = useState<{ key: string; value: { min: number; max: number } | null } | null>(null);
  const key = `${entityId}|${attribute}|${hours}`;
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    callWS<Record<string, { a?: Record<string, unknown> }[]>>({
      type: 'history/history_during_period',
      entity_ids: [entityId],
      start_time: new Date(Date.now() - hours * 3_600_000).toISOString(),
      minimal_response: false,
      no_attributes: false,
      significant_changes_only: false,
    })
      .then(result => {
        if (cancelled) return;
        const values = (result[entityId] ?? []).map(state => Number(state.a?.[attribute])).filter(Number.isFinite);
        setRange({ key, value: values.length ? { min: Math.min(...values), max: Math.max(...values) } : null });
      })
      .catch(() => !cancelled && setRange({ key, value: null }));
    return () => {
      cancelled = true;
    };
  }, [ready, entityId, attribute, hours, key]);
  return range?.key === key ? range.value : null;
}

export function formatMinutes(minutes: number, language: string): string {
  const whole = Math.max(0, Math.round(minutes));
  const hours = Math.floor(whole / 60);
  const rest = whole % 60;
  const unit = (value: number, kind: 'hour' | 'minute') =>
    new Intl.NumberFormat(language, { style: 'unit', unit: kind, unitDisplay: 'short' }).format(value);
  if (!hours) return unit(rest, 'minute');
  return rest ? `${unit(hours, 'hour')} ${unit(rest, 'minute')}` : unit(hours, 'hour');
}

/** Minutes, from a duration sensor's state and unit. */
export function durationToMinutes(state: string | undefined, unit: string | undefined): number | null {
  const value = toNumber(state);
  if (value === null) return null;
  switch (unit) {
    case 's':
      return value / 60;
    case 'h':
      return value * 60;
    case 'd':
      return value * 1440;
    default:
      return value;
  }
}
