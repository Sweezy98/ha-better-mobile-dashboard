import { useEffect, useState } from 'react';
import { getHass } from '../ha/store';

export interface Forecast {
  datetime: string;
  condition?: string;
  temperature?: number;
  templow?: number;
  precipitation?: number;
  precipitation_probability?: number;
}

/**
 * A weather entity's forecast. Since 2024 it is not an attribute but a
 * subscription; daily where the provider has it, else twice daily, else hourly.
 */
export function useForecast(entityId: string | null | undefined, kind: 'daily' | 'hourly' = 'daily'): Forecast[] | null {
  const [forecast, setForecast] = useState<Forecast[] | null>(null);
  useEffect(() => {
    const hass = getHass();
    if (!entityId || !hass) return;
    const features = (hass.states[entityId]?.attributes.supported_features as number | undefined) ?? 0;
    // WeatherEntityFeature: 1 daily, 2 hourly, 4 twice daily.
    const type =
      kind === 'hourly'
        ? features & 2
          ? 'hourly'
          : null
        : features & 1
          ? 'daily'
          : features & 4
            ? 'twice_daily'
            : features & 2
              ? 'hourly'
              : null;
    if (!type) return;
    let off: (() => void) | undefined;
    let cancelled = false;
    hass.connection
      .subscribeMessage<{ forecast: Forecast[] }>(message => setForecast(message.forecast ?? []), {
        type: 'weather/subscribe_forecast',
        entity_id: entityId,
        forecast_type: type,
      })
      .then(
        unsubscribe => {
          if (cancelled) unsubscribe();
          else off = unsubscribe;
        },
        () => undefined
      );
    return () => {
      cancelled = true;
      off?.();
    };
  }, [entityId, kind]);
  return forecast;
}
