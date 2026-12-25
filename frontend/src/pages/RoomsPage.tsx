import { useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { u } from '../theme/theme';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import RoomCard, { StyledRoomList } from '../components/cards/RoomCard';
import Tile from '../components/tiles/Tile';
import BetterLightingCard from '../components/tiles/BetterLightingCard';
import { StyledColumn } from '../components/base/ui';
import ApplianceTile from '../components/tiles/ApplianceTile';
import { CoverTile } from '../components/cover/Cover';
import { useAppliances } from '../hooks/useAppliances';
import { HOMECONNECT_WS } from '../wall/appliance';
import { controlledIds, roomLightsIn } from '../lib/controlled';
import { climateRank, isDeviceSetting } from '../lib/deviceSettings';
import { SensorGlance } from '../components/cards/GlanceCards';
import Icon from '../components/base/Icon';
import { StyledEmpty, StyledPill, StyledSection, StyledSectionHead } from '../components/base/ui';
import { useHassSelector } from '../ha/store';
import { useIdList } from '../hooks/useIdList';
import type { Hass } from '../ha/types';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { openRoom, useUi } from '../layout/ui';
import { GROUPS, areaEntities, areaSensor, areaIdOf, groupByFloor, isActive, orderedAreas, type Group } from '../lib/entities';
import { areaIndex } from '../lib/areaIndex';
import { turn } from '../lib/actions';
import { pushBack } from '../lib/back';
import theme from '../theme/theme';

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(14.5)}, 1fr));
  gap: ${u(0.9)};
`;

/**
 * Whether a room's page would show anything: a Better Lighting room, an
 * appliance, or a device of its own once what those steer is left out --
 * the same rule the room's page draws by.
 */
function roomShows(hass: Hass, areaId: string, hidden: ReadonlySet<string>, settings: boolean): boolean {
  if (roomLightsIn(areaId, hass.states, hass).some(id => !hidden.has(id))) return true;
  if (roomClimate(hass, areaId).some(id => !hidden.has(id))) return true;
  const inArea = areaIndex(hass).get(areaId) ?? [];
  if (inArea.some(id => hass.entities[id]?.platform === HOMECONNECT_WS && !hidden.has(id))) return true;
  const groups = areaEntities(areaId, hass, hass.states, hidden, inArea);
  const controlled = controlledIds(hass.states, hass);
  return ROOM_GROUPS.some(group => (groups.get(group) ?? []).some(id => roomOwns(hass, id, controlled, settings)));
}

const CLIMATE_CLASSES = new Set(['temperature', 'humidity']);

/**
 * What a room's page shows: what is switched there. Not its media players
 * (the media page's), scenes and scripts (Better Lighting's scenes, the home
 * page's quick actions), nor its readings beyond the climate graphs above.
 */
const ROOM_GROUPS = GROUPS.filter(group => group !== 'media' && group !== 'scenes' && group !== 'sensors');

/** The room's temperature and humidity, side by side, each with its last day as a graph. */
const StyledClimate = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${u(14)}, 1fr));
  gap: ${u(0.9)};
`;

/** A graph card named for what it reads: in a room, the room's name says nothing. */
const ClimateGlance: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const humidity = useHassSelector(hass => hass.states[entityId]?.attributes.device_class === 'humidity', false);
  return <SensorGlance entityId={entityId} label={t(humidity ? 'humidity' : 'temperature')} />;
};

/** The room's temperature and humidity sensors: Home Assistant's own pick for the area, else the fittest. */
function roomClimate(hass: Hass, areaId: string | null): string[] {
  const area = areaId ? hass.areas[areaId] : undefined;
  if (!area) return [];
  const inArea = areaIndex(hass).get(area.area_id);
  return [areaSensor(area, 'temperature', hass, hass.states, inArea), areaSensor(area, 'humidity', hass, hass.states, inArea)].filter(
    (id): id is string => Boolean(id)
  );
}

