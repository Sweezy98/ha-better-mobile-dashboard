import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { getHass, useEntity, useHassSelector } from '../../ha/store';
import { parseSummary, roomSummaryKey } from '../../lib/summary';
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
  gap: ${u(0.8)};
  padding: ${u(1.1)};
  min-width: 0;
  min-height: ${u(8.6)};
  cursor: pointer;

  &[data-compact='true'] {
    width: ${u(14)};
  }

  &[data-hidden='true'] {
    opacity: 0.4;
  }

  &[data-lit='true'] {
    --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, ${theme.colors.warm} 20%, transparent), transparent 200px);
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.7)};
  }

  .icon {
    flex: none;
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  .name {
    flex: 1;
    min-width: 0;
    font-size: ${u(1.12)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .readings {
    display: flex;
    gap: ${u(0.8)};
    font-size: ${u(1.02)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
  }

  .readings span {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.2)};
  }

  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: ${u(0.4)};
    min-height: ${u(2.2)};
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.25)};
    height: ${u(2.2)};
    padding: 0 ${u(0.65)};
    border-radius: ${u(1.1)};
    font-size: ${u(0.92)};
    font-weight: 600;
    background: color-mix(in srgb, var(--badge) 18%, transparent);
    color: var(--badge);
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

const Reading: React.FC<{ entityId: string; icon: string; color: string }> = ({ entityId, icon, color }) => {
  const entity = useEntity(entityId);
  if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') return null;
  return (
    <span>
      <Icon icon={icon} className='reading-icon' />
      <span style={{ color }}>{formatState(getHass(), entity)}</span>
    </span>
  );
};

/** A room at a glance: its climate, and what is on, open or playing in it. */
const RoomCard: React.FC<{ areaId: string; compact?: boolean; order?: string[] }> = ({ areaId, compact, order }) => {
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
  const reorder = (step: -1 | 1) => update(l => ({ ...l, rooms: { ...l.rooms, order: move(order ?? l.rooms.order, areaId, step) } }));
  return (
    <StyledRoom
      role='button'
      tabIndex={0}
      data-compact={compact}
      data-hidden={editing && roomHidden}
      data-lit={summary.lights > 0}
      onClick={open}
      onKeyDown={event => event.key === 'Enter' && open()}
    >
      <div className='head'>
        <span className='icon'>
          <Icon icon={area.icon || 'mdi:texture-box'} />
        </span>
        <span className='name'>{area.name}</span>
        {editing && !compact && (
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
        )}
      </div>
      {(summary.temperature || summary.humidity) && (
        <div className='readings'>
          {summary.temperature && <Reading entityId={summary.temperature} icon='mdi:thermometer' color={theme.text.primary} />}
          {summary.humidity && <Reading entityId={summary.humidity} icon='mdi:water-percent' color={theme.text.secondary} />}
        </div>
      )}
      <div className='badges'>
        {summary.lights > 0 && (
          <span className='badge' style={{ '--badge': theme.colors.warm } as React.CSSProperties}>
            <Icon icon='mdi:lightbulb-on' /> {summary.lights}
          </span>
        )}
        {summary.open > 0 && (
          <span className='badge' style={{ '--badge': theme.colors.alert } as React.CSSProperties}>
            <Icon icon='mdi:window-open-variant' /> {summary.open}
          </span>
        )}
        {summary.playing > 0 && (
          <span className='badge' style={{ '--badge': theme.colors.media } as React.CSSProperties}>
            <Icon icon='mdi:music' />
          </span>
        )}
        {summary.climate > 0 && (
          <span className='badge' style={{ '--badge': theme.colors.heat } as React.CSSProperties}>
            <Icon icon='mdi:fire' />
          </span>
        )}
        {summary.motion && (
          <span className='badge' style={{ '--badge': theme.colors.accent } as React.CSSProperties}>
            <Icon icon='mdi:motion-sensor' />
          </span>
        )}
      </div>
    </StyledRoom>
  );
};

export default memo(RoomCard);
