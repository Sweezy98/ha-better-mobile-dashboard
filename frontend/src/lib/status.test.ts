import { describe, expect, it } from 'vitest';
import { badgeShown, daysUntil } from './status';
import type { StatusBadge } from '../layout/types';

const badge = (patch: Partial<StatusBadge>): StatusBadge => ({
  entity: 'x.y',
  name: '',
  icon: '',
  when: 'on',
  days: 2,
  color: '',
  ...patch,
});
const NOON = new Date(2026, 11, 24, 12).getTime();

describe('status badges', () => {
  it('reads how far away a collection is, however the sensor says it', () => {
    expect(daysUntil('In 6 Tagen', NOON)).toBe(6);
    expect(daysUntil('Heute', NOON)).toBe(0);
    expect(daysUntil('Morgen', NOON)).toBe(1);
    expect(daysUntil('Übermorgen', NOON)).toBe(2);
    expect(daysUntil('2026-12-27', NOON)).toBe(3);
    expect(daysUntil('2026-12-25T06:00:00+01:00', NOON)).toBe(1);
    expect(daysUntil('irgendwann', NOON)).toBeNull();
  });

  it('shows a mode while it is on, a door while it is open', () => {
    expect(badgeShown(badge({}), 'on')).toBe(true);
    expect(badgeShown(badge({}), 'off')).toBe(false);
    expect(badgeShown(badge({}), 'open')).toBe(true);
    expect(badgeShown(badge({}), 'closed')).toBe(false);
    expect(badgeShown(badge({}), 'unavailable')).toBe(false);
  });

  it('shows the next bin collection only while it is near', () => {
    const soon = badge({ when: 'soon', days: 2 });
    expect(badgeShown(soon, 'Morgen', NOON)).toBe(true);
    expect(badgeShown(soon, 'In 6 Tagen', NOON)).toBe(false);
    expect(badgeShown(badge({ when: 'always' }), 'In 40 Tagen', NOON)).toBe(true);
  });
});
