import { useMemo } from 'react';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import { CinemaCard } from '../components/media/Cinema';
import { MusicCard } from '../components/media/MusicSheet';
import { useHassSelector } from '../ha/store';
import { mediaConfig } from '../wall/media';
import { MUSIC_ASSISTANT, musicPlayers } from '../wall/musicAssistant';
import MediaCard from '../components/cards/MediaCard';
import Tile from '../components/tiles/Tile';
import { StyledEmpty, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useIdList } from '../hooks/useIdList';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { domainOf, findEntities, isUnavailable } from '../lib/entities';

const ASLEEP = new Set(['off', 'standby', 'unavailable', 'unknown']);

/**
 * The home cinemas and Music Assistant first, as the wall dashboard has
 * them; then every other player -- those that play or are on as cards,
 * playing first, the rest as tiles below.
 */
const MediaPage: React.FC = () => {
  const t = useT();
  const { config, hidden } = useLayoutContext();
  const cinemas = config.media.cinemas;
  // Music Assistant's player: the admin's, or the first of its players.
  const music = useHassSelector(
    hass =>
      config.media.music_assistant && hass.states[config.media.music_assistant]
        ? config.media.music_assistant
        : musicPlayers(hass.states, id => hass.entities[id]?.platform)[0],
    undefined
  );
  // What the cinemas and Music Assistant already show is not shown again.
  const shown = useMemo(() => {
    const ids = new Set<string>();
    for (const cinema of cinemas) for (const id of mediaConfig(cinema.entity, cinema.options).players) ids.add(id);
    return ids;
  }, [cinemas]);
  const all = useIdList(hass =>
    (config.media.players.length
      ? config.media.players.filter(id => hass.states[id] && !hidden.has(id))
      : findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'media_player').filter(
          id => hass.entities[id]?.platform !== MUSIC_ASSISTANT
        )
    ).filter(id => !shown.has(id))
  );
  const awake = useIdList(hass => {
    const on = all.filter(id => hass.states[id] && !ASLEEP.has(hass.states[id].state) && !isUnavailable(hass.states[id]));
    return [...on.filter(id => hass.states[id].state === 'playing'), ...on.filter(id => hass.states[id].state !== 'playing')];
  });
  const asleep = all.filter(id => !awake.includes(id));
  return (
    <StyledPage>
      <PageHeader title={t('page_media')} />
      {!all.length && !cinemas.length && !music && <StyledEmpty>{t('media_empty')}</StyledEmpty>}
      {cinemas.map((cinema, index) => (
        <CinemaCard key={`${cinema.entity}-${index}`} cinema={cinema} index={index} />
      ))}
      {music && <MusicCard entityId={music} />}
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
