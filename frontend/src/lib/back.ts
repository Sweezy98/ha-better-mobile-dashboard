/**
 * The phone's back gesture, for what the dashboard opens over itself: a
 * sheet, a room. On Android back is how anything is closed, and without
 * this it would leave the dashboard -- or the app -- instead.
 *
 * Each open thing pushes one history entry (the URL unchanged, so Home
 * Assistant's router sees nothing to route). Back pops it and closes the
 * topmost; closing it any other way steps back over its entry, so the
 * history never fills up with entries that close nothing.
 *
 * One thing replacing another -- a sheet opened from a sheet -- closes and
 * opens in the same moment. Stepping back then would be too late: the
 * browser goes back after the new entry is pushed and takes that one, and
 * the next close steps off the dashboard. So a close only stages its step
 * back, and an open in the same moment takes over the staged entry instead
 * of pushing one.
 */
interface Entry {
  onBack: () => void;
  popped: boolean;
}

const stack: Entry[] = [];
let ignore = 0;
let listening = false;
/** Steps back that closes staged, not yet taken: an open in the same moment reuses one. */
let staged = 0;

function flush(): void {
  if (!staged) return;
  const steps = staged;
  staged = 0;
  // However many steps, one traversal: one popstate to let pass.
  ignore += 1;
  try {
    window.history.go(-steps);
  } catch {
    ignore -= 1;
  }
}

function onPopState(): void {
  if (ignore > 0) {
    ignore -= 1;
    return;
  }
  const top = stack.pop();
  if (!top) return;
  top.popped = true;
  top.onBack();
}

export function pushBack(onBack: () => void): () => void {
  if (!listening) {
    window.addEventListener('popstate', onPopState);
    listening = true;
  }
  const entry: Entry = { onBack, popped: false };
  stack.push(entry);
  try {
    // An entry a close in this same moment let go of is this one's now.
    if (staged > 0) {
      staged -= 1;
      window.history.replaceState({ ...(window.history.state ?? {}), bmd: stack.length }, '');
    } else window.history.pushState({ ...(window.history.state ?? {}), bmd: stack.length }, '');
  } catch {
    // A sandboxed frame without history: back simply is not wired.
  }
  return () => {
    if (entry.popped) return;
    entry.popped = true;
    const index = stack.indexOf(entry);
    if (index >= 0) stack.splice(index, 1);
    staged += 1;
    // After this moment's opens have had their chance at the entry.
    setTimeout(flush, 0);
  };
}

/**
 * Forget everything open, without stepping back: the dashboard was left
 * for another of Home Assistant's pages, so the history now ends somewhere
 * else, and stepping back would leave that page instead.
 */
export function forgetBack(): void {
  for (const entry of stack) entry.popped = true;
  stack.length = 0;
  staged = 0;
}
