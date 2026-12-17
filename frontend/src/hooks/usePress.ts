import { useRef } from 'react';

const LONG_MS = 480;
/** A finger that moves this far is scrolling, not pressing. */
const SLOP = 10;

interface PressHandlers {
  onPointerDown: (event: React.PointerEvent) => void;
  onPointerMove: (event: React.PointerEvent) => void;
  onPointerUp: (event: React.PointerEvent) => void;
  onPointerCancel: () => void;
  onPointerLeave: () => void;
  onContextMenu: (event: React.MouseEvent) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
}

/**
 * A tap and a long press on one element, the way a phone means them.
 *
 * A finger that starts on a tile and then scrolls the page is neither: the
 * press is dropped once it moves more than a few pixels. The long press
 * fires while the finger is still down -- as iOS and Android do -- and the
 * release after it is not also a tap. The context menu a long press would
 * open on Android is suppressed.
 */
export function usePress(onTap?: () => void, onLongPress?: () => void): PressHandlers {
  const start = useRef<{ x: number; y: number; timer: number; long: boolean } | null>(null);

  const cancel = () => {
    if (start.current) window.clearTimeout(start.current.timer);
    start.current = null;
  };

  return {
    onPointerDown: event => {
      if (event.button !== 0) return;
      cancel();
      const state = { x: event.clientX, y: event.clientY, long: false, timer: 0 };
      if (onLongPress) {
        state.timer = window.setTimeout(() => {
          state.long = true;
          navigator.vibrate?.(8);
          onLongPress();
        }, LONG_MS);
      }
      start.current = state;
    },
    onPointerMove: event => {
      const state = start.current;
      if (state && Math.hypot(event.clientX - state.x, event.clientY - state.y) > SLOP) cancel();
    },
    onPointerUp: () => {
      const state = start.current;
      cancel();
      if (state && !state.long) onTap?.();
    },
    onPointerCancel: cancel,
    onPointerLeave: cancel,
    onContextMenu: event => {
      if (onLongPress) event.preventDefault();
    },
    onKeyDown: event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onTap?.();
      }
    },
  };
}
