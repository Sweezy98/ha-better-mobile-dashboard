import { getEntryUrl } from '../panel/entry';

/**
 * Reload the dashboard past the app's cache -- a phone has no hard refresh.
 *
 * Not by emptying every cache and unregistering the service worker: that
 * throws away Home Assistant's whole precached frontend, megabytes over
 * mobile data, and reloads through a worker whose cache was pulled from
 * under it (Better Wall Dashboard learned this by breaking the frontend).
 * Only cached entries that are ours, or documents -- which carry the script
 * tags naming our entry -- are deleted, the worker is asked to update, and
 * the page reloads.
 */
export async function reloadDashboard(): Promise<void> {
  const entry = getEntryUrl();
  const ours = entry ? new URL('.', entry).pathname : '/better_mobile_dashboard/';
  try {
    if ('caches' in window) {
      for (const name of await caches.keys()) {
        const cache = await caches.open(name);
        for (const request of await cache.keys()) {
          const path = new URL(request.url).pathname;
          const document = !/\.[a-z0-9]+$/i.test(path);
          if (path.startsWith(ours) || document) await cache.delete(request);
        }
      }
    }
    const registration = await navigator.serviceWorker?.getRegistration();
    await registration?.update();
  } catch {
    // Whatever could not be cleared, the reload below still does its best.
  }
  window.location.reload();
}
