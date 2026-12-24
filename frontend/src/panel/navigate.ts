/**
 * Moving to another of Home Assistant's pages without a reload, as its own
 * links do: a new history entry, then `location-changed`, which its router
 * listens for.
 */
export function navigateHa(path: string): void {
  window.history.pushState(null, '', path);
  window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
}

export const EDITOR_PATH = '/better-mobile-dashboard-editor';
export const DASHBOARD_PATH = '/better-mobile-dashboard';

export const openEditor = (): void => navigateHa(EDITOR_PATH);
export const openDashboard = (): void => navigateHa(DASHBOARD_PATH);
