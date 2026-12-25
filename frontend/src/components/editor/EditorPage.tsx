import { safeArea } from '../../theme/theme';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import Icon from '../base/Icon';
import Shell from '../app/Shell';
import { OrderList } from '../base/OrderList';
import { callWS, useHassSelector } from '../../ha/store';
import { useNarrow } from '../../panel/mode';
import { useT } from '../../lib/i18n';
import { PreviewProvider, useLayoutContext } from '../../layout/LayoutProvider';
import { DEFAULT_CONFIG, PAGES, type Cinema, type Config, type PlugApplianceConfig, type StatusBadge } from '../../layout/types';
import { formatDuration } from '../../wall/appliance';
import { move, toggleIn } from '../../layout/order';
import { PAGE_ICONS } from '../app/BottomNav';
import { orderedAreas } from '../../lib/entities';
import { toggleHaMenu } from '../../lib/actions';
import { importWall, wallDashboards } from '../../lib/importWall';
import { isRoomLight } from '../../wall/betterLighting';
import { openDashboard } from '../../panel/navigate';
import {
  CheckField,
  ChipListField,
  EntityCatalog,
  EntityField,
  EntityListField,
  IconField,
  ListControls,
  NumberField,
  SelectField,
  TextField,
} from './fields';
import { StyledIconButton, StyledRow } from './fields.styled';

/*
 * The editor: where an admin sets the mobile dashboard up for the whole
 * house, in its own admin-only panel -- laid out as Home Assistant lays out
 * its settings, with Home Assistant's own form controls, and the phone
 * beside it drawn from the draft. Every phone redraws the moment a save
 * lands. Each user's favourites, quick actions and background stay theirs.
 */

const SCREENS = [
  'pages',
  'home',
  'rooms',
  'openings',
  'climate',
  'security',
  'media',
  'intercom',
  'energy',
  'appliances',
  'system',
  'json',
] as const;
type Screen = (typeof SCREENS)[number];

const SCREEN_ICONS: Record<Screen, string> = {
  pages: 'mdi:dock-bottom',
  home: 'mdi:home-variant',
  rooms: 'mdi:sofa',
  openings: 'mdi:window-open-variant',
  climate: 'mdi:thermostat',
  security: 'mdi:shield-home',
  media: 'mdi:play-circle',
  intercom: 'mdi:doorbell-video',
  energy: 'mdi:lightning-bolt',
  appliances: 'mdi:washing-machine',
  system: 'mdi:cog',
  json: 'mdi:code-json',
};

/* The panel draws edge to edge (handle_safe_area, as the dashboard's), so
   the editor keeps itself clear of Android's status bar, the notch and the
   gesture bar. */
const StyledEditor = styled.div`
  position: absolute;
  inset: 0;
  padding: 0 ${safeArea('right')} ${safeArea('bottom')} ${safeArea('left')};
  display: flex;
  flex-direction: column;
  background: var(--primary-background-color, #111);
  color: var(--primary-text-color, #e1e1e1);
  font-family: var(--ha-font-family-body, Roboto, sans-serif);
  font-size: 14px;
`;

const StyledToolbar = styled.header`
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: content-box;
  height: 56px;
  padding: ${safeArea('top')} 12px 0;
  background: var(--app-header-background-color, #1c1c1c);
  border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));

  h1 {
    flex: 1;
    min-width: 60px;
    font-size: 20px;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status {
    font-size: 13px;
    color: var(--secondary-text-color);
  }
`;

const StyledStatus = styled.div`
  flex: none;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--secondary-text-color);
  background: var(--secondary-background-color, #1a1a1a);
  border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
`;

const StyledButton = styled.button<{ $primary?: boolean }>`
  height: 36px;
  padding: 0 16px;
  border-radius: 18px;
  font: inherit;
  font-weight: 500;
  color: ${({ $primary }) => ($primary ? 'var(--text-primary-color, #fff)' : 'var(--primary-color, #03a9f4)')};
  background: ${({ $primary }) => ($primary ? 'var(--primary-color, #03a9f4)' : 'transparent')};
  border: ${({ $primary }) => ($primary ? 'none' : '1px solid var(--divider-color, rgba(255,255,255,0.2))')};
  cursor: pointer;
  white-space: nowrap;

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`;

const StyledBody = styled.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) auto;

  &[data-narrow='true'] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
