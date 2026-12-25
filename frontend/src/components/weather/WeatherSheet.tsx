import styled from 'styled-components';
import { u } from '../../theme/theme';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import WeatherIcon from './WeatherIcon';
import Barometer from './Barometer';
import Moon from './Moon';
import { LightningFacts, QuietLightningFact } from './Lightning';
import { StyledFacts } from './WeatherFacts.styled';
import { useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useForecast, type Forecast } from '../../hooks/useForecast';
import { useLightning } from '../../hooks/useLightning';
import { useMoonSensor } from '../../hooks/useMoonSensor';
import { useNow } from '../../hooks/useNow';
import { useT } from '../../lib/i18n';
import { closeSheet } from '../../layout/ui';
import { useOutside } from '../../hooks/useOutside';
import { compassPoint, conditionLabel, isDarkAt } from '../../lib/weather';
import { formatNumber, formatTime, formatWeekday, startOfDay } from '../../wall/compat';
import { isNight } from '../../lib/entities';
import { outsideHumidity, outsideTemperature } from './outside';

const StyledNow = styled.div`
  display: flex;
  align-items: center;
  gap: ${u(1.2)};

  .temperature {
    font-size: ${u(4.2)};
    font-weight: 300;
    line-height: 1;
    white-space: nowrap;
  }

  .range {
    display: flex;
    gap: ${u(0.8)};
    margin-top: ${u(0.4)};
    font-size: ${u(1.1)};
  }

  .range span {
    display: inline-flex;
    align-items: center;
  }

  .range .icon {
    color: ${({ theme }) => theme.text.secondary};
  }

  .condition {
    font-size: ${u(1.25)};
    margin-top: ${u(0.3)};
  }

  .feels {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
    margin-top: ${u(0.2)};
  }
`;

const StyledHeading = styled.h3`
  font-size: ${u(1.1)};
  font-weight: 600;
  color: ${({ theme }) => theme.text.secondary};
  margin-bottom: ${u(-0.4)};
`;

/** Today's hours in a strip, swiped sideways. */
const StyledHours = styled.div`
  margin: 0 ${u(-1.6)};
  padding: 0 ${u(1.6)};
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  touch-action: pan-x;

  &::-webkit-scrollbar {
    display: none;
  }

  .strip {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: ${u(4.6)};
    width: max-content;
    padding: ${u(0.8)} ${u(0.4)};
    border-radius: ${u(1.4)};
    background: ${({ theme }) => theme.surface.base};
  }

  .hour {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.2)};
    font-size: ${u(0.95)};
  }

  .time {
    color: ${({ theme }) => theme.text.secondary};
  }

  .temp {
    font-size: ${u(1.15)};
    font-weight: 600;
  }

  .rain {
    min-height: 1.2em;
    font-size: ${u(0.8)};
    color: ${({ theme }) => theme.colors.temperature};
  }
`;

/** The week, a row a day: the day, the sky, the chance of rain, and low to high as a bar on the week's scale. */
const StyledDays = styled.div`
  display: flex;
  flex-direction: column;
  padding: ${u(0.3)} ${u(1.1)};
  border-radius: ${u(1.4)};
  background: ${({ theme }) => theme.surface.base};

  .day {
    display: grid;
    grid-template-columns: ${u(4)} ${u(2.8)} ${u(3.6)} ${u(2.8)} minmax(0, 1fr) ${u(2.8)};
    align-items: center;
    gap: ${u(0.6)};
    min-height: ${u(3.6)};
    font-size: ${u(1.05)};
  }

  .day + .day {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  .name {
    font-weight: 600;
  }

  .rain {
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.colors.temperature};
    display: inline-flex;
    align-items: center;
  }

  .low {
    text-align: right;
    color: ${({ theme }) => theme.text.secondary};
  }

  .high {
    font-weight: 600;
  }

  .bar {
    position: relative;
    height: ${u(0.45)};
    border-radius: ${u(0.25)};
    background: rgba(var(--bmd-ink), 0.08);
  }

  .bar span {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: inherit;
    background: linear-gradient(to right, ${({ theme }) => theme.colors.cool}, ${({ theme }) => theme.colors.warm});
  }
`;

