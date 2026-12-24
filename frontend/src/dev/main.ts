/**
 * The dev server's entry (index.html). Not part of the build Home Assistant
 * loads: that starts at panel/boot.ts.
 *
 * `?mock` draws a made-up house. Without it, the dashboard talks to the
 * Home Assistant in `.env` (VITE_HA_URL, VITE_HA_TOKEN), which needs this
 * integration installed for the layout.
 */
import * as mdi from '@mdi/js';
import { createConnection, createLongLivedTokenAuth, subscribeEntities, type HassEntities } from 'home-assistant-js-websocket';
import '../panel/boot';
import { setIconFallback } from '../components/base/Icon';
import type { Hass } from '../ha/types';
import { createMockHass } from './mock';

// The icons Home Assistant would draw, from the same set it uses.
const paths = mdi as unknown as Record<string, string>;
setIconFallback(name => {
  const key = 'mdi' + name.replace(/^mdi:/, '').replace(/(^|-)([a-z0-9])/g, (_m, _dash, c: string) => c.toUpperCase());
  return paths[key];
});

const panel = document.querySelector('better-mobile-dashboard-panel') as (HTMLElement & { hass: Hass; narrow: boolean }) | null;

async function connectToHomeAssistant(): Promise<void> {
  const url = import.meta.env.VITE_HA_URL as string | undefined;
  const token = import.meta.env.VITE_HA_TOKEN as string | undefined;
  if (!url || !token || !panel) {
    document.body.insertAdjacentHTML(
      'beforeend',
      '<p style="color:#ccc;font-family:sans-serif;padding:16px">Set VITE_HA_URL and VITE_HA_TOKEN in frontend/.env, or open <a style="color:#4aa8e0" href="?mock">?mock</a>.</p>'
    );
    return;
  }
  const connection = await createConnection({ auth: createLongLivedTokenAuth(url, token) });
  const list = <T>(type: string) => connection.sendMessagePromise<T>({ type });
  const [entityList, deviceList, areaList, floorList, user] = await Promise.all([
    list<{ entity_id: string }[]>('config/entity_registry/list'),
    list<{ id: string }[]>('config/device_registry/list'),
    list<{ area_id: string }[]>('config/area_registry/list'),
    list<{ floor_id: string }[]>('config/floor_registry/list'),
    list<Hass['user']>('auth/current_user'),
  ]);
  const byKey = <T>(items: T[], key: keyof T) => Object.fromEntries(items.map(item => [item[key] as string, item]));
  const base = {
    entities: byKey(entityList, 'entity_id'),
    devices: byKey(deviceList, 'id'),
    areas: byKey(areaList, 'area_id'),
    floors: byKey(floorList, 'floor_id'),
    user,
    language: navigator.language.split('-')[0],
    config: { unit_system: { temperature: '°C' } },
    connection,
    callService: (domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>) =>
      connection.sendMessagePromise({ type: 'call_service', domain, service, service_data: data, target }),
    callWS: <T>(message: { type: string }) => connection.sendMessagePromise<T>(message),
    hassUrl: (path = '') => new URL(path, url).toString(),
  } as unknown as Hass;
  subscribeEntities(connection, (states: HassEntities) => {
    panel.hass = { ...base, states: states as unknown as Hass['states'] };
  });
}

if (panel) {
  (panel as unknown as { panel: unknown }).panel = {
    config: { mode: new URLSearchParams(location.search).has('editor') ? 'editor' : 'dashboard' },
  };
  panel.narrow = window.innerWidth < 870;
  if (new URLSearchParams(location.search).has('mock')) {
    panel.hass = createMockHass(hass => {
      panel.hass = hass;
    });
  } else {
    void connectToHomeAssistant();
  }
}
