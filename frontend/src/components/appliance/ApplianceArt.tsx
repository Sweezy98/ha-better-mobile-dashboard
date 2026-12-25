import { memo } from 'react';
import styled from 'styled-components';
import type { ApplianceKind, ApplianceStatus } from '../../wall/appliance';

/**
 * An appliance drawn as itself: a built-in dishwasher with its control strip,
 * display and handle, or a front loader with its panel and round door. It
 * shows what the appliance does -- the remaining time on its display, a
 * status light, how far through the run it is, the drum turning in water or
 * warmth, the door open -- so a glance from across the room says enough.
 *
 * Plain SVG, sized by its box: a 1x1 tile gets the whole picture, a bigger
 * one the same at its size.
 */
const StyledArt = styled.svg`
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;

  .aa-body {
    fill: rgba(var(--bmd-ink), 0.1);
    stroke: rgba(var(--bmd-ink), 0.28);
    stroke-width: 1;
  }

  .aa-panel {
    fill: rgba(var(--bmd-ink), 0.07);
  }

  .aa-line {
    fill: none;
    stroke: rgba(var(--bmd-ink), 0.22);
    stroke-width: 0.8;
  }

  .aa-handle {
    fill: rgba(var(--bmd-ink), 0.32);
  }

  .aa-screen {
    fill: rgba(0, 0, 0, 0.55);
  }

  .aa-readout {
    font: 700 6px/1 var(--ha-font-family-body, Roboto, sans-serif);
    font-variant-numeric: tabular-nums;
    fill: var(--appliance-color);
  }

  .aa-dark {
    fill: rgba(0, 0, 0, 0.45);
  }

  .aa-glass {
    fill: rgba(10, 16, 24, 0.7);
    stroke: rgba(var(--bmd-ink), 0.18);
    stroke-width: 0.8;
  }

  .aa-track {
    fill: none;
    stroke: rgba(var(--bmd-ink), 0.12);
  }

  .aa-progress {
    fill: none;
    stroke: var(--appliance-color);
    stroke-linecap: round;
    transition: stroke-dashoffset 1s ease;
  }

  .aa-led {
    fill: var(--appliance-color);
  }

  .aa-light {
    fill: var(--appliance-color);
    opacity: 0.45;
    animation: appliance-pulse 3s ease-in-out infinite;
  }

  .aa-water {
    fill: rgba(74, 168, 224, 0.55);
  }

  .aa-warmth {
    fill: url(#appliance-warmth);
  }

  .aa-cloth {
    opacity: 0.85;
  }

  .aa-spin {
    transform-box: view-box;
    animation: appliance-spin 2.4s linear infinite;
  }

  .aa-slosh {
    animation: appliance-slosh 2.4s ease-in-out infinite alternate;
  }

  .aa-drop {
    fill: rgba(74, 168, 224, 0.8);
    animation: appliance-drop 1.6s linear infinite;
  }

  @keyframes appliance-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes appliance-slosh {
    from {
      transform: translateX(-4px);
    }
    to {
      transform: translateX(4px);
    }
  }

  @keyframes appliance-pulse {
    50% {
      opacity: 0.2;
    }
  }

  @keyframes appliance-drop {
    from {
      transform: translateY(0);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    to {
      transform: translateY(10px);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .aa-spin,
    .aa-slosh,
    .aa-light,
    .aa-drop {
      animation: none;
    }
  }
`;

interface ApplianceArtProps {
  kind: ApplianceKind;
  status: ApplianceStatus;
  doorOpen: boolean;
  /** 0..100 through the run; null where it is not running. */
  progress: number | null;
  /** What the display says: the time left, "End", or nothing. */
  readout: string;
  color: string;
  label: string;
}

