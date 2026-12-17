import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import { getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useHistory } from '../../hooks/useHistory';
import { useForecast } from '../../hooks/useForecast';
import Sparkline from '../base/Sparkline';
import { formatNumber, formatState, toNumber } from '../../lib/format';
import { weatherIconUrl } from '../../lib/weather';
import { areaIdOf } from '../../lib/entities';
import { openEntity, openSheet } from '../../layout/ui';
import theme from '../../theme/theme';

const StyledGlance = styled.button`
  ${card}
  ${pressable}
  position: relative;
  width: min(${u(23)}, 74vw);
  height: ${u(11.5)};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${u(1.2)} 0 0;
  overflow: hidden;
  text-align: left;

  .value {
    padding: 0 ${u(1.3)};
    display: flex;
    align-items: baseline;
    gap: ${u(0.3)};
  }

  .number {
    font-size: ${u(2.6)};
    font-weight: 500;
    letter-spacing: -0.02em;
  }

  .unit {
    font-size: ${u(1.1)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .pill {
    margin: ${u(0.5)} ${u(1.3)} 0;
    align-self: flex-start;
    display: inline-flex;
    max-width: calc(100% - ${u(2.6)});
    padding: ${u(0.3)} ${u(0.8)};
    border-radius: ${u(1)};
    font-size: ${u(0.9)};
    font-weight: 600;
    background: rgba(0, 0, 0, 0.45);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .graph {
    margin-top: auto;
  }

  .weather-icon {
    position: absolute;
    top: ${u(0.2)};
    right: ${u(0.4)};
    width: ${u(6.4)};
    height: ${u(6.4)};
  }

  .sub {
    padding: 0 ${u(1.3)} ${u(1.2)};
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .condition {
    padding: 0 ${u(1.3)};
    font-size: ${u(1.05)};
    font-weight: 600;
  }
`;

/** A reading with its last day drawn under it, and the room it is in. */
export const SensorGlance: React.FC<{ entityId: string }> = memo(({ entityId }) => {
  const entity = useEntity(entityId);
  const language = useLanguage();
  const history = useHistory(entityId);
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? hass.areas[id]?.name : undefined;
  }, undefined);
  if (!entity) return null;
  const value = toNumber(entity.state);
  const humidity = entity.attributes.device_class === 'humidity';
  const color = humidity ? theme.colors.humidity : theme.colors.temperature;
  return (
    <StyledGlance type='button' onClick={() => openEntity(entityId)}>
      <span className='value'>
        <span className='number'>{value === null ? formatState(getHass(), entity) : formatNumber(value, language, 1)}</span>
        {value !== null && <span className='unit'>{entity.attributes.unit_of_measurement}</span>}
      </span>
      <span className='pill'>{area || (entity.attributes.friendly_name as string)}</span>
      <span className='graph'>
        <Sparkline points={history} color={color} height={44} current={value} />
      </span>
    </StyledGlance>
  );
});

/** The weather now, with today's high and low. */
export const WeatherGlance: React.FC<{ entityId: string }> = memo(({ entityId }) => {
  const entity = useEntity(entityId);
  const language = useLanguage();
  const night = useHassSelector(hass => hass.states['sun.sun']?.state === 'below_horizon', false);
  const forecast = useForecast(entityId);
  if (!entity) return null;
  const temperature = toNumber(entity.attributes.temperature);
  const unit = (entity.attributes.temperature_unit as string | undefined) ?? '°';
  const today = forecast?.[0];
  return (
    <StyledGlance type='button' onClick={() => openSheet({ kind: 'weather', entityId })}>
      <img className='weather-icon' src={weatherIconUrl(entity.state, night)} alt='' />
      <span className='value'>
        <span className='number'>{temperature === null ? '–' : formatNumber(temperature, language, 1)}</span>
        <span className='unit'>{unit}</span>
      </span>
      <span className='condition'>{formatState(getHass(), entity)}</span>
      <span className='sub'>
        {today && today.temperature !== undefined
          ? `↑ ${formatNumber(today.temperature, language, 0)}° ${today.templow !== undefined ? ` ↓ ${formatNumber(today.templow, language, 0)}°` : ''}`
          : (entity.attributes.friendly_name as string)}
      </span>
    </StyledGlance>
  );
});
