import { memo, useLayoutEffect, useMemo, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { buildGraph, GRAPH_WIDTH, type Sample } from '../../wall/graph';

/*
 * Better Wall Dashboard's mini graph -- mini-graph-card's, ported: the same
 * points per hour, margins and soft curve, a line that draws itself and a
 * faint fill. Without its tooltip: on a phone the details open on a tap.
 */

// mini-graph-card's own animations: the line draws itself over a second,
// the fill fades up to 0.15 in half of one.
const dash = keyframes`
  0% { opacity: 0; stroke-dashoffset: 1; }
  25% { opacity: 1; }
  100% { opacity: 1; stroke-dashoffset: 0; }
`;
const reveal = keyframes`
  0% { opacity: 0; }
  100% { opacity: 0.15; }
`;

const StyledGraph = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    overflow: hidden;
  }

  path {
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .line {
    stroke-dasharray: 1;
    animation: ${dash} 1s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  .fill {
    opacity: 0;
    animation: ${reveal} 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .line {
      animation: none;
      stroke-dasharray: none;
    }

    .fill {
      animation: none;
      opacity: 0.15;
    }
  }
`;

interface MiniGraphProps {
  samples: Sample[];
  hours: number;
  /** mini-graph-card's `points_per_hour`; 0.5 is its default. */
  pointsPerHour?: number;
  color: string;
  /** In the 500-wide viewBox, as mini-graph-card's `line_width`. */
  lineWidth?: number;
}

/**
 * The viewBox keeps the box's own aspect ratio, measured, rather than
 * stretching a fixed one: a stretched one would draw the line thicker along
 * one axis.
 */
const MiniGraph: React.FC<MiniGraphProps> = ({ samples, hours, pointsPerHour = 0.5, color, lineWidth = 5 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [aspect, setAspect] = useState(0.25);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const { width, height } = element.getBoundingClientRect();
      if (width && height) setAspect(Math.round((height / width) * 1000) / 1000);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const height = Math.max(20, GRAPH_WIDTH * aspect);
  const graph = useMemo(
    () => buildGraph(samples, { hours, pointsPerHour, lineWidth, fill: true, height }),
    [samples, hours, pointsPerHour, lineWidth, height]
  );
  return (
    <StyledGraph ref={ref}>
      {graph && (
        <svg viewBox={`0 0 ${GRAPH_WIDTH} ${graph.height}`} preserveAspectRatio='none' aria-hidden='true'>
          <path className='fill' d={graph.fill} style={{ fill: color }} />
          <path className='line' d={graph.line} fill='none' style={{ stroke: color }} strokeWidth={lineWidth} pathLength={1} />
        </svg>
      )}
    </StyledGraph>
  );
};

export default memo(MiniGraph);
