import { PageHeader, StyledPage } from '../components/app/PageFrame';
import AlarmCard from '../components/cards/AlarmCard';
import CameraCard from '../components/cards/CameraCard';
import Tile from '../components/tiles/Tile';
import { StyledEmpty, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useIdList } from '../hooks/useIdList';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { domainOf, findDoorbells, findEntities } from '../lib/entities';
import { isOpen, openingIds } from '../lib/openings';

const Section: React.FC<{ title: string; count?: string; children: React.ReactNode }> = ({ title, count, children }) => (
  <StyledSection>
    <StyledSectionHead>
      <h2>{title}</h2>
      {count && <span className='count'>{count}</span>}
    </StyledSectionHead>
    {children}
  </StyledSection>
);

/**
 * Is the house shut? The alarm, the locks, what is open first among the
 * windows and doors, and the cameras that are not the intercom's.
 */
const SecurityPage: React.FC = () => {
  const t = useT();
  const { config, hidden } = useLayoutContext();
  const alarms = useIdList(hass => findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'alarm_control_panel'));
  // The intercom's door openers are the intercom page's: found locks leave
  // them out (locks the admin picks for this page stay as picked).
  const locks = useIdList(hass => {
    if (config.security.locks.length) return config.security.locks.filter(id => hass.states[id]);
    const intercom = new Set(findDoorbells(hass, hass.states, config.intercom.cameras, config.intercom.doors).flatMap(bell => bell.doors));
    return findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'lock' && !intercom.has(entity.entity_id));
  });
  // Open ones first: what the page is for.
  const openings = useIdList(hass => {
    const all = openingIds(hass, config, hidden);
    const open = (id: string) => isOpen(id, hass.states[id]?.state) === true;
    return [...all.filter(open), ...all.filter(id => !open(id))];
  });
  const openCount = useIdList(hass => openings.filter(id => isOpen(id, hass.states[id]?.state) === true)).length;
  // The intercom's cameras have a page of their own.
  const intercomCameras = useIdList(hass =>
    findDoorbells(hass, hass.states, config.intercom.cameras, config.intercom.doors).flatMap(bell => bell.cameras)
  );
  const cameras = useIdList(hass =>
    config.security.cameras.length
      ? config.security.cameras.filter(id => hass.states[id])
      : findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'camera').filter(
          id => !intercomCameras.includes(id) && !config.intercom.cameras.includes(id)
        )
  );

  const empty = !alarms.length && !locks.length && !openings.length && !cameras.length;
  return (
    <StyledPage>
      <PageHeader title={t('page_security')} />
      {empty && <StyledEmpty>{t('security_empty')}</StyledEmpty>}
      {alarms.map(id => (
        <AlarmCard key={id} entityId={id} />
      ))}
      {locks.length > 0 && (
        <Section title={t('locks')}>
          <StyledTileGrid>
            {locks.map(id => (
              <Tile key={id} entityId={id} showArea />
            ))}
          </StyledTileGrid>
        </Section>
      )}
      {openings.length > 0 && (
        <Section title={t('openings')} count={openCount ? t('n_open', { n: openCount }) : t('all_closed')}>
          <StyledTileGrid>
            {openings.map(id => (
              <Tile key={id} entityId={id} showArea />
            ))}
          </StyledTileGrid>
        </Section>
      )}
      {cameras.length > 0 && (
        <Section title={t('cameras')}>
          {cameras.map(id => (
            <CameraCard key={id} entityId={id} />
          ))}
        </Section>
      )}
    </StyledPage>
  );
};

export default SecurityPage;
