import type { Hass, HassEntity } from '../ha/types';
import type { T } from './i18n';

/**
 * A state as Home Assistant says it, in the user's language and units:
 * "On", "21.5 °C", "Open". Falls back to the raw state with its unit where
 * the frontend is older than its formatters.
 */
export function formatState(hass: Hass | null, entity: HassEntity | undefined, t?: T): string {
  if (!entity) return t ? t('unavailable') : '';
  if (hass?.formatEntityState) {
    try {
      return hass.formatEntityState(entity);
    } catch {
      // A formatter that meets an entity it cannot place: say it plainly.
    }
  }
  const unit = entity.attributes.unit_of_measurement;
  if (entity.state === 'on' && t) return t('on');
  if (entity.state === 'off' && t) return t('off');
  if (entity.state === 'unavailable' && t) return t('unavailable');
  return unit ? `${entity.state} ${unit}` : entity.state;
}

export function formatAttribute(hass: Hass | null, entity: HassEntity, attribute: string): string {
  const value = entity.attributes[attribute];
  if (hass?.formatEntityAttributeValue) {
    try {
      return hass.formatEntityAttributeValue(entity, attribute);
    } catch {
      // as above
    }
  }
  return value === undefined || value === null ? '' : String(value);
}

export const toNumber = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

/** A number with the precision the registry asks for, or a sensible one. */
export function formatNumber(value: number, language: string, digits?: number): string {
  const fraction = digits ?? (Math.abs(value) >= 100 ? 0 : 1);
  return new Intl.NumberFormat(language, { maximumFractionDigits: fraction, minimumFractionDigits: Math.min(fraction, 1) }).format(value);
}

/** "just now", "5 min ago", "3 h ago", "2 d ago". */
export function relativeTime(iso: string | null | undefined, t: T, now: number): string {
  if (!iso) return t('never');
  const then = Date.parse(iso);
  if (!Number.isFinite(then)) return t('never');
  const minutes = Math.max(0, Math.round((now - then) / 60_000));
  if (minutes < 1) return t('just_now');
  if (minutes < 60) return t('min_ago', { n: minutes });
  const hours = Math.round(minutes / 60);
  if (hours < 24) return t('h_ago', { n: hours });
  return t('d_ago', { n: Math.round(hours / 24) });
}

/** The colour a light is lit in, for its icon and its tile's sheen. */
export function lightColor(attributes: Record<string, unknown> | undefined, fallback = '#ffb43c'): string {
  const rgb = attributes?.rgb_color as number[] | undefined;
  if (Array.isArray(rgb) && rgb.length === 3) {
    // Near-white from a colour bulb reads as warm white, not as grey.
    const [r, g, b] = rgb;
    if (Math.min(r, g, b) > 200) return fallback;
    return `rgb(${r}, ${g}, ${b})`;
  }
  const kelvin = attributes?.color_temp_kelvin as number | undefined;
  if (typeof kelvin === 'number') return kelvin >= 5000 ? '#d6e6ff' : kelvin >= 3800 ? '#ffe2b8' : fallback;
  return fallback;
}

/** Brightness 0..255 as a percentage. */
export const brightnessPercent = (entity: HassEntity | undefined): number => {
  if (!entity || entity.state !== 'on') return 0;
  const value = toNumber(entity.attributes.brightness);
  return value === null ? 100 : Math.max(1, Math.round((value / 255) * 100));
};

/** A picture an entity offers, absolute on this Home Assistant. */
export function entityPicture(hass: Hass | null, entity: HassEntity | undefined): string | undefined {
  const local = entity?.attributes.entity_picture_local as string | undefined;
  const picture = local || entity?.attributes.entity_picture;
  if (!picture) return undefined;
  if (/^https?:\/\//.test(picture)) return picture;
  return hass?.hassUrl ? hass.hassUrl(picture) : picture;
}
