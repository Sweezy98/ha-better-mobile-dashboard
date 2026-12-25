import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { glass } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import EntitySheet from './EntitySheet';
import CustomizeSheet from './CustomizeSheet';
import WeatherSheet from '../weather/WeatherSheet';
import ApplianceSheet from '../appliance/ApplianceSheet';
import { CoverSheet } from '../cover/Cover';
import { MusicSheet } from '../media/MusicSheet';
import { CinemaSheet } from '../media/Cinema';
import { TravelSheet } from '../travel/Travel';
import { openingIds, isOpen } from '../../lib/openings';
import { StyledEmpty, StyledPill, StyledRow, StyledRowButton } from '../base/ui';
import { getHass, useEntity, useHassSelector } from '../../ha/store';
import type { Hass } from '../../ha/types';
import { useNotifications, dismissNotification } from '../../hooks/useNotifications';
import { useNow } from '../../hooks/useNow';
import { useT } from '../../lib/i18n';
import { closeSheet, goTo, openEntity, useUi } from '../../layout/ui';
import { PAGE_ICONS, barPages } from '../app/BottomNav';
import { usePageBadges } from '../app/badges';
import { useLayoutContext } from '../../layout/LayoutProvider';
import type { PageId } from '../../layout/types';
import { move, toggleIn } from '../../layout/order';
import { areaIdOf, domainOf, isListed, isRunnable, isToggleable, shortName } from '../../lib/entities';
import { entityPicture, formatState, relativeTime } from '../../lib/format';
import theme from '../../theme/theme';

const StyledList = styled.div`
  display: flex;
  flex-direction: column;
`;

const StyledSearch = styled.input`
  ${({ theme }) => glass(theme.surface.base)}
  box-shadow: none;
  width: 100%;
  height: ${u(3.6)};
  border-radius: ${u(1.8)};
  padding: 0 ${u(1.3)};
  font-size: ${u(1.1)};
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.text.muted};
  }
`;

const PICKABLE: Record<'favorites' | 'quick_actions', (hass: Hass, id: string) => boolean> = {
  favorites: (_hass, id) => {
    const domain = domainOf(id);
    return ![
      'automation',
      'update',
      'person',
      'zone',
      'sun',
      'event',
      'device_tracker',
      'weather',
      'tts',
      'stt',
      'conversation',
      'todo',
      'notify',
    ].includes(domain);
  },
  quick_actions: (_hass, id) => isToggleable(id) || isRunnable(id) || domainOf(id) === 'lock',
};

/** Every device that fits where it is going, searchable, by room. */
const PickerSheet: React.FC<{ target: 'favorites' | 'quick_actions' }> = ({ target }) => {
  const t = useT();
  const [query, setQuery] = useState('');
  const { personal, updatePersonal, hidden, config } = useLayoutContext();
  const chosen = personal[target];
  // The house's own, as the editor set them for those who changed nothing.
  const defaults = config.home[target];
  const named = target === 'quick_actions';
  const changed =
    chosen.join(',') !== defaults.join(',') || (named && !sameNames(personal.quick_action_names, config.home.quick_action_names));
  const registries = useHassSelector(hass => hass.entities, {});
  const ids = useMemo(() => {
    const hass = getHass();
    if (!hass) return [];
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const found = Object.keys(hass.states).filter(id => {
      if (!PICKABLE[target](hass, id) || !isListed(id, hass, hass.states, hidden)) return false;
      if (!words.length) return true;
      const area = areaIdOf(id, hass);
      const text = `${hass.states[id].attributes.friendly_name ?? ''} ${id} ${area ? hass.areas[area]?.name : ''}`.toLowerCase();
      return words.every(word => text.includes(word));
    });
    const name = (id: string) => (hass.states[id].attributes.friendly_name as string | undefined) ?? id;
    return found.sort((a, b) => Number(chosen.includes(b)) - Number(chosen.includes(a)) || name(a).localeCompare(name(b))).slice(0, 150);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, target, hidden, registries]);
  const shown = useHassSelector(hass => chosen.filter(id => hass.states[id]).join(' '), '');
  const order = shown.split(' ').filter(Boolean);
  const set = (change: (list: string[]) => string[]) =>
    updatePersonal(current => {
      const list = change(current[target]);
      // A name goes with its button: taken off, it is forgotten.
      const names = Object.fromEntries(
        Object.entries(current.quick_action_names).filter(([id]) => target !== 'quick_actions' || list.includes(id))
      );
      return { ...current, [target]: list, quick_action_names: names };
    });
  const rename = (id: string, name: string) =>
    updatePersonal(current => {
      const names = { ...current.quick_action_names };
      if (name.trim()) names[id] = name.trim().slice(0, 40);
      else delete names[id];
      return { ...current, quick_action_names: names };
    });
  return (
    <Sheet
      open
      onClose={closeSheet}
      title={t(`section_${target}`)}
      trailing={
        changed ? (
          <StyledPill
            type='button'
            onClick={() =>
              updatePersonal(current => ({
                ...current,
                [target]: [...defaults],
                ...(named ? { quick_action_names: { ...config.home.quick_action_names } } : {}),
              }))
            }
          >
            <Icon className='icon' icon='mdi:restore' />
            {t('reset_to_default')}
          </StyledPill>
        ) : undefined
      }
    >
      {/* What is on the home page now, in its order: moved here, or taken off. */}
      {order.length > 0 && !query && (
        <>
          <StyledPickHeading>{t('picker_yours')}</StyledPickHeading>
          <StyledList>
            {order.map((id, index) => (
              <OrderRow
                key={id}
                entityId={id}
                first={index === 0}
                last={index === order.length - 1}
                onMove={step => set(list => move(list, id, step))}
                onRemove={() => set(list => toggleIn(list, id, false))}
                name={named ? (personal.quick_action_names[id] ?? '') : undefined}
                onRename={named ? name => rename(id, name) : undefined}
              />
            ))}
          </StyledList>
          <StyledPickHeading>{t('picker_add')}</StyledPickHeading>
        </>
      )}
      <StyledSearch value={query} placeholder={t('search')} onChange={event => setQuery(event.target.value)} autoFocus={false} />
      <StyledList>
        {ids.map(id => (
          <PickRow key={id} entityId={id} chosen={chosen.includes(id)} onToggle={on => set(list => toggleIn(list, id, on))} />
        ))}
      </StyledList>
    </Sheet>
  );
};

