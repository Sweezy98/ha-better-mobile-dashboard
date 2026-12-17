import { useMemo } from 'react';
import styled from 'styled-components';
import { u } from '../theme/theme';
import { card, pressable } from '../theme/glass';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import Chips from '../components/app/Chips';
import Icon from '../components/base/Icon';
import Tile, { onColorOf } from '../components/tiles/Tile';
import RoomCard from '../components/cards/RoomCard';
import { SensorGlance, WeatherGlance } from '../components/cards/GlanceCards';
import { StyledEmpty, StyledPill, StyledScroller, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useEntity, useHassSelector } from '../ha/store';
import { useIdList } from '../hooks/useIdList';
import { useNow } from '../hooks/useNow';
import { useT, type T } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { openEntity, openSheet, useUi } from '../layout/ui';
import { move, toggleIn } from '../layout/order';
import type { HomeSection } from '../layout/types';
import { areaSensor, domainOf, isActive, isListed, isRunnable, isToggleable, orderedAreas, shortName } from '../lib/entities';
import { toggle, turn } from '../lib/actions';
import { usePress } from '../hooks/usePress';
import type { Hass } from '../ha/types';
import theme from '../theme/theme';

function greeting(t: T, hour: number): string {
  if (hour < 5) return t('good_night');
  if (hour < 12) return t('good_morning');
  if (hour < 18) return t('good_afternoon');
  return t('good_evening');
}

const StyledFrameHead = styled(StyledSectionHead)`
  .controls {
    display: flex;
    gap: ${u(0.4)};
  }

  .controls button {
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

const StyledFrame = styled(StyledSection)`
  &[data-off='true'] > :not(header) {
    opacity: 0.3;
    pointer-events: none;
  }
`;

/** One block of the home page: in edit mode with its place and whether it shows. */
const SectionFrame: React.FC<{
  id: HomeSection;
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}> = ({ id, title, action, children }) => {
  const t = useT();
  const { editing } = useUi();
  const { layout, update } = useLayoutContext();
  const off = layout.home.hidden_sections.includes(id);
  if (off && !editing) return null;
  const heading = title ?? t(`section_${id}`);
  return (
    <StyledFrame id={`bmd-${id}`} data-off={editing && off} aria-label={heading}>
      {(heading || editing || action) && (
        <StyledFrameHead>
          <h2>{heading}</h2>
          {editing ? (
            <span className='controls'>
              <button
                type='button'
                aria-label={t('move_up')}
                onClick={() => update(l => ({ ...l, home: { ...l.home, sections: move(l.home.sections, id, -1) } }))}
              >
                <Icon icon='mdi:chevron-up' />
              </button>
              <button
                type='button'
                aria-label={t('move_down')}
                onClick={() => update(l => ({ ...l, home: { ...l.home, sections: move(l.home.sections, id, 1) } }))}
              >
                <Icon icon='mdi:chevron-down' />
              </button>
              <button
                type='button'
                aria-label={t(off ? 'unhide' : 'hide')}
                onClick={() => update(l => ({ ...l, home: { ...l.home, hidden_sections: toggleIn(l.home.hidden_sections, id, !off) } }))}
              >
                <Icon icon={off ? 'mdi:eye-off' : 'mdi:eye'} />
              </button>
            </span>
          ) : (
            action
          )}
        </StyledFrameHead>
      )}
      {children}
    </StyledFrame>
  );
};

/** What "at a glance" shows when the user has not chosen: the weather, then up to four rooms' temperatures. */
function autoGlance(hass: Hass, order: string[], hiddenRooms: ReadonlySet<string>): string[] {
  const found: string[] = [];
  const weather = Object.keys(hass.states).find(id => domainOf(id) === 'weather');
  if (weather) found.push(weather);
  for (const area of orderedAreas(hass, order, hiddenRooms)) {
    const sensor = areaSensor(area, 'temperature', hass, hass.states);
    if (sensor) found.push(sensor);
    if (found.length >= 5) break;
  }
  return found;
}

const Glance: React.FC = () => {
  const { layout } = useLayoutContext();
  const hiddenRooms = useMemo(() => new Set(layout.rooms.hidden), [layout.rooms.hidden]);
  const auto = useIdList(hass => (layout.home.glance.length ? [] : autoGlance(hass, layout.rooms.order, hiddenRooms)));
  const ids = layout.home.glance.length ? layout.home.glance : auto;
  if (!ids.length) return null;
  return (
    <StyledScroller>
      {ids.map(id => (domainOf(id) === 'weather' ? <WeatherGlance key={id} entityId={id} /> : <SensorGlance key={id} entityId={id} />))}
    </StyledScroller>
  );
};

const StyledQuick = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(6.2)}, 1fr));
  gap: ${u(0.9)} ${u(0.6)};
`;

const StyledQuickButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${u(0.5)};
  min-width: 0;
  touch-action: manipulation;

  .square {
    ${card}
    ${pressable}
    width: 100%;
    max-width: ${u(6.4)};
    aspect-ratio: 1;
    border-radius: ${u(1.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2)};
    color: var(--tint);
    background-color: color-mix(in srgb, var(--tint) 14%, rgba(255, 255, 255, 0.03));
  }

  &[data-on='true'] .square {
    background: var(--tint);
    color: #111;
    border-color: transparent;
  }

  .label {
    max-width: 100%;
    font-size: ${u(0.92)};
    font-weight: 500;
    color: ${({ theme }) => theme.text.secondary};
    text-align: center;
    line-height: 1.2;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const QUICK_TINTS: Record<string, string> = {
  scene: theme.colors.warm,
  script: theme.colors.accent,
  automation: theme.colors.accent,
  button: theme.colors.accent,
  input_button: theme.colors.accent,
  input_boolean: theme.colors.success,
  switch: theme.colors.success,
  light: theme.colors.warm,
  lock: theme.colors.alert,
  alarm_control_panel: theme.colors.alert,
};

const QuickAction: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const { editing } = useUi();
  const tint =
    domainOf(entityId) === 'light' ? onColorOf(entityId, entity?.attributes) : (QUICK_TINTS[domainOf(entityId)] ?? theme.colors.accent);
  const action = () => {
    if (editing) return openEntity(entityId);
    if (isToggleable(entityId) || isRunnable(entityId)) void toggle(entityId);
    else openEntity(entityId);
  };
  const press = usePress(action, () => openEntity(entityId));
  const on = isToggleable(entityId) && isActive(entity);
  return (
    <StyledQuickButton type='button' data-on={on} style={{ '--tint': tint } as React.CSSProperties} {...press}>
      <span className='square'>
        <Icon entity={entity} entityId={entityId} />
      </span>
      <span className='label'>{shortName(entity, entityId)}</span>
    </StyledQuickButton>
  );
};

const QuickActions: React.FC = () => {
  const t = useT();
  const { layout } = useLayoutContext();
  const ids = useIdList(hass => layout.home.quick_actions.filter(id => hass.states[id]));
  if (!ids.length) return <StyledEmpty>{t('quick_actions_empty')}</StyledEmpty>;
  return (
    <StyledQuick>
      {ids.map(id => (
        <QuickAction key={id} entityId={id} />
      ))}
    </StyledQuick>
  );
};

const Favorites: React.FC = () => {
  const t = useT();
  const { layout } = useLayoutContext();
  const ids = useIdList(hass => layout.home.favorites.filter(id => hass.states[id]));
  if (!ids.length) return <StyledEmpty>{t('favorites_empty')}</StyledEmpty>;
  return (
    <StyledTileGrid>
      {ids.map(id => (
        <Tile key={id} entityId={id} showArea />
      ))}
    </StyledTileGrid>
  );
};

const ACTIVE_DOMAINS = new Set([
  'light',
  'switch',
  'fan',
  'media_player',
  'cover',
  'climate',
  'vacuum',
  'lawn_mower',
  'humidifier',
  'lock',
  'valve',
]);

