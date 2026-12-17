import { useEffect, useState } from 'react';

/** The time, moved on every `ms` -- for "5 min ago", without calling Date.now() in render. */
export function useNow(ms = 60_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(timer);
  }, [ms]);
  return now;
}