const StyledPickHeading = styled.h3`
  font-size: ${u(1.05)};
  font-weight: 600;
  color: ${({ theme }) => theme.text.secondary};
  margin-bottom: ${u(-0.6)};
`;

const StyledOrderRow = styled(StyledRow)`
  .icon {
    color: ${theme.colors.warm};
  }

  .moves {
    flex: none;
    display: flex;
    gap: ${u(0.3)};
  }

  .moves button {
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    color: ${({ theme }) => theme.text.secondary};
    background: rgba(var(--bmd-ink), 0.06);
  }

  .moves button:disabled {
    opacity: 0.3;
  }
`;

function sameNames(a: Record<string, string>, b: Record<string, string>): boolean {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every(key => a[key] === b[key]);
}

/**
 * One of the user's own, in their order: up, down, or off the home page --
 * and, where it is a button, given a name of the user's own.
 */
const OrderRow: React.FC<{
  entityId: string;
  first: boolean;
  last: boolean;
  onMove: (step: -1 | 1) => void;
  onRemove: () => void;
  name?: string;
  onRename?: (name: string) => void;
}> = ({ entityId, first, last, onMove, onRemove, name, onRename }) => {
  const t = useT();
  const entity = useEntity(entityId);
  const [renaming, setRenaming] = useState(false);
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? (hass.areas[id]?.name ?? '') : '';
  }, '');
  const own = shortName(entity, entityId, [area]);
  const finish = (value: string | null) => {
    setRenaming(false);
    if (value !== null && value.trim() !== (name ?? '')) onRename?.(value);
  };
  return (
    <StyledOrderRow>
      <span className='icon'>
        <Icon entity={entity} entityId={entityId} />
      </span>
      {renaming ? (
        <StyledNameInput
          autoFocus
          defaultValue={name || own}
          placeholder={own}
          maxLength={40}
          aria-label={t('rename')}
          onFocus={event => event.currentTarget.select()}
          onBlur={event => finish(event.currentTarget.value)}
          onKeyDown={event => {
            if (event.key === 'Enter') event.currentTarget.blur();
            if (event.key === 'Escape') {
              // Keep the sheet open: Escape here only leaves the name as it was.
              event.preventDefault();
              event.stopPropagation();
              finish(null);
            }
          }}
        />
      ) : (
        <span className='text'>
          <span className='name'>{name || own}</span>
          {(name ? [own, area] : [area]).filter(Boolean).length > 0 && (
            <span className='sub'>{(name ? [own, area] : [area]).filter(Boolean).join(' · ')}</span>
          )}
        </span>
      )}
      <span className='moves'>
        {onRename && !renaming && (
          <button type='button' aria-label={t('rename')} onClick={() => setRenaming(true)}>
            <Icon icon='mdi:pencil-outline' />
          </button>
        )}
        <button type='button' aria-label={t('move_up')} disabled={first} onClick={() => onMove(-1)}>
          <Icon icon='mdi:chevron-up' />
        </button>
        <button type='button' aria-label={t('move_down')} disabled={last} onClick={() => onMove(1)}>
          <Icon icon='mdi:chevron-down' />
        </button>
        <button type='button' aria-label={t('remove')} onClick={onRemove}>
          <Icon icon='mdi:close' />
        </button>
      </span>
    </StyledOrderRow>
  );
};

