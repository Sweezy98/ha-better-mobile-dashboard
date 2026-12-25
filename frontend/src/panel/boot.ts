/**
 * The app's entry: defines the panel element Home Assistant creates, and
 * which it hands `hass`, `narrow`, `route` and `panel`. `hass` goes to the
 * store outside React (ha/store), from where each component takes only
 * what it shows.
 */
import { attach, detach } from './mount';
import { setEntryUrl } from './entry';
import { setNarrow, setPanelMode } from './mode';
import { setHass } from '../ha/store';
import { leaveDashboard } from '../layout/ui';
import type { Hass } from '../ha/types';

class MobileDashboardPanel extends HTMLElement {
  route?: unknown;
  private _panel: { config?: { mode?: string } } | undefined;
  private _hass: Hass | null = null;
  private _narrow = false;

  get hass(): Hass | null {
    return this._hass;
  }

  set hass(value: Hass | null) {
    this._hass = value;
    if (this.isConnected) setHass(value);
  }

  get panel(): unknown {
    return this._panel;
  }

  set panel(value: unknown) {
    this._panel = value as { config?: { mode?: string } } | undefined;
    if (this.isConnected) this.applyMode();
  }

  /** The editor's panel and the dashboard's are one element, told apart by their config. */
  private applyMode(): void {
    setPanelMode(this._panel?.config?.mode === 'editor' ? 'editor' : 'dashboard');
  }

  get narrow(): boolean {
    return this._narrow;
  }

  set narrow(value: boolean) {
    this._narrow = Boolean(value);
    if (this.isConnected) setNarrow(this._narrow);
  }

  connectedCallback(): void {
    // Home Assistant may have set these before this class was defined,
    // leaving plain properties that shadow the setters above.
    for (const key of ['narrow', 'hass', 'panel'] as const) {
      if (!Object.prototype.hasOwnProperty.call(this, key)) continue;
      const value = (this as unknown as Record<string, unknown>)[key];
      delete (this as unknown as Record<string, unknown>)[key];
      (this as unknown as Record<string, unknown>)[key] = value;
    }
    attach(this);
    this.applyMode();
    setNarrow(this._narrow);
    setHass(this._hass);
  }

  disconnectedCallback(): void {
    detach(this);
    // Another of Home Assistant's pages opened: next time, the dashboard opens at home.
    leaveDashboard();
  }
}

declare global {
  // Set by the loader Home Assistant loads (see entryLoader in vite.config.ts).
  var __betterMobileDashboardEntry: string | undefined;
}

setEntryUrl(globalThis.__betterMobileDashboardEntry ?? import.meta.url);
// Two copies of the app will happen -- a cached one and a new one after an
// upgrade -- and a second define() would throw.
if (!customElements.get('better-mobile-dashboard-panel')) customElements.define('better-mobile-dashboard-panel', MobileDashboardPanel);
