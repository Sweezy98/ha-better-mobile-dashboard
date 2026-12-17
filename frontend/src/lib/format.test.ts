import { describe, expect, it } from 'vitest';
import { lightColor, relativeTime } from './format';
import { translate } from './i18n';

const t = (key: Parameters<typeof translate>[1], values?: Record<string, string | number>) => translate('en', key, values);

describe('format', () => {
  it('says how long ago', () => {
    const now = Date.parse('2026-12-17T12:00:00Z');
    expect(relativeTime('2026-12-17T11:59:40Z', t, now)).toBe('just now');
    expect(relativeTime('2026-12-17T11:30:00Z', t, now)).toBe('30 min ago');
    expect(relativeTime('2026-12-17T09:00:00Z', t, now)).toBe('3 h ago');
    expect(relativeTime(null, t, now)).toBe('never');
  });
  it('draws a white light warm and a coloured one in its colour', () => {
    expect(lightColor({ rgb_color: [255, 250, 245] })).toBe('#ffb43c');
    expect(lightColor({ rgb_color: [0, 120, 255] })).toBe('rgb(0, 120, 255)');
  });
});