const StyledNameInput = styled.input`
  flex: 1;
  min-width: 0;
  height: ${u(3.2)};
  border-radius: ${u(1)};
  padding: 0 ${u(1)};
  font: inherit;
  font-size: ${u(1.1)};
  color: inherit;
  background: rgba(var(--bmd-ink), 0.08);
  border: 1px solid rgba(var(--bmd-ink), 0.16);
  outline: none;
`;

const PickRow: React.FC<{ entityId: string; chosen: boolean; onToggle: (on: boolean) => void }> = ({ entityId, chosen, onToggle }) => {
  const entity = useEntity(entityId);
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? (hass.areas[id]?.name ?? '') : '';
  }, '');
  return (
    <StyledRowButton onClick={() => onToggle(!chosen)}>
      <span className='icon' style={chosen ? { color: theme.colors.warm } : undefined}>
        <Icon entity={entity} entityId={entityId} />
      </span>
      <span className='text'>
        <span className='name'>{shortName(entity, entityId, [area])}</span>
        <span className='sub'>{[area, formatState(getHass(), entity)].filter(Boolean).join(' · ')}</span>
      </span>
      <span className='end' style={{ color: chosen ? theme.colors.warm : undefined }}>
        <Icon icon={chosen ? 'mdi:check-circle' : 'mdi:plus-circle-outline'} />
      </span>
    </StyledRowButton>
  );
};

const StyledPages = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${u(1.2)} ${u(0.6)};
  padding: ${u(0.4)} 0 ${u(1)};

  button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.6)};
    font-size: ${u(1)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
  }

  .circle {
    position: relative;
    width: ${u(5.6)};
    height: ${u(5.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2.3)};
    color: ${({ theme }) => theme.text.primary};
    background: ${({ theme }) => theme.surface.icon};
  }

  button[aria-current='page'] {
    color: ${({ theme }) => theme.text.primary};
  }

  button[aria-current='page'] .circle {
    background: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 35%, transparent);
  }

  .dot {
    position: absolute;
    top: ${u(0.5)};
    right: ${u(0.5)};
    width: ${u(0.8)};
    height: ${u(0.8)};
    border-radius: 50%;
    background: var(--dot);
  }
