import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { glass } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import EntitySheet from './EntitySheet';
import CustomizeSheet from './CustomizeSheet';
import { StyledEmpty, StyledLabel, StyledRow, StyledRowButton } from '../base/ui';
import { getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import type { Hass } from '../../ha/types';
import { useForecast } from '../../hooks/useForecast';
import { useNotifications, dismissNotification } from '../../hooks/useNotifications';
import { useNow } from '../../hooks/useNow';
import { useT } from '../../lib/i18n';
import { closeSheet, useUi } from '../../layout/ui';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { MAX_NAV_PAGES, type PageId } from '../../layout/types';
import { splitNav, toggleIn } from '../../layout/order';
import { PAGE_ICONS } from '../app/BottomNav';
import { areaIdOf, domainOf, isListed, isNight, isRunnable, isToggleable, shortName } from '../../lib/entities';
import { entityPicture, formatAttribute, formatNumber, formatState, relativeTime, toNumber } from '../../lib/format';
import { weatherIconUrl } from '../../lib/weather';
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

const StyledForecast = styled.div`
  display: grid;
  grid-template-columns: auto ${u(3)} 1fr auto;
  align-items: center;
  gap: ${u(0.5)} ${u(1)};
  font-size: ${u(1.05)};

  img {
    width: ${u(3)};
    height: ${u(3)};
  }

  .day {
    font-weight: 600;
    min-width: ${u(4)};
  }

  .rain {
    color: ${({ theme }) => theme.colors.temperature};
    font-size: ${u(0.95)};
  }

  .temps {
    text-align: right;
    font-weight: 600;
  }

  .low {
    color: ${({ theme }) => theme.text.secondary};
    font-weight: 400;
    margin-left: ${u(0.5)};
  }
`;

/** The pages that did not fit in the bar. */
const MoreSheet: React.FC<{ pages: PageId[]; onPage: (page: PageId) => void }> = ({ pages, onPage }) => {
  const t = useT();
  const { page: current } = useUi();
  const { more } = splitNav(pages, MAX_NAV_PAGES);
  return (
    <Sheet open onClose={closeSheet} title={t('more')}>
      <StyledList>
        {more.map(page => (
          <StyledRowButton key={page} aria-current={page === current ? 'page' : undefined} onClick={() => onPage(page)}>
            <span
              className='icon'
              style={
                page === current ? { color: '#fff', background: `color-mix(in srgb, ${theme.colors.accent} 30%, transparent)` } : undefined
              }
            >
              <Icon icon={PAGE_ICONS[page]} />
            </span>
            <span className='text'>
              <span className='name' style={page === current ? { fontWeight: 600 } : undefined}>
                {t(`page_${page}`)}
              </span>
            </span>
            <span className='end' style={page === current ? { color: theme.colors.accent } : undefined}>
              <Icon icon={page === current ? 'mdi:check' : 'mdi:chevron-right'} />
            </span>
          </StyledRowButton>
        ))}
      </StyledList>
    </Sheet>
  );
};

const PICKABLE: Record<'favorites' | 'quick_actions' | 'glance', (hass: Hass, id: string) => boolean> = {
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
  glance: (hass, id) => domainOf(id) === 'weather' || (domainOf(id) === 'sensor' && toNumber(hass.states[id]?.state) !== null),
};

/** Every device that fits where it is going, searchable, by room. */
const PickerSheet: React.FC<{ target: 'favorites' | 'quick_actions' | 'glance' }> = ({ target }) => {
  const t = useT();
  const [query, setQuery] = useState('');
  const { layout, update, hidden } = useLayoutContext();
  const chosen = layout.home[target];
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
  return (
    <Sheet open onClose={closeSheet} title={t(target === 'glance' ? 'section_glance' : `section_${target}`)}>
      <StyledSearch value={query} placeholder={t('search')} onChange={event => setQuery(event.target.value)} autoFocus={false} />
      <StyledList>
        {ids.map(id => (
          <PickRow
            key={id}
            entityId={id}
            chosen={chosen.includes(id)}
            onToggle={on => update(l => ({ ...l, home: { ...l.home, [target]: toggleIn(l.home[target], id, on) } }))}
          />
        ))}
      </StyledList>
    </Sheet>
  );
};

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

const WeatherSheet: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const language = useLanguage();
  const entity = useEntity(entityId);
  const night = useHassSelector(hass => isNight(hass.states), false);
  const forecast = useForecast(entityId);
  if (!entity) return null;
  const temperature = toNumber(entity.attributes.temperature);
  const unit = (entity.attributes.temperature_unit as string | undefined) ?? '°';
  const hass = getHass();
  const facts = ['apparent_temperature', 'humidity', 'wind_speed', 'pressure'].filter(key => entity.attributes[key] !== undefined);
  return (
    <Sheet
      open
      onClose={closeSheet}
      leading={
        <img src={weatherIconUrl(entity.state, night)} alt='' style={{ width: 'calc(var(--u) * 4.4)', height: 'calc(var(--u) * 4.4)' }} />
      }
      title={
        <>
          {temperature !== null ? `${formatNumber(temperature, language, 1)} ${unit}` : ''}
          <div style={{ fontSize: 'calc(var(--u) * 1)', fontWeight: 400, color: theme.text.secondary }}>{formatState(hass, entity)}</div>
        </>
      }
    >
      {facts.length > 0 && (
        <StyledList>
          {facts.map(key => (
            <StyledRow key={key}>
              <span className='text'>
                <span className='sub'>{hass?.formatEntityAttributeName?.(entity, key) ?? key}</span>
              </span>
              <span className='end'>{formatAttribute(hass, entity, key)}</span>
            </StyledRow>
          ))}
        </StyledList>
      )}
      {forecast && forecast.length > 0 && (
        <>
          <StyledLabel>{t('forecast')}</StyledLabel>
          <StyledForecast>
            {forecast.slice(0, 7).map((day, index) => (
              <div key={day.datetime} style={{ display: 'contents' }}>
                <span className='day'>
                  {index === 0 ? t('today') : new Date(day.datetime).toLocaleDateString(language, { weekday: 'short' })}
                </span>
                <img src={weatherIconUrl(day.condition, false)} alt='' />
                <span className='rain'>
                  {day.precipitation_probability ? `${day.precipitation_probability}%` : day.precipitation ? `${day.precipitation} mm` : ''}
                </span>
                <span className='temps'>
                  {day.temperature !== undefined ? `${formatNumber(day.temperature, language, 0)}°` : ''}
                  {day.templow !== undefined && <span className='low'>{formatNumber(day.templow, language, 0)}°</span>}
                </span>
              </div>
            ))}
          </StyledForecast>
        </>
      )}
    </Sheet>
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
  const now = useNow();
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
                <span className='sub'>{relativeTime(entity?.last_changed, t, now)}</span>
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
const SheetHost: React.FC<{ pages: PageId[]; onPage: (page: PageId) => void }> = ({ pages, onPage }) => {
  const { sheet } = useUi();
  if (!sheet) return null;
  switch (sheet.kind) {
    case 'entity':
      return <EntitySheet key={sheet.entityId} entityId={sheet.entityId} onClose={closeSheet} />;
    case 'customize':
      return <CustomizeSheet />;
    case 'more':
      return <MoreSheet pages={pages} onPage={onPage} />;
    case 'pick':
      return <PickerSheet target={sheet.target} />;
    case 'weather':
      return <WeatherSheet entityId={sheet.entityId} />;
    case 'notifications':
      return <NotificationsSheet />;
    case 'people':
      return <PeopleSheet />;
  }
};

export default SheetHost;
