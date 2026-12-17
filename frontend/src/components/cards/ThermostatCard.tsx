import { memo, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card } from '../../theme/glass';
import Icon from '../base/Icon';
import { StyledIconButton, StyledSegments } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { formatAttribute, formatNumber, formatState, toNumber } from '../../lib/format';
import { areaIdOf, isUnavailable, namePrefixes, shortName } from '../../lib/entities';
import { useT } from '../../lib/i18n';
import { openEntity } from '../../layout/ui';
import { onColorOf } from '../tiles/Tile';

const StyledThermostat = styled.div`
  ${card}
  display: flex;
  flex-direction: column;
  gap: ${u(1.1)};
  padding: ${u(1.3)};

  &[data-on='true'] {
    --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, var(--on-color) 24%, transparent), transparent 260px);
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.8)};
  }

  .head .icon {
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.45)};
    background: color-mix(in srgb, var(--on-color) 20%, transparent);
    color: var(--on-color);
  }

  .head .text {
    flex: 1;
    min-width: 0;
  }

  .head .name {
    font-size: ${u(1.15)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .head .sub {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .target {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${u(1)};
  }

  .value {
    text-align: center;
  }

  .value .number {
    font-size: ${u(3.2)};
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1;
  }

  .value .unit {
    font-size: ${u(1.2)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .value .label {
    margin-top: ${u(0.3)};
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

const MODE_ICONS: Record<string, string> = {
  off: 'mdi:power',
  heat: 'mdi:fire',
  cool: 'mdi:snowflake',
  heat_cool: 'mdi:sun-snowflake-variant',
  auto: 'mdi:thermostat-auto',
  dry: 'mdi:water-percent',
  fan_only: 'mdi:fan',
};

/**
 * A thermostat: the target large between minus and plus, the room's
 * temperature under it, and its modes. Taps on +/- gather for a moment
 * before they are sent, so five taps are one change, not five.
 */
const ThermostatCard: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const language = useLanguage();
  const prefixes = useHassSelector(hass => namePrefixes(entityId, hass).join('\u0000'), '');
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? (hass.areas[id]?.name ?? '') : '';
  }, '');
  const [pending, setPending] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  if (!entity) return null;

  const attributes = entity.attributes;
  const step = toNumber(attributes.target_temp_step) ?? (attributes.temperature_unit === '°F' ? 1 : 0.5);
  const min = toNumber(attributes.min_temp) ?? 5;
  const max = toNumber(attributes.max_temp) ?? 35;
  const target = toNumber(attributes.temperature);
  const shown = pending ?? target;
  const current = toNumber(attributes.current_temperature);
  const unit = getHass()?.config.unit_system.temperature ?? '°C';
  const modes = (attributes.hvac_modes as string[] | undefined) ?? [];
  const action = attributes.hvac_action as string | undefined;
  const on = entity.state !== 'off' && !isUnavailable(entity);
  const color = onColorOf(entityId, attributes, entity.state);

  const nudge = (direction: 1 | -1) => {
    if (shown === null) return;
    const next = Math.min(max, Math.max(min, Math.round((shown + direction * step) / step) * step));
    setPending(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      void callService('climate', 'set_temperature', { temperature: next }, { entity_id: entityId }).finally(() =>
        window.setTimeout(() => setPending(null), 1200)
      );
    }, 900);
  };

  return (
    <StyledThermostat data-on={on} style={{ '--on-color': color } as React.CSSProperties}>
      <div className='head' role='button' tabIndex={0} onClick={() => openEntity(entityId)}>
        <span className='icon'>
          <Icon entity={entity} entityId={entityId} />
        </span>
        <span className='text'>
          <div className='name'>{shortName(entity, entityId, prefixes.split('\u0000'))}</div>
          <div className='sub'>
            {[area, action ? formatAttribute(getHass(), entity, 'hvac_action') : formatState(getHass(), entity, t)]
              .filter(Boolean)
              .join(' · ')}
          </div>
        </span>
      </div>
      {shown !== null && (
        <div className='target'>
          <StyledIconButton type='button' $size={4} aria-label='-' onClick={() => nudge(-1)} disabled={!on}>
            <Icon icon='mdi:minus' />
          </StyledIconButton>
          <div className='value'>
            <span className='number'>{formatNumber(shown, language, step < 1 ? 1 : 0)}</span>
            <span className='unit'> {unit}</span>
            <div className='label'>{current !== null ? `${t('current')} ${formatNumber(current, language, 1)} ${unit}` : t('target')}</div>
          </div>
          <StyledIconButton type='button' $size={4} aria-label='+' onClick={() => nudge(1)} disabled={!on}>
            <Icon icon='mdi:plus' />
          </StyledIconButton>
        </div>
      )}
      {modes.length > 1 && (
        <StyledSegments style={{ '--tint': color } as React.CSSProperties}>
          {modes.map(mode => (
            <button
              key={mode}
              type='button'
              aria-pressed={entity.state === mode}
              onClick={() => void callService('climate', 'set_hvac_mode', { hvac_mode: mode }, { entity_id: entityId })}
            >
              <Icon icon={MODE_ICONS[mode] ?? 'mdi:thermostat'} />
              {formatState(getHass(), { ...entity, state: mode }, t)}
            </button>
          ))}
        </StyledSegments>
      )}
    </StyledThermostat>
  );
};

export default memo(ThermostatCard);
