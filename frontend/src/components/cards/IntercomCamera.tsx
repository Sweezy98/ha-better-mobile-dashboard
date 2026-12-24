import { memo, useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { u } from '../../theme/theme';
import { card } from '../../theme/glass';
import Icon from '../base/Icon';
import { StyledCard, StyledRow, Switch } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector } from '../../ha/store';
import { useNow } from '../../hooks/useNow';
import { useT } from '../../lib/i18n';
import { entityPicture } from '../../lib/format';
import { isUnavailable, shortName } from '../../lib/entities';
import { intercomEntities, isWaking, streamUrl, type IntercomEntities } from '../../wall/intercom';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const StyledView = styled.div`
  ${card}
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  padding: 0;
  background-color: rgba(0, 0, 0, 0.45);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${u(0.6)};
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .placeholder .big {
    font-size: ${u(3)};
  }

  .label,
  .live {
    position: absolute;
    bottom: ${u(0.8)};
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
    padding: ${u(0.35)} ${u(0.8)};
    border-radius: ${u(1)};
    background: rgba(0, 0, 0, 0.55);
    font-size: ${u(0.95)};
    font-weight: 600;
  }

  .label {
    left: ${u(0.8)};
  }

  .live {
    top: ${u(0.8)};
    bottom: auto;
    left: ${u(0.8)};
    color: #fff;
    background: ${({ theme }) => theme.colors.alert};
  }

  /* Inside the picture, where the thumb already is. */
  .corner {
    position: absolute;
    right: ${u(0.8)};
    bottom: ${u(0.8)};
    width: ${u(4.2)};
    height: ${u(4.2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2)};
    color: #fff;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }

  .waking {
    position: absolute;
    right: ${u(1.2)};
    bottom: ${u(1.2)};
    font-size: ${u(2.2)};
    color: #fff;
  }

  .waking > * {
    animation: ${spin} 1s linear infinite;
  }
`;

const press = (entityId: string | undefined) => entityId && void callService('button', 'press', undefined, { entity_id: entityId });

/**
 * A Fermax Blue intercom's camera, as Better Wall Dashboard's intercom
 * popup has it: tapped, the intercom wakes and the picture goes live --
 * Home Assistant's MJPEG proxy serves the stream -- with the button for the
 * next camera inside the picture while it streams. Never Home Assistant's
 * details: the live view is here.
 */
const FermaxView: React.FC<{ entities: IntercomEntities }> = ({ entities }) => {
  const t = useT();
  const entity = useEntity(entities.camera);
  const preview = useEntity(entities.preview);
  const now = useNow(2000);
  const streaming = entity?.state === 'streaming';
  const waking = !streaming && isWaking(preview?.state, now, entity?.last_changed);
  const canWake = Boolean(entities.preview) && preview?.state !== 'unavailable';
  const stream = streamUrl(entity?.attributes.entity_picture as string | undefined);
  const hass = getHass();
  const still = entityPicture(hass, entity);
  const url = streaming && stream ? (hass?.hassUrl ? hass.hassUrl(stream) : stream) : still;
  return (
    <StyledView
      role='button'
      tabIndex={0}
      aria-label={t('intercom_live_view')}
      onClick={() => !streaming && !waking && canWake && press(entities.preview)}
    >
      {url ? (
        <img src={url} alt='' />
      ) : (
        <span className='placeholder'>
          <Icon className='big' icon='mdi:cctv' />
          {t('intercom_no_picture')}
        </span>
      )}
      {streaming && <span className='live'>{t('intercom_live')}</span>}
      <span className='label'>
        <Icon icon='mdi:doorbell-video' />
        {shortName(entity, entities.camera)}
      </span>
      {streaming && entities.videoSource && (
        <button
          type='button'
          className='corner'
          aria-label={t('intercom_next_camera')}
          onClick={event => {
            event.stopPropagation();
            press(entities.videoSource);
          }}
        >
          <Icon icon='mdi:camera-switch' />
        </button>
      )}
      {waking && (
        <span className='waking' role='status' aria-label={t('intercom_waking')}>
          <Icon icon='mdi:loading' />
        </span>
      )}
      {!streaming && !waking && canWake && (
        <span className='corner' aria-hidden='true'>
          <Icon icon='mdi:play' />
        </span>
      )}
    </StyledView>
  );
};

/**
 * Any other camera: its still, every few seconds; tapped, Home Assistant's
 * live stream of it, here in place, until tapped again.
 */
const PlainView: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const entity = useEntity(entityId);
  const [live, setLive] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (live) return;
    const timer = window.setInterval(() => document.visibilityState === 'visible' && setTick(value => value + 1), 5000);
    return () => window.clearInterval(timer);
  }, [live]);
  const hass = getHass();
  const picture = entityPicture(hass, entity);
  const stream = live ? streamUrl(entity?.attributes.entity_picture as string | undefined) : undefined;
  const src = isUnavailable(entity)
    ? undefined
    : stream
      ? hass?.hassUrl
        ? hass.hassUrl(stream)
        : stream
      : picture && `${picture}${picture.includes('?') ? '&' : '?'}t=${tick}`;
  return (
    <StyledView role='button' tabIndex={0} aria-label={t('intercom_live_view')} onClick={() => setLive(value => !value)}>
      {src ? (
        <img src={src} alt='' />
      ) : (
        <span className='placeholder'>
          <Icon className='big' icon='mdi:cctv-off' />
        </span>
      )}
      {live && <span className='live'>{t('intercom_live')}</span>}
      <span className='label'>
        <Icon icon='mdi:cctv' />
        {shortName(entity, entityId)}
      </span>
      {!live && (
        <span className='corner' aria-hidden='true'>
          <Icon icon='mdi:play' />
        </span>
      )}
    </StyledView>
  );
};

/** The intercom's Fermax entities, found from its camera; compared as text so it re-renders only when they change. */
export function useIntercom(cameraId: string): IntercomEntities | null {
  const json = useHassSelector(
    hass => JSON.stringify(intercomEntities(cameraId, hass.entities as Parameters<typeof intercomEntities>[1])),
    'null'
  );
  return JSON.parse(json) as IntercomEntities | null;
}

export const IntercomCamera: React.FC<{ entityId: string }> = memo(({ entityId }) => {
  const entities = useIntercom(entityId);
  return entities ? <FermaxView entities={entities} /> : <PlainView entityId={entityId} />;
});

const StyledSwitches = styled(StyledCard)`
  padding: 0 ${u(1.2)};
`;

/** Do not disturb, and the intercom's other switches worth having at hand. */
export const IntercomSwitches: React.FC<{ entities: IntercomEntities }> = ({ entities }) => {
  const t = useT();
  const dnd = useEntity(entities.dnd);
  if (!dnd) return null;
  const on = dnd.state === 'on';
  return (
    <StyledSwitches>
      <StyledRow>
        <span className='icon' style={on ? { color: '#ff4d4d' } : undefined}>
          <Icon icon={on ? 'mdi:bell-off' : 'mdi:bell-outline'} />
        </span>
        <span className='text'>
          <span className='name'>{t('intercom_dnd')}</span>
        </span>
        <span className='end'>
          <Switch
            checked={on}
            onChange={value => void callService('switch', value ? 'turn_on' : 'turn_off', undefined, { entity_id: entities.dnd })}
            label={t('intercom_dnd')}
          />
        </span>
      </StyledRow>
    </StyledSwitches>
  );
};
