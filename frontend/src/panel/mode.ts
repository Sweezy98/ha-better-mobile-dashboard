import { useSyncExternalStore } from 'react';

/** Home Assistant's `narrow`: its sidebar is a drawer, so we draw the button that opens it. */
let narrow = false;
const listeners = new Set<() => void>();

export function setNarrow(value: boolean): void {
  if (value === narrow) return;
  narrow = value;
  listeners.forEach(listener => listener());
}

export function useNarrow(): boolean {
  return useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => narrow
  );
}

/** Which of the integration's two panels shows the app: the dashboard, or its editor (admins only). */
export type PanelMode = 'dashboard' | 'editor';
let mode: PanelMode = 'dashboard';
const modeListeners = new Set<() => void>();

export function setPanelMode(value: PanelMode): void {
  if (value === mode) return;
  mode = value;
  modeListeners.forEach(listener => listener());
}

export function usePanelMode(): PanelMode {
  return useSyncExternalStore(
    listener => {
      modeListeners.add(listener);
      return () => modeListeners.delete(listener);
    },
    () => mode
  );
}
