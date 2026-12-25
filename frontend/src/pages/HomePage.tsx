import styled from 'styled-components';
import { u } from '../theme/theme';
import { card, pressable } from '../theme/glass';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import Chips from '../components/app/Chips';
import Icon from '../components/base/Icon';
import Tile, { onColorOf } from '../components/tiles/Tile';
import { TravelCard } from '../components/travel/Travel';
import { CoverTile } from '../components/cover/Cover';
import BetterLightingCard from '../components/tiles/BetterLightingCard';
import { isRoomLight } from '../wall/betterLighting';
import { StyledColumn, tileGrid } from '../components/base/ui';
import ApplianceTile from '../components/tiles/ApplianceTile';
import WebCard from '../components/cards/WebCard';
import { useAppliances } from '../hooks/useAppliances';
import { outsideInCard, pickWeather } from '../components/weather/outside';
import { useOutside } from '../hooks/useOutside';
import { SensorGlance, WeatherGlance } from '../components/cards/GlanceCards';
import { StyledEmpty, StyledPill, StyledSection, StyledSectionHead, StyledTileGrid } from '../components/base/ui';
import { useEntity, useHassSelector } from '../ha/store';
import { useIdList } from '../hooks/useIdList';
import { useNow } from '../hooks/useNow';
import { useT, type T } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { openEntity, openSheet, useUi } from '../layout/ui';
import { move, toggleIn } from '../layout/order';
import type { HomeSection } from '../layout/types';
import { domainOf, isActive, isRunnable, isToggleable, shortName } from '../lib/entities';
import { toggle } from '../lib/actions';
import { usePress } from '../hooks/usePress';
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
  const { editing: phoneEditing } = useUi();
  const { config: layout, updateConfig } = useLayoutContext();
  // Arranging the page is the house's: an admin's, in the editor or here.
  const editing = phoneEditing && updateConfig !== null;
  const update = updateConfig ?? (() => undefined);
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

const StyledOutside = styled.div`
  ${tileGrid}
`;

/** The weather, and the house's own sensors outside: nothing of the rooms. */
const Glance: React.FC = () => {
  const { config } = useLayoutContext();
  const weather = useHassSelector(hass => pickWeather(hass.states, config.home.weather), undefined);
  const outside = useOutside();
  const shown = useIdList(hass => {
    // The temperature and the humidity are the weather card's own; the rest go under it.
    const inCard = weather ? outsideInCard(hass.states, outside) : [];
    return outside.filter(id => hass.states[id] && !inCard.includes(id));
  });
  if (!weather && !shown.length) return null;
  return (
    <>
      {weather && <WeatherGlance entityId={weather} outside={outside} />}
      {shown.length > 0 && (
        <StyledOutside>
          {shown.map(id => (
            <SensorGlance key={id} entityId={id} />
          ))}
        </StyledOutside>
      )}
    </>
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
    /* Quiet until something is on: a row of colours reads as noise. */
    color: ${({ theme }) => theme.text.primary};
  }

  &[data-on='true'] .square {
    color: var(--tint);
    background-color: color-mix(in srgb, var(--tint) 18%, rgba(var(--bmd-ink), 0.04));
    border-color: color-mix(in srgb, var(--tint) 35%, transparent);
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

const QuickAction: React.FC<{ entityId: string; name?: string }> = ({ entityId, name }) => {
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
      <span className='label'>{name || shortName(entity, entityId)}</span>
    </StyledQuickButton>
  );
};

const QuickActions: React.FC = () => {
  const t = useT();
  const { personal } = useLayoutContext();
  const ids = useIdList(hass => personal.quick_actions.filter(id => hass.states[id]));
  if (!ids.length) return <StyledEmpty>{t('quick_actions_empty')}</StyledEmpty>;
  return (
    <StyledQuick>
      {ids.map(id => (
        <QuickAction key={id} entityId={id} name={personal.quick_action_names[id]} />
      ))}
    </StyledQuick>
  );
};

const Favorites: React.FC = () => {
  const t = useT();
  const { personal } = useLayoutContext();
  const ids = useIdList(hass => personal.favorites.filter(id => hass.states[id]));
  // A Better Lighting room is drawn as on the room's page, not as a plain light.
  const rooms = useHassSelector(hass => ids.filter(id => isRoomLight(id, hass.states[id]?.attributes)).join(' '), '');
  if (!ids.length) return <StyledEmpty>{t('favorites_empty')}</StyledEmpty>;
  const room = new Set(rooms.split(' '));
  return (
    <StyledTileGrid>
      {ids.map(id =>
        room.has(id) ? (
          <BetterLightingCard key={id} entityId={id} />
        ) : domainOf(id) === 'cover' ? (
          <CoverTile key={id} entityId={id} />
        ) : (
          <Tile key={id} entityId={id} showArea />
        )
      )}
    </StyledTileGrid>
  );
};

/** Where the quick actions are changed: added, taken off, put in order. */
const AddButton: React.FC<{ target: 'quick_actions' }> = ({ target }) => {
  const t = useT();
  return (
    <StyledPill type='button' aria-label={t('edit')} title={t('edit')} onClick={() => openSheet({ kind: 'pick', target })}>
      <Icon className='icon' icon='mdi:pencil-outline' />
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
  const { config, updateConfig } = useLayoutContext();
  const { editing } = useUi();
  const name = useHassSelector(hass => hass.user?.name?.split(' ')[0] ?? '', '');
  const hour = new Date(now).getHours();

  const blocks: Record<HomeSection, React.ReactNode> = {
    glance: (
      <SectionFrame id='glance' title={editing ? undefined : ''} action={null}>
        <Glance />
      </SectionFrame>
    ),
    travel: config.home.travel.entity ? (
      <SectionFrame id='travel' title={editing ? undefined : ''} action={null}>
        <TravelCard travel={config.home.travel} />
      </SectionFrame>
    ) : null,
    quick_actions: (
      <SectionFrame id='quick_actions' action={<AddButton target='quick_actions' />}>
        <QuickActions />
      </SectionFrame>
    ),
    // Pinned with the star in a device's details, where it is: no list to pick from.
    favorites: (
      <SectionFrame id='favorites' action={null}>
        <Favorites />
      </SectionFrame>
    ),
    appliances: <Appliances />,
    // A page of its own, in a frame: a webcam, say. One alone goes by its own name.
    web: config.home.web.length ? (
      <SectionFrame id='web' title={config.home.web.length === 1 && config.home.web[0].name ? config.home.web[0].name : undefined}>
        <StyledColumn>
          {config.home.web.map((page, index) => (
            <WebCard key={`${index}-${page.url}`} page={page} />
          ))}
        </StyledColumn>
      </SectionFrame>
    ) : null,
  };

  return (
    <StyledPage>
      <PageHeader
        title={t('page_home')}
        eyebrow={name ? `${greeting(t, hour)}, ${name}` : greeting(t, hour)}
        editable={updateConfig !== null}
      />
      <Chips />
      {config.home.sections.map(id => (
        <div key={id} style={{ display: 'contents' }}>
          {blocks[id]}
        </div>
      ))}
    </StyledPage>
  );
};

/** Dishwashers, washers and dryers, always: off, they say so, and when one runs, how long it has left. */
const Appliances: React.FC = () => {
  const ids = useAppliances();
  if (!ids.length) return null;
  return (
    <SectionFrame id='appliances'>
      <StyledColumn>
        {ids.map(id => (
          <ApplianceTile key={id} entityId={id} />
        ))}
      </StyledColumn>
    </SectionFrame>
  );
};

export default HomePage;
