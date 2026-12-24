import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { u, safeArea } from '../../theme/theme';
import { glass } from '../../theme/glass';
import { getHass, useHassReady } from '../../ha/store';
import { useT } from '../../lib/i18n';

const StyledBanner = styled.div`
  position: absolute;
  top: max(${u(0.8)}, ${safeArea('top')});
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  padding: ${u(0.7)} ${u(1.4)};
  border-radius: ${u(2)};
  ${glass('rgba(120, 30, 30, 0.75)', 16)}
  font-size: ${u(1)};
  font-weight: 600;
  white-space: nowrap;
`;

/**
 * Says so while Home Assistant is away -- a restart, the phone between
 * networks -- after a moment's grace, so a blip does not flash a banner.
 */
const ConnectionBanner: React.FC = () => {
  const t = useT();
  const ready = useHassReady();
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const connection = getHass()?.connection;
    if (!ready || !connection) return;
    let timer: number | undefined;
    const down = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setLost(true), 2000);
    };
    const up = () => {
      window.clearTimeout(timer);
      setLost(false);
    };
    connection.addEventListener('disconnected', down);
    connection.addEventListener('ready', up);
    return () => {
      window.clearTimeout(timer);
      connection.removeEventListener('disconnected', down);
      connection.removeEventListener('ready', up);
    };
  }, [ready]);
  return lost ? <StyledBanner role='status'>{t('connection_lost')}</StyledBanner> : null;
};

export default ConnectionBanner;
