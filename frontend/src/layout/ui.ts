import { useSyncExternalStore } from 'react';
import type { PageId } from './types';

/**
 * What is on screen: the page, the room opened on it, whether the user is
 * editing, and which sheet is up. Kept outside React so any tile can open a
 * sheet without a context reaching it, and outside the layout because none
 * of it is saved -- except the page, remembered per device.
 */
export type SheetRequest =
  | { kind: 'entity'; entityId: string }
  | { kind: 'customize' }
  | { kind: 'more' }
  | { kind: 'pick'; target: 'favorites' | 'quick_actions' }
  | { kind: 'weather'; entityId: string }
  | { kind: 'notifications' }
  | { kind: 'people' }
  | { kind: 'openings' }
  | { kind: 'travel' }
  | { kind: 'appliance'; entityId: string }
  | { kind: 'cover'; entityId: string }
  | { kind: 'music'; entityId: string }
  | { kind: 'cinema'; index: number };

interface UiState {
  page: PageId;
  room: string | null;
  editing: boolean;
  sheet: SheetRequest | null;
}

const PAGE_KEY = 'better-mobile-dashboard:page';

function storedPage(): PageId {
  try {
    return (window.localStorage.getItem(PAGE_KEY) as PageId | null) ?? 'home';
  } catch {
    return 'home';
  }
}

let state: UiState = { page: storedPage(), room: null, editing: false, sheet: null };
const listeners = new Set<() => void>();

function set(patch: Partial<UiState>): void {
  state = { ...state, ...patch };
  listeners.forEach(listener => listener());
}

export function useUi(): UiState {
  return useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state
  );
}

export function goTo(page: PageId): void {
  try {
    window.localStorage.setItem(PAGE_KEY, page);
  } catch {
    // Private mode: the page is simply not remembered.
  }
  set({ page, room: null, sheet: null });
}

export const openRoom = (room: string | null): void => set({ room });
export const setEditing = (editing: boolean): void => set({ editing });
export const openSheet = (sheet: SheetRequest): void => set({ sheet });
export const closeSheet = (): void => set({ sheet: null });
export const openEntity = (entityId: string): void => set({ sheet: { kind: 'entity', entityId } });
