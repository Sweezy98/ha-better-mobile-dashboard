import { memo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, onSheen } from '../../theme/glass';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import Sheet from '../base/Sheet';
import { callService, useEntity, useHassSelector } from '../../ha/store';
import { useNow } from '../../hooks/useNow';
import { useT, type T } from '../../lib/i18n';
import { useConfig } from '../../layout/LayoutProvider';
import { openEntity } from '../../layout/ui';
import { brightnessPercent, lightColor } from '../../lib/format';
import { isActive, shortName } from '../../lib/entities';
import {
  formatCountdown,
  neighbourScene,
  roomBadges,
  secondsUntilOff,
  type RoomAttributes,
  type RoomBadge,
} from '../../wall/betterLighting';
import { usePress } from '../../hooks/usePress';

const StyledCard = styled.div`
  ${card}
  ${onSheen}
  display: flex;
  flex-direction: column;
  gap: ${u(0.8)};
  padding: ${u(1)};
  cursor: pointer;
  touch-action: manipulation;
  container-type: inline-size;

  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.5)};
    min-width: 0;
  }

  .power {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${u(0.9)};
    min-width: 0;
  }

  .icon {
    flex: none;
    width: ${u(3.4)};
    height: ${u(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.6)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  /* On: the icon in the room's own colour, on a wash of it -- as a light's tile. */
  &[data-on='true'] .power .icon {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    color: var(--on-color);
  }

  .text {
    min-width: 0;
  }

  .name {
    font-size: ${u(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    display: flex;
    align-items: center;
    gap: ${u(0.45)};
    font-size: ${u(0.98)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
  }

  .badge {
    display: inline-flex;
    font-size: ${u(1.1)};
  }

  .countdown {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.15)};
    font-variant-numeric: tabular-nums;
  }

  .round {
    flex: none;
    width: ${u(3.2)};
    height: ${u(3.2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.45)};
    background-color: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.primary};
  }

  .round[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.accent};
  }

  .round.adaptive {
    background-color: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 16%, transparent);
    color: ${({ theme }) => theme.colors.warm};
  }

  .controls {
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
  }

  .scenes {
    display: grid;
    grid-template-columns: ${u(3.2)} minmax(0, 1fr) ${u(3.2)};
    gap: ${u(0.6)};
  }

  .scenes .round {
    border-radius: ${u(1.6)};
  }

  .extras {
    flex: none;
    display: flex;
    gap: ${u(0.5)};
  }

  .extras:empty,
  .scenes .extras {
    display: none;
  }

  .scene {
    display: flex;
    align-items: center;
    gap: ${u(0.6)};
    min-width: 0;
    height: ${u(3.2)};
    padding: 0 ${u(1)};
    border-radius: ${u(1.6)};
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.primary};
    background-color: ${({ theme }) => theme.surface.icon};
  }

  .scene .label {
    flex: 1;
    min-width: 0;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .scene .lead {
    font-size: ${u(1.3)};
  }

  button:disabled {
    opacity: 0.4;
  }

  /* Half a phone's width, beside another: the scene alone, picked from its
     list, and the room's buttons a little smaller. */
  @container (max-width: 240px) {
    .scenes > .round {
      display: none;
    }

    /* The room's own buttons beside the scene, clear of the name and countdown. */
    &[data-scenes='true'] .head .extras {
      display: none;
    }

    .scenes {
      display: flex;
    }

    .scene {
      flex: 1;
    }

    .scenes .extras {
      display: flex;
    }

    .scenes .extras:empty {
      display: none;
    }

    .scenes .extras .round {
      width: ${u(3.2)};
      height: ${u(3.2)};
      font-size: ${u(1.45)};
    }

    .scene {
      padding: 0 ${u(0.8)};
      gap: ${u(0.4)};
    }

    .head .round {
      width: ${u(2.8)};
      height: ${u(2.8)};
      font-size: ${u(1.3)};
    }

    .power {
      gap: ${u(0.7)};
    }

    .icon {
      width: ${u(3)};
      height: ${u(3)};
      font-size: ${u(1.4)};
    }
  }
`;

