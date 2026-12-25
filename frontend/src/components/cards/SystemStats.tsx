import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useT, type TranslationKey } from '../../lib/i18n';
import { openEntity } from '../../layout/ui';
import { formatNumber } from '../../wall/compat';
import theme from '../../theme/theme';

/*
 * The server at a glance: what fills up -- processor, memory, disk -- as
 * rings that colour as they fill, and the rest -- temperature, load -- as
 * a figure with its icon. A tap opens the reading's history.
 */

const StyledStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(9.5)}, 1fr));
  gap: ${u(0.8)};
`;

const StyledStat = styled.button`
  ${card}
  ${pressable}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${u(0.5)};
  min-width: 0;
  min-height: ${u(10.5)};
  padding: ${u(1)} ${u(0.6)};

  .ring {
    position: relative;
    width: ${u(6.2)};
    height: ${u(6.2)};
  }

  .ring svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .ring .track {
    stroke: rgba(var(--bmd-ink), 0.08);
  }

  .ring .fill {
    stroke: var(--level);
    transition:
      stroke-dashoffset 0.6s ease,
      stroke 0.3s ease;
  }

  .value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.25)};
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .value small {
    font-size: ${u(0.75)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
    margin-left: 1px;
  }

  /* A figure without a ring: as tall as one, so the row stays even. */
  .figure {
    width: ${u(6.2)};
    height: ${u(6.2)};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${u(0.3)};
  }

  .figure .icon {
    font-size: ${u(1.6)};
    color: var(--level);
  }

  .figure .number {
    font-size: ${u(1.35)};
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .label {
    max-width: 100%;
    font-size: ${u(0.92)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

interface Kind {
  label: TranslationKey;
  icon: string;
  /** Drawn as a ring, filling to this at full. */
  max?: number;
  /** From here amber, from the next red. */
  warn: [number, number];
}

/** System Monitor's readings by their translation key. */
const KINDS: Record<string, Kind> = {
  processor_use: { label: 'stat_cpu', icon: 'mdi:cpu-64-bit', max: 100, warn: [70, 90] },
  memory_use_percent: { label: 'stat_memory', icon: 'mdi:memory', max: 100, warn: [75, 90] },
  disk_use_percent: { label: 'stat_disk', icon: 'mdi:harddisk', max: 100, warn: [80, 92] },
  swap_use_percent: { label: 'stat_swap', icon: 'mdi:harddisk', max: 100, warn: [50, 80] },
  processor_temperature: { label: 'stat_cpu_temperature', icon: 'mdi:thermometer', warn: [70, 82] },
  load_15m: { label: 'stat_load', icon: 'mdi:gauge', warn: [3, 6] },
  load_5m: { label: 'stat_load', icon: 'mdi:gauge', warn: [3, 6] },
  load_1m: { label: 'stat_load', icon: 'mdi:gauge', warn: [3, 6] },
};

const levelColor = (value: number, [amber, red]: [number, number]) =>
  value >= red ? theme.colors.alert : value >= amber ? theme.colors.warm : theme.colors.success;

const R = 26;
const CIRCUMFERENCE = 2 * Math.PI * R;

const Stat: React.FC<{ entityId: string }> = memo(({ entityId }) => {
  const t = useT();
  const language = useLanguage();
  const entity = useEntity(entityId);
  const key = useHassSelector(hass => hass.entities[entityId]?.translation_key ?? '', '');
  if (!entity) return null;
  const unit = (entity.attributes.unit_of_measurement as string | undefined) ?? '';
  const value = Number(entity.state);
  const known = Number.isFinite(value);
  // A reading the admin picked that System Monitor does not name: a ring
  // where it is a percentage, else a figure.
  const kind: Kind = KINDS[key] ?? {
    label: 'stat_cpu',
    icon: (entity.attributes.icon as string | undefined) || 'mdi:chart-donut',
    max: unit === '%' ? 100 : undefined,
    warn: [80, 92],
  };
  const label = KINDS[key] ? t(kind.label) : ((entity.attributes.friendly_name as string | undefined) ?? entityId);
  const color = known ? levelColor(value, kind.warn) : theme.text.muted;
  const digits = known && Math.abs(value) < 10 && !Number.isInteger(value) ? 1 : 0;
  const shown = known ? formatNumber(value, language, digits) : '–';
  return (
    <StyledStat type='button' style={{ '--level': color } as React.CSSProperties} onClick={() => openEntity(entityId)}>
      {kind.max ? (
        <span className='ring'>
          <svg viewBox='0 0 64 64' aria-hidden='true'>
            <circle className='track' cx='32' cy='32' r={R} fill='none' strokeWidth='6' />
            <circle
              className='fill'
              cx='32'
              cy='32'
              r={R}
              fill='none'
              strokeWidth='6'
              strokeLinecap='round'
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - Math.min(1, Math.max(0, known ? value / kind.max : 0)))}
            />
          </svg>
          <span className='value'>
            {shown}
            <small>{unit}</small>
          </span>
        </span>
      ) : (
        <span className='figure'>
          <Icon className='icon' icon={kind.icon} />
          <span className='number'>
            {shown}
            {unit && ` ${unit}`}
          </span>
        </span>
      )}
      <span className='label'>{label}</span>
    </StyledStat>
  );
});

const SystemStats: React.FC<{ ids: string[] }> = ({ ids }) => (
  <StyledStats>
    {ids.map(id => (
      <Stat key={id} entityId={id} />
    ))}
  </StyledStats>
);

export default SystemStats;