`;

/** The pages that are not in the bar, as a grid of big round buttons. */
const MoreSheet: React.FC<{ pages: PageId[] }> = ({ pages }) => {
  const t = useT();
  const { page: current } = useUi();
  const config = useLayoutContext().config;
  const badges = usePageBadges(config);
  const { more } = barPages(pages, current);
  return (
    <Sheet open onClose={closeSheet} title={t('more')}>
      <StyledPages>
        {more.map(page => (
          <button key={page} type='button' aria-current={page === current ? 'page' : undefined} onClick={() => goTo(page)}>
            <span className='circle'>
              <Icon icon={PAGE_ICONS[page]} />
              {badges[page] && <span className='dot' style={{ '--dot': badges[page] } as React.CSSProperties} />}
            </span>
            {t(`page_${page}`)}
          </button>
        ))}
      </StyledPages>
    </Sheet>
  );
};

/** Every opening the house has, the open ones first: which window was it? */
const OpeningsSheet: React.FC = () => {
  const t = useT();
  const { config, hidden } = useLayoutContext();
  const joined = useHassSelector(hass => {
    const ids = openingIds(hass, config, hidden);
    const open = (id: string) => isOpen(id, hass.states[id]?.state) === true;
    return ids.sort((a, b) => Number(open(b)) - Number(open(a))).join(',');
  }, '');
  const ids = joined ? joined.split(',') : [];
  return (
    <Sheet open onClose={closeSheet} title={t('chip_openings')}>
      {!ids.length && <StyledEmpty>{t('all_closed')}</StyledEmpty>}
      <StyledList>
        {ids.map(id => (
          <OpeningRow key={id} entityId={id} />
        ))}
      </StyledList>
    </Sheet>
  );
};

const OpeningRow: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const area = useHassSelector(hass => {
    const id = areaIdOf(entityId, hass);
    return id ? (hass.areas[id]?.name ?? '') : '';
  }, '');
  const open = isOpen(entityId, entity?.state) === true;
  return (
    <StyledRowButton onClick={() => openEntity(entityId)}>
      <span className='icon' style={{ color: open ? theme.colors.alert : theme.colors.success }}>
        <Icon entity={entity} entityId={entityId} />
      </span>
      <span className='text'>
        <span className='name'>{shortName(entity, entityId, [area])}</span>
        <span className='sub'>{area}</span>
      </span>
      <span className='end' style={{ color: open ? theme.colors.alert : undefined }}>
        {formatState(getHass(), entity)}
      </span>
    </StyledRowButton>
  );
};

const NotificationsSheet: React.FC = () => {
  const t = useT();
  const items = useNotifications();
  const now = useNow();
  return (
    <Sheet open onClose={closeSheet} title={t('notifications')}>
      {!items.length && <StyledEmpty>{t('notifications_empty')}</StyledEmpty>}
      <StyledList>
        {items.map(item => (
          <StyledRow key={item.notification_id} style={{ alignItems: 'flex-start', padding: 'calc(var(--u) * 0.8) 0' }}>
            <span className='text'>
              {item.title && <span className='name'>{item.title}</span>}
              <span className='sub' style={{ whiteSpace: 'normal' }}>
                {item.message}
              </span>
              <span className='sub' style={{ color: theme.text.muted }}>
                {relativeTime(item.created_at, t, now)}
              </span>
            </span>
            <span className='end'>
              <button type='button' aria-label={t('dismiss')} onClick={() => dismissNotification(item.notification_id)}>
                <Icon icon='mdi:close' />
              </button>
            </span>
          </StyledRow>
        ))}
      </StyledList>
    </Sheet>
  );
};

const PeopleSheet: React.FC = () => {
  const t = useT();
  const joined = useHassSelector(
    hass =>
      Object.keys(hass.states)
        .filter(id => id.startsWith('person.'))
        .sort()
        .join(','),
    ''
  );
  const hass = getHass();
  return (
    <Sheet open onClose={closeSheet} title={t('people')}>
      <StyledList>
        {(joined ? joined.split(',') : []).map(id => {
          const entity = hass?.states[id];
          const picture = entityPicture(hass, entity);
          return (
            <StyledRow key={id}>
              <span className='icon' style={picture ? { background: `center / cover url("${picture}")` } : undefined}>
                {!picture && <Icon icon='mdi:account' />}
              </span>
              <span className='text'>
                <span className='name'>{entity?.attributes.friendly_name}</span>
              </span>
              <span className='end' style={{ color: entity?.state === 'home' ? theme.colors.success : undefined }}>
                {formatState(hass, entity, t)}
              </span>
            </StyledRow>
          );
        })}
      </StyledList>
    </Sheet>
  );
};

/** The one sheet that is up, if any. */
const SheetHost: React.FC<{ pages: PageId[]; onPage: (page: PageId) => void }> = ({ pages }) => {
  const { sheet } = useUi();
  if (!sheet) return null;
  switch (sheet.kind) {
    case 'entity':
      return <EntitySheet key={sheet.entityId} entityId={sheet.entityId} onClose={closeSheet} />;
    case 'customize':
      return <CustomizeSheet />;
    case 'more':
      return <MoreSheet pages={pages} />;
    case 'pick':
      return <PickerSheet target={sheet.target} />;
    case 'weather':
      return <WeatherSheet entityId={sheet.entityId} />;
    case 'openings':
      return <OpeningsSheet />;
    case 'travel':
      return <TravelSheet />;
    case 'cover':
      return <CoverSheet key={sheet.entityId} entityId={sheet.entityId} />;
    case 'music':
      return <MusicSheet key={sheet.entityId} entityId={sheet.entityId} />;
    case 'cinema':
      return <CinemaSheet key={sheet.index} index={sheet.index} />;
    case 'appliance':
      return <ApplianceSheet key={sheet.entityId} entityId={sheet.entityId} />;
    case 'notifications':
      return <NotificationsSheet />;
    case 'people':
      return <PeopleSheet />;
  }
};

export default SheetHost;
