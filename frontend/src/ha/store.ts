import { useSyncExternalStore } from 'react';
import type { Hass, HassEntity } from './types';

/**
 * The `hass` object, outside React.
 *
 * Home Assistant replaces it on every state change in the house -- dozens of
 * times a minute. Rendering the app from it directly would redraw every tile
 * each time. Instead components subscribe through selectors, and React only
 * re-renders those whose selected value changed. Home Assistant keeps the
 * same object for an entity whose state did not change, and the same
 * registry objects until a registry changes, so selecting `states[id]` or
 * `entities` is cheap and stable.
 *
 * A selector must return something stable: a state object, a registry, a
 * primitive. A list built in the selector is new on every call and would
 * re-render forever -- return a joined string and split it instead.
 */
let current: Hass | null = null;
const listeners = new Set<() => void>();

export function setHass(hass: Hass | null): void {
  if (hass === current) return;
  current = hass;
  listeners.forEach(listener => listener());
}

export function getHass(): Hass | null {
  return current;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Every new `hass`, outside React: for Home Assistant's own elements, which take it as a property. */
export function subscribeHass(listener: (hass: Hass | null) => void): () => void {
  const call = () => listener(current);
  listeners.add(call);
  return () => listeners.delete(call);
}

export function useHassSelector<T>(selector: (hass: Hass) => T, fallback: T): T {
  return useSyncExternalStore(subscribe, () => (current ? selector(current) : fallback));
}

export function useHassReady(): boolean {
  return useSyncExternalStore(subscribe, () => current !== null);
}

export function useEntity(entityId: string | undefined | null): HassEntity | undefined {
  return useHassSelector(hass => (entityId ? hass.states[entityId] : undefined), undefined);
}

const EMPTY = {};

export function useStates(): Record<string, HassEntity> {
  return useHassSelector(hass => hass.states, EMPTY as Record<string, HassEntity>);
}

export function useRegistries() {
  const entities = useHassSelector(hass => hass.entities, EMPTY as Hass['entities']);
  const devices = useHassSelector(hass => hass.devices, EMPTY as Hass['devices']);
  const areas = useHassSelector(hass => hass.areas, EMPTY as Hass['areas']);
  const floors = useHassSelector(hass => hass.floors, EMPTY as Hass['floors']);
  return { entities, devices, areas, floors };
}

export function useLanguage(): string {
  return useHassSelector(hass => hass.locale?.language || hass.language || 'en', 'en');
}

export function useIsAdmin(): boolean {
  return useHassSelector(hass => Boolean(hass.user?.is_admin), false);
}

export function callService(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>) {
  return current?.callService(domain, service, data, target) ?? Promise.resolve();
}

export function callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T> {
  if (!current) return Promise.reject(new Error('not connected'));
  return current.callWS<T>(message);
}
