import { useSyncExternalStore } from 'react';
import type { PageId } from './types';
import { forgetBack, pushBack } from '../lib/back';

/**
 * What is on screen: the page, the room opened on it, whether the user is
 * editing, and which sheet is up. Kept outside React so any tile can open a
 * sheet without a context reaching it, and outside the layout because none
 * of it is saved.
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

// Every opening of the app starts at home, as a phone's own apps do: the
// page last open is where somebody was, not where they are going.
let state: UiState = { page: 'home', room: null, editing: false, sheet: null };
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

/**
 * Each page opened is a step back: the phone's back button or gesture goes
 * to the page before, and the one before that, as in any app -- and leaves
 * the dashboard only from the page it opened on. (A sheet or a room open
 * over a page closes first: those are steps of their own.)
 */
const visited: (() => void)[] = [];

export function goTo(page: PageId): void {
  const previous = state.page;
  // Editing is the home page's: favourites and quick actions.
  set({ page, room: null, sheet: null, editing: false });
  if (page === previous) return;
  visited.push(
    pushBack(() => {
      visited.pop();
      set({ page: previous, room: null, sheet: null, editing: false });
    })
  );
}

export const openRoom = (room: string | null): void => set({ room });
export const setEditing = (editing: boolean): void => set({ editing });
export const openSheet = (sheet: SheetRequest): void => set({ sheet });
export const closeSheet = (): void => set({ sheet: null });
export const openEntity = (entityId: string): void => set({ sheet: { kind: 'entity', entityId } });

/**
 * Left for another of Home Assistant's pages: opened again, the dashboard is
 * at home, as after a while in the background -- whatever was open is not
 * kept, nor the way back through it.
 */
export function leaveDashboard(): void {
  forgetBack();
  visited.length = 0;
  set({ page: 'home', room: null, sheet: null, editing: false });
}

/**
 * Back from the background after a while -- the app switched away from and
 * opened again, without the page reloading -- the dashboard is at home
 * again, with nothing left open over it.
 */
const AWAY_MS = 10 * 60_000;
let hiddenAt: number | null = null;
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      hiddenAt = Date.now();
      return;
    }
    if (hiddenAt !== null && Date.now() - hiddenAt >= AWAY_MS) {
      // Home again, and the pages visited before are no way back any more.
      while (visited.length) visited.pop()?.();
      set({ page: 'home', room: null, sheet: null, editing: false });
    }
    hiddenAt = null;
  });
}
