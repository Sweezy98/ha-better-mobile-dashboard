import styled from 'styled-components';
import { u } from '../theme/theme';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import { IntercomCamera, IntercomSwitches, useIntercom } from '../components/cards/IntercomCamera';
import DoorButton from '../components/cards/DoorButton';
import Icon from '../components/base/Icon';
import { StyledEmpty, StyledSection, StyledSectionHead } from '../components/base/ui';
import { useEntity, useHassSelector } from '../ha/store';
import { useNow } from '../hooks/useNow';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { findDoorbells, type Doorbell } from '../lib/entities';
import { relativeTime } from '../lib/format';

const StyledDoors = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${u(12)}, 1fr));
  gap: ${u(0.7)};

  > button {
    min-height: ${u(4.4)};
    font-size: ${u(1.15)};
  }
`;

const StyledRing = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${u(0.4)};
  font-size: ${u(0.98)};
  color: ${({ theme }) => theme.text.secondary};

  &[data-recent='true'] {
    color: ${({ theme }) => theme.colors.alert};
    font-weight: 600;
  }
`;

const LastRing: React.FC<{ eventId: string }> = ({ eventId }) => {
  const event = useEntity(eventId);
  const t = useT();
  const now = useNow(15_000);
  const at = event && Number.isFinite(Date.parse(event.state)) ? event.state : null;
  const recent = at !== null && now - Date.parse(at) < 5 * 60_000;
  return (
    <StyledRing data-recent={recent}>
      <Icon icon={recent ? 'mdi:bell-ring' : 'mdi:bell-outline'} />
      {t('last_ring')}: {relativeTime(at, t, now)}
    </StyledRing>
  );
};

const DoorbellView: React.FC<{ doorbell: Doorbell }> = ({ doorbell }) => (
  <StyledSection>
    {(doorbell.name || doorbell.event) && (
      <StyledSectionHead>
        <h2>{doorbell.name}</h2>
        {doorbell.event && <LastRing eventId={doorbell.event} />}
      </StyledSectionHead>
    )}
    {doorbell.cameras.map(id => (
      <IntercomCamera key={id} entityId={id} />
    ))}
    {doorbell.doors.length > 0 && (
      <StyledDoors>
        {doorbell.doors.map(id => (
          <DoorButton key={id} entityId={id} />
        ))}
      </StyledDoors>
    )}
    {doorbell.cameras[0] && <Switches cameraId={doorbell.cameras[0]} />}
  </StyledSection>
);

const Switches: React.FC<{ cameraId: string }> = ({ cameraId }) => {
  const entities = useIntercom(cameraId);
  return entities ? <IntercomSwitches entities={entities} /> : null;
};

/**
 * Who is at the door, and the button that lets them in. Doorbells are found
 * by their doorbell event or as a camera with a door opener on the same
 * device -- Fermax Blue's intercoms among them -- or as the user chose.
 */
const IntercomPage: React.FC = () => {
  const t = useT();
  const { config: layout } = useLayoutContext();
  const key = useHassSelector(
    hass => JSON.stringify(findDoorbells(hass, hass.states, layout.intercom.cameras, layout.intercom.doors)),
    '[]'
  );
  const doorbells = JSON.parse(key) as Doorbell[];
  return (
    <StyledPage>
      <PageHeader title={t('page_intercom')} editable={false} />
      {!doorbells.length && <StyledEmpty>{t('intercom_empty')}</StyledEmpty>}
      {doorbells.map(doorbell => (
        <DoorbellView key={doorbell.key} doorbell={doorbell} />
      ))}
    </StyledPage>
  );
};

export default IntercomPage;
