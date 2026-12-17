import { memo, useEffect, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import { getHass, useEntity } from '../../ha/store';
import { entityPicture } from '../../lib/format';
import { openMoreInfo } from '../../lib/actions';
import { isUnavailable, shortName } from '../../lib/entities';
import Icon from '../base/Icon';

const StyledCamera = styled.button`
  ${card}
  ${pressable}
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  padding: 0;
  background-color: rgba(0, 0, 0, 0.4);

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .label {
    position: absolute;
    left: ${u(0.8)};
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

  .placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(3)};
    color: ${({ theme }) => theme.text.muted};
  }
`;

/**
 * A camera's still, fetched afresh every few seconds while it is on screen
 * -- a phone on mobile data must not stream four cameras because a page is
 * open. A tap opens Home Assistant's own view of it, which streams live.
 */
const CameraCard: React.FC<{ entityId: string; refresh?: number; label?: string }> = ({ entityId, refresh = 10, label }) => {
  const entity = useEntity(entityId);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setTick(value => value + 1);
    }, refresh * 1000);
    return () => window.clearInterval(timer);
  }, [refresh]);
  const picture = entityPicture(getHass(), entity);
  const src = picture && !isUnavailable(entity) ? `${picture}${picture.includes('?') ? '&' : '?'}t=${tick}` : undefined;
  return (
    <StyledCamera type='button' onClick={() => openMoreInfo(entityId)}>
      {src ? (
        <img src={src} alt='' />
      ) : (
        <span className='placeholder'>
          <Icon icon='mdi:cctv-off' />
        </span>
      )}
      <span className='label'>
        <Icon icon='mdi:cctv' />
        {label ?? shortName(entity, entityId)}
      </span>
    </StyledCamera>
  );
};

export default memo(CameraCard);
