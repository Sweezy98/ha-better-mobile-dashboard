import { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../theme/theme';
import { card, pressable } from '../theme/glass';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import Icon from '../components/base/Icon';
import Sparkline from '../components/base/Sparkline';
import { StyledEmpty, StyledSection, StyledSectionHead } from '../components/base/ui';
import { callWS, useEntity, useHassReady, useHassSelector, useLanguage } from '../ha/store';
import { useHistory } from '../hooks/useHistory';
import { useNow } from '../hooks/useNow';
import { useT } from '../lib/i18n';
import { useConfig } from '../layout/LayoutProvider';
import { openEntity } from '../layout/ui';
import { shortName } from '../lib/entities';
import { formatNumber, toNumber } from '../wall/compat';
import theme from '../theme/theme';

/** What Home Assistant's energy dashboard is set up with: the meters, by kind. */
interface EnergyPrefs {
  energy_sources?: {
    type: string;
    flow_from?: { stat_energy_from?: string; stat_rate?: string }[];
    flow_to?: { stat_energy_to?: string }[];
    stat_energy_from?: string;
    stat_rate?: string;
  }[];
  device_consumption?: { stat_consumption?: string; name?: string }[];
}

export interface EnergyMeters {
  power: string[];
  energy: string[];
  water: string[];
  devices: string[];
}

const isEntity = (id: string | undefined): id is string => Boolean(id) && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(id!);

/** The meters of Home Assistant's energy dashboard: what this page shows where the admin chose nothing. */
export function metersFromPrefs(prefs: EnergyPrefs | null): EnergyMeters {
  const found: EnergyMeters = { power: [], energy: [], water: [], devices: [] };
  for (const source of prefs?.energy_sources ?? []) {
    if (source.type === 'grid') {
      for (const flow of source.flow_from ?? []) {
        if (isEntity(flow.stat_energy_from)) found.energy.push(flow.stat_energy_from);
        if (isEntity(flow.stat_rate)) found.power.push(flow.stat_rate);
      }
    } else if (source.type === 'solar') {
      if (isEntity(source.stat_energy_from)) found.energy.push(source.stat_energy_from);
      if (isEntity(source.stat_rate)) found.power.push(source.stat_rate);
    } else if (source.type === 'water' && isEntity(source.stat_energy_from)) {
      found.water.push(source.stat_energy_from);
    }
  }
  for (const device of prefs?.device_consumption ?? []) if (isEntity(device.stat_consumption)) found.devices.push(device.stat_consumption);
  return found;
}

function useEnergyPrefs(): EnergyPrefs | null {
  const ready = useHassReady();
  const [prefs, setPrefs] = useState<EnergyPrefs | null>(null);
  useEffect(() => {
    if (!ready) return;
    let alive = true;
    callWS<EnergyPrefs>({ type: 'energy/get_prefs' })
      .then(result => alive && setPrefs(result))
      .catch(() => alive && setPrefs({}));
    return () => {
      alive = false;
    };
  }, [ready]);
  return prefs;
}

/**
 * How much a meter counted since midnight from its own history: its reading
 * now less its reading when the day began. For when statistics have
 * nothing for today yet -- they are compiled each hour, so in the first
 * hour of a day, and on a meter that reports seldom, there are none. A
 * reading lower than the day's first is a meter that was reset: unknown.
 */
async function todayFromHistory(id: string, midnight: Date): Promise<number | null> {
  const result = await callWS<Record<string, { s: string }[]>>({
    type: 'history/history_during_period',
    start_time: midnight.toISOString(),
    entity_ids: [id],
    minimal_response: true,
    no_attributes: true,
    include_start_time_state: true,
    significant_changes_only: false,
  });
  const readings = (result[id] ?? []).map(entry => Number(entry.s)).filter(Number.isFinite);
  if (readings.length < 1) return null;
  const change = readings[readings.length - 1] - readings[0];
  return change >= 0 ? change : null;
}

/**
 * How much a meter counted today, from Home Assistant's long-term
 * statistics -- the same numbers its energy dashboard adds up -- or, before
 * the day has statistics, from the meter's history. Asked again every few
 * minutes while the page is open.
 */
function useToday(ids: string[]): Record<string, number> {
  const ready = useHassReady();
  const now = useNow(300_000);
  const key = ids.join(',');
  const [values, setValues] = useState<{ key: string; values: Record<string, number> }>({ key: '', values: {} });
  useEffect(() => {
    if (!ready || !key) return;
    let alive = true;
    Promise.all(
      key.split(',').map(id =>
        callWS<{ change?: number | null }>({
          type: 'recorder/statistic_during_period',
          statistic_id: id,
          types: ['change'],
          fixed_period: { calendar: { period: 'day' } },
        })
          .then(async result => {
            if (typeof result.change === 'number') return [id, result.change] as const;
            const midnight = new Date(now);
            midnight.setHours(0, 0, 0, 0);
            return [id, await todayFromHistory(id, midnight).catch(() => null)] as const;
          })
          .catch(() => [id, null] as const)
      )
    ).then(results => {
      if (!alive) return;
      const next: Record<string, number> = {};
      for (const [id, change] of results) if (typeof change === 'number') next[id] = change;
      setValues({ key, values: next });
    });
    return () => {
      alive = false;
    };
  }, [ready, key, now]);
  return values.key === key ? values.values : {};
}

const StyledPower = styled.button`
  ${card}
  ${pressable}
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${u(0.4)};
  padding: ${u(1.2)} 0 0;
  text-align: left;
  overflow: hidden;

  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.6)};
    padding: 0 ${u(1.3)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .value {
    padding: 0 ${u(1.3)};
    display: flex;
    align-items: baseline;
    gap: ${u(0.4)};
  }

  .number {
    font-size: ${u(3)};
    font-weight: 500;
  }

  .unit {
    font-size: ${u(1.2)};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

const PowerCard: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const language = useLanguage();
  const history = useHistory(entityId, 6);
  if (!entity) return null;
  const value = toNumber(entity.state);
  const unit = String(entity.attributes.unit_of_measurement ?? 'W');
  const kilo = value !== null && unit === 'W' && Math.abs(value) >= 1000;
  // A meter that says negative is sending to the grid.
  const color = value !== null && value < 0 ? theme.colors.success : theme.colors.warm;
  return (
    <StyledPower type='button' onClick={() => openEntity(entityId)}>
      <span className='head'>
        <Icon icon={value !== null && value < 0 ? 'mdi:transmission-tower-export' : 'mdi:flash'} />
        {shortName(entity, entityId)}
      </span>
      <span className='value'>
        <span className='number'>{value === null ? '–' : formatNumber(kilo ? value / 1000 : value, language, kilo ? 2 : 0)}</span>
        <span className='unit'>{kilo ? 'kW' : unit}</span>
      </span>
      <Sparkline points={history} color={color} height={52} current={value} />
    </StyledPower>
  );
};

const StyledTotals = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(14)}, 1fr));
  gap: ${u(0.8)};
`;

const StyledTotal = styled.button`
  ${card}
  ${pressable}
  display: flex;
  flex-direction: column;
  gap: ${u(0.3)};
  padding: ${u(1.1)} ${u(1.2)};
  text-align: left;

  .icon {
    font-size: ${u(1.6)};
    color: var(--tint);
  }

  .name {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .amount {
    font-size: ${u(1.7)};
    font-weight: 600;
  }

  .unit {
    font-size: ${u(1)};
    font-weight: 400;
    color: ${({ theme }) => theme.text.secondary};
    margin-left: ${u(0.3)};
  }
`;

const StyledBars = styled.div`
  ${card}
  display: flex;
  flex-direction: column;
  gap: ${u(0.7)};
  padding: ${u(1.1)} ${u(1.2)};

  .row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: ${u(0.2)} ${u(0.8)};
    font-size: ${u(0.95)};
  }

  .row .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .row .amount {
    font-weight: 600;
  }

  .bar {
    grid-column: 1 / -1;
    height: ${u(0.45)};
    border-radius: ${u(0.25)};
    background: rgba(255, 255, 255, 0.07);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: ${({ theme }) => theme.colors.warm};
  }
`;

const Total: React.FC<{ entityId: string; amount: number | undefined; icon: string; tint: string }> = ({
  entityId,
  amount,
  icon,
  tint,
}) => {
  const entity = useEntity(entityId);
  const language = useLanguage();
  if (!entity) return null;
  const unit = String(entity.attributes.unit_of_measurement ?? '');
  return (
    <StyledTotal type='button' style={{ '--tint': tint } as React.CSSProperties} onClick={() => openEntity(entityId)}>
      <Icon className='icon' icon={icon} />
      <span className='name'>{shortName(entity, entityId)}</span>
      <span className='amount'>
        {amount === undefined ? '–' : formatNumber(amount, language, amount < 10 ? 2 : 1)}
        <span className='unit'>{unit}</span>
      </span>
    </StyledTotal>
  );
};

/**
 * The house's energy: power now, with the last hours drawn under it; today's
 * energy and water, as Home Assistant's energy dashboard counts them; and
 * the devices that used the most today. Set up in the editor, or taken from
 * the energy dashboard as it is.
 */
const EnergyPage: React.FC = () => {
  const t = useT();
  const language = useLanguage();
  const config = useConfig();
  const prefs = useEnergyPrefs();
  const auto = useMemo(() => metersFromPrefs(prefs), [prefs]);
  const exists = useHassSelector(hass => Object.keys(hass.states).length, 0) > 0;
  const power = config.energy.power.length ? config.energy.power : auto.power;
  const energy = config.energy.energy.length ? config.energy.energy : auto.energy;
  const water = config.energy.water.length ? config.energy.water : auto.water;
  const devices = auto.devices;
  const today = useToday([...energy, ...water, ...devices]);
  const units = useHassSelector(hass => devices.map(id => String(hass.states[id]?.attributes.unit_of_measurement ?? '')).join('\n'), '');
  const names = useHassSelector(hass => devices.map(id => shortName(hass.states[id], id)).join('\n'), '');
  const ranked = devices
    .map((id, index) => ({ id, name: names.split('\n')[index] ?? id, unit: units.split('\n')[index] ?? '', amount: today[id] ?? 0 }))
    .filter(item => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 8);
  const top = ranked[0]?.amount ?? 1;
  const empty = exists && prefs !== null && !power.length && !energy.length && !water.length;

  return (
    <StyledPage>
      <PageHeader title={t('page_energy')} />
      {empty && <StyledEmpty>{t('energy_empty')}</StyledEmpty>}
      {power.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('energy_now')}</h2>
          </StyledSectionHead>
          {power.map(id => (
            <PowerCard key={id} entityId={id} />
          ))}
        </StyledSection>
      )}
      {(energy.length > 0 || water.length > 0) && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('today')}</h2>
          </StyledSectionHead>
          <StyledTotals>
            {energy.map(id => (
              <Total key={id} entityId={id} amount={today[id]} icon='mdi:lightning-bolt' tint={theme.colors.warm} />
            ))}
            {water.map(id => (
              <Total key={id} entityId={id} amount={today[id]} icon='mdi:water' tint={theme.colors.temperature} />
            ))}
          </StyledTotals>
        </StyledSection>
      )}
      {ranked.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('energy_devices')}</h2>
          </StyledSectionHead>
          <StyledBars>
            {ranked.map(item => (
              <div className='row' key={item.id} role='button' onClick={() => openEntity(item.id)}>
                <span className='name'>{item.name}</span>
                <span className='amount'>
                  {formatNumber(item.amount, language, 2)} {item.unit}
                </span>
                <span className='bar'>
                  <span style={{ width: `${(item.amount / top) * 100}%` }} />
                </span>
              </div>
            ))}
          </StyledBars>
        </StyledSection>
      )}
    </StyledPage>
  );
};

export default EnergyPage;
