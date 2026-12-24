import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { getHass, useHassReady } from '../ha/store';
import { DEFAULT_CONFIG, DEFAULT_PERSONAL, type Config, type DashboardView, type Personal } from './types';

const SUBSCRIBE = 'better_mobile_dashboard/subscribe';
const SAVE_PERSONAL = 'better_mobile_dashboard/save_personal';
const SAVE_CONFIG = 'better_mobile_dashboard/save_config';

export interface LayoutContextValue {
  view: DashboardView | null;
  error: string | null;
  config: Config;
  personal: Personal;
  isAdmin: boolean;
  /** Change the house's config -- admins only; null where it cannot be. */
  updateConfig: ((change: (config: Config) => Config) => void) | null;
  /** Change the user's own favourites, quick actions and background. */
  updatePersonal: (change: (personal: Personal) => Personal) => void;
  resetPersonal: () => Promise<void>;
  hidden: ReadonlySet<string>;
  /** Drawn in the editor, beside the form: nothing here is saved by itself. */
  preview: boolean;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

/**
 * Something saved a moment after it last changed, so moving a room five
 * places is one save, not five. While a save is on its way, the
 * subscription's echo of an earlier one must not undo the newer change on
 * screen -- echoes are ignored until the last save has been answered.
 */
function useDebouncedSave<T>(type: string, key: string) {
  const pending = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const latest = useRef<T | null>(null);
  const [local, setLocal] = useState<T | null>(null);

  const flush = useCallback(() => {
    const hass = getHass();
    const next = latest.current;
    if (!hass || !next) return;
    pending.current += 1;
    hass
      .callWS({ type, [key]: next })
      .catch(error => console.warn('Better Mobile Dashboard: not saved', error))
      .finally(() => {
        pending.current -= 1;
        if (pending.current === 0 && latest.current === next) setLocal(null);
      });
  }, [type, key]);

  const change = useCallback(
    (base: T, edit: (value: T) => T) => {
      setLocal(previous => {
        const next = edit(previous ?? latest.current ?? base);
        latest.current = next;
        return next;
      });
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, 700);
    },
    [flush]
  );

  const forget = useCallback(() => {
    window.clearTimeout(timer.current);
    latest.current = null;
    setLocal(null);
  }, []);

  return { local, change, forget };
}

/** The config and the user's own choices, kept in step with the integration. */
export const LayoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ready = useHassReady();
  const [view, setView] = useState<DashboardView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const personalSave = useDebouncedSave<Personal>(SAVE_PERSONAL, 'personal');
  const configSave = useDebouncedSave<Config>(SAVE_CONFIG, 'config');

  useEffect(() => {
    const hass = getHass();
    if (!ready || !hass) return;
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    hass.connection
      .subscribeMessage<DashboardView>(message => setView(message), { type: SUBSCRIBE })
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

  const config = configSave.local ?? view?.config ?? DEFAULT_CONFIG;
  const personal = personalSave.local ?? view?.personal ?? DEFAULT_PERSONAL;
  const isAdmin = view?.is_admin ?? false;
  const { change: changePersonal, forget: forgetPersonal } = personalSave;
  const { change: changeConfig } = configSave;
  const baseConfig = view?.config ?? DEFAULT_CONFIG;
  const basePersonal = view?.personal ?? DEFAULT_PERSONAL;

  const updatePersonal = useCallback(
    (edit: (personal: Personal) => Personal) => changePersonal(basePersonal, edit),
    [changePersonal, basePersonal]
  );
  const updateConfig = useCallback((edit: (config: Config) => Config) => changeConfig(baseConfig, edit), [changeConfig, baseConfig]);

  const resetPersonal = useCallback(async () => {
    const hass = getHass();
    if (!hass) return;
    forgetPersonal();
    await hass.callWS({ type: 'better_mobile_dashboard/reset_personal' });
  }, [forgetPersonal]);

  const hidden = useMemo(() => new Set(config.hidden_entities), [config.hidden_entities]);

  const value = useMemo<LayoutContextValue>(
    () => ({
      view,
      error,
      config,
      personal,
      isAdmin,
      updateConfig: isAdmin ? updateConfig : null,
      updatePersonal,
      resetPersonal,
      hidden,
      preview: false,
    }),
    [view, error, config, personal, isAdmin, updateConfig, updatePersonal, resetPersonal, hidden]
  );
  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
};

/**
 * The dashboard as the editor shows it beside its form: drawn from the
 * draft, every change made in it -- moving a room, hiding a tile -- a change
 * of the draft, saved with the rest when the admin saves.
 */
export const PreviewProvider: React.FC<{
  config: Config;
  onConfig: (config: Config) => void;
  personal: Personal;
  children: React.ReactNode;
}> = ({ config, onConfig, personal, children }) => {
  const [ownPersonal, setOwnPersonal] = useState(personal);
  const hidden = useMemo(() => new Set(config.hidden_entities), [config.hidden_entities]);
  const value = useMemo<LayoutContextValue>(
    () => ({
      view: { config, personal: ownPersonal, custom: false, is_admin: true },
      error: null,
      config,
      personal: ownPersonal,
      isAdmin: true,
      updateConfig: edit => onConfig(edit(config)),
      updatePersonal: edit => setOwnPersonal(current => edit(current)),
      resetPersonal: async () => setOwnPersonal(personal),
      hidden,
      preview: true,
    }),
    [config, ownPersonal, onConfig, personal, hidden]
  );
  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
};

export function useLayoutContext(): LayoutContextValue {
  const context = useContext(LayoutContext);
  if (!context) throw new Error('useLayoutContext outside LayoutProvider');
  return context;
}

export const useConfig = (): Config => useLayoutContext().config;
