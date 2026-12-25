import { afterEach, describe, expect, it } from 'vitest';
import { hasIconSet, needsIconSet } from './iconSets';

// The sets register on `window`; the tests run without a page, so `window` is the global here.
const w = globalThis as unknown as { customIcons?: Record<string, unknown>; customIconsets?: Record<string, unknown> };
(globalThis as unknown as { window: unknown }).window = globalThis;

describe('icon sets', () => {
  afterEach(() => {
    delete w.customIcons;
    delete w.customIconsets;
  });

  it('wants a custom set that is not there, and never Material Design Icons', () => {
    expect(needsIconSet('hue:bulb-group-ceiling')).toBe(true);
    expect(needsIconSet('mdi:lightbulb')).toBe(false);
    expect(needsIconSet('hass:lightbulb')).toBe(false);
    expect(needsIconSet('')).toBe(false);
    expect(needsIconSet(undefined)).toBe(false);
  });

  it('knows a set by either way it registers', () => {
    w.customIcons = { hue: {} };
    w.customIconsets = { phu: () => undefined };
    expect(hasIconSet('hue') && hasIconSet('phu')).toBe(true);
    expect(needsIconSet('hue:bulb')).toBe(false);
    expect(needsIconSet('si:spotify')).toBe(true);
  });
});