`;

const StyledNav = styled.nav`
  min-height: 0;
  overflow-y: auto;
  padding: 8px;
  border-right: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));

  button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 16px;
    height: 44px;
    padding: 0 12px;
    border-radius: 10px;
    font: inherit;
    text-align: left;
    color: var(--primary-text-color);
    background: transparent;
    border: none;
    cursor: pointer;
    --mdc-icon-size: 22px;
    font-size: 14px;
  }

  button[aria-current='page'] {
    color: var(--primary-color, #03a9f4);
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
  }

  [data-narrow='true'] > & {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    border-right: none;
    border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
    scrollbar-width: none;

    button {
      width: auto;
      flex: none;
      gap: 8px;
    }
  }
`;

/* The form scrolls on its own: the toolbar and the phone stay. */
const StyledForm = styled.main`
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 24px 64px;

  > section {
    max-width: 760px;
    margin: 0 auto 24px;
    padding: 16px;
    border-radius: 12px;
    background: var(--card-background-color, #1c1c1c);
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  h2 {
    font-size: 18px;
    font-weight: 500;
  }

  h3 {
    font-size: 15px;
    font-weight: 500;
    margin-top: 4px;
  }

  p.hint {
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.45;
    margin-top: -8px;
  }

  .item {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
  }

  .programs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }

  .programs h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }

  .program {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
  }

  .item-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-weight: 500;
  }

  .list-controls {
    display: inline-flex;
  }

  textarea {
    width: 100%;
    min-height: 160px;
    box-sizing: border-box;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #3d3d3d);
    background: var(--secondary-background-color, #111);
    color: inherit;
    font:
      13px/1.4 ui-monospace,
      Menlo,
      Consolas,
      monospace;
  }
`;

const StyledPreview = styled.aside`
  min-height: 0;
  padding: 16px 20px;
  border-left: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow: hidden;

  [data-narrow='true'] > & {
    position: fixed;
    inset: calc(56px + ${safeArea('top')}) 0 0 0;
    z-index: 5;
    border: none;
    background: rgba(0, 0, 0, 0.85);
  }
`;

const PHONE_WIDTH = 390;
const PHONE_HEIGHT = 820;

const StyledPhone = styled.div`
  position: relative;
  width: ${PHONE_WIDTH}px;
  height: ${PHONE_HEIGHT}px;
  flex: none;
  border-radius: 44px;
  overflow: hidden;
  box-shadow:
    0 0 0 10px #1b1b1d,
    0 0 0 11px #3a3a3e,
    0 20px 60px rgba(0, 0, 0, 0.6);
  transform-origin: top center;
  /* A phone: its own unit, as App sets it from the screen's width -- and
     the dashboard's own text colour, not the editor's around it. */
  --u: ${(PHONE_WIDTH / 34.5).toFixed(2)}px;
  color: ${({ theme }) => theme.text.primary};
`;

/** The phone, scaled to fit the height there is. */
const Phone: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const element = holder.current?.parentElement;
    if (!element) return;
    const apply = () => setScale(Math.min(1, (element.clientHeight - 40) / PHONE_HEIGHT, (element.clientWidth - 40) / PHONE_WIDTH));
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={holder} style={{ width: PHONE_WIDTH * scale, height: PHONE_HEIGHT * scale }}>
      <StyledPhone style={{ transform: `scale(${scale})`, marginLeft: (PHONE_WIDTH * scale - PHONE_WIDTH) / 2 }}>{children}</StyledPhone>
    </div>
  );
};

interface ScreenProps {
  draft: Config;
  set: (change: (config: Config) => Config) => void;
}

const PagesScreen: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  return (
    <section>
      <h2>{t('editor_pages')}</h2>
      <p className='hint'>{t('editor_pages_hint')}</p>
      <OrderList
        items={draft.pages}
        off={draft.hidden_pages}
        label={page => t(`page_${page}`)}
        icon={page => PAGE_ICONS[page]}
        onMove={(page, step) => set(c => ({ ...c, pages: move(c.pages, page, step) }))}
        onShow={(page, show) =>
          set(c => {
            const hidden = toggleIn(c.hidden_pages, page, !show);
            return hidden.length >= PAGES.length ? c : { ...c, hidden_pages: hidden };
          })
        }
      />
    </section>
  );
};

const WHEN = ['on', 'always', 'soon'] as const;
const COLORS = [
  '',
  'red',
  'pink',
  'purple',
  'indigo',
  'blue',
  'light-blue',
  'cyan',
  'teal',
  'green',
  'light-green',
  'lime',
  'yellow',
  'amber',
  'orange',
  'deep-orange',
  'brown',
  'grey',
  'blue-grey',
];

const StatusEditor: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const items = draft.home.status;
  const update = (index: number, patch: Partial<StatusBadge>) =>
    set(c => ({ ...c, home: { ...c.home, status: c.home.status.map((item, i) => (i === index ? { ...item, ...patch } : item)) } }));
  const setAll = (status: StatusBadge[]) => set(c => ({ ...c, home: { ...c.home, status } }));
  return (
    <>
      <h3>{t('editor_status')}</h3>
      <p className='hint'>{t('editor_status_hint')}</p>
      {items.map((item, index) => (
        <div className='item' key={index}>
          <div className='item-head'>
            <span>{item.name || item.entity || t('editor_new_badge')}</span>
            <ListControls
              index={index}
              length={items.length}
              onMove={to => setAll(moveIndex(items, index, to))}
              onRemove={() => setAll(items.filter((_, i) => i !== index))}
            />
          </div>
          <EntityField label={t('editor_entity')} value={item.entity} onChange={entity => update(index, { entity })} />
          <StyledRow>
            <TextField label={t('editor_name')} hint={t('editor_name_hint')} value={item.name} onChange={name => update(index, { name })} />
            <IconField label={t('editor_icon')} value={item.icon} onChange={icon => update(index, { icon })} />
          </StyledRow>
          <StyledRow>
            <SelectField
              label={t('editor_when')}
              value={item.when}
              options={WHEN.map(value => ({ value, label: t(`editor_when_${value}`) }))}
              onChange={when => update(index, { when: when as StatusBadge['when'] })}
            />
            {item.when === 'soon' && (
              <NumberField label={t('editor_days')} value={item.days} min={0} max={365} onChange={days => update(index, { days })} />
            )}
            <SelectField
              label={t('editor_color')}
              value={item.color}
              options={COLORS.map(value => ({ value, label: value || t('editor_color_default') }))}
              onChange={color => update(index, { color })}
            />
          </StyledRow>
        </div>
      ))}
      <StyledButton type='button' onClick={() => setAll([...items, { entity: '', name: '', icon: '', when: 'on', days: 2, color: '' }])}>
        {t('editor_add_badge')}
      </StyledButton>
    </>
  );
};

/** The buttons a user starts with, each with a name of its own if it needs one. */
const QuickActionsEditor: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const ids = draft.home.quick_actions;
  const names = draft.home.quick_action_names;
  const setHome = (quick_actions: string[], quick_action_names: Record<string, string>) =>
    set(c => ({
      ...c,
      home: {
        ...c.home,
        quick_actions,
        // A name goes with its button.
        quick_action_names: Object.fromEntries(
          Object.entries(quick_action_names).filter(([id, name]) => name && quick_actions.includes(id))
        ),
      },
    }));
  return (
    <>
      <h3>{t('section_quick_actions')}</h3>
      {ids.map((id, index) => (
        <div className='item' key={index}>
          <div className='item-head'>
            <span>{names[id] || id || t('editor_new_quick_action')}</span>
            <ListControls
              index={index}
              length={ids.length}
              onMove={to => setHome(moveIndex(ids, index, to), names)}
              onRemove={() =>
                setHome(
                  ids.filter((_, i) => i !== index),
                  names
                )
              }
            />
          </div>
          <StyledRow>
            <EntityField
              label={t('editor_entity')}
              value={id}
              onChange={entity => {
                const next = { ...names };
                if (names[id] && entity) next[entity] = names[id];
                delete next[id];
                setHome(
                  ids.map((item, i) => (i === index ? entity : item)),
                  next
                );
              }}
            />
            <TextField
              label={t('editor_name')}
              hint={t('editor_name_hint')}
              value={names[id] ?? ''}
              onChange={name => setHome(ids, { ...names, [id]: name.slice(0, 40) })}
            />
          </StyledRow>
        </div>
      ))}
      {ids.length < 12 && (
        <StyledButton type='button' onClick={() => setHome([...ids, ''], names)}>
          {t('editor_add_quick_action')}
        </StyledButton>
      )}
    </>
  );
};

function moveIndex<T>(list: readonly T[], from: number, to: number): T[] {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

const HomeScreen: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const home = draft.home;
  const setHome = (patch: Partial<Config['home']>) => set(c => ({ ...c, home: { ...c.home, ...patch } }));
  const travel = home.travel;
  const setTravel = (patch: Partial<Config['home']['travel']>) => setHome({ travel: { ...travel, ...patch } });
  return (
    <>
      <section>
        <h2>{t('editor_home')}</h2>
        <h3>{t('editor_sections')}</h3>
        <OrderList
          items={home.sections}
          off={home.hidden_sections}
          label={section => t(`section_${section}`)}
          onMove={(section, step) => setHome({ sections: move(home.sections, section, step) })}
          onShow={(section, show) => setHome({ hidden_sections: toggleIn(home.hidden_sections, section, !show) })}
        />
        <StatusEditor draft={draft} set={set} />
        <h3>{t('editor_chips')}</h3>
        <OrderList
          items={home.chips}
          off={home.hidden_chips}
          label={chip => t(`chip_${chip}`)}
          onMove={(chip, step) => setHome({ chips: move(home.chips, chip, step) })}
          onShow={(chip, show) => setHome({ hidden_chips: toggleIn(home.hidden_chips, chip, !show) })}
        />
      </section>
      <section>
        <h2>{t('editor_weather')}</h2>
        <EntityField
          label={t('editor_weather_entity')}
          hint={t('editor_weather_entity_hint')}
          value={home.weather}
          domains={['weather']}
          onChange={weather => setHome({ weather })}
        />
        <EntityListField
          label={t('editor_outside')}
          hint={t('editor_outside_hint')}
          value={home.outside}
          domains={['sensor']}
          max={6}
          onChange={outside => setHome({ outside })}
        />
      </section>
      <section>
        <h2>{t('section_travel')}</h2>
        <EntityField
          label={t('editor_travel_entity')}
          value={travel.entity}
          domains={['sensor']}
          onChange={entity => setTravel({ entity })}
        />
        <TextField label={t('editor_name')} value={travel.name} onChange={name => setTravel({ name })} />
        <TextField
          label={t('editor_maps_key')}
          hint={t('editor_maps_key_hint')}
          type='password'
          value={travel.maps_api_key}
          onChange={maps_api_key => setTravel({ maps_api_key })}
        />
        <TextField
          label={t('editor_map_url')}
          hint={t('editor_map_url_hint')}
          type='url'
          value={travel.map_url}
          onChange={map_url => setTravel({ map_url })}
        />
        <StyledRow>
          <EntityField
            label={t('editor_work_zone')}
            value={travel.work_zone}
            domains={['zone']}
            onChange={work_zone => setTravel({ work_zone })}
          />
          <TextField label={t('editor_work_address')} value={travel.work_address} onChange={work_address => setTravel({ work_address })} />
        </StyledRow>
      </section>
      <section>
        <h2>{t('editor_defaults')}</h2>
        <p className='hint'>{t('editor_defaults_hint')}</p>
        <QuickActionsEditor draft={draft} set={set} />
        <EntityListField label={t('section_favorites')} value={home.favorites} max={48} onChange={favorites => setHome({ favorites })} />
      </section>
    </>
  );
};

const RoomsScreen: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const areas = useHassSelector(hass => hass.areas, {});
  const floors = useHassSelector(hass => hass.floors, {});
  const ids = useMemo(
    () => orderedAreas({ areas, floors, entities: {}, devices: {} }, draft.rooms.order, new Set(), true).map(area => area.area_id),
    [areas, floors, draft.rooms.order]
  );
  const lightsKey = useHassSelector(
    hass =>
      Object.keys(hass.states)
        .filter(id => isRoomLight(id, hass.states[id].attributes))
        .sort()
        .join(','),
    ''
  );
  const lights = lightsKey ? lightsKey.split(',') : [];
  return (
    <>
      <section>
        <h2>{t('editor_rooms')}</h2>
        <p className='hint'>{t('editor_rooms_hint')}</p>
        <OrderList
          items={ids}
          off={draft.rooms.hidden}
          label={id => areas[id]?.name ?? id}
          icon={id => areas[id]?.icon || 'mdi:texture-box'}
          onMove={(id, step) => set(c => ({ ...c, rooms: { ...c.rooms, order: move(ids, id, step) } }))}
          onShow={(id, show) => set(c => ({ ...c, rooms: { ...c.rooms, hidden: toggleIn(c.rooms.hidden, id, !show) } }))}
        />
        <CheckField
          label={t('rooms_show_settings')}
          hint={t('rooms_show_settings_hint')}
          value={draft.rooms.show_settings}
          onChange={show_settings => set(c => ({ ...c, rooms: { ...c.rooms, show_settings } }))}
        />
      </section>
      {lights.length > 0 && (
        <section>
          <h2>Better Lighting</h2>
          {lights.map(light => (
            <LightingEditor key={light} light={light} draft={draft} set={set} />
          ))}
        </section>
      )}
    </>
  );
};

const LightingEditor: React.FC<ScreenProps & { light: string }> = ({ light, draft, set }) => {
  const t = useT();
  const name = useHassSelector(hass => (hass.states[light]?.attributes.friendly_name as string | undefined) ?? light, light);
  const scenes = useHassSelector(hass => {
    const device = hass.entities[light]?.device_id;
    const select = Object.values(hass.entities).find(entry => entry.device_id === device && entry.entity_id.startsWith('select.'));
    return ((select && (hass.states[select.entity_id]?.attributes.options as string[] | undefined)) ?? []).join('\n');
  }, '');
  const options = draft.rooms.lighting[light] ?? { hidden_scenes: [], button: '' };
  const update = (patch: Partial<typeof options>) =>
    set(c => ({ ...c, rooms: { ...c.rooms, lighting: { ...c.rooms.lighting, [light]: { ...options, ...patch } } } }));
  return (
    <div className='item'>
      <div className='item-head'>{name}</div>
      <ChipListField
        label={t('editor_hidden_scenes')}
        hint={t('bl_shown_scenes_hint')}
        value={options.hidden_scenes}
        suggestions={scenes ? scenes.split('\n') : []}
        onChange={hidden_scenes => update({ hidden_scenes })}
      />
      <EntityField
        label={t('bl_button_entity')}
        hint={t('bl_button_entity_hint')}
        value={options.button}
        onChange={button => update({ button })}
      />
    </div>
  );
};

const PLUG_KINDS: PlugApplianceConfig['kind'][] = ['dishwasher', 'washer', 'dryer'];

/** An id of its own for an appliance, kept for good: its sensors and learned runs are filed under it. */
const newPlugId = (kind: string) => `${kind}_${Math.random().toString(36).slice(2, 8)}`;

/**
 * Appliances that are not smart, by the smart plug in front of them: the
 * integration watches the plug's power, learns each program from its runs
 * and makes sensors for the appliance -- running or done, which program,
 * when it will be finished. Its learned programs are named here.
 */
const PlugAppliancesEditor: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const items = draft.plug_appliances;
  const setAll = (plug_appliances: PlugApplianceConfig[]) => set(c => ({ ...c, plug_appliances }));
  const update = (index: number, change: Partial<PlugApplianceConfig>) =>
    setAll(items.map((item, i) => (i === index ? { ...item, ...change } : item)));
  return (
    <section>
      <h2>{t('editor_plug_appliances')}</h2>
      <p className='hint'>{t('editor_plug_appliances_hint')}</p>
      {items.map((item, index) => (
        <div className='item' key={item.id}>
          <div className='item-head'>
            <span>{item.name || t(`plug_kind_${item.kind}`)}</span>
            <ListControls
              index={index}
              length={items.length}
              onMove={to => setAll(moveIndex(items, index, to))}
              onRemove={() => setAll(items.filter((_, i) => i !== index))}
            />
          </div>
          <StyledRow>
            <TextField label={t('editor_name')} value={item.name} onChange={name => update(index, { name: name.slice(0, 40) })} />
            <SelectField
              label={t('editor_plug_kind')}
              value={item.kind}
              options={PLUG_KINDS.map(kind => ({ value: kind, label: t(`plug_kind_${kind}`) }))}
              onChange={kind => update(index, { kind: kind as PlugApplianceConfig['kind'] })}
            />
          </StyledRow>
          <EntityField
            label={t('editor_plug_power')}
            hint={t('editor_plug_power_hint')}
            value={item.power}
            domains={['sensor']}
            onChange={power => update(index, { power })}
          />
          <StyledRow>
            <TextField label={t('editor_plug_brand')} value={item.brand} onChange={brand => update(index, { brand: brand.slice(0, 40) })} />
            <TextField label={t('editor_plug_model')} value={item.model} onChange={model => update(index, { model: model.slice(0, 40) })} />
          </StyledRow>
          <PlugPrograms applianceId={item.id} />
        </div>
      ))}
      {items.length < 8 && (
        <StyledButton
          type='button'
          onClick={() => setAll([...items, { id: newPlugId('dishwasher'), name: '', kind: 'dishwasher', power: '', brand: '', model: '' }])}
        >
          {t('editor_add_plug_appliance')}
        </StyledButton>
      )}
    </section>
  );
};

interface LearnedProgram {
  id: string;
  number: number;
  name: string;
  runs: number;
  minutes: number;
  energy: number;
}

/** The programs an appliance has learned so far, each to be named -- or forgotten, with its runs. */
const PlugPrograms: React.FC<{ applianceId: string }> = ({ applianceId }) => {
  const t = useT();
  const language = useHassSelector(hass => hass.language, 'en');
  const [programs, setPrograms] = useState<LearnedProgram[] | null>(null);
  const [forgetting, setForgetting] = useState<string | null>(null);
  const timers = useRef<Record<string, number>>({});
  useEffect(() => {
    let alive = true;
    callWS<{ programs: LearnedProgram[] }>({ type: 'better_mobile_dashboard/plug/programs', appliance: applianceId })
      .then(view => alive && setPrograms(view.programs))
      .catch(() => alive && setPrograms(null));
    return () => {
      alive = false;
    };
  }, [applianceId]);
  const change = (message: Record<string, unknown>) =>
    callWS<{ programs: LearnedProgram[] }>({ type: 'better_mobile_dashboard/plug/program', appliance: applianceId, ...message })
      .then(view => setPrograms(view.programs))
      .catch(() => undefined);
  if (programs === null) return null;
  return (
    <div className='programs'>
      <h4>{t('editor_plug_programs')}</h4>
      {programs.length === 0 && <p className='hint'>{t('editor_plug_programs_none')}</p>}
      {programs.map(program => (
        <div className='program' key={program.id}>
          <TextField
            label={t('plug_program', { number: program.number })}
            hint={t('editor_plug_program_facts', {
              runs: program.runs,
              time: formatDuration(program.minutes),
              energy: (program.energy / 1000).toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            })}
            placeholder={t('editor_plug_program_placeholder')}
            value={program.name}
            onChange={name => {
              setPrograms(current => (current ?? []).map(p => (p.id === program.id ? { ...p, name } : p)));
              // Saved once the typing stops, not on every key.
              window.clearTimeout(timers.current[program.id]);
              timers.current[program.id] = window.setTimeout(() => void change({ program: program.id, name }), 800);
            }}
          />
          <StyledButton
            type='button'
            style={forgetting === program.id ? { color: 'var(--error-color, #db4437)' } : undefined}
            onClick={() => {
              if (forgetting !== program.id) {
                setForgetting(program.id);
                return;
              }
              setForgetting(null);
              void change({ program: program.id, forget: true });
            }}
            onBlur={() => setForgetting(current => (current === program.id ? null : current))}
          >
            {forgetting === program.id ? t('editor_plug_forget_sure') : t('editor_plug_forget')}
          </StyledButton>
        </div>
      ))}
    </div>
  );
};

const ListScreen: React.FC<{ title: string; hint: string; value: string[]; domains?: string[]; onChange: (value: string[]) => void }> = ({
  title,
  hint,
  value,
  domains,
  onChange,
}) => (
  <section>
    <h2>{title}</h2>
    <p className='hint'>{hint}</p>
    <EntityListField label={title} value={value} domains={domains} onChange={onChange} />
  </section>
);

const CinemaEditor: React.FC<{ cinema: Cinema; onChange: (cinema: Cinema) => void; controls: React.ReactNode }> = ({
  cinema,
  onChange,
  controls,
}) => {
  const t = useT();
  const [text, setText] = useState(() => JSON.stringify(cinema.options, null, 2));
  const [error, setError] = useState(false);
  return (
    <div className='item'>
      <div className='item-head'>
        <span>{cinema.name || cinema.entity || t('editor_cinema')}</span>
        {controls}
      </div>
      <StyledRow>
        <EntityField
          label={t('editor_cinema_main')}
          value={cinema.entity}
          domains={['media_player']}
          onChange={entity => onChange({ ...cinema, entity })}
        />
        <TextField label={t('editor_name')} value={cinema.name} onChange={name => onChange({ ...cinema, name })} />
      </StyledRow>
      <label>
        <span className='label'>{t('editor_cinema_options')}</span>
        <textarea
          value={text}
          spellCheck={false}
          onChange={event => {
            setText(event.target.value);
            try {
              const parsed = JSON.parse(event.target.value) as unknown;
              if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                setError(false);
                onChange({ ...cinema, options: parsed as Record<string, unknown> });
              } else setError(true);
            } catch {
              setError(true);
            }
          }}
        />
      </label>
      <p className='hint' style={error ? { color: 'var(--error-color, #db4437)' } : undefined}>
        {error ? t('editor_json_invalid') : t('editor_cinema_options_hint')}
      </p>
    </div>
  );
};

const MediaScreen: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const media = draft.media;
  const setMedia = (patch: Partial<Config['media']>) => set(c => ({ ...c, media: { ...c.media, ...patch } }));
  return (
    <>
      <section>
        <h2>{t('editor_cinemas')}</h2>
        <p className='hint'>{t('editor_cinemas_hint')}</p>
        {media.cinemas.map((cinema, index) => (
          <CinemaEditor
            key={`${index}-${cinema.entity}`}
            cinema={cinema}
            onChange={next => setMedia({ cinemas: media.cinemas.map((item, i) => (i === index ? next : item)) })}
            controls={
              <ListControls
                index={index}
                length={media.cinemas.length}
                onMove={to => setMedia({ cinemas: moveIndex(media.cinemas, index, to) })}
                onRemove={() => setMedia({ cinemas: media.cinemas.filter((_, i) => i !== index) })}
              />
            }
          />
        ))}
        <StyledButton type='button' onClick={() => setMedia({ cinemas: [...media.cinemas, { entity: '', name: '', options: {} }] })}>
          {t('editor_add_cinema')}
        </StyledButton>
      </section>
      <section>
        <h2>Music Assistant</h2>
        <EntityField
          label={t('editor_music_player')}
          hint={t('editor_music_player_hint')}
          value={media.music_assistant}
          domains={['media_player']}
          integration='music_assistant'
          onChange={music_assistant => setMedia({ music_assistant })}
        />
      </section>
      <ListScreen
        title={t('editor_players')}
        hint={t('editor_players_hint')}
        value={media.players}
        domains={['media_player']}
        onChange={players => setMedia({ players })}
      />
    </>
  );
};

const SystemScreen: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  return (
    <>
      <section>
        <h2>{t('page_system')}</h2>
        <EntityListField
          label={t('system_stats')}
          hint={t('editor_stats_hint')}
          value={draft.system.stats}
          domains={['sensor']}
          onChange={stats => set(c => ({ ...c, system: { ...c.system, stats } }))}
        />
        <EntityListField
          label={t('zigbee_join')}
          hint={t('editor_zigbee_hint')}
          value={draft.system.zigbee}
          domains={['switch']}
          onChange={zigbee => set(c => ({ ...c, system: { ...c.system, zigbee } }))}
        />
        <NumberField
          label={t('battery_threshold')}
          value={draft.battery_threshold}
          min={5}
          max={90}
          unit='%'
          onChange={battery_threshold => set(c => ({ ...c, battery_threshold }))}
        />
        <CheckField
          label={t('confirm_unlock')}
          hint={t('confirm_unlock_hint')}
          value={draft.confirm_unlock}
          onChange={confirm_unlock => set(c => ({ ...c, confirm_unlock }))}
        />
      </section>
      <ListScreen
        title={t('hidden_items')}
        hint={t('editor_hidden_hint')}
        value={draft.hidden_entities}
        onChange={hidden_entities => set(c => ({ ...c, hidden_entities }))}
      />
    </>
  );
};

const JsonScreen: React.FC<ScreenProps> = ({ draft, set }) => {
  const t = useT();
  const [text, setText] = useState(() => JSON.stringify(draft, null, 2));
  const [error, setError] = useState('');
  return (
    <section>
      <h2>JSON</h2>
      <p className='hint'>{t('editor_json_hint')}</p>
      <textarea style={{ minHeight: 480 }} value={text} spellCheck={false} onChange={event => setText(event.target.value)} />
      {error && (
        <p className='hint' style={{ color: 'var(--error-color, #db4437)' }}>
          {error}
        </p>
      )}
      <StyledButton
        type='button'
        onClick={() => {
          try {
            const parsed = JSON.parse(text) as Config;
            set(() => ({ ...DEFAULT_CONFIG, ...parsed }));
            setError('');
          } catch (err) {
            setError(String((err as Error).message));
          }
        }}
      >
        {t('editor_json_apply')}
      </StyledButton>
    </section>
  );
};

const ScreenView: React.FC<ScreenProps & { screen: Screen }> = ({ screen, draft, set }) => {
  const t = useT();
  switch (screen) {
    case 'pages':
      return <PagesScreen draft={draft} set={set} />;
    case 'home':
      return <HomeScreen draft={draft} set={set} />;
    case 'rooms':
      return <RoomsScreen draft={draft} set={set} />;
    case 'openings':
      return (
        <ListScreen
          title={t('chip_openings')}
          hint={t('editor_openings_hint')}
          value={draft.openings}
          onChange={openings => set(c => ({ ...c, openings }))}
        />
      );
    case 'climate':
      return (
        <ListScreen
          title={t('page_climate')}
          hint={t('editor_climate_hint')}
          value={draft.climate.entities}
          domains={['climate', 'humidifier', 'water_heater', 'fan']}
          onChange={entities => set(c => ({ ...c, climate: { entities } }))}
        />
      );
    case 'security':
      return (
        <>
          <ListScreen
            title={t('cameras')}
            hint={t('editor_cameras_hint')}
            value={draft.security.cameras}
            domains={['camera']}
            onChange={cameras => set(c => ({ ...c, security: { ...c.security, cameras } }))}
          />
          <ListScreen
            title={t('locks')}
            hint={t('editor_auto_hint')}
            value={draft.security.locks}
            domains={['lock']}
            onChange={locks => set(c => ({ ...c, security: { ...c.security, locks } }))}
          />
        </>
      );
    case 'media':
      return <MediaScreen draft={draft} set={set} />;
    case 'intercom':
      return (
        <>
          <ListScreen
            title={t('cameras')}
            hint={t('editor_intercom_hint')}
            value={draft.intercom.cameras}
            domains={['camera']}
            onChange={cameras => set(c => ({ ...c, intercom: { ...c.intercom, cameras } }))}
          />
          <ListScreen
            title={t('editor_doors')}
            hint={t('editor_intercom_hint')}
            value={draft.intercom.doors}
            domains={['lock', 'button', 'switch']}
            onChange={doors => set(c => ({ ...c, intercom: { ...c.intercom, doors } }))}
          />
        </>
      );
    case 'energy':
      return (
        <>
          <ListScreen
            title={t('energy_now')}
            hint={t('editor_energy_power_hint')}
            value={draft.energy.power}
            domains={['sensor']}
            onChange={power => set(c => ({ ...c, energy: { ...c.energy, power } }))}
          />
          <ListScreen
            title={t('editor_energy_meters')}
            hint={t('editor_energy_meters_hint')}
            value={draft.energy.energy}
            domains={['sensor']}
            onChange={energy => set(c => ({ ...c, energy: { ...c.energy, energy } }))}
          />
          <ListScreen
            title={t('editor_water_meters')}
            hint={t('editor_energy_meters_hint')}
            value={draft.energy.water}
            domains={['sensor']}
            onChange={water => set(c => ({ ...c, energy: { ...c.energy, water } }))}
          />
        </>
      );
    case 'appliances':
      return (
        <>
          <ListScreen
            title={t('section_appliances')}
            hint={t('editor_appliances_hint')}
            value={draft.appliances}
            domains={['sensor']}
            onChange={appliances => set(c => ({ ...c, appliances }))}
          />
          <PlugAppliancesEditor draft={draft} set={set} />
        </>
      );
    case 'system':
      return <SystemScreen draft={draft} set={set} />;
    case 'json':
      return <JsonScreen key={JSON.stringify(draft).length} draft={draft} set={set} />;
  }
};

/** The editor's own panel: the form, and the phone it changes. */
const EditorPage: React.FC = () => {
  const t = useT();
  const narrow = useNarrow();
  const { view, error } = useLayoutContext();
  // Null until the admin changes something: then the draft, else what is stored.
  const [changed, setChanged] = useState<Config | null>(null);
  const dirty = changed !== null;
  const draft = changed ?? view?.config ?? null;
  const base = view?.config;
  const [status, setStatus] = useState('');
  const [screen, setScreen] = useState<Screen>('home');
  const [preview, setPreview] = useState(false);
  const isAdmin = view?.is_admin ?? false;
  const compact = narrow || (typeof window !== 'undefined' && window.innerWidth < 1100);

  // Leaving with unsaved changes asks first, as any editor does.
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const set = useCallback(
    (change: (config: Config) => Config) => {
      setChanged(current => ((current ?? base) ? change((current ?? base)!) : current));
      setStatus('');
    },
    [base]
  );
  const onPreviewConfig = useCallback((config: Config) => set(() => config), [set]);

  const save = async () => {
    if (!draft) return;
    try {
      await callWS({ type: 'better_mobile_dashboard/save_config', config: draft });
      setChanged(null);
      setStatus(t('saved'));
    } catch (err) {
      setStatus(String((err as Error)?.message ?? err));
    }
  };

  const importFromWall = async () => {
    if (!draft) return;
    try {
      const document = await callWS<unknown>({ type: 'better_wall_dashboard/document' });
      const dashboards = wallDashboards(document);
      const { config, found } = importWall(draft, document, dashboards[0]?.id);
      set(() => config);
      setStatus(
        found.length
          ? t('editor_imported', { what: found.map(item => t(`editor_screen_${item}` as Parameters<typeof t>[0])).join(', ') })
          : t('editor_imported_nothing')
      );
    } catch {
      setStatus(t('editor_no_wall'));
    }
  };

  if (error) return <StyledEditor style={{ padding: 24 }}>{error}</StyledEditor>;
  if (!view || !draft) return <StyledEditor style={{ padding: 24 }}>{t('loading')}</StyledEditor>;
  if (!isAdmin) return <StyledEditor style={{ padding: 24 }}>{t('editor_admins_only')}</StyledEditor>;

  return (
    <EntityCatalog>
      <StyledEditor>
        <StyledToolbar>
          {narrow && (
            <StyledIconButton type='button' aria-label='menu' onClick={toggleHaMenu}>
              <Icon icon='mdi:menu' />
            </StyledIconButton>
          )}
          <h1>{t('editor_title')}</h1>
          {status && !narrow && <span className='status'>{status}</span>}
          {narrow ? (
            <StyledIconButton
              type='button'
              aria-label={t('editor_import')}
              title={t('editor_import_hint')}
              onClick={() => void importFromWall()}
            >
              <Icon icon='mdi:import' />
            </StyledIconButton>
          ) : (
            <StyledButton type='button' onClick={() => void importFromWall()} title={t('editor_import_hint')}>
              {t('editor_import')}
            </StyledButton>
          )}
          {compact && (
            <StyledIconButton type='button' aria-label={t('editor_preview')} onClick={() => setPreview(value => !value)}>
              <Icon icon={preview ? 'mdi:close' : 'mdi:cellphone'} />
            </StyledIconButton>
          )}
          <StyledIconButton type='button' aria-label={t('editor_open_dashboard')} onClick={openDashboard}>
            <Icon icon='mdi:open-in-app' />
          </StyledIconButton>
          {narrow ? (
            <StyledIconButton type='button' aria-label={t('editor_discard')} disabled={!dirty} onClick={() => setChanged(null)}>
              <Icon icon='mdi:undo' />
            </StyledIconButton>
          ) : (
            <StyledButton type='button' disabled={!dirty} onClick={() => setChanged(null)}>
              {t('editor_discard')}
            </StyledButton>
          )}
          <StyledButton type='button' $primary disabled={!dirty} onClick={() => void save()}>
            {t('save')}
          </StyledButton>
        </StyledToolbar>
        {status && narrow && <StyledStatus>{status}</StyledStatus>}
        <StyledBody data-narrow={compact}>
          <StyledNav aria-label={t('editor_title')}>
            {SCREENS.map(item => (
              <button key={item} type='button' aria-current={item === screen ? 'page' : undefined} onClick={() => setScreen(item)}>
                <Icon icon={SCREEN_ICONS[item]} />
                {t(`editor_screen_${item}`)}
              </button>
            ))}
          </StyledNav>
          <StyledForm>
            <ScreenView screen={screen} draft={draft} set={set} />
          </StyledForm>
          {(!compact || preview) && (
            <StyledPreview>
              <Phone>
                <PreviewProvider config={draft} onConfig={onPreviewConfig} personal={view.personal}>
                  <Shell />
                </PreviewProvider>
              </Phone>
            </StyledPreview>
          )}
        </StyledBody>
      </StyledEditor>
    </EntityCatalog>
  );
};

export default EditorPage;
