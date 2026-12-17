import { PageHeader, StyledPage } from '../components/app/PageFrame';
import MediaCard from '../components/cards/MediaCard';
import Tile from '../components/tiles/Tile';
import { StyledEmpty, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useIdList } from '../hooks/useIdList';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { domainOf, findEntities, isUnavailable } from '../lib/entities';

const ASLEEP = new Set(['off', 'standby', 'unavailable', 'unknown']);

/**
 * Every player. Those that play or are switched on as full cards, playing
 * first; the rest as tiles below, so a house of twenty speakers does not
 * bury the one that plays.
 */
const MediaPage: React.FC = () => {
  const t = useT();
  const { hidden } = useLayoutContext();
  const all = useIdList(hass => findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'media_player'));
  const awake = useIdList(hass => {
    const on = all.filter(id => hass.states[id] && !ASLEEP.has(hass.states[id].state) && !isUnavailable(hass.states[id]));
    return [...on.filter(id => hass.states[id].state === 'playing'), ...on.filter(id => hass.states[id].state !== 'playing')];
  });
  const asleep = all.filter(id => !awake.includes(id));
  return (
    <StyledPage>
      <PageHeader title={t('page_media')} />
      {!all.length && <StyledEmpty>{t('media_empty')}</StyledEmpty>}
      {awake.map(id => (
        <MediaCard key={id} entityId={id} />
      ))}
      {asleep.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('off')}</h2>
          </StyledSectionHead>
          <StyledTileGrid>
            {asleep.map(id => (
              <Tile key={id} entityId={id} showArea />
            ))}
          </StyledTileGrid>
        </StyledSection>
      )}
    </StyledPage>
  );
};

export default MediaPage;
