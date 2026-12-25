import { memo, useEffect, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, onSheen, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import { getHass, useEntity, useHassSelector } from '../../ha/store';
import { domainOf, isActive, isRunnable, isToggleable, isUnavailable, namePrefixes, shortName } from '../../lib/entities';
import { brightnessPercent, formatState, lightColor } from '../../lib/format';
import { openMoreInfo, setBrightness, toggle } from '../../lib/actions';
import { usePress } from '../../hooks/usePress';
import { useT } from '../../lib/i18n';
import { openEntity, useUi } from '../../layout/ui';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { toggleIn } from '../../layout/order';
import theme from '../../theme/theme';

const StyledTile = styled.div`
  ${card}
  ${onSheen}
  ${pressable}
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${u(0.9)};
  min-height: ${u(8.4)};
  padding: ${u(1.05)};
  min-width: 0;
  cursor: pointer;
  outline: none;

  &[data-unavailable='true'] {
    opacity: 0.5;
  }

  &[data-hidden='true'] {
    opacity: 0.35;
  }

  .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: ${u(0.5)};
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
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, var(--on-color) 24%, transparent);
    color: var(--on-color);
  }

  .badge {
    font-size: ${u(0.95)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
    padding-top: ${u(0.3)};
  }

  .text {
    min-width: 0;
  }

  .name {
    font-size: ${u(1.1)};
    font-weight: 600;
    line-height: 1.25;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .state {
    margin-top: ${u(0.15)};
    font-size: ${u(0.98)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &[data-confirm='true'] .state {
    color: ${({ theme }) => theme.colors.warm};
    font-weight: 600;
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

  .edit button[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.warm};
  }
`;

const ON_COLORS: Record<string, string> = {
  switch: theme.colors.accent,
  input_boolean: theme.colors.accent,
  fan: theme.colors.accent,
  cover: theme.colors.cover,
  valve: theme.colors.cover,
  media_player: theme.colors.media,
  lock: theme.colors.alert,
  binary_sensor: theme.colors.warm,
  vacuum: theme.colors.success,
  lawn_mower: theme.colors.success,
};

export function onColorOf(entityId: string, attributes?: Record<string, unknown>, state?: string): string {
  const domain = domainOf(entityId);
  if (domain === 'light') return lightColor(attributes);
  if (domain === 'climate') {
    const action = (attributes?.hvac_action as string | undefined) ?? state;
    return action === 'cooling' || action === 'cool' ? theme.colors.cool : theme.colors.heat;
  }
  return ON_COLORS[domain] ?? theme.colors.warm;
}

/** Ask for a second tap before this: it lets somebody in. */
const needsConfirm = (entityId: string, state: string | undefined, deviceClass?: string): boolean => {
  const domain = domainOf(entityId);
  if (domain === 'lock') return state === 'locked';
  if (domain === 'cover') return (deviceClass === 'garage' || deviceClass === 'gate' || deviceClass === 'door') && state === 'closed';
  return false;
};

interface TileProps {
  entityId: string;
  /** Say which room it is in: for tiles gathered from the whole house. */
  showArea?: boolean;
}

/**
 * One device. A tap does the obvious thing -- switch it, run it, open its
 * controls -- and a long press always opens its details, where it can also
 * be pinned or hidden. In edit mode the star and the eye are on the tile.
 */
const Tile: React.FC<TileProps> = ({ entityId, showArea }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const { editing } = useUi();
  const { config: layout, personal, updatePersonal, updateConfig, hidden } = useLayoutContext();
  const [confirm, setConfirm] = useState(false);
  const prefixes = useHassSelector(hass => namePrefixes(entityId, hass).join('\u0000'), '');
  const area = showArea ? prefixes.split('\u0000')[0] : '';

  useEffect(() => {
    if (!confirm) return;
    const timer = window.setTimeout(() => setConfirm(false), 3000);
    return () => window.clearTimeout(timer);
  }, [confirm]);

  const domain = domainOf(entityId);
  const unavailable = isUnavailable(entity);
  const active = isActive(entity);
  const color = onColorOf(entityId, entity?.attributes, entity?.state);
  const name = shortName(entity, entityId, prefixes.split('\u0000'));
  const dimmable =
    domain === 'light' &&
    Array.isArray(entity?.attributes.supported_color_modes) &&
    (entity.attributes.supported_color_modes as string[]).some(mode => mode !== 'onoff');

  const tap = () => {
    if (editing || !entity) return;
    if (unavailable) return openEntity(entityId);
    if (domain === 'camera') return openMoreInfo(entityId);
    if (domain === 'lock' || domain === 'cover') {
      if (layout.confirm_unlock && needsConfirm(entityId, entity.state, entity.attributes.device_class) && !confirm) {
        navigator.vibrate?.(8);
        return setConfirm(true);
      }
      setConfirm(false);
      if (domain === 'lock')
        void getHass()?.callService('lock', entity.state === 'locked' ? 'unlock' : 'lock', undefined, { entity_id: entityId });
      else void getHass()?.callService('cover', 'toggle', undefined, { entity_id: entityId });
      return;
    }
    if (isToggleable(entityId) || isRunnable(entityId)) return void toggle(entityId);
    openEntity(entityId);
  };
  const press = usePress(tap, () => !editing && openEntity(entityId));

  const favorite = personal.favorites.includes(entityId);
  const isHidden = hidden.has(entityId);
  let state = formatState(getHass(), entity, t);
  if (confirm) state = t('tap_again');
  else if (area) state = `${state} · ${area}`;

  return (
    <StyledTile
      role='button'
      tabIndex={0}
      aria-label={name}
      data-on={active}
      data-unavailable={unavailable}
      data-hidden={editing && isHidden}
      data-confirm={confirm}
      style={{ '--on-color': color } as React.CSSProperties}
      {...press}
    >
      <div className='top'>
        <span className='icon'>
          <Icon entity={entity} entityId={entityId} />
        </span>
        {editing ? (
          <span className='edit' onPointerDown={event => event.stopPropagation()} onPointerUp={event => event.stopPropagation()}>
            <button
              type='button'
              aria-pressed={favorite}
              aria-label={t(favorite ? 'unfavorite' : 'favorite')}
              onClick={() => updatePersonal(p => ({ ...p, favorites: toggleIn(p.favorites, entityId, !favorite) }))}
            >
              <Icon icon={favorite ? 'mdi:star' : 'mdi:star-outline'} />
            </button>
            {/* Hiding is for the whole house: an admin's. */}
            {updateConfig && (
              <button
                type='button'
                aria-label={t(isHidden ? 'unhide' : 'hide')}
                onClick={() => updateConfig(c => ({ ...c, hidden_entities: toggleIn(c.hidden_entities, entityId, !isHidden) }))}
              >
                <Icon icon={isHidden ? 'mdi:eye-off' : 'mdi:eye'} />
              </button>
            )}
          </span>
        ) : (
          dimmable && active && <span className='badge'>{brightnessPercent(entity)}%</span>
        )}
      </div>
      <div className='text'>
        <div className='name'>{name}</div>
        <div className='state'>{state}</div>
      </div>
      {dimmable && !editing && (
        <div onPointerDown={event => event.stopPropagation()} onPointerUp={event => event.stopPropagation()}>
          <Slider
            value={brightnessPercent(entity)}
            min={0}
            max={100}
            height={1.6}
            color={active ? color : 'rgba(var(--bmd-ink), 0.25)'}
            onChange={value => void setBrightness(entityId, value)}
            disabled={unavailable}
            ariaLabel={t('brightness')}
          />
        </div>
      )}
    </StyledTile>
  );
};

export default memo(Tile);