const StyledSceneList = styled.div`
  display: flex;
  flex-direction: column;

  button {
    display: flex;
    align-items: center;
    gap: ${u(1)};
    min-height: ${u(4.4)};
    padding: 0 ${u(0.4)};
    font-size: ${u(1.1)};
    text-align: left;
  }

  button + button {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  .glyph {
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  .name {
    flex: 1;
  }

  button[aria-pressed='true'] .glyph,
  button[aria-pressed='true'] .check {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const BADGES: Record<RoomBadge, { icon: string; label: Parameters<T>[0] }> = {
  presence: { icon: 'mdi:motion-sensor', label: 'bl_presence' },
  nobody: { icon: 'mdi:motion-sensor-off', label: 'bl_nobody' },
  night: { icon: 'mdi:weather-night', label: 'bl_night' },
  simulating: { icon: 'mdi:home-clock', label: 'bl_simulating' },
  by_hand: { icon: 'mdi:hand-back-right', label: 'bl_by_hand' },
  automatic: { icon: 'mdi:auto-mode', label: 'bl_automatic' },
};

const IDLE = new Set(['off', 'closed', 'idle', 'unavailable', 'unknown', '']);

/** The room's scene select: on the same device as its light, as Better Lighting makes it. */
export function useRoomSelect(lightId: string): string | undefined {
  return useHassSelector(hass => {
    const device = hass.entities[lightId]?.device_id;
    if (!device) return undefined;
    return Object.values(hass.entities).find(entry => entry.device_id === device && entry.entity_id.startsWith('select.'))?.entity_id;
  }, undefined);
}

export const Countdown: React.FC<{ offAt: string }> = ({ offAt }) => {
  const t = useT();
  const now = useNow(1000);
  const seconds = secondsUntilOff(offAt, now);
  if (seconds === null) return null;
  return (
    <span className='countdown' aria-label={t('bl_switching_off')}>
      <Icon className='badge' icon='mdi:timer-outline' />
      {formatCountdown(seconds)}
    </span>
  );
};

export const ExtraButton: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  if (!entity) return null;
  const on = !IDLE.has(entity.state);
  return (
    <button
      type='button'
      className='round'
      aria-pressed={on}
      aria-label={String(entity.attributes.friendly_name ?? entityId)}
      onClick={event => {
        event.stopPropagation();
        const domain = entityId.split('.')[0];
        if (domain === 'scene' || domain === 'script') void callService(domain, 'turn_on', undefined, { entity_id: entityId });
        else void callService('homeassistant', 'toggle', undefined, { entity_id: entityId });
      }}
    >
      <Icon entity={entity} entityId={entityId} />
    </button>
  );
};

/** The room's scenes, all of them, as the wall dashboard's popup lists them. */
const SceneSheet: React.FC<{
  title: string;
  options: string[];
  icons: Record<string, string>;
  current: string | undefined;
  onChoose: (option: string) => void;
  onClose: () => void;
}> = ({ title, options, icons, current, onChoose, onClose }) => {
  const t = useT();
  return (
    <Sheet open onClose={onClose} title={title} leading={<Icon icon='mdi:palette-outline' />}>
      <span style={{ marginTop: 'calc(var(--u) * -1)', color: 'rgba(var(--bmd-ink), 0.62)' }}>{t('bl_scenes')}</span>
      <StyledSceneList>
        {options.map(option => (
          <button
            key={option}
            type='button'
            aria-pressed={option === current}
            onClick={() => {
              onChoose(option);
              onClose();
            }}
          >
            <span className='glyph'>
              <Icon icon={icons[option] ?? 'mdi:palette'} />
            </span>
            <span className='name'>{option}</span>
            {option === current && <Icon className='check' icon='mdi:check' />}
          </button>
        ))}
      </StyledSceneList>
    </Sheet>
  );
};

/**
 * A Better Lighting room, as the wall dashboard's tile draws it: the room
 * switched by a tap, how it is lit and why -- presence, night, by hand, the
 * countdown before it switches itself off -- back to adaptive once somebody
 * changed it, a brightness bar in the room's colour, and its scenes: a step
 * either way, all of them a tap away. A long press opens its details.
 */
const BetterLightingCard: React.FC<{ entityId: string; name?: string }> = ({ entityId, name }) => {
  const t = useT();
  const entity = useEntity(entityId);
  const options = useConfig().rooms.lighting[entityId];
  const selectId = useRoomSelect(entityId);
  const select = useEntity(selectId);
  const [picking, setPicking] = useState(false);
  const press = usePress(
    () => void callService('light', 'toggle', undefined, { entity_id: entityId }),
    () => openEntity(entityId)
  );
  if (!entity) return null;
  const attributes = entity.attributes as RoomAttributes & Record<string, unknown>;
  const on = isActive(entity);
  const percent = brightnessPercent(entity);
  const glow = lightColor(entity.attributes);
  const countingDown = Boolean(attributes.bl_off_at);
  const badges = roomBadges(attributes, on, countingDown);
  const hidden = new Set(options?.hidden_scenes ?? []);
  const scenes = ((select?.attributes.options as string[] | undefined) ?? []).filter(scene => !hidden.has(scene));
  const icons = (select?.attributes.bl_option_icons as Record<string, string> | undefined) ?? {};
  const current = select?.state;
  const stepping = on && scenes.length > 1;
  const title = name ?? shortName(entity, entityId);
  const choose = (option: string | undefined) => {
    if (option && selectId && option !== current) void callService('select', 'select_option', { option }, { entity_id: selectId });
  };
  // Its own controls do their own thing; anywhere else switches the room.
  const own = { onPointerDown: stop, onPointerUp: stop, onClick: stop };
  const extras = (
    <>
      {on && attributes.bl_adaptive === false && (
        <button
          type='button'
          className='round adaptive'
          aria-label={t('bl_back_to_adaptive')}
          {...own}
          onClick={event => {
            stop(event);
            void callService('better_lighting', 'set_adaptive', { entity_id: entityId });
          }}
        >
          <Icon icon='mdi:white-balance-sunny' />
        </button>
      )}
      {options?.button && (
        <span {...own}>
          <ExtraButton entityId={options.button} />
        </span>
      )}
    </>
  );
  const scenesShown = Boolean(selectId && current);

  return (
    <>
      {picking && (
        <SceneSheet title={title} options={scenes} icons={icons} current={current} onChoose={choose} onClose={() => setPicking(false)} />
      )}
      <StyledCard
        data-on={on}
        data-scenes={scenesShown}
        style={{ '--on-color': glow } as React.CSSProperties}
        role='button'
        tabIndex={0}
        aria-pressed={on}
        {...press}
      >
        <div className='head'>
          <span className='power'>
            <span className='icon'>
              <Icon icon={(attributes.icon as string | undefined) || 'mdi:lightbulb-group'} />
            </span>
            <span className='text'>
              <div className='name'>{title}</div>
              <div className='state'>
                <span>{on ? `${percent} %` : t('off')}</span>
                {badges.map(badge => (
                  <span key={badge} className='badge' title={t(BADGES[badge].label)} aria-label={t(BADGES[badge].label)}>
                    <Icon icon={BADGES[badge].icon} />
                  </span>
                ))}
                {attributes.bl_off_at && <Countdown offAt={attributes.bl_off_at} />}
              </div>
            </span>
          </span>
          <span className='extras'>{extras}</span>
        </div>
        <div className='controls' {...own}>
          <Slider
            value={on ? percent : 0}
            height={2.8}
            color={on ? glow : 'rgba(var(--bmd-ink), 0.25)'}
            ariaLabel={t('brightness')}
            onChange={brightness_pct => void callService('light', 'turn_on', { brightness_pct }, { entity_id: entityId })}
          />
          {scenesShown && current && (
            <div className='scenes'>
              <button
                type='button'
                className='round'
                aria-label={t('bl_previous_scene')}
                disabled={!stepping}
                onClick={() => choose(neighbourScene(scenes, current, -1))}
              >
                <Icon icon='mdi:chevron-left' />
              </button>
              {/* Named even when left out of the list: it is what the room is in. */}
              <button type='button' className='scene' onClick={() => setPicking(true)}>
                <Icon className='lead' icon={icons[current] ?? 'mdi:palette'} />
                <span className='label'>{current}</span>
                <Icon icon='mdi:chevron-down' />
              </button>
              <button
                type='button'
                className='round'
                aria-label={t('bl_next_scene')}
                disabled={!stepping}
                onClick={() => choose(neighbourScene(scenes, current, 1))}
              >
                <Icon icon='mdi:chevron-right' />
              </button>
              {/* Where the room's own buttons go when the card is half a phone wide. */}
              <span className='extras'>{extras}</span>
            </div>
          )}
        </div>
      </StyledCard>
    </>
  );
};

const stop = (event: React.SyntheticEvent) => event.stopPropagation();

export default memo(BetterLightingCard);
