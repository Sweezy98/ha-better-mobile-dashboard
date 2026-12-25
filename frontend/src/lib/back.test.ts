import { beforeEach, describe, expect, it, vi } from 'vitest';

/*
 * A browser's history, as much as back.ts uses: entries, a place in them,
 * pushState/replaceState at once, and go() later -- as browsers do -- with
 * one popstate when it lands.
 */
function fakeHistory() {
  const entries: unknown[] = ['previous page', 'dashboard'];
  let index = 1;
  let onPop: (() => void) | null = null;
  const history = {
    get state() {
      return entries[index];
    },
    get length() {
      return entries.length;
    },
    pushState(state: unknown) {
      entries.splice(index + 1);
      entries.push(state);
      index += 1;
    },
    replaceState(state: unknown) {
      entries[index] = state;
    },
    go(steps: number) {
      setTimeout(() => {
        index = Math.max(0, index + steps);
        onPop?.();
      }, 0);
    },
    back() {
      this.go(-1);
    },
  };
  const window = {
    history,
    addEventListener: (_type: string, listener: () => void) => {
      onPop = listener;
    },
  };
  return { window, at: () => index, back: () => history.back() };
}

let fake: ReturnType<typeof fakeHistory>;
let pushBack: (onBack: () => void) => () => void;

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  fake = fakeHistory();
  vi.stubGlobal('window', fake.window);
  ({ pushBack } = await import('./back'));
});

describe('pushBack', () => {
  it('steps back over its entry when closed another way', () => {
    const release = pushBack(() => undefined);
    expect(fake.at()).toBe(2);
    release();
    vi.runAllTimers();
    expect(fake.at()).toBe(1);
  });

  it('closes the topmost on back', () => {
    const closed = vi.fn();
    pushBack(closed);
    fake.back();
    vi.runAllTimers();
    expect(closed).toHaveBeenCalledOnce();
    expect(fake.at()).toBe(1);
  });

  // The bug: a sheet opened from a sheet. The old one's step back landed
  // after the new one's entry was pushed, took that, and closing the new
  // one then stepped off the dashboard to the page before it.
  it('hands a closing sheet’s entry to the one that replaces it, and never steps off the dashboard', () => {
    const first = pushBack(() => undefined);
    first();
    const second = pushBack(() => undefined);
    vi.runAllTimers();
    expect(fake.at()).toBe(2);
    second();
    vi.runAllTimers();
    expect(fake.at()).toBe(1);
  });

  it('still closes the replacing sheet on back', () => {
    const first = pushBack(() => undefined);
    first();
    const closed = vi.fn();
    pushBack(closed);
    vi.runAllTimers();
    fake.back();
    vi.runAllTimers();
    expect(closed).toHaveBeenCalledOnce();
    expect(fake.at()).toBe(1);
  });
});

describe('forgetBack', () => {
  it('lets go of everything open without stepping back', async () => {
    const { forgetBack } = await import('./back');
    const closed = vi.fn();
    const release = pushBack(closed);
    const at = fake.at();
    forgetBack();
    release();
    vi.runAllTimers();
    expect(fake.at()).toBe(at);
    fake.back();
    vi.runAllTimers();
    expect(closed).not.toHaveBeenCalled();
  });
});
