import { describe, expect, it } from 'vitest';
import { move, splitNav, toggleIn } from './order';

describe('ordering', () => {
  it('moves one place, and not past either end', () => {
    expect(move(['a', 'b', 'c'], 'b', -1)).toEqual(['b', 'a', 'c']);
    expect(move(['a', 'b', 'c'], 'a', -1)).toEqual(['a', 'b', 'c']);
    expect(move(['a', 'b', 'c'], 'c', 1)).toEqual(['a', 'b', 'c']);
  });
  it('adds once and removes', () => {
    expect(toggleIn(['a'], 'a', true)).toEqual(['a']);
    expect(toggleIn(['a', 'b'], 'a', false)).toEqual(['b']);
  });
  it('keeps five in the bar, or four and More', () => {
    expect(splitNav([1, 2, 3, 4, 5], 5)).toEqual({ bar: [1, 2, 3, 4, 5], more: [] });
    expect(splitNav([1, 2, 3, 4, 5, 6, 7], 5)).toEqual({ bar: [1, 2, 3, 4], more: [5, 6, 7] });
  });
});