/** The cups and plates of an open dishwasher, its racks pulled forward a little. */
const Racks: React.FC = () => (
  <g>
    <rect className='aa-dark' x='17' y='24' width='66' height='68' rx='2' />
    <path className='aa-line' d='M20 46 H80 M20 80 H80' />
    {[24, 34, 44, 54, 64].map(x => (
      <path key={x} className='aa-handle' d={`M${x} 46 v-7 h6 v7 z`} opacity='0.55' />
    ))}
    {[22, 30, 38, 46, 54, 62, 70].map(x => (
      <ellipse key={x} className='aa-handle' cx={x + 3} cy='72' rx='2.6' ry='8' opacity='0.6' />
    ))}
  </g>
);

const Dishwasher: React.FC<Omit<ApplianceArtProps, 'kind' | 'label' | 'color'>> = ({ status, doorOpen, progress, readout }) => {
  const running = status === 'running';
  return (
    <>
      {/* Siemens' infoLight: a spot on the floor while it runs. */}
      {running && !doorOpen && <ellipse className='aa-light' cx='50' cy='103' rx='9' ry='1.8' />}
      <rect className='aa-body' x='14' y='8' width='72' height='86' rx='4' />
      {doorOpen ? (
        <>
          <Racks />
          {/* The door down, seen from above it: a narrow slab in front. */}
          <path className='aa-body' d='M10 94 H90 L96 106 H4 Z' />
          <rect className='aa-panel' x='14' y='8' width='72' height='14' rx='4' />
        </>
      ) : (
        <>
          <rect className='aa-panel' x='14' y='8' width='72' height='15' rx='4' />
          <rect className='aa-screen' x='38' y='11' width='24' height='9' rx='1.6' />
          <text className='aa-readout' x='50' y='17.6' textAnchor='middle'>
            {readout}
          </text>
          <circle className='aa-led' cx='75' cy='15.5' r='1.7' opacity={status === 'off' ? 0.25 : 1} />
          <rect className='aa-handle' x='28' y='27' width='44' height='3.2' rx='1.6' />
          <path className='aa-line' d='M20 88 H80' />
          {progress !== null && (
            <>
              <path className='aa-track' d='M18 23.5 H82' strokeWidth='1.4' />
              <path
                className='aa-progress'
                d='M18 23.5 H82'
                strokeWidth='1.4'
                pathLength={100}
                strokeDasharray='100 100'
                strokeDashoffset={100 - progress}
              />
            </>
          )}
          {running && (
            <g>
              {[38, 50, 62].map((x, index) => (
                <circle key={x} className='aa-drop' cx={x} cy='52' r='1.3' style={{ animationDelay: `${index * 0.5}s` }} />
              ))}
            </g>
          )}
        </>
      )}
      <rect className='aa-handle' x='18' y='94' width='6' height='3' rx='1' opacity='0.4' />
      <rect className='aa-handle' x='76' y='94' width='6' height='3' rx='1' opacity='0.4' />
    </>
  );
};

/** Clothes in the drum: a few soft shapes, turned while it runs. */
const Clothes: React.FC<{ spinning: boolean; color: string }> = ({ spinning, color }) => (
  <g className={spinning ? 'aa-spin' : undefined} style={{ transformOrigin: '50px 60px' }}>
    <path className='aa-cloth' style={{ fill: color }} d='M38 66 q6 -8 14 -2 q4 4 -2 8 q-8 4 -12 -6 z' opacity='0.55' />
    <path className='aa-cloth' fill='rgba(255,255,255,0.55)' d='M54 50 q8 -2 9 6 q0 5 -6 4 q-6 -2 -3 -10 z' />
    <path className='aa-cloth' fill='rgba(255,180,120,0.55)' d='M42 52 q3 -6 9 -3 q2 4 -4 6 z' />
  </g>
);

