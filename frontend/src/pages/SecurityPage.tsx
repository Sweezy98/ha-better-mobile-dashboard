import { PageHeader, StyledPage } from '../components/app/PageFrame';
import AlarmCard from '../components/cards/AlarmCard';
import CameraCard from '../components/cards/CameraCard';
import Tile from '../components/tiles/Tile';
import Reading from '../components/cards/Reading';
import { StyledCard, StyledEmpty, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useIdList } from '../hooks/useIdList';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { domainOf, findEntities, isMotion, isOpen, isOpening } from '../lib/entities';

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
 * windows and doors, the cameras, and where something moved.
 */
const SecurityPage: React.FC = () => {
  const t = useT();
  const { hidden } = useLayoutContext();
  const alarms = useIdList(hass => findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'alarm_control_panel'));
  const locks = useIdList(hass => findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'lock'));
  // Open ones first: what the page is for.
  const openings = useIdList(hass => {
    const all = findEntities(hass, hass.states, hidden, isOpening);
    return [...all.filter(id => isOpen(hass.states[id])), ...all.filter(id => !isOpen(hass.states[id]))];
  });
  const openCount = useIdList(hass => openings.filter(id => hass.states[id] && isOpen(hass.states[id]))).length;
  const cameras = useIdList(hass => findEntities(hass, hass.states, hidden, entity => domainOf(entity.entity_id) === 'camera'));
  const motion = useIdList(hass => findEntities(hass, hass.states, hidden, isMotion));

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
      {motion.length > 0 && (
        <Section title={t('motion')}>
          <StyledCard style={{ padding: '0 calc(var(--u) * 1.2)' }}>
            {motion.map(id => (
              <Reading key={id} entityId={id} />
            ))}
          </StyledCard>
        </Section>
      )}
    </StyledPage>
  );
};

export default SecurityPage;