/** What is on, playing, open or running anywhere -- lights first. */
function activeNow(hass: Hass, hidden: ReadonlySet<string>): string[] {
  const order = ['light', 'media_player', 'climate', 'cover', 'lock', 'fan', 'switch', 'vacuum', 'lawn_mower', 'humidifier', 'valve'];
  const found: string[] = [];
  for (const id in hass.states) {
    const domain = domainOf(id);
    if (!ACTIVE_DOMAINS.has(domain)) continue;
    const entity = hass.states[id];
    // A group of lights would count its members twice.
    if (domain === 'light' && Array.isArray(entity.attributes.entity_id)) continue;
    if (!isActive(entity) || !isListed(id, hass, hass.states, hidden)) continue;
    found.push(id);
  }
  return found.sort((a, b) => order.indexOf(domainOf(a)) - order.indexOf(domainOf(b)) || a.localeCompare(b));
}

const ActiveNow: React.FC<{ ids: string[] }> = ({ ids }) => {
  const t = useT();
  if (!ids.length) return <StyledEmpty>{t('active_empty')}</StyledEmpty>;
  return (
    <StyledTileGrid>
      {ids.map(id => (
        <Tile key={id} entityId={id} showArea />
      ))}
    </StyledTileGrid>
  );
};

const RoomsStrip: React.FC = () => {
  const { layout } = useLayoutContext();
  const hiddenRooms = useMemo(() => new Set(layout.rooms.hidden), [layout.rooms.hidden]);
  const ids = useIdList(hass => orderedAreas(hass, layout.rooms.order, hiddenRooms).map(area => area.area_id));
  if (!ids.length) return null;
  return (
    <StyledScroller>
      {ids.map(id => (
        <RoomCard key={id} areaId={id} compact />
      ))}
    </StyledScroller>
  );
};

const AddButton: React.FC<{ target: 'favorites' | 'quick_actions' | 'glance' }> = ({ target }) => {
  const t = useT();
  return (
    <StyledPill type='button' aria-label={t('add')} onClick={() => openSheet({ kind: 'pick', target })}>
      <Icon className='icon' icon='mdi:plus' />
    </StyledPill>
  );
};

/**
 * The first page: the house in one look. The title greets the user, the
 * chips say what needs attention, and the blocks below come in the order
 * the user put them in.
 */
const HomePage: React.FC = () => {
  const t = useT();
  const now = useNow();
  const { layout, hidden } = useLayoutContext();
  const { editing } = useUi();
  const name = useHassSelector(hass => hass.user?.name?.split(' ')[0] ?? '', '');
  const active = useIdList(hass => activeNow(hass, hidden));
  const lightsOn = active.filter(id => domainOf(id) === 'light');
  const hour = new Date(now).getHours();

  const blocks: Record<HomeSection, React.ReactNode> = {
    glance: (
      <SectionFrame id='glance' title={editing ? undefined : ''} action={null}>
        <Glance />
      </SectionFrame>
    ),
    quick_actions: (
      <SectionFrame id='quick_actions' action={<AddButton target='quick_actions' />}>
        <QuickActions />
      </SectionFrame>
    ),
    favorites: (
      <SectionFrame id='favorites' action={<AddButton target='favorites' />}>
        <Favorites />
      </SectionFrame>
    ),
    active: (
      <SectionFrame
        id='active'
        action={
          lightsOn.length > 0 && (
            <StyledPill type='button' $tint={theme.colors.warm} onClick={() => void turn(lightsOn, false)}>
              <Icon className='icon' icon='mdi:lightbulb-group-off-outline' />
              {t('all_off')}
            </StyledPill>
          )
        }
      >
        <ActiveNow ids={active} />
      </SectionFrame>
    ),
    rooms: (
      <SectionFrame id='rooms'>
        <RoomsStrip />
      </SectionFrame>
    ),
  };

  return (
    <StyledPage>
      <PageHeader title={t('page_home')} eyebrow={name ? `${greeting(t, hour)}, ${name}` : greeting(t, hour)} />
      <Chips />
      {layout.home.sections.map(id => (
        <div key={id} style={{ display: 'contents' }}>
          {blocks[id]}
        </div>
      ))}
    </StyledPage>
  );
};

export default HomePage;
