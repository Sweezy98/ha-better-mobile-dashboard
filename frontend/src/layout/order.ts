/** Moves `item` one place up (-1) or down (+1) in `list`; a new list. */
export function move<T>(list: readonly T[], item: T, step: -1 | 1): T[] {
  const index = list.indexOf(item);
  const target = index + step;
  if (index < 0 || target < 0 || target >= list.length) return [...list];
  const next = [...list];
  next.splice(index, 1);
  next.splice(target, 0, item);
  return next;
}

/** `list` with `item` in or out; a new list. */
export function toggleIn<T>(list: readonly T[], item: T, include: boolean): T[] {
  const without = list.filter(other => other !== item);
  return include ? [...without, item] : without;
}

/** The pages in the bar, and those behind "More" -- which takes the fifth place when there are more than five. */
export function splitNav<T>(pages: readonly T[], max: number): { bar: T[]; more: T[] } {
  if (pages.length <= max) return { bar: [...pages], more: [] };
  return { bar: pages.slice(0, max - 1), more: pages.slice(max - 1) };
}
