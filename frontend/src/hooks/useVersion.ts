import { useEffect, useState } from 'react';
import { getHass, useHassReady } from '../ha/store';
import { runningFingerprint } from '../panel/entry';

export interface VersionInfo {
  version: string | null;
  /** A newer build is installed than the one this page runs. */
  stale: boolean;
}

/** Whether the installed build is newer than the one running, asked when the page shows. */
export function useVersion(): VersionInfo {
  const ready = useHassReady();
  const [info, setInfo] = useState<VersionInfo>({ version: null, stale: false });
  useEffect(() => {
    const hass = getHass();
    if (!ready || !hass) return;
    let cancelled = false;
    hass
      .callWS<{ app: string; version: string }>({ type: 'better_mobile_dashboard/version' })
      .then(result => {
        const running = runningFingerprint();
        if (!cancelled) setInfo({ version: result.version, stale: Boolean(running && result.app !== 'missing' && result.app !== running) });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [ready]);
  return info;
}
