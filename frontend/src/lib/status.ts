/**
 * The badges above the home page's chips: whether each shows, and how far
 * away a date it counts down to is.
 *
 * Pure, so the rules test without Home Assistant.
 */
import type { StatusBadge } from '../layout/types';

const ON = new Set(['on', 'open', 'opening', 'home', 'unlocked', 'active', 'true', 'detected', 'playing']);
const WORDS: Record<string, number> = {
  heute: 0,
  today: 0,
  morgen: 1,
  tomorrow: 1,
  übermorgen: 2,
};

/**
 * Days until what a sensor counts down to, from however it says it: a date
 * or a timestamp, a number of days, or words -- "Heute", "Morgen", "In 6
 * Tagen". Null when it says nothing of the kind.
 */
export function daysUntil(state: string | undefined, now = Date.now()): number | null {
  if (!state) return null;
  const text = state.trim().toLowerCase();
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) {
    const date = new Date(text.length === 10 ? `${text}T00:00:00` : text);
    if (Number.isNaN(date.getTime())) return null;
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    const day = new Date(date);
    day.setHours(0, 0, 0, 0);
    return Math.round((day.getTime() - start.getTime()) / 86_400_000);
  }
  // "übermorgen" before "morgen", which it contains.
  for (const word of Object.keys(WORDS).sort((a, b) => b.length - a.length)) {
    if (text.includes(word)) return WORDS[word];
  }
  const number = /-?\d+/.exec(text);
  return number ? Number(number[0]) : null;
}

/** Whether a badge shows, given its entity's state. */
export function badgeShown(badge: StatusBadge, state: string | undefined, now = Date.now()): boolean {
  if (state === undefined || state === 'unavailable' || state === 'unknown') return false;
  if (badge.when === 'always') return true;
  if (badge.when === 'soon') {
    const days = daysUntil(state, now);
    return days !== null && days >= 0 && days <= badge.days;
  }
  if (ON.has(state)) return true;
  // A count, such as a template sensor of open windows.
  return state.trim() !== '' && Number.isFinite(Number(state)) && Number(state) > 0;
}

/** A Home Assistant colour name as CSS: its own variable, with Home Assistant's value where the page lacks it. */
const FALLBACK: Record<string, string> = {
  primary: '#03a9f4',
  accent: '#ff9800',
  red: '#f44336',
  pink: '#e91e63',
  purple: '#926bc7',
  'deep-purple': '#6e41ab',
  indigo: '#3f51b5',
  blue: '#2196f3',
  'light-blue': '#03a9f4',
  cyan: '#00bcd4',
  teal: '#009688',
  green: '#4caf50',
  'light-green': '#8bc34a',
  lime: '#cddc39',
  yellow: '#ffeb3b',
  amber: '#ffc107',
  orange: '#ff9800',
  'deep-orange': '#ff6f22',
  brown: '#795548',
  grey: '#9e9e9e',
  'blue-grey': '#607d8b',
  black: '#000000',
  white: '#ffffff',
};

export function haColor(name: string): string | undefined {
  if (!name) return undefined;
  return `var(--${name}-color, ${FALLBACK[name] ?? '#9e9e9e'})`;
}
