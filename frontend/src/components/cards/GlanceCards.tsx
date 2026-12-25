import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import { getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useHistory } from '../../hooks/useHistory';
import { useForecast } from '../../hooks/useForecast';
import MiniGraph from '../base/MiniGraph';
import Icon from '../base/Icon';
import { formatNumber, formatState, toNumber } from '../../lib/format';
import { compassPoint, conditionLabel, weatherIconUrl } from '../../lib/weather';
import { formatWeekday } from '../../wall/compat';
import { useT } from '../../lib/i18n';
import { outsideHumidity, outsideTemperature } from '../weather/outside';
import { areaIdOf } from '../../lib/entities';
import { openEntity, openSheet } from '../../layout/ui';
import theme from '../../theme/theme';

const StyledGlance = styled.button`
  ${card}
  ${pressable}
  position: relative;
  width: 100%;
  height: ${u(10.5)};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;

  /* Better Wall Dashboard's sensor tile: its icon in a circle, the name over
     the value, and the day's graph filling the foot, edge to edge. */
  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.8)};
    min-width: 0;
    padding: ${u(0.9)} ${u(0.9)} 0;
  }

  .icon {
    flex: none;
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.45)};
    /* A reading is neither on nor off: its icon plain, unlit. */
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${u(0.25)};
    min-width: 0;
  }

  .name {
    font-size: ${u(1.1)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .value {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .graph {
    flex: 1;
    min-height: ${u(1.5)};
    margin-top: ${u(0.4)};
    pointer-events: none;
  }
`;

/** A reading with its last day drawn under it, as Better Wall Dashboard's sensor tile: by its own name, or the room's. */
export const SensorGlance: React.FC<{ entityId: string; label?: string }> = memo(({ entityId, label }) => {
  const entity = useEntity(entityId);
  const language = useLanguage();
  const history = useHistory(entityId);
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? hass.areas[id]?.name : undefined;
  }, undefined);
  if (!entity) return null;
  const value = toNumber(entity.state);
  const deviceClass = entity.attributes.device_class as string | undefined;
  const humidity = deviceClass === 'humidity';
  const color = humidity ? theme.colors.humidity : theme.colors.temperature;
  const icon =
    (entity.attributes.icon as string | undefined) ||
    (deviceClass === 'temperature' ? 'mdi:thermometer' : humidity ? 'mdi:water-percent' : 'mdi:chart-line');
  const unit = entity.attributes.unit_of_measurement as string | undefined;
  return (
    <StyledGlance type='button' onClick={() => openEntity(entityId)}>
      <span className='head'>
        <span className='icon'>
          <Icon icon={icon} />
        </span>
        <span className='text'>
          <span className='name'>{label ?? (area || (entity.attributes.friendly_name as string))}</span>
          <span className='value'>
            {value === null ? formatState(getHass(), entity) : `${formatNumber(value, language, 1)}${unit ? ` ${unit}` : ''}`}
          </span>
        </span>
      </span>
      <span className='graph'>
        <MiniGraph samples={history ?? []} hours={24} color={color} />
      </span>
    </StyledGlance>
  );
});

const StyledWeather = styled.button`
  ${card}
  ${pressable}
  position: relative;
  width: 100%;
  container-type: inline-size;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  column-gap: ${u(1)};
  padding: ${u(1.2)} ${u(1.3)};
  text-align: left;
  overflow: hidden;

  .now-icon {
    grid-row: 1;
    width: ${u(6.4)};
    height: ${u(6.4)};
    margin: ${u(-0.6)} 0 ${u(-0.4)} ${u(-0.5)};
  }

  .now {
    grid-row: 1;
    min-width: 0;
    align-self: center;
  }

  .reading {
    display: flex;
    align-items: baseline;
    gap: ${u(0.8)};
  }

  .number {
    font-size: ${u(3)};
    font-weight: 400;
    letter-spacing: -0.02em;
    line-height: 1;
  }

  .range {
    font-size: ${u(1.05)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
  }

  /* The air outside, on the right of now: as large as a reading, not a footnote. */
  .humidity {
    grid-row: 1;
    grid-column: 3;
    align-self: center;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: ${u(0.15)};
    padding-left: ${u(0.6)};
  }

  .humidity .value {
    display: flex;
    align-items: center;
    gap: ${u(0.2)};
    font-size: ${u(1.7)};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.humidity};
    white-space: nowrap;
  }

  .humidity .label {
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.text.secondary};
  }

  /* With room for the facts, humidity is one of them. */
  @container (min-width: 520px) {
    .humidity {
      display: none;
    }
  }

  .condition {
    margin-top: ${u(0.35)};
    font-size: ${u(1.05)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Beside now, where the card is wide enough: what the sheet would tell
     first -- feels like, wind, rain today, pressure. */
  .facts {
    grid-row: 1;
    grid-column: 3;
    align-self: center;
    display: none;
    grid-template-columns: repeat(2, auto);
    gap: ${u(0.7)} ${u(1.6)};
  }

  @container (min-width: 520px) {
    .facts {
      display: grid;
    }
  }

  .fact {
    display: grid;
    grid-template-columns: auto auto;
    align-items: center;
    column-gap: ${u(0.5)};
    white-space: nowrap;
  }

  .fact .icon {
    grid-row: span 2;
    font-size: ${u(1.4)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .fact .label {
    font-size: ${u(0.8)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .fact .value {
    font-size: ${u(1)};
    font-weight: 600;
  }

  /* The coming days, under now: the week at a glance -- as many as fit,
     one row; those that would wrap are cut. */
  .hours {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${u(5)}, 1fr));
    grid-template-rows: auto;
    grid-auto-rows: 0;
    overflow: hidden;
    margin-top: ${u(1)};
    padding-top: ${u(0.8)};
    border-top: 1px solid rgba(var(--bmd-ink), 0.07);
  }

  .hour {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.1)};
    font-size: ${u(0.9)};
  }

  .hour .time {
    color: ${({ theme }) => theme.text.secondary};
  }

  .hour img {
    width: ${u(2.4)};
    height: ${u(2.4)};
  }

  .hour .temp {
    font-weight: 600;
    white-space: nowrap;
  }

  .hour .low {
    font-weight: 400;
    color: ${({ theme }) => theme.text.secondary};
  }

  .hour .rain {
    min-height: 1.2em;
    font-size: ${u(0.78)};
    color: ${({ theme }) => theme.colors.temperature};
  }
`;