const FrontLoader: React.FC<Omit<ApplianceArtProps, 'label'>> = ({ kind, status, doorOpen, progress, readout, color }) => {
  const running = status === 'running';
  const circumference = 2 * Math.PI * 23;
  return (
    <>
      <rect className='aa-body' x='12' y='6' width='76' height='90' rx='6' />
      <rect className='aa-panel' x='12' y='6' width='76' height='16' rx='6' />
      <circle className='aa-line' cx='25' cy='14' r='4.6' />
      <path className='aa-line' d='M25 10.4 V13' />
      <rect className='aa-screen' x='50' y='9.5' width='26' height='9' rx='1.6' />
      <text className='aa-readout' x='63' y='16.1' textAnchor='middle'>
        {readout}
      </text>
      <circle className='aa-led' cx='82' cy='14' r='1.5' opacity={status === 'off' ? 0.25 : 1} />
      {doorOpen ? (
        <>
          {/* The opening, the drum's back wall seen through it. */}
          <circle className='aa-dark' cx='50' cy='60' r='19' />
          <circle className='aa-line' cx='50' cy='60' r='12' />
          {/* The door swung open to the left, seen edge-on. */}
          <ellipse className='aa-body' cx='18' cy='60' rx='7' ry='24' />
          <ellipse className='aa-glass' cx='19' cy='60' rx='4' ry='17' />
        </>
      ) : (
        <>
          <circle className='aa-track' cx='50' cy='60' r='23' strokeWidth='2.2' />
          {progress !== null && (
            <circle
              className='aa-progress'
              cx='50'
              cy='60'
              r='23'
              strokeWidth='2.2'
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={circumference * (1 - progress / 100)}
              transform='rotate(-90 50 60)'
            />
          )}
          <circle className='aa-glass' cx='50' cy='60' r='18' />
          <g clipPath='url(#appliance-drum)'>
            {running && kind === 'washer' && (
              <g className='aa-slosh'>
                <path className='aa-water' d='M26 64 q6 -3 12 0 t12 0 t12 0 t12 0 V84 H26 Z' />
              </g>
            )}
            {running && kind === 'dryer' && <circle className='aa-warmth' cx='50' cy='60' r='18' />}
            {(running || status === 'paused' || status === 'finished') && <Clothes spinning={running} color={color} />}
            {!running && status !== 'paused' && status !== 'finished' && (
              <g opacity='0.35'>
                {[0, 60, 120, 180, 240, 300].map(angle => (
                  <circle
                    key={angle}
                    className='aa-handle'
                    cx={50 + 9 * Math.cos((angle * Math.PI) / 180)}
                    cy={60 + 9 * Math.sin((angle * Math.PI) / 180)}
                    r='1'
                  />
                ))}
              </g>
            )}
          </g>
          {/* A highlight on the glass. */}
          <path d='M38 50 q4 -6 11 -7' stroke='rgba(255,255,255,0.35)' strokeWidth='1.2' fill='none' strokeLinecap='round' />
        </>
      )}
      <rect className='aa-handle' x='18' y='96' width='7' height='3' rx='1' opacity='0.4' />
      <rect className='aa-handle' x='75' y='96' width='7' height='3' rx='1' opacity='0.4' />
    </>
  );
};

const ApplianceArt: React.FC<ApplianceArtProps> = props => (
  <StyledArt
    viewBox='0 0 100 108'
    role='img'
    aria-label={props.label}
    style={{ '--appliance-color': props.color } as React.CSSProperties}
    preserveAspectRatio='xMidYMid meet'
  >
    <defs>
      <clipPath id='appliance-drum'>
        <circle cx='50' cy='60' r='18' />
      </clipPath>
      <radialGradient id='appliance-warmth'>
        <stop offset='0%' stopColor='rgba(255,170,80,0.65)' />
        <stop offset='100%' stopColor='rgba(255,120,40,0.1)' />
      </radialGradient>
    </defs>
    {props.kind === 'dishwasher' ? <Dishwasher {...props} /> : <FrontLoader {...props} />}
  </StyledArt>
);

export default memo(ApplianceArt);
