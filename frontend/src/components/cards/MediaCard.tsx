import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card } from '../../theme/glass';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import { StyledIconButton } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector } from '../../ha/store';
import { entityPicture, formatState, toNumber } from '../../lib/format';
import { supports } from '../../lib/actions';
import { areaIdOf, isUnavailable, shortName } from '../../lib/entities';
import { useT } from '../../lib/i18n';
import { openEntity } from '../../layout/ui';
import theme from '../../theme/theme';

const StyledMedia = styled.div`
  ${card}
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: ${u(1)};
  padding: ${u(1.2)};
  isolation: isolate;

  .art-bg {
    position: absolute;
    inset: -20%;
    z-index: -1;
    background-size: cover;
    background-position: center;
    filter: blur(28px) saturate(140%);
    opacity: 0.45;
  }

  .top {
    display: flex;
    gap: ${u(1)};
    align-items: center;
    min-width: 0;
  }

  .art {
    flex: none;
    width: ${u(6)};
    height: ${u(6)};
    border-radius: ${u(0.9)};
    background: ${({ theme }) => theme.surface.icon} center / cover;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2.4)};
    color: ${({ theme }) => theme.text.muted};
  }

  .text {
    flex: 1;
    min-width: 0;
  }

  .title {
    font-size: ${u(1.2)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .artist,
  .player {
    font-size: ${u(0.98)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .player {
    color: ${({ theme }) => theme.text.muted};
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${u(1.2)};
  }

  .volume {
    display: flex;
    align-items: center;
    gap: ${u(0.8)};
    font-size: ${u(1.3)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .volume > :last-child {
    flex: 1;
  }
`;

// MediaPlayerEntityFeature
const PAUSE = 1;
const VOLUME_SET = 4;
const VOLUME_MUTE = 8;
const PREVIOUS = 16;
const NEXT = 32;
const TURN_ON = 128;
const TURN_OFF = 256;
const PLAY = 16384;

/** A player: what plays, with its art behind, the controls and the volume. */
const MediaCard: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? (hass.areas[id]?.name ?? '') : '';
  }, '');
  if (!entity) return null;
  const attributes = entity.attributes;
  const art = entityPicture(getHass(), entity);
  const playing = entity.state === 'playing';
  const off = entity.state === 'off' || entity.state === 'standby' || isUnavailable(entity);
  const title = (attributes.media_title as string | undefined) || (off ? formatState(getHass(), entity, t) : t('nothing_playing'));
  const artist =
    (attributes.media_artist as string | undefined) ||
    (attributes.app_name as string | undefined) ||
    (attributes.source as string | undefined);
  const volume = toNumber(attributes.volume_level);
  const service = (name: string, data?: Record<string, unknown>) => void callService('media_player', name, data, { entity_id: entityId });
  return (
    <StyledMedia>
      {art && <div className='art-bg' style={{ backgroundImage: `url("${art}")` }} />}
      <div className='top' role='button' tabIndex={0} onClick={() => openEntity(entityId)}>
        <span className='art' style={art ? { backgroundImage: `url("${art}")` } : undefined}>
          {!art && <Icon entity={entity} entityId={entityId} />}
        </span>
        <span className='text'>
          <div className='title'>{title}</div>
          {artist && <div className='artist'>{artist}</div>}
          <div className='player'>{[shortName(entity, entityId), area].filter(Boolean).join(' · ')}</div>
        </span>
        {(supports(entity, TURN_ON) || supports(entity, TURN_OFF)) && (
          <StyledIconButton
            type='button'
            $size={3.2}
            $tint={off ? theme.text.secondary : theme.colors.media}
            aria-label={off ? t('on') : t('off')}
            onClick={event => {
              event.stopPropagation();
              service(off ? 'turn_on' : 'turn_off');
            }}
          >
            <Icon icon='mdi:power' />
          </StyledIconButton>
        )}
      </div>
      {!off && (
        <div className='controls'>
          {supports(entity, PREVIOUS) && (
            <StyledIconButton type='button' $size={3.6} aria-label='previous' onClick={() => service('media_previous_track')}>
              <Icon icon='mdi:skip-previous' />
            </StyledIconButton>
          )}
          {(supports(entity, PLAY) || supports(entity, PAUSE)) && (
            <StyledIconButton
              type='button'
              $size={4.6}
              $tint={theme.colors.media}
              aria-label='play'
              onClick={() => service('media_play_pause')}
            >
              <Icon icon={playing ? 'mdi:pause' : 'mdi:play'} />
            </StyledIconButton>
          )}
          {supports(entity, NEXT) && (
            <StyledIconButton type='button' $size={3.6} aria-label='next' onClick={() => service('media_next_track')}>
              <Icon icon='mdi:skip-next' />
            </StyledIconButton>
          )}
        </div>
      )}
      {!off && volume !== null && supports(entity, VOLUME_SET) && (
        <div className='volume'>
          <button
            type='button'
            aria-label={t('volume')}
            onClick={() => supports(entity, VOLUME_MUTE) && service('volume_mute', { is_volume_muted: !attributes.is_volume_muted })}
          >
            <Icon icon={attributes.is_volume_muted ? 'mdi:volume-off' : 'mdi:volume-high'} />
          </button>
          <Slider
            value={Math.round(volume * 100)}
            height={2.2}
            color={theme.colors.media}
            onChange={value => service('volume_set', { volume_level: value / 100 })}
            ariaLabel={t('volume')}
          />
        </div>
      )}
    </StyledMedia>
  );
};

export default memo(MediaCard);
