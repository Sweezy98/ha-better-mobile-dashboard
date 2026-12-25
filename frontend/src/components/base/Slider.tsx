import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';

const StyledTrack = styled.div<{ $height: number }>`
  position: relative;
  height: ${({ $height }) => u($height)};
  border-radius: ${({ $height }) => u($height / 2)};
  background: rgba(var(--bmd-ink), 0.08);
  overflow: hidden;
  cursor: pointer;
  /* Sideways is ours; up and down still scroll the page. */
  touch-action: pan-y;

  &[data-vertical-lock='true'] {
    touch-action: none;
  }

  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: var(--slider-color, #ffb43c);
    transition: width 0.25s ease;
  }

  &[data-dragging='true'] .fill {
    transition: none;
  }

  .label {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 ${u(1.2)};
    font-size: ${u(1.05)};
    font-weight: 600;
    color: #fff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  }
`;

interface SliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  /** Called once, when the finger lifts. */
  onChange: (value: number) => void;
  color?: string;
  height?: number;
  label?: React.ReactNode;
  /** Inside a sheet, nothing scrolls under it: take every direction. */
  exclusive?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * A wide bar to drag, the way a phone's own brightness and volume are.
 *
 * The value goes to Home Assistant once, when the finger lifts -- a light
 * sent forty brightness changes in a second flickers through each of them.
 * The finger's movement is relative to where it went down, so touching the
 * bar does not jump the value to the finger.
 */
const Slider: React.FC<SliderProps> = ({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  color,
  height = 3.4,
  label,
  exclusive,
  disabled,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<number | null>(null);
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });

  useEffect(() => {
    const track = ref.current;
    if (!track || disabled) return;
    let start: { x: number; value: number; moved: boolean; id: number } | null = null;
    let current = value;
    const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v / step) * step));
    const down = (event: PointerEvent) => {
      event.stopPropagation();
      start = { x: event.clientX, value, moved: false, id: event.pointerId };
      current = value;
    };
    const move = (event: PointerEvent) => {
      if (!start || event.pointerId !== start.id) return;
      // A mouse released outside never sends pointerup to us.
      if (event.pointerType === 'mouse' && event.buttons === 0) return up(event);
      const dx = event.clientX - start.x;
      if (!start.moved && Math.abs(dx) < 6) return;
      if (!start.moved) {
        start.moved = true;
        track.setPointerCapture(event.pointerId);
      }
      current = clamp(start.value + (dx / track.clientWidth) * (max - min));
      setLive(current);
    };
    const up = (event: PointerEvent) => {
      if (!start || event.pointerId !== start.id) return;
      event.stopPropagation();
      if (!start.moved) {
        // A tap sets the value where it landed.
        const box = track.getBoundingClientRect();
        current = clamp(min + ((event.clientX - box.left) / box.width) * (max - min));
      }
      start = null;
      setLive(current);
      change.current(current);
      // Held until Home Assistant answers, so the bar does not jump back.
      window.setTimeout(() => setLive(null), 1500);
    };
    const cancel = () => {
      start = null;
      setLive(null);
    };
    track.addEventListener('pointerdown', down);
    track.addEventListener('pointermove', move);
    track.addEventListener('pointerup', up);
    track.addEventListener('pointercancel', cancel);
    return () => {
      track.removeEventListener('pointerdown', down);
      track.removeEventListener('pointermove', move);
      track.removeEventListener('pointerup', up);
      track.removeEventListener('pointercancel', cancel);
    };
  }, [value, min, max, step, disabled]);

  const shown = live ?? value;
  const percent = ((shown - min) / (max - min)) * 100;
  return (
    <StyledTrack
      ref={ref}
      $height={height}
      role='slider'
      aria-label={ariaLabel}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={Math.round(shown)}
      data-dragging={live !== null}
      data-vertical-lock={exclusive ? 'true' : undefined}
      style={{ '--slider-color': color, opacity: disabled ? 0.4 : 1 } as React.CSSProperties}
      onClick={event => event.stopPropagation()}
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowUp') onChange(Math.min(max, value + step * 5));
        if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') onChange(Math.max(min, value - step * 5));
      }}
      tabIndex={0}
    >
      <span className='fill' style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} />
      {label !== undefined && <span className='label'>{label}</span>}
    </StyledTrack>
  );
};

export default Slider;
