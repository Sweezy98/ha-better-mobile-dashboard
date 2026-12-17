/**
 * The phone's back gesture, for what the dashboard opens over itself: a
 * sheet, a room. On Android back is how anything is closed, and without
 * this it would leave the dashboard -- or the app -- instead.
 *
 * Each open thing pushes one history entry (the URL unchanged, so Home
 * Assistant's router sees nothing to route). Back pops it and closes the
 * topmost; closing it any other way steps back over its entry, so the
 * history never fills up with entries that close nothing.
 */
interface Entry {
  onBack: () => void;
  popped: boolean;
}

const stack: Entry[] = [];
let ignore = 0;
let listening = false;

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
    window.history.pushState({ ...(window.history.state ?? {}), bmd: stack.length }, '');
  } catch {
    // A sandboxed frame without history: back simply is not wired.
  }
  return () => {
    if (entry.popped) return;
    entry.popped = true;
    const index = stack.indexOf(entry);
    if (index >= 0) stack.splice(index, 1);
    ignore += 1;
    window.history.back();
  };
}