const StyledHint = styled.p`
  color: ${({ theme }) => theme.text.secondary};
  font-size: ${u(1)};
`;

const degrees = (value: number | undefined, language: string) => (value === undefined ? '–' : `${formatNumber(value, language, 0)}°`);

const Hours: React.FC<{ hours: Forecast[] }> = ({ hours }) => {
  const language = useLanguage();
  const sun = useEntity('sun.sun');
  const night = (entry: Forecast & { is_daytime?: boolean }) =>
    entry.is_daytime !== undefined
      ? entry.is_daytime === false
      : isDarkAt(
          Date.parse(entry.datetime),
          sun?.attributes.next_rising as string | undefined,
          sun?.attributes.next_setting as string | undefined
        ) === true;
  return (
    <StyledHours>
      <div className='strip'>
        {hours.map(entry => (
          <div className='hour' key={entry.datetime}>
            <span className='time'>{formatTime(new Date(entry.datetime), language)}</span>
            <WeatherIcon timeline='sheet' condition={entry.condition} night={night(entry)} size={u(2.6)} />
            <span className='temp'>{degrees(entry.temperature, language)}</span>
            <span className='rain'>{entry.precipitation_probability ? `${entry.precipitation_probability} %` : ''}</span>
          </div>
        ))}
      </div>
    </StyledHours>
  );
};

const Days: React.FC<{ days: Forecast[] }> = ({ days }) => {
  const language = useLanguage();
  const t = useT();
  const lows = days.map(day => day.templow ?? day.temperature).filter((value): value is number => value !== undefined);
  const highs = days.map(day => day.temperature).filter((value): value is number => value !== undefined);
  const min = Math.min(...lows);
  const max = Math.max(...highs);
  const span = max - min || 1;
  return (
    <StyledDays>
      {days.map((entry, index) => {
        const low = entry.templow ?? entry.temperature;
        const high = entry.temperature;
        return (
          <div className='day' key={entry.datetime}>
            <span className='name'>{index === 0 ? t('today') : formatWeekday(new Date(entry.datetime), language)}</span>
            <WeatherIcon timeline='sheet' condition={entry.condition} size={u(2.4)} />
            <span className='rain'>
              {entry.precipitation_probability ? (
                <>
                  <Icon icon='mdi:water' />
                  {entry.precipitation_probability} %
                </>
              ) : null}
            </span>
            <span className='low'>{degrees(low, language)}</span>
            <span className='bar'>
              {low !== undefined && high !== undefined && (
                <span style={{ left: `${((low - min) / span) * 100}%`, right: `${((max - high) / span) * 100}%` }} />
              )}
            </span>
            <span className='high'>{degrees(high, language)}</span>
          </div>
        );
      })}
    </StyledDays>
  );
};

/**
 * The weather, as the wall dashboard's popup has it, in a phone's column:
 * now, today's hours, the facts with the barometer, the moon and the
 * lightning detector where they are set up, and the week.
 */
