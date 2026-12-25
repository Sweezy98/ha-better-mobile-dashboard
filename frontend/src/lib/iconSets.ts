/**
 * Custom icon sets -- hass-hue-icons ("hue:"), custom-brand-icons ("phu:"),
 * Better Lighting's own and the like. Each is a dashboard resource that
 * registers itself on `window.customIcons` (or the older
 * `window.customIconsets`) when it loads. Home Assistant loads those
 * resources only with a Lovelace dashboard, so in this panel, opened
 * straight from the sidebar or as the start page, the set is not there and
 * `ha-icon` draws nothing.
 *
 * So the first time the dashboard meets an icon of a set that is not
 * there, it loads the dashboard resources Lovelace would -- the modules,
 * each once, as Lovelace does -- and every icon is drawn again once they
 * have loaded (`ha-icon` does not look again by itself).
 */
import { useSyncExternalStore } from 'react';
import { callWS } from '../ha/store';

interface IconSetsWindow {
  customIcons?: Record<string, unknown>;
  customIconsets?: Record<string, unknown>;
}

/** Home Assistant's own prefixes: Material Design Icons, under either name. */
const BUILT_IN = new Set(['mdi', 'hass']);

/** Whether an icon set is there, by its prefix. */
export function hasIconSet(prefix: string): boolean {
  const sets = window as unknown as IconSetsWindow;
  return Boolean(sets.customIcons?.[prefix] ?? sets.customIconsets?.[prefix]);
}

/** Whether an icon name is of a custom set that is not there yet. */
export function needsIconSet(icon: string | null | undefined): boolean {
  const at = icon?.indexOf(':') ?? -1;
  if (!icon || at <= 0) return false;
  const prefix = icon.slice(0, at);
  return !BUILT_IN.has(prefix) && !hasIconSet(prefix);
}

let loading: Promise<void> | null = null;
let version = 0;
const listeners = new Set<() => void>();

/** A module the page has already, by its address, so it is not added twice. */
const loaded = (url: string): boolean =>
  Array.from(document.querySelectorAll<HTMLScriptElement>('script[type="module"]')).some(
    script => script.getAttribute('src') === url || script.src === new URL(url, location.href).href
  );

const loadModule = (url: string): Promise<void> =>
  new Promise(resolve => {
    if (loaded(url)) return resolve();
    const script = document.createElement('script');
    script.type = 'module';
    script.async = true;
    // A resource that fails is no reason to keep the others waiting.
    script.onload = script.onerror = () => resolve();
    script.src = url;
    document.body.appendChild(script);
  });

/** Load the dashboard resources once, then draw every icon again. */
export function loadIconSets(): Promise<void> {
  loading ??= callWS<{ type: string; url: string }[]>({ type: 'lovelace/resources' })
    .then(resources =>
      Promise.all(resources.filter(resource => resource.type === 'module' && resource.url).map(resource => loadModule(resource.url)))
    )
    .catch(() => undefined)
    .then(() => {
      version += 1;
      listeners.forEach(listener => listener());
    });
  return loading;
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Counts up once the icon sets have loaded: a key that draws an icon again. */
export const useIconSetsVersion = (): number => useSyncExternalStore(subscribe, () => version);
