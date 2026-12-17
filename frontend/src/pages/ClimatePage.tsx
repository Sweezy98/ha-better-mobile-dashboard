import { useMemo } from 'react';
import styled from 'styled-components';
import { u } from '../theme/theme';
import { card, pressable } from '../theme/glass';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import ThermostatCard from '../components/cards/ThermostatCard';
import Tile from '../components/tiles/Tile';
import Sparkline from '../components/base/Sparkline';
import { StyledEmpty, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import Icon from '../components/base/Icon';
import { getHass, useEntity, useHassSelector, useLanguage } from '../ha/store';
import { useIdList } from '../hooks/useIdList';
import { useHistory } from '../hooks/useHistory';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { openEntity } from '../layout/ui';
import { areaSensor, domainOf, findEntities, orderedAreas } from '../lib/entities';
import { formatNumber, formatState, toNumber } from '../lib/format';
import theme from '../theme/theme';

const StyledRoomClimate = styled.button`
  ${card}
  ${pressable}
  display: flex;
  flex-direction: column;
  gap: ${u(0.3)};
  padding: ${u(1.1)} ${u(1.2)} 0;
  overflow: hidden;
  text-align: left;

  .name {
    font-size: ${u(1.1)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .values {
    display: flex;
    gap: ${u(0.9)};
    font-size: ${u(1.1)};
    font-weight: 600;
  }

  .humidity {
    color: ${({ theme }) => theme.colors.humidity};
  }

  .graph {
    margin: ${u(0.3)} ${u(-1.2)} 0;
  }

  .values span {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.15)};
  }
`;

const RoomClimate: React.FC<{ name: string; temperature: string; humidity: string | null }> = ({ name, temperature, humidity }) => {
  const language = useLanguage();
  const temp = useEntity(temperature);
  const hum = useEntity(humidity);
  const history = useHistory(temperature);
  const value = toNumber(temp?.state);
  const humValue = toNumber(hum?.state);
  return (
    <StyledRoomClimate type='button' onClick={() => openEntity(temperature)}>
      <span className='name'>{name}</span>
      <span className='values'>
        <span>
          {value === null
            ? formatState(getHass(), temp)
            : `${formatNumber(value, language, 1)} ${temp?.attributes.unit_of_measurement ?? ''}`}
        </span>
        {humValue !== null && (
          <span className='humidity'>
            <Icon icon='mdi:water-percent' /> {formatNumber(humValue, language, 0)}%
          </span>
        )}
      </span>
      <span className='graph'>
        <Sparkline points={history} color={theme.colors.temperature} height={36} current={value} />
      </span>
    </StyledRoomClimate>
  );
};

const ClimatePage: React.FC = () => {
  const t = useT();
  const { layout, hidden } = useLayoutContext();
  const hiddenRooms = useMemo(() => new Set(layout.rooms.hidden), [layout.rooms.hidden]);
  const thermostats = useIdList(hass => findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'climate'));
  const others = useIdList(hass =>
    findEntities(hass, hass.states, hidden, entity => ['humidifier', 'water_heater', 'fan'].includes(domainOf(entity.entity_id)))
  );
  const rooms = useIdList(hass =>
    orderedAreas(hass, layout.rooms.order, hiddenRooms).flatMap(area => {
      const temperature = areaSensor(area, 'temperature', hass, hass.states);
      if (!temperature) return [];
      return [`${area.area_id}\u0000${temperature}\u0000${areaSensor(area, 'humidity', hass, hass.states) ?? ''}`];
    })
  );
  const areas = useHassSelector(hass => hass.areas, {});
  const empty = !thermostats.length && !rooms.length && !others.length;
  return (
    <StyledPage>
      <PageHeader title={t('page_climate')} />
      {empty && <StyledEmpty>{t('climate_empty')}</StyledEmpty>}
      {thermostats.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('thermostats')}</h2>
          </StyledSectionHead>
          {thermostats.map(id => (
            <ThermostatCard key={id} entityId={id} />
          ))}
        </StyledSection>
      )}
      {rooms.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('temperatures')}</h2>
          </StyledSectionHead>
          <StyledTileGrid>
            {rooms.map(item => {
              const [areaId, temperature, humidity] = item.split('\u0000');
              return (
                <RoomClimate key={areaId} name={areas[areaId]?.name ?? areaId} temperature={temperature} humidity={humidity || null} />
              );
            })}
          </StyledTileGrid>
        </StyledSection>
      )}
      {others.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('other')}</h2>
          </StyledSectionHead>
          <StyledTileGrid>
            {others.map(id => (
              <Tile key={id} entityId={id} showArea />
            ))}
          </StyledTileGrid>
        </StyledSection>
      )}
    </StyledPage>
  );
};

export default ClimatePage;