const WeatherSheet: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const language = useLanguage();
  const own = useOutside();
  const weather = useEntity(entityId);
  const sun = useEntity('sun.sun');
  const night = useHassSelector(hass => isNight(hass.states), false);
  const hourly = useForecast(entityId, 'hourly');
  const daily = useForecast(entityId, 'daily');
  const now = useNow(600_000);
  const outside = useHassSelector(hass => outsideTemperature(hass.states, own), null);
  const ownHumidity = useHassSelector(hass => outsideHumidity(hass.states, own), null);
  const lightning = useLightning();
  const moon = useMoonSensor();
  if (!weather) return null;
  const a = weather.attributes;

  // The rest of today; late in the evening, the next few hours instead.
  const upcoming = (hourly ?? []).filter(entry => new Date(entry.datetime).getTime() > now - 3_600_000);
  const endOfToday = startOfDay(new Date(now)).getTime() + 86_400_000;
  const todays = upcoming.filter(entry => new Date(entry.datetime).getTime() < endOfToday);
  const hours = todays.length >= 6 ? todays : upcoming.slice(0, 12);
  const days = (daily ?? []).slice(0, 7);
  const today = days[0];
  const rainChance = today?.precipitation_probability ?? hours[0]?.precipitation_probability;
  const rainAmount = today?.precipitation;
  const time = (value: unknown) => (typeof value === 'string' ? formatTime(new Date(value), language) : undefined);
  const number = (value: unknown, digits = 0) =>
    value === undefined || value === null ? undefined : formatNumber(Number(value), language, digits);
  const temperature = outside ?? (typeof a.temperature === 'number' ? a.temperature : undefined);

  const facts = [
    {
      icon: 'mdi:water-percent',
      label: t('humidity'),
      value: number(ownHumidity ?? a.humidity) && `${number(ownHumidity ?? a.humidity)} %`,
    },
    {
      icon: 'mdi:weather-windy',
      label: t('wind'),
      value:
        number(a.wind_speed) &&
        `${number(a.wind_speed)} ${a.wind_speed_unit ?? ''}${a.wind_bearing !== undefined ? ` ${compassPoint(Number(a.wind_bearing), language)}` : ''}`,
    },
    {
      icon: 'mdi:weather-rainy',
      label: t('rain'),
      value:
        [
          rainChance !== undefined ? `${rainChance} %` : null,
          rainAmount ? `${number(rainAmount, 1)} ${a.precipitation_unit ?? 'mm'}` : null,
        ]
          .filter(Boolean)
          .join(' · ') || undefined,
    },
    { icon: 'mdi:sun-wireless', label: t('uv_index'), value: number(a.uv_index) },
    { icon: 'mdi:weather-sunset-up', label: t('sunrise'), value: time(sun?.attributes.next_rising) },
    { icon: 'mdi:weather-sunset-down', label: t('sunset'), value: time(sun?.attributes.next_setting) },
  ].filter(fact => fact.value);
  const storm = lightning && lightning.strikes.length > 0 ? lightning : null;
  const pressure = typeof a.pressure === 'number' ? { value: a.pressure, unit: a.pressure_unit as string | undefined } : null;

  return (
    <Sheet open onClose={closeSheet} title={t('weather')}>
      <StyledNow>
        <WeatherIcon timeline='sheet' condition={weather.state} night={night} size={u(7)} />
        <div>
          <div className='temperature'>{temperature === undefined ? '–' : `${formatNumber(temperature, language, 1)}°`}</div>
          {today && (
            <div className='range'>
              <span>
                <Icon className='icon' icon='mdi:arrow-up-thin' />
                {degrees(today.temperature, language)}
              </span>
              <span>
                <Icon className='icon' icon='mdi:arrow-down-thin' />
                {degrees(today.templow, language)}
              </span>
            </div>
          )}
          <div className='condition'>{conditionLabel(weather.state, language)}</div>
          {typeof a.apparent_temperature === 'number' && (
            <div className='feels'>
              {t('feels_like')} {degrees(a.apparent_temperature, language)}
            </div>
          )}
        </div>
      </StyledNow>

      {hours.length > 1 && <Hours hours={hours} />}

      {(facts.length > 0 || pressure || moon) && (
        <StyledFacts>
          {pressure && <Barometer entityId={entityId} value={pressure.value} unit={pressure.unit} />}
          {moon && <Moon entityId={moon} />}
          {lightning && !storm && <QuietLightningFact />}
          {facts.map(fact => (
            <div key={fact.label}>
              <Icon className='icon' icon={fact.icon} />
              <span className='label'>{fact.label}</span>
              <span className='value'>{fact.value}</span>
            </div>
          ))}
        </StyledFacts>
      )}

      {storm && (
        <>
          <StyledHeading>{t('thunderstorm')}</StyledHeading>
          <LightningFacts lightning={storm} />
        </>
      )}

      {days.length > 0 && (
        <>
          <StyledHeading>{t('forecast_daily')}</StyledHeading>
          <Days days={days} />
        </>
      )}

      {!hourly?.length && !daily?.length && <StyledHint>{t('no_forecast')}</StyledHint>}
    </Sheet>
  );
};

export default WeatherSheet;
