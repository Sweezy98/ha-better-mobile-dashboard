import { memo, useEffect, useState } from 'react';
import styled from 'styled-components';
import { ink, u } from '../../theme/theme';
import theme from '../../theme/theme';
import Icon from '../base/Icon';
import { callWS, useEntity } from '../../ha/store';
import { formatTime, useLanguage } from '../../wall/compat';
import { formatDuration } from '../../wall/appliance';
import { useT } from '../../lib/i18n';
import { powerScale, type PlugPhase } from '../../lib/plug';
import type { ApplianceView } from '../../hooks/useAppliance';

interface RunView {
  running: boolean;
  profile: number[];
  elapsed: number | null;
  position: number | null;
  program: { id: string; minutes: number; profile: number[]; phases: [number, number, string][] } | null;
  last: number[];
}

const StyledPlug = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1.2)};

  .note {
    display: flex;
    gap: ${u(0.7)};
    align-items: flex-start;
    font-size: ${u(0.98)};
    line-height: 1.4;
    color: ${theme.text.secondary};
  }

  .note .icon {
    flex: none;
    display: inline-flex;
    font-size: ${u(1.3)};
    margin-top: ${u(0.1)};
  }

  .curve {
    display: flex;
    flex-direction: column;
    gap: ${u(0.5)};
  }

  .curve svg {
    display: block;
    width: 100%;
    height: ${u(9)};
    overflow: visible;
  }

  .legend {
    display: flex;
    gap: ${u(1.2)};
    font-size: ${u(0.88)};
    color: ${theme.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
  }

  .legend i {
    width: ${u(1.2)};
    height: ${u(0.35)};
    border-radius: ${u(0.2)};
    background: var(--appliance-color);
  }

  .legend i.expected {
    background: ${ink(0.22)};
  }

  .phases {
    position: relative;
    height: ${u(2.2)};
  }

  .phases span {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${u(0.6)};
    font-size: ${u(0.8)};
    white-space: nowrap;
    color: ${theme.text.secondary};
    background: ${ink(0.06)};
  }

  .phases span[data-now='true'] {
    color: ${theme.text.primary};
    background: color-mix(in srgb, var(--appliance-color) 26%, transparent);
  }
`;

const StyledFacts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${u(0.6)};

  > div {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: ${u(0.7)};
    align-items: center;
    padding: ${u(0.8)} ${u(1)};
    border-radius: ${u(1.1)};
    background: ${theme.surface.icon};
  }

  .icon {
    grid-row: span 2;
    display: inline-flex;
    font-size: ${u(1.4)};
    color: ${theme.text.secondary};
  }

  .label {
    font-size: ${u(0.85)};
    color: ${theme.text.secondary};
  }

  .value {
    font-size: ${u(1.05)};
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

/** The run under way and the program it is taken for, from the integration, kept fresh while the sheet is open. */
function useRun(applianceId: string, stamp: string | undefined): RunView | null {
  const [run, setRun] = useState<RunView | null>(null);
  useEffect(() => {
    let alive = true;
    const load = () =>
      callWS<RunView>({ type: 'better_mobile_dashboard/plug/run', appliance: applianceId })
        .then(view => alive && setRun(view))
        .catch(() => alive && setRun(null));
    void load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [applianceId, stamp]);
  return run;
}

const WIDTH = 300;
const HEIGHT = 100;

const path = (values: number[], at: (index: number) => number, y: (watts: number) => number, close: boolean): string => {
  if (!values.length) return '';
  const points = values.map((value, index) => `${at(index).toFixed(1)},${y(value).toFixed(1)}`);
  // Each minute held as a step, as the plug reported it.
  const line = `M ${points[0]} ${values
    .map((value, index) => `H ${at(index + 1).toFixed(1)} V ${y(values[index + 1] ?? value).toFixed(1)}`)
    .join(' ')}`;
  return close ? `${line} V ${HEIGHT} H ${at(0).toFixed(1)} Z` : line;
};

/**
 * The run's power, minute by minute, over the program it is taken for --
 * shifted to the clock by as much as this run is ahead or behind -- with
 * the program's phases under it and the minute it is at now.
 */
const Curve: React.FC<{ run: RunView }> = memo(({ run }) => {
  const t = useT();
  const shift = run.position !== null && run.elapsed !== null ? run.position - run.elapsed : 0;
  const expected = run.program?.profile ?? [];
  const own = run.running ? run.profile : run.last;
  const total = Math.max(own.length, expected.length - shift, (run.elapsed ?? 0) + 5, 10);
  const max = Math.max(...own, ...expected, 100);
  const x = (minute: number) => (Math.max(0, minute) / total) * WIDTH;
  const y = (watts: number) => HEIGHT - powerScale(watts, max) * (HEIGHT - 4);
  const phases = (run.program?.phases ?? []).map(([start, end, key]) => ({ start: start - shift, end: end - shift, key }));
  const now = run.elapsed;
  return (
    <div className='curve'>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio='none' aria-label={t('plug_curve')} role='img'>
        {expected.length > 0 && <path d={path(expected, i => x(i - shift), y, true)} style={{ fill: ink(0.1) }} />}
        {expected.length > 0 && (
          <path
            d={path(expected, i => x(i - shift), y, false)}
            fill='none'
            style={{ stroke: ink(0.28) }}
            strokeWidth={1}
            strokeDasharray='3 3'
            vectorEffect='non-scaling-stroke'
          />
        )}
        {own.length > 0 && (
          <path d={path(own, x, y, true)} style={{ fill: 'color-mix(in srgb, var(--appliance-color) 22%, transparent)' }} />
        )}
        {own.length > 0 && (
          <path
            d={path(own, x, y, false)}
            fill='none'
            style={{ stroke: 'var(--appliance-color)' }}
            strokeWidth={2}
            vectorEffect='non-scaling-stroke'
          />
        )}
        {run.running && now !== null && (
          <line
            x1={x(now)}
            x2={x(now)}
            y1={0}
            y2={HEIGHT}
            style={{ stroke: theme.text.secondary }}
            strokeWidth={1}
            vectorEffect='non-scaling-stroke'
          />
        )}
      </svg>
      {phases.length > 0 && (
        <div className='phases'>
          {phases.map(phase => (
            <span
              key={phase.key}
              data-now={run.running && now !== null && now >= phase.start && now < phase.end}
              style={{
                left: `calc(${(x(phase.start) / WIDTH) * 100}% + 1px)`,
                width: `calc(${((x(phase.end) - x(phase.start)) / WIDTH) * 100}% - 2px)`,
              }}
              title={t(`plug_phase_${phase.key as PlugPhase}`)}
            >
              {x(phase.end) - x(phase.start) > 34 ? t(`plug_phase_${phase.key as PlugPhase}`) : ''}
            </span>
          ))}
        </div>
      )}
      <div className='legend'>
        <span>
          <i />
          {run.running ? t('plug_this_run') : t('plug_last_run')}
        </span>
        {expected.length > 0 && (
          <span>
            <i className='expected' />
            {t('plug_expected')}
          </span>
        )}
      </div>
    </div>
  );
});

const kwh = (wh: number, language: string) =>
  `${(wh / 1000).toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kWh`;

/** What an appliance behind a smart plug can tell: learned, not measured by the machine itself. */
const PlugDetails: React.FC<{ view: ApplianceView; stamp: string | undefined }> = ({ view, stamp }) => {
  const t = useT();
  const language = useLanguage();
  const info = view.plug!;
  const power = useEntity(info.powerEntity);
  const run = useRun(info.applianceId, stamp);
  const running = view.status === 'running';
  const last = info.lastRun;
  const facts: { icon: string; label: string; value: string }[] = [];
  if (running && info.elapsed !== null)
    facts.push({ icon: 'mdi:timer-outline', label: t('plug_elapsed'), value: formatDuration(info.elapsed) });
  if (running && info.energy !== null)
    facts.push({ icon: 'mdi:lightning-bolt', label: t('plug_energy_run'), value: kwh(info.energy, language) });
  if (power && !['unknown', 'unavailable'].includes(power.state)) {
    facts.push({ icon: 'mdi:flash-outline', label: t('plug_power_now'), value: `${Math.round(Number(power.state))} W` });
  }
  if (info.learnedRuns > 0)
    facts.push({ icon: 'mdi:school-outline', label: t('plug_recognised'), value: t('plug_learned_from', { runs: info.learnedRuns }) });
  if (last && !running) {
    facts.push({
      icon: 'mdi:history',
      label: t('plug_last_run'),
      value: `${formatTime(last.end, language)} · ${formatDuration(last.minutes)} · ${kwh(last.energy, language)}`,
    });
  }
  return (
    <StyledPlug>
      {running && info.learning && (
        <div className='note'>
          <Icon className='icon' icon='mdi:school-outline' />
          <span>{info.learnedRuns > 0 ? t('plug_learning_hint') : t('plug_new_hint')}</span>
        </div>
      )}
      {run && (run.running ? run.profile.length > 0 : run.last.length > 0) && <Curve run={run} />}
      {facts.length > 0 && (
        <StyledFacts>
          {facts.map(fact => (
            <div key={fact.label}>
              <Icon className='icon' icon={fact.icon} />
              <span className='label'>{fact.label}</span>
              <span className='value'>{fact.value}</span>
            </div>
          ))}
        </StyledFacts>
      )}
    </StyledPlug>
  );
};

export default PlugDetails;
