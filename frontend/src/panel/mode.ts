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
