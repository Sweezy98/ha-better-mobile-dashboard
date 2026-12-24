import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import { getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useHistory } from '../../hooks/useHistory';
import { useForecast } from '../../hooks/useForecast';
import Sparkline from '../base/Sparkline';
import Icon from '../base/Icon';
import { formatNumber, formatState, toNumber } from '../../lib/format';
import { compassPoint, conditionLabel, isDarkAt, weatherIconUrl } from '../../lib/weather';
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
  height: ${u(10)};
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
  const humidity = entity.attributes.device_class === 'humidity';
  const color = humidity ? theme.colors.humidity : theme.colors.temperature;
  return (
    <StyledGlance type='button' onClick={() => openEntity(entityId)}>
      <span className='value'>
        <span className='number'>{value === null ? formatState(getHass(), entity) : formatNumber(value, language, 1)}</span>
        {value !== null && <span className='unit'>{entity.attributes.unit_of_measurement}</span>}
      </span>
      <span className='pill'>{label ?? (area || (entity.attributes.friendly_name as string))}</span>
      <span className='graph'>
        <Sparkline points={history} color={color} height={44} current={value} />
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

  .humidity {
    display: flex;
    align-items: center;
    gap: ${u(0.25)};
    margin-top: ${u(0.25)};
    font-size: ${u(1)};
    color: ${({ theme }) => theme.colors.humidity};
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

  /* The next hours, under now: the shape of the day at a glance -- as
     many as fit, one row; those that would wrap are cut. */
  .hours {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${u(4.6)}, 1fr));
    grid-template-rows: auto;
    grid-auto-rows: 0;
    overflow: hidden;
    margin-top: ${u(1)};
    padding-top: ${u(0.8)};
    border-top: 1px solid rgba(255, 255, 255, 0.07);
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
  }

  .hour .rain {
    min-height: 1.2em;
    font-size: ${u(0.78)};
    color: ${({ theme }) => theme.colors.temperature};
  }
`;

/**
 * The weather, wide: now -- the house's own outside temperature where there
 * is one, the provider's sky and today's range -- and the next six hours.
 * Tapped, the weather sheet with the forecast.
 */
export const WeatherGlance: React.FC<{ entityId: string; outside: string[] }> = memo(({ entityId, outside }) => {
  const t = useT();
  const entity = useEntity(entityId);
  const language = useLanguage();
  const night = useHassSelector(hass => hass.states['sun.sun']?.state === 'below_horizon', false);
  const own = useHassSelector(hass => outsideTemperature(hass.states, outside), null);
  const ownHumidity = useHassSelector(hass => outsideHumidity(hass.states, outside), null);
  const daily = useForecast(entityId, 'daily');
  const hourly = useForecast(entityId, 'hourly');
  const sun = useEntity('sun.sun');
  const now = Date.now();
  if (!entity) return null;
  const temperature = own ?? toNumber(entity.attributes.temperature);
  const humidity = ownHumidity ?? toNumber(entity.attributes.humidity);
  const today = daily?.[0];
  const hours = (hourly ?? []).filter(entry => Date.parse(entry.datetime) > now - 1_800_000).slice(0, 12);
  const a = entity.attributes;
  const rainToday = today?.precipitation_probability ?? hours[0]?.precipitation_probability;
  const facts = [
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
  const dark = (time: string) =>
    isDarkAt(Date.parse(time), sun?.attributes.next_rising as string | undefined, sun?.attributes.next_setting as string | undefined) ===
    true;
  return (
    <StyledWeather type='button' onClick={() => openSheet({ kind: 'weather', entityId })}>
      <img className='now-icon' src={weatherIconUrl(entity.state, night)} alt='' />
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
        {humidity !== null && (
          <span className='humidity'>
            <Icon icon='mdi:water-percent' />
            {formatNumber(humidity, language, 0)} %
          </span>
        )}
      </span>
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
      {hours.length >= 3 && (
        <span className='hours'>
          {hours.map(entry => (
            <span className='hour' key={entry.datetime}>
              <span className='time'>{new Intl.DateTimeFormat(language, { hour: '2-digit' }).format(new Date(entry.datetime))}</span>
              <img src={weatherIconUrl(entry.condition, dark(entry.datetime))} alt='' />
              <span className='temp'>{entry.temperature === undefined ? '–' : `${formatNumber(entry.temperature, language, 0)}°`}</span>
              <span className='rain'>{entry.precipitation_probability ? `${entry.precipitation_probability}%` : ''}</span>
            </span>
          ))}
        </span>
      )}
    </StyledWeather>
  );
});
