import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import Sparkline from '../base/Sparkline';
import TravelMap from './TravelMap';
import { useEntity, useLanguage } from '../../ha/store';
import { useHistory } from '../../hooks/useHistory';
import { useT } from '../../lib/i18n';
import { closeSheet, openSheet } from '../../layout/ui';
import { useConfig } from '../../layout/LayoutProvider';
import type { Travel } from '../../layout/types';
import { durationToMinutes, formatMinutes } from '../../wall/compat';
import { mapEmbedUrl, workDestination } from '../../wall/travel';
import theme from '../../theme/theme';

const StyledCard = styled.button`
  ${card}
  ${pressable}
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${u(1)};
  padding: ${u(1)} ${u(1.2)};
  text-align: left;

  .icon {
    flex: none;
    width: ${u(3.6)};
    height: ${u(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.8)};
    color: ${({ theme }) => theme.colors.accent};
    background: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 16%, transparent);
  }

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .name {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .minutes {
    font-size: ${u(1.7)};
    font-weight: 600;
  }

  .graph {
    width: ${u(9)};
    flex: none;
  }
`;

const StyledMap = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${u(1.4)};
  overflow: hidden;
  background: ${({ theme }) => theme.surface.base};

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`;

const StyledHint = styled.p`
  color: ${({ theme }) => theme.text.secondary};
  font-size: ${u(1.05)};
  padding: ${u(2)};
  text-align: center;
`;

const minutesOf = (entity: ReturnType<typeof useEntity>) =>
  durationToMinutes(entity?.state, entity?.attributes.unit_of_measurement as string | undefined);

/** The way to work on the home page: how long it takes now, and the day so far. Tapped, the route on the map. */
export const TravelCard: React.FC<{ travel: Travel }> = ({ travel }) => {
  const t = useT();
  const language = useLanguage();
  const entity = useEntity(travel.entity || undefined);
  const samples = useHistory(travel.entity || undefined, 12);
  if (!travel.entity || !entity) return null;
  const minutes = minutesOf(entity);
  return (
    <StyledCard type='button' onClick={() => openSheet({ kind: 'travel' })}>
      <span className='icon'>
        <Icon icon='mdi:car-clock' />
      </span>
      <span className='text'>
        <span className='name'>{travel.name || t('travel_time')}</span>
        <span className='minutes'>{minutes === null ? t('unavailable') : formatMinutes(minutes, language)}</span>
      </span>
      <span className='graph'>
        <Sparkline points={samples} color={theme.colors.accent} height={36} current={minutes} />
      </span>
    </StyledCard>
  );
};

/**
 * The route to work, as the wall dashboard draws it: with a Maps API key
 * the dashboard's own map with every route and its traffic; else the
 * Google Maps embed the admin pasted. Under it, the last day's minutes.
 */
export const TravelSheet: React.FC = () => {
  const t = useT();
  const language = useLanguage();
  const travel = useConfig().home.travel;
  const entity = useEntity(travel.entity || undefined);
  const workZone = useEntity(travel.work_zone || undefined);
  const samples = useHistory(travel.entity || undefined, 24);
  const attributes = entity?.attributes ?? {};
  const origin = attributes.origin as string | undefined;
  const destination = workDestination(workZone, travel.work_address, attributes.destination as string | undefined);
  const ownMap = Boolean(travel.maps_api_key && origin && destination);
  const src = ownMap ? null : mapEmbedUrl(travel);
  const minutes = minutesOf(entity);
  return (
    <Sheet
      open
      onClose={closeSheet}
      title={`${travel.name || t('travel_time')}${minutes === null ? '' : ` · ${formatMinutes(minutes, language)}`}`}
    >
      {ownMap ? (
        <TravelMap apiKey={travel.maps_api_key} origin={origin!} destination={destination!} />
      ) : (
        <StyledMap>
          {src ? (
            <iframe src={src} title={t('route')} loading='lazy' referrerPolicy='no-referrer-when-downgrade' allowFullScreen />
          ) : (
            <StyledHint>{t('no_map')}</StyledHint>
          )}
        </StyledMap>
      )}
      <Sparkline points={samples} color={theme.colors.accent} height={64} current={minutes} />
    </Sheet>
  );
};
