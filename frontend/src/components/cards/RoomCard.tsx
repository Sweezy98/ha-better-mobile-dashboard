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
  ${pressable}
  position: relative;
  display: flex;
  align-items: center;
  gap: ${u(0.9)};
  min-height: ${u(5.6)};
  padding: ${u(0.7)} ${u(0.8)} ${u(0.7)} ${u(1)};
  min-width: 0;
  cursor: pointer;

  & + & {
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  &[data-hidden='true'] {
    opacity: 0.4;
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

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: ${u(0.15)};
  }

  .name {
    font-size: ${u(1.12)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .line {
    display: flex;
    align-items: center;
    gap: ${u(0.5)};
    min-width: 0;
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

  /* What wants noticing: open, playing, heating, someone there. */
  .signs {
    flex: none;
    display: flex;
    gap: ${u(0.35)};
    font-size: ${u(1.15)};
  }

  .signs span {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.15)};
    font-size: ${u(0.92)};
    font-weight: 600;
  }

  .light {
    flex: none;
    width: ${u(3.4)};
    height: ${u(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    color: ${({ theme }) => theme.text.secondary};
    background: rgba(255, 255, 255, 0.05);
  }

  .light[aria-pressed='true'] {
    color: ${theme.colors.warm};
    background: color-mix(in srgb, ${theme.colors.warm} 20%, transparent);
  }

  .chevron {
    flex: none;
    font-size: ${u(1.3)};
    color: ${({ theme }) => theme.text.muted};
  }

  .edit {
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

/** The rooms of one floor, as one card of rows. */
export const StyledRoomList = styled.div`
  ${card}
  display: flex;
  flex-direction: column;
  padding: ${u(0.2)} 0;
  overflow: hidden;
`;

const Reading: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') return null;
  return <span>{formatState(getHass(), entity)}</span>;
};

/** A room at a glance, as a row: its climate, what is on, open or playing in it, and its lights a tap away. */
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
      <span className='text'>
        <span className='name'>{area.name}</span>
        {(readings || summary.lights > 0) && (
          <span className='line'>
            {summary.temperature && <Reading entityId={summary.temperature} />}
            {summary.temperature && summary.humidity && <span>·</span>}
            {summary.humidity && <Reading entityId={summary.humidity} />}
            {readings && summary.lights > 0 && <span>·</span>}
            {summary.lights > 0 && (
              <span className='lit'>
                <Icon icon='mdi:lightbulb-on' /> {summary.lights}
              </span>
            )}
          </span>
        )}
      </span>
      {editing ? (
        <span className='edit' onClick={event => event.stopPropagation()}>
          <button type='button' aria-label={t('move_up')} onClick={() => reorder(-1)}>
            <Icon icon='mdi:chevron-up' />
          </button>
          <button type='button' aria-label={t('move_down')} onClick={() => reorder(1)}>
            <Icon icon='mdi:chevron-down' />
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
        <>
          <span className='signs'>
            {summary.open > 0 && (
              <span style={{ color: theme.colors.alert }} title={t('openings')}>
                <Icon icon='mdi:window-open-variant' />
                {summary.open > 1 && summary.open}
              </span>
            )}
            {summary.playing > 0 && (
              <span style={{ color: theme.colors.media }}>
                <Icon icon='mdi:music' />
              </span>
            )}
            {summary.climate > 0 && (
              <span style={{ color: theme.colors.heat }}>
                <Icon icon='mdi:fire' />
              </span>
            )}
            {summary.motion && (
              <span style={{ color: theme.colors.accent }}>
                <Icon icon='mdi:motion-sensor' />
              </span>
            )}
          </span>
          {summary.hasLights ? (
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
          ) : (
            <Icon className='chevron' icon='mdi:chevron-right' />
          )}
        </>
      )}
    </StyledRoom>
  );
};

export default memo(RoomCard);