/**
 * The weather, wide: now -- the house's own outside temperature and humidity
 * where there are, the provider's sky and today's range -- and the coming
 * days. Tapped, the weather sheet with the hours and the rest.
 */
export const WeatherGlance: React.FC<{ entityId: string; outside: string[] }> = memo(({ entityId, outside }) => {
  const t = useT();
  const entity = useEntity(entityId);
  const language = useLanguage();
  const night = useHassSelector(hass => hass.states['sun.sun']?.state === 'below_horizon', false);
  const own = useHassSelector(hass => outsideTemperature(hass.states, outside), null);
  const ownHumidity = useHassSelector(hass => outsideHumidity(hass.states, outside), null);
  const daily = useForecast(entityId, 'daily');
  if (!entity) return null;
  const temperature = own ?? toNumber(entity.attributes.temperature);
  const humidity = ownHumidity ?? toNumber(entity.attributes.humidity);
  const today = daily?.[0];
  const days = (daily ?? []).slice(0, 8);
  const a = entity.attributes;
  const rainToday = today?.precipitation_probability;
  const facts = [
    humidity !== null && {
      icon: 'mdi:water-percent',
      label: t('humidity'),
      value: `${formatNumber(humidity, language, 0)} %`,
    },
    typeof a.apparent_temperature === 'number' && {
      icon: 'mdi:thermometer',
      label: t('feels_like'),
      value: `${formatNumber(a.apparent_temperature, language, 0)}°`,
    },
    typeof a.wind_speed === 'number' && {
      icon: 'mdi:weather-windy',
      label: t('wind'),
      value: `${formatNumber(a.wind_speed, language, 0)} ${(a.wind_speed_unit as string | undefined) ?? ''}${
        typeof a.wind_bearing === 'number' ? ` ${compassPoint(a.wind_bearing, language)}` : ''
      }`,
    },
    typeof rainToday === 'number' && { icon: 'mdi:weather-rainy', label: t('rain'), value: `${Math.round(rainToday)} %` },
    typeof a.pressure === 'number' && {
      icon: 'mdi:gauge',
      label: t('pressure'),
      value: `${formatNumber(a.pressure, language, 0)} ${(a.pressure_unit as string | undefined) ?? ''}`,
    },
  ].filter((fact): fact is { icon: string; label: string; value: string } => Boolean(fact));
  return (
    <StyledWeather type='button' onClick={() => openSheet({ kind: 'weather', entityId })}>
      <img className='now-icon' data-weather='' src={weatherIconUrl(entity.state, night)} alt='' />
      <span className='now'>
        <span className='reading'>
          <span className='number'>{temperature === null ? '–' : `${formatNumber(temperature, language, 1)}°`}</span>
          {today && today.temperature !== undefined && (
            <span className='range'>
              ↑ {formatNumber(today.temperature, language, 0)}°
              {today.templow !== undefined ? `  ↓ ${formatNumber(today.templow, language, 0)}°` : ''}
            </span>
          )}
        </span>
        <span className='condition' style={{ display: 'block' }}>
          {conditionLabel(entity.state, language)}
        </span>
      </span>
      {humidity !== null && (
        <span className='humidity'>
          <span className='value'>
            <Icon icon='mdi:water-percent' />
            {formatNumber(humidity, language, 0)} %
          </span>
          <span className='label'>{t('humidity')}</span>
        </span>
      )}
      {facts.length > 0 && (
        <span className='facts'>
          {facts.map(fact => (
            <span className='fact' key={fact.icon}>
              <Icon className='icon' icon={fact.icon} />
              <span className='label'>{fact.label}</span>
              <span className='value'>{fact.value}</span>
            </span>
          ))}
        </span>
      )}
      {days.length >= 3 && (
        <span className='hours'>
          {days.map((entry, index) => (
            <span className='hour' key={entry.datetime}>
              <span className='time'>{index === 0 ? t('today') : formatWeekday(new Date(entry.datetime), language)}</span>
              <img data-weather='' src={weatherIconUrl(entry.condition, false)} alt='' />
              <span className='temp'>
                {entry.temperature === undefined ? '–' : `${formatNumber(entry.temperature, language, 0)}°`}
                {entry.templow !== undefined && <span className='low'> {formatNumber(entry.templow, language, 0)}°</span>}
              </span>
              <span className='rain'>{entry.precipitation_probability ? `${entry.precipitation_probability}%` : ''}</span>
            </span>
          ))}
        </span>
      )}
    </StyledWeather>
  );
});
