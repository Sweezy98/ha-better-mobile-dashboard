import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { getHass, useEntity, useHassSelector } from '../../ha/store';
import { parseSummary, roomLightIds, roomSummaryKey } from '../../lib/summary';
import { turn } from '../../lib/actions';
import { formatState } from '../../lib/format';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { goTo, openRoom, useUi } from '../../layout/ui';
import { move, toggleIn } from '../../layout/order';
import { useT } from '../../lib/i18n';
import theme from '../../theme/theme';

const StyledRoom = styled.div`
  ${card}
  ${pressable}
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${u(0.25)};
  /* All the same height, whatever a room has to say. */
  height: ${u(9.8)};
  padding: ${u(1)};
  min-width: 0;
  cursor: pointer;

  &[data-hidden='true'] {
    opacity: 0.4;
  }

  &[data-lit='true'] {
    --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, ${theme.colors.warm} 14%, transparent), transparent 130px);
  }

  .icon {
    flex: none;
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.45)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
    transition:
      background 0.2s ease,
      color 0.2s ease;
  }

  &[data-lit='true'] .icon {
    color: ${theme.colors.warm};
    background: color-mix(in srgb, ${theme.colors.warm} 18%, transparent);
  }

  .name {
    margin-top: auto;
    font-size: ${u(1.1)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .line {
    display: flex;
    align-items: center;
    gap: ${u(0.4)};
    min-width: 0;
    height: ${u(1.5)};
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
  }

  .line .lit {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.15)};
    color: ${theme.colors.warm};
  }

  .line .sign {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.1)};
    font-size: ${u(1.05)};
  }

  /* The room's lights, a tap away, in the corner. */
  .light {
    position: absolute;
    top: ${u(1)};
    right: ${u(1)};
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    color: ${({ theme }) => theme.text.secondary};
    background: rgba(255, 255, 255, 0.05);
  }

  .light[aria-pressed='true'] {
    color: ${theme.colors.warm};
    background: color-mix(in srgb, ${theme.colors.warm} 20%, transparent);
  }

  .edit {
    position: absolute;
    top: ${u(0.8)};
    right: ${u(0.8)};
    display: flex;
    gap: ${u(0.3)};
  }

  .edit button {
    width: ${u(2.6)};
    height: ${u(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.3)};
    background: rgba(0, 0, 0, 0.35);
    color: ${({ theme }) => theme.text.secondary};
  }
`;

/** The rooms of one floor: two square-ish tiles a row, all one size. */
export const StyledRoomList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(14.5)}, 1fr));
  gap: ${u(0.9)};
`;

const Reading: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') return null;
  return <span>{formatState(getHass(), entity)}</span>;
};

/** A room at a glance, as a tile: its climate, what is on, open or playing in it, and its lights a tap away. */
const RoomCard: React.FC<{ areaId: string; order?: string[] }> = ({ areaId, order }) => {
  const t = useT();
  const { editing: phoneEditing } = useUi();
  const { hidden, config: layout, updateConfig } = useLayoutContext();
  // The rooms' order is the house's: an admin's to change.
  const editing = phoneEditing && updateConfig !== null;
  const update = updateConfig ?? (() => undefined);
  const area = useHassSelector(hass => hass.areas[areaId], undefined);
  const key = useHassSelector(hass => roomSummaryKey(hass, areaId, hidden), '');
  if (!area) return null;
  const summary = parseSummary(key);
  const roomHidden = layout.rooms.hidden.includes(areaId);
  const open = () => {
    if (editing) return;
    goTo('rooms');
    openRoom(areaId);
  };
  const switchLights = () => {
    const hass = getHass();
    if (hass) void turn(roomLightIds(hass, areaId, hidden), summary.lights === 0);
  };
  const reorder = (step: -1 | 1) => update(l => ({ ...l, rooms: { ...l.rooms, order: move(order ?? l.rooms.order, areaId, step) } }));
  const readings = summary.temperature || summary.humidity;
  return (
    <StyledRoom
      role='button'
      tabIndex={0}
      data-hidden={editing && roomHidden}
      data-lit={summary.lights > 0}
      onClick={open}
      onKeyDown={event => event.key === 'Enter' && open()}
    >
      <span className='icon'>
        <Icon icon={area.icon || 'mdi:texture-box'} />
      </span>
      <span className='name'>{area.name}</span>
      <span className='line'>
        {summary.temperature && <Reading entityId={summary.temperature} />}
        {summary.temperature && summary.humidity && <span>·</span>}
        {summary.humidity && <Reading entityId={summary.humidity} />}
        {summary.lights > 0 && (
          <>
            {readings && <span>·</span>}
            <span className='lit'>
              <Icon icon='mdi:lightbulb-on' /> {summary.lights}
            </span>
          </>
        )}
        {summary.open > 0 && (
          <span className='sign' style={{ color: theme.colors.alert }}>
            <Icon icon='mdi:window-open-variant' />
            {summary.open > 1 && summary.open}
          </span>
        )}
        {summary.playing > 0 && (
          <span className='sign' style={{ color: theme.colors.media }}>
            <Icon icon='mdi:music' />
          </span>
        )}
        {summary.climate > 0 && (
          <span className='sign' style={{ color: theme.colors.heat }}>
            <Icon icon='mdi:fire' />
          </span>
        )}
        {summary.motion && (
          <span className='sign' style={{ color: theme.colors.accent }}>
            <Icon icon='mdi:motion-sensor' />
          </span>
        )}
      </span>
      {editing ? (
        <span className='edit' onClick={event => event.stopPropagation()}>
          <button type='button' aria-label={t('move_up')} onClick={() => reorder(-1)}>
            <Icon icon='mdi:chevron-left' />
          </button>
          <button type='button' aria-label={t('move_down')} onClick={() => reorder(1)}>
            <Icon icon='mdi:chevron-right' />
          </button>
          <button
            type='button'
            aria-label={t(roomHidden ? 'unhide' : 'hide')}
            onClick={() => update(l => ({ ...l, rooms: { ...l.rooms, hidden: toggleIn(l.rooms.hidden, areaId, !roomHidden) } }))}
          >
            <Icon icon={roomHidden ? 'mdi:eye-off' : 'mdi:eye'} />
          </button>
        </span>
      ) : (
        summary.hasLights && (
          <button
            type='button'
            className='light'
            aria-pressed={summary.lights > 0}
            aria-label={summary.lights ? t('all_off') : t('all_on')}
            onClick={event => {
              event.stopPropagation();
              switchLights();
            }}
          >
            <Icon icon={summary.lights ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline'} />
          </button>
        )
      )}
    </StyledRoom>
  );
};

export default memo(RoomCard);
