import { useEffect, useSyncExternalStore } from 'react';
import { getHass, useHassReady } from '../ha/store';

export interface Notification {
  notification_id: string;
  title?: string | null;
  message: string;
  created_at: string;
}

/**
 * Home Assistant's persistent notifications, subscribed once for the whole
 * app however many components show them.
 */
let items: Notification[] = [];
const listeners = new Set<() => void>();
let users = 0;
let stop: (() => void) | null = null;

function emit(): void {
  listeners.forEach(listener => listener());
}

function start(): void {
  const hass = getHass();
  if (!hass || stop) return;
  const map = new Map<string, Notification>();
  let cancelled = false;
  const pending = hass.connection.subscribeMessage<{ type: string; notifications: Record<string, Notification> }>(
    message => {
      if (message.type === 'current') map.clear();
      for (const [id, item] of Object.entries(message.notifications ?? {})) {
        if (message.type === 'removed') map.delete(id);
        else map.set(id, item);
      }
      items = [...map.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
      emit();
    },
    { type: 'persistent_notification/subscribe' }
  );
  stop = () => {
    cancelled = true;
    void pending.then(off => off()).catch(() => undefined);
  };
  void pending.catch(() => {
    if (!cancelled) stop = null;
  });
}

export function useNotifications(): Notification[] {
  const ready = useHassReady();
  useEffect(() => {
    if (!ready) return;
    users += 1;
    start();
    return () => {
      users -= 1;
      if (users === 0 && stop) {
        stop();
        stop = null;
      }
    };
  }, [ready]);
  return useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => items
  );
}

export function dismissNotification(id: string): void {
  void getHass()?.callService('persistent_notification', 'dismiss', { notification_id: id });
}
