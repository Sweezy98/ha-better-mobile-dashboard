import { memo, useId, useMemo } from 'react';
import type { Point } from '../../hooks/useHistory';

/**
 * A day of a reading as one smooth line with a soft fill under it, the
 * shape mini-graph-card draws: points averaged into buckets, so a sensor
 * reporting every ten seconds does not draw a scribble.
 */
const Sparkline: React.FC<{ points: Point[] | null; color: string; height?: number; now?: number; current?: number | null }> = ({
  points,
  color,
  height = 48,
  current,
}) => {
  const id = useId();
  const path = useMemo(() => {
    if (!points || points.length < 2) return null;
    const width = 300;
    const buckets = 48;
    const t0 = points[0].t;
    const t1 = points[points.length - 1].t;
    const span = Math.max(1, t1 - t0);
    const sums = new Array<number>(buckets).fill(0);
    const counts = new Array<number>(buckets).fill(0);
    for (const point of points) {
      const index = Math.min(buckets - 1, Math.floor(((point.t - t0) / span) * buckets));
      sums[index] += point.v;
      counts[index] += 1;
    }
    // An empty bucket keeps the value before it.
    const values: number[] = [];
    for (let index = 0; index < buckets; index++) {
      values.push(counts[index] ? sums[index] / counts[index] : (values[index - 1] ?? points[0].v));
    }
    if (typeof current === 'number') values[values.length - 1] = current;
    const low = Math.min(...values);
    const high = Math.max(...values);
    const range = high - low || 1;
    const pad = 4;
    const xy = values.map((value, index) => [(index / (buckets - 1)) * width, pad + (1 - (value - low) / range) * (height - pad * 2)]);
    // Catmull-Rom through the bucket means, as a cubic Bezier.
    let line = `M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)}`;
    for (let i = 0; i < xy.length - 1; i++) {
      const p0 = xy[Math.max(0, i - 1)];
      const p1 = xy[i];
      const p2 = xy[i + 1];
      const p3 = xy[Math.min(xy.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      line += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return { line, area: `${line} L${width},${height} L0,${height} Z`, width };
  }, [points, height, current]);

  if (!path) return <svg viewBox={`0 0 300 ${height}`} preserveAspectRatio='none' style={{ width: '100%', height }} />;
  return (
    <svg viewBox={`0 0 ${path.width} ${height}`} preserveAspectRatio='none' style={{ width: '100%', height, display: 'block' }}>
      <defs>
        <linearGradient id={id} x1='0' x2='0' y1='0' y2='1'>
          <stop offset='0%' style={{ stopColor: color }} stopOpacity='0.35' />
          <stop offset='100%' style={{ stopColor: color }} stopOpacity='0' />
        </linearGradient>
      </defs>
      <path d={path.area} fill={`url(#${id})`} />
      <path d={path.line} fill='none' style={{ stroke: color }} strokeWidth='2.5' strokeLinecap='round' vectorEffect='non-scaling-stroke' />
    </svg>
  );
};

export default memo(Sparkline);
