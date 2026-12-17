import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getHass, useHassReady } from '../ha/store';
import { DEFAULT_LAYOUT, type Layout, type LayoutView } from './types';

const SUBSCRIBE = 'better_mobile_dashboard/subscribe';
const SAVE = 'better_mobile_dashboard/save';

interface LayoutContextValue {
  view: LayoutView | null;
  error: string | null;
  layout: Layout;
  /** Change the layout: drawn at once, saved a moment later. */
  update: (change: (layout: Layout) => Layout) => void;
  /** Save it as everyone's default (admins). */
  saveDefault: () => Promise<void>;
  reset: () => Promise<void>;
  hidden: ReadonlySet<string>;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

/**
 * The user's layout, kept in step with the integration.
 *
 * A change is drawn at once and saved after a short pause, so moving a room
 * five places is one save, not five. While a save is on its way, the
 * subscription's echo of an earlier one must not undo the newer change on
 * screen -- echoes are ignored until the last save has been answered.
 */
export const LayoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ready = useHassReady();
  const [view, setView] = useState<LayoutView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [local, setLocal] = useState<Layout | null>(null);
  const pending = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const latest = useRef<Layout | null>(null);

  useEffect(() => {
    const hass = getHass();
    if (!ready || !hass) return;
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    hass.connection
      .subscribeMessage<LayoutView>(
        message => {
          if (pending.current > 0) return;
          setView(message);
          setLocal(null);
        },
        { type: SUBSCRIBE }
      )
      .then(
        off => {
          if (cancelled) off();
          else unsubscribe = off;
        },
        (err: { code?: string; message?: string }) => setError(err?.code === 'unknown_command' ? 'not_loaded' : (err?.message ?? 'error'))
      );
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [ready]);

  const layout = local ?? view?.layout ?? DEFAULT_LAYOUT;

  const flush = useCallback(() => {
    const hass = getHass();
    const next = latest.current;
    if (!hass || !next) return;
    pending.current += 1;
    hass
      .callWS<{ layout: Layout }>({ type: SAVE, layout: next })
      .then(result => {
        if (latest.current === next) setView(current => (current ? { ...current, layout: result.layout, custom: true } : current));
      })
      .finally(() => {
        pending.current -= 1;
      });
  }, []);

  const update = useCallback(
    (change: (layout: Layout) => Layout) => {
      setLocal(previous => {
        const next = change(previous ?? latest.current ?? view?.layout ?? DEFAULT_LAYOUT);
        latest.current = next;
        return next;
      });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, 700);
    },
    [flush, view]
  );

  const saveDefault = useCallback(async () => {
    const hass = getHass();
    if (!hass) return;
    await hass.callWS({ type: SAVE, layout, default: true });
  }, [layout]);

  const reset = useCallback(async () => {
    const hass = getHass();
    if (!hass) return;
    window.clearTimeout(timer.current);
    latest.current = null;
    setLocal(null);
    await hass.callWS({ type: 'better_mobile_dashboard/reset' });
  }, []);

  const hidden = useMemo(() => new Set(layout.hidden_entities), [layout.hidden_entities]);

  const value = useMemo(
    () => ({ view, error, layout, update, saveDefault, reset, hidden }),
    [view, error, layout, update, saveDefault, reset, hidden]
  );
  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
};

export function useLayoutContext(): LayoutContextValue {
  const context = useContext(LayoutContext);
  if (!context) throw new Error('useLayoutContext outside LayoutProvider');
  return context;
}

export const useLayout = (): Layout => useLayoutContext().layout;