/** Whether a room shows an entity itself: not a Home Connect appliance's part, not what another card steers, not a device's setting. */
function roomOwns(hass: Hass, id: string, controlled: ReadonlySet<string>, settings: boolean): boolean {
  return hass.entities[id]?.platform !== HOMECONNECT_WS && !controlled.has(id) && (settings || !isDeviceSetting(id, hass, hass.states));
}

/** Every room, under its floor when the user kept Home Assistant's order. */
const RoomList: React.FC = () => {
  const t = useT();
  const { editing } = useUi();
  const { config: layout, hidden } = useLayoutContext();
  const hiddenRooms = useMemo(() => new Set(layout.rooms.hidden), [layout.rooms.hidden]);
  // A room with nothing to show is left out -- but not while arranging, so
  // the admin sees every room there is.
  const ids = useIdList(hass =>
    orderedAreas(hass, layout.rooms.order, hiddenRooms, editing)
      .map(area => area.area_id)
      .filter(id => editing || roomShows(hass, id, hidden, layout.rooms.show_settings))
  );
  const areas = useHassSelector(hass => hass.areas, {});
  const floors = useHassSelector(hass => hass.floors, {});
  const groups = useMemo(
    () => groupByFloor(ids.map(id => areas[id]).filter(Boolean), { areas, floors, entities: {}, devices: {} }),
    [ids, areas, floors]
  );
  if (!ids.length) return <StyledEmpty>{t('rooms_empty')}</StyledEmpty>;
  // Grouped only while the order is Home Assistant's: rooms the user moved
  // between floors would otherwise split a floor in two.
  const grouped = !layout.rooms.order.length && groups.some(group => group.floor);
  if (!grouped) {
    return (
      <StyledRoomList>
        {ids.map(id => (
          <RoomCard key={id} areaId={id} order={ids} />
        ))}
      </StyledRoomList>
    );
  }
  return (
    <>
      {groups.map(group => (
        <StyledSection key={group.floor?.floor_id ?? 'none'}>
          <StyledSectionHead>
            {group.floor?.icon && <Icon icon={group.floor.icon} />}
            <h2>{group.floor?.name ?? t('no_area')}</h2>
          </StyledSectionHead>
          <StyledRoomList>
            {group.areas.map(area => (
              <RoomCard key={area.area_id} areaId={area.area_id} order={ids} />
            ))}
          </StyledRoomList>
        </StyledSection>
      ))}
    </>
  );
};

const GROUP_ICONS: Record<Group, string> = {
  lights: 'mdi:lightbulb-group',
  switches: 'mdi:toggle-switch-variant',
  climate: 'mdi:thermostat',
  covers: 'mdi:window-shutter',
  media: 'mdi:play-circle',
  security: 'mdi:shield-home',
  cameras: 'mdi:cctv',
  scenes: 'mdi:palette',
  appliances: 'mdi:robot-vacuum',
  other: 'mdi:dots-grid',
  sensors: 'mdi:gauge',
};

