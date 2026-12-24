import { PageHeader, StyledPage } from '../components/app/PageFrame';
import ThermostatCard from '../components/cards/ThermostatCard';
import Tile from '../components/tiles/Tile';
import { StyledEmpty, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useIdList } from '../hooks/useIdList';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { domainOf, findEntities } from '../lib/entities';

/**
 * Heating and cooling: thermostats, and humidifiers, water heaters and fans.
 * Not the rooms' temperatures -- those are in each room.
 */
const ClimatePage: React.FC = () => {
  const t = useT();
  const { config, hidden } = useLayoutContext();
  const thermostats = useIdList(hass =>
    config.climate.entities.length
      ? config.climate.entities.filter(id => hass.states[id] && domainOf(id) === 'climate')
      : findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'climate')
  );
  const others = useIdList(hass =>
    config.climate.entities.length
      ? config.climate.entities.filter(id => hass.states[id] && domainOf(id) !== 'climate')
      : findEntities(hass, hass.states, hidden, entity => ['humidifier', 'water_heater'].includes(domainOf(entity.entity_id)))
  );
  const empty = !thermostats.length && !others.length;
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
