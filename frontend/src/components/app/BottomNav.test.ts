import { describe, expect, it } from 'vitest';
import { barPages } from './BottomNav';
import { PAGES } from '../../layout/types';

describe('the bottom bar', () => {
  it('holds every page while six fit', () => {
    expect(barPages(['home', 'rooms', 'media'], 'home')).toEqual({ bar: ['home', 'rooms', 'media'], more: [] });
    const six = ['home', 'rooms', 'climate', 'security', 'media', 'system'] as const;
    expect(barPages([...six], 'home')).toEqual({ bar: [...six], more: [] });
  });

  it('holds five and More when there are more', () => {
    const { bar, more } = barPages([...PAGES], 'home');
    expect(bar).toEqual(['home', 'rooms', 'climate', 'security', 'media']);
    expect(more).toEqual(['intercom', 'energy', 'system']);
  });

  it('gives a page opened from More the last place while it is open', () => {
    expect(barPages([...PAGES], 'energy').bar).toEqual(['home', 'rooms', 'climate', 'security', 'energy']);
    expect(barPages([...PAGES], 'rooms').bar).toEqual(['home', 'rooms', 'climate', 'security', 'media']);
  });
});