/** One room: its devices by kind, lights first, readings last. */
export const RoomDetail: React.FC<{ areaId: string | null; title?: string; onBack?: () => void }> = ({ areaId, title, onBack }) => {
  const t = useT();
  const { editing } = useUi();
  const { hidden, config: layout } = useLayoutContext();
  // While arranging, everything, as with hidden ones; else settings only if the admin asked.
  const settings = editing || layout.rooms.show_settings;
  const area = useHassSelector(hass => (areaId ? hass.areas[areaId] : undefined), undefined);
  const visible = useMemo(() => (editing ? new Set<string>() : hidden), [editing, hidden]);
  const joined = useIdList(hass => {
    const groups = areaEntities(areaId, hass, hass.states, visible, areaId ? areaIndex(hass).get(areaId) : undefined);
    // A Home Connect appliance is one tile of its own, not its dozens of
    // entities; a Better Lighting room is its card, not its lamps; a cover
    // Adaptive Cover Pro drives is one tile, not that and ACP's proxy.
    const controlled = controlledIds(hass.states, hass);
    // The room's temperature and humidity come as graphs at the top: out of
    // the readings go those two, and what a presence detector or a valve
    // measures on the side.
    const climate = roomClimate(hass, areaId);
    const sideReading = (id: string) =>
      climate.includes(id) ||
      (CLIMATE_CLASSES.has(hass.states[id]?.attributes.device_class as string) && climateRank(id, hass, hass.states) >= 2);
    const own = (id: string) => roomOwns(hass, id, controlled, settings) && !sideReading(id);
    return ROOM_GROUPS.flatMap(group => (groups.get(group) ?? []).filter(own).map(id => `${group}:${id}`));
  });
  const appliances = useAppliances();
  const roomAppliances = useIdList(hass => appliances.filter(id => areaIdOf(id, hass) === areaId));
  // Better Lighting's room lights first, as cards of their own: Better
  // Lighting makes them without an area, so they go where their lamps are.
  const roomLights = useIdList(hass => roomLightsIn(areaId, hass.states, hass).filter(id => !visible.has(id)));
  const byGroup = useMemo(() => {
    const map = new Map<Group, string[]>();
    for (const item of joined) {
      const [group, id] = item.split(':') as [Group, string];
      map.set(group, [...(map.get(group) ?? []), id]);
    }
    return map;
  }, [joined]);
  const climate = useIdList(hass => roomClimate(hass, areaId).filter(id => !visible.has(id)));
  const lights = byGroup.get('lights') ?? [];
  const lightsOn = useHassSelector(hass => lights.filter(id => isActive(hass.states[id])).length, 0);

  return (
    <StyledPage>
      <PageHeader title={title ?? area?.name ?? t('unassigned')} onBack={onBack} />
      {!joined.length && !roomAppliances.length && !roomLights.length && !climate.length && <StyledEmpty>{t('room_empty')}</StyledEmpty>}
      {climate.length > 0 && (
        <StyledClimate>
          {climate.map(id => (
            <ClimateGlance key={id} entityId={id} />
          ))}
        </StyledClimate>
      )}
      {roomLights.length > 0 && (
        <StyledGrid>
          {/* Alone it is the room's light, named as the room; two or more go by their own names. */}
          {roomLights.map(id => (
            <BetterLightingCard key={id} entityId={id} name={roomLights.length === 1 ? area?.name : undefined} />
          ))}
        </StyledGrid>
      )}
      {ROOM_GROUPS.filter(group => byGroup.has(group)).map(group => (
        <StyledSection key={group}>
          <StyledSectionHead>
            <Icon icon={GROUP_ICONS[group]} />
            <h2>{t(group === 'appliances' ? 'appliances' : group)}</h2>
            {group === 'lights' && lights.length > 1 && (
              <StyledPill type='button' $tint={theme.colors.warm} onClick={() => void turn(lights, lightsOn === 0)}>
                {lightsOn ? t('all_off') : t('all_on')}
              </StyledPill>
            )}
          </StyledSectionHead>
          <StyledGrid>
            {(byGroup.get(group) ?? []).map(id =>
              group === 'covers' ? <CoverTile key={id} entityId={id} /> : <Tile key={id} entityId={id} />
            )}
          </StyledGrid>
        </StyledSection>
      ))}
      {roomAppliances.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <Icon icon='mdi:washing-machine' />
            <h2>{t('appliances')}</h2>
          </StyledSectionHead>
          <StyledColumn>
            {roomAppliances.map(id => (
              <ApplianceTile key={id} entityId={id} />
            ))}
          </StyledColumn>
        </StyledSection>
      )}
    </StyledPage>
  );
};

const RoomsPage: React.FC = () => {
  const t = useT();
  const { room } = useUi();
  // The phone's back gesture leaves the room, not the dashboard.
  useEffect(() => {
    if (!room) return;
    return pushBack(() => openRoom(null));
  }, [room]);
  if (room)
    return (
      <RoomDetail
        areaId={room === '__none__' ? null : room}
        title={room === '__none__' ? t('unassigned') : undefined}
        onBack={() => openRoom(null)}
      />
    );
  return (
    <StyledPage>
      <PageHeader title={t('page_rooms')} />
      <RoomList />
    </StyledPage>
  );
};

export default RoomsPage;
