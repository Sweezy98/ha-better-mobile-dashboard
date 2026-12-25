import { memo, useState } from 'react';
import styled from 'styled-components';
import { tintText, u } from '../../theme/theme';
import theme from '../../theme/theme';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import { StyledLabel } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector } from '../../ha/store';
import type { HassEntity } from '../../ha/types';
import { useNow } from '../../hooks/useNow';
import { fractionAlong, useDragValue } from '../../hooks/useDragValue';
import { useT } from '../../lib/i18n';
import { formatState, lightColor, relativeTime } from '../../lib/format';
import { shortName } from '../../lib/entities';
import {
  COLOR_PRESETS,
  WHITE_PRESETS,
  brightnessPercent,
  heightOfKelvin,
  hsAt,
  hsToRgb,
  kelvinAt,
  kelvinToRgb,
  lightFeatures,
  pointOf,
} from '../../wall/light';
import { isRoomLight, roomBadges, type RoomAttributes } from '../../wall/betterLighting';
import { BADGES, Countdown, ExtraButton, useRoomSelect } from '../tiles/BetterLightingCard';
import { useConfig } from '../../layout/LayoutProvider';

type Mode = 'brightness' | 'color' | 'temperature';

/** The big controls share one size, so switching between them moves nothing else. */
const HEIGHT = 23;

const StyledPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${u(1.4)};

  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.2)};
  }

  .hero .state {
    font-size: ${u(2.4)};
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  .hero .since {
    font-size: ${u(0.95)};
    color: ${theme.text.secondary};
  }

  .status {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: ${u(0.5)};
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
    height: ${u(2.8)};
    padding: 0 ${u(1)};
    border-radius: ${u(1.4)};
    font-size: ${u(0.95)};
    color: ${theme.text.secondary};
    background: ${theme.surface.icon};
    font-variant-numeric: tabular-nums;
  }

  .chip .badge,
  .chip .icon {
    display: inline-flex;
    font-size: ${u(1.15)};
  }

  .chip .countdown {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
  }

  .chip.adaptive {
    color: ${theme.colors.warm};
    background: color-mix(in srgb, ${theme.colors.warm} 16%, transparent);
  }

  .control {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(1.2)};
  }

  .modes {
    display: flex;
    align-items: center;
    gap: ${u(0.4)};
    padding: ${u(0.4)};
    border-radius: ${u(2.4)};
    background: ${theme.surface.icon};
  }

  .divider {
    width: 1px;
    align-self: stretch;
    margin: ${u(0.5)} ${u(0.2)};
    background: rgba(var(--bmd-ink), 0.12);
  }

  .mode {
    width: ${u(3.8)};
    height: ${u(3.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.55)};
    color: ${theme.text.secondary};
  }

  .mode[data-selected='true'] {
    color: ${theme.text.primary};
    background: ${theme.surface.pressed};
    box-shadow: inset 0 0 0 2px rgba(var(--bmd-ink), 0.8);
  }

  .mode.power[aria-pressed='true'] {
    color: var(--on-color);
  }

  /* The colour and white modes drawn as what they set, as Home Assistant's are. */
  .swatch {
    width: ${u(1.8)};
    height: ${u(1.8)};
    border-radius: 50%;
  }

  .swatch.wheel {
    background:
      radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)),
      conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  }

  .swatch.white {
    background: linear-gradient(to bottom, rgb(${kelvinToRgb(2000).join(', ')}), #fff, rgb(${kelvinToRgb(6500).join(', ')}));
  }

  .presets {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: ${u(0.8)};
  }

  .preset {
    width: ${u(3.4)};
    height: ${u(3.4)};
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(var(--bmd-ink), 0.15);
    transition: transform 0.15s ease;
  }

  .preset:active {
    transform: scale(0.9);
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: ${u(0.7)};
  }

  .scenes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${u(10)}, 1fr));
    gap: ${u(0.6)};
  }

  .scene {
    display: flex;
    align-items: center;
    gap: ${u(0.7)};
    min-width: 0;
    height: ${u(4)};
    padding: 0 ${u(1)};
    border-radius: ${u(2)};
    font-size: ${u(1.02)};
    text-align: left;
    color: ${theme.text.primary};
    background: ${theme.surface.icon};
  }

  .scene .icon {
    flex: none;
    display: inline-flex;
    font-size: ${u(1.35)};
    color: ${theme.text.secondary};
  }

  .scene .name {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .scene[aria-pressed='true'] {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--on-color) 55%, transparent);
  }

  .scene[aria-pressed='true'] .icon {
    color: var(--on-color);
  }

  .members {
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
  }

  .member {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.1fr);
    align-items: center;
    gap: ${u(0.8)};
    min-height: ${u(3.6)};
  }

  .member[data-on='false'] {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .member .toggle {
    width: ${u(3.4)};
    height: ${u(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.5)};
    color: ${theme.text.secondary};
    background: ${theme.surface.icon};
  }

  .member[data-on='true'] .toggle {
    color: var(--member-color);
    background: color-mix(in srgb, var(--member-color) 22%, transparent);
  }

  .member .text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .member .name {
    font-size: ${u(1.05)};
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .member .sub {
    font-size: ${u(0.92)};
    color: ${theme.text.secondary};
  }
`;

/** The tall rounded column the brightness and the white are set on, as Home Assistant's. */
const StyledColumn = styled.div<{ $color: string }>`
  position: relative;
  width: ${u(9.6)};
  height: ${u(HEIGHT)};
  border-radius: ${u(2.8)};
  background: ${theme.surface.icon};
  overflow: hidden;
  cursor: pointer;
  /* The column takes the finger, or the sheet would scroll instead. */
  touch-action: none;
  box-shadow: inset 0 0 0 1px rgba(var(--bmd-ink), 0.06);

  &:focus-visible {
    outline: 2px solid ${theme.colors.accent};
  }

  .fill {
    position: absolute;
    inset: auto 0 0 0;
    background: color-mix(in srgb, ${({ $color }) => $color} 60%, transparent);
    transition: height 0.3s ease;
  }

  &[data-dragging='true'] .fill,
  &[data-dragging='true'] .marker {
    transition: none;
  }

  /* A grip at the top of the fill, so the level reads as something to drag. */
  .fill::after {
    content: '';
    position: absolute;
    top: ${u(0.9)};
    left: 36%;
    right: 36%;
    height: ${u(0.3)};
    border-radius: ${u(0.2)};
    background: ${({ $color }) => $color};
  }

  .fill[data-empty='true']::after {
    display: none;
  }

  /* On the white: a bar across it where it is set. */
  .marker {
    position: absolute;
    left: ${u(1.2)};
    right: ${u(1.2)};
    height: ${u(0.5)};
    border-radius: ${u(0.3)};
    background: #fff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    transform: translateY(50%);
    transition: bottom 0.3s ease;
  }
`;

const StyledWheel = styled.div`
  position: relative;
  width: ${u(HEIGHT)};
  height: ${u(HEIGHT)};
  border-radius: 50%;
  /* White in the middle over the hues, red to the right and on clockwise. */
  background:
    radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)), conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
  touch-action: none;

  .marker {
    position: absolute;
    width: ${u(2.4)};
    height: ${u(2.4)};
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
`;

interface ColumnProps {
  label: string;
  reported: unknown;
}

/** Brightness, 1 to 100, from the foot of the column up. */
const LevelColumn: React.FC<ColumnProps & { percent: number; color: string; onChange: (percent: number) => void }> = memo(
  ({ label, reported, percent, color, onChange }) => {
    const { ref, value, dragging } = useDragValue<HTMLDivElement, number>(
      (event, box) => Math.max(1, Math.round(fractionAlong(event, box, 'y') * 100)),
      onChange,
      reported
    );
    const shown = value ?? percent;
    return (
      <StyledColumn
        ref={ref}
        $color={color}
        role='slider'
        tabIndex={0}
        aria-label={label}
        aria-orientation='vertical'
        aria-valuemin={1}
        aria-valuemax={100}
        aria-valuenow={shown}
        data-dragging={dragging}
        onKeyDown={event => {
          if (event.key === 'ArrowUp' || event.key === 'ArrowRight') onChange(Math.min(100, shown + 5));
          if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') onChange(Math.max(1, shown - 5));
        }}
      >
        <span className='fill' data-empty={shown === 0} style={{ height: `${shown}%` }} />
      </StyledColumn>
    );
  }
);

/** The white, warm at the top and cold at the foot, over its own colours. */
const TemperatureColumn: React.FC<
  ColumnProps & { kelvin: number | undefined; min: number; max: number; onChange: (kelvin: number) => void }
> = memo(({ label, reported, kelvin, min, max, onChange }) => {
  const { ref, value, dragging } = useDragValue<HTMLDivElement, number>(
    (event, box) => kelvinAt(fractionAlong(event, box, 'y'), min, max),
    onChange,
    reported
  );
  const shown = value ?? kelvin;
  const stops = [0, 0.25, 0.5, 0.75, 1].map(at => `rgb(${kelvinToRgb(min + at * (max - min)).join(', ')})`);
  return (
    <StyledColumn
      ref={ref}
      $color='#fff'
      style={{ background: `linear-gradient(to bottom, ${stops.join(', ')})` }}
      role='slider'
      tabIndex={0}
      aria-label={label}
      aria-orientation='vertical'
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={shown}
      data-dragging={dragging}
      onKeyDown={event => {
        const step = Math.max(50, Math.round((max - min) / 20 / 50) * 50);
        const current = shown ?? min;
        if (event.key === 'ArrowUp') onChange(Math.max(min, current - step));
        if (event.key === 'ArrowDown') onChange(Math.min(max, current + step));
      }}
    >
      {shown !== undefined && (
        <span className='marker' style={{ bottom: `calc(${u(0.6)} + ${heightOfKelvin(shown, min, max)} * (100% - ${u(1.2)}))` }} />
      )}
    </StyledColumn>
  );
});

/** Hue round the wheel and saturation out from its white middle. */
const ColorWheel: React.FC<ColumnProps & { hs: [number, number] | undefined; onChange: (hs: [number, number]) => void }> = memo(
  ({ label, reported, hs, onChange }) => {
    const { ref, value } = useDragValue<HTMLDivElement, [number, number]>(
      (event, box) => hsAt(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2), box.width / 2),
      onChange,
      reported
    );
    const shown = value ?? hs;
    const point = shown ? pointOf(shown, 50) : null;
    return (
      <StyledWheel
        ref={ref}
        role='slider'
        tabIndex={0}
        aria-label={label}
        aria-valuetext={shown ? `${shown[0]}°, ${shown[1]} %` : undefined}
      >
        {point && shown && (
          <span
            className='marker'
            style={{ left: `${50 + point.x}%`, top: `${50 + point.y}%`, background: `rgb(${hsToRgb(shown).join(', ')})` }}
          />
        )}
      </StyledWheel>
    );
  }
);

/** One lamp of a group or a room: switched by its icon, dimmed by its bar. */
const MemberLight: React.FC<{ entityId: string; strip: string[] }> = memo(({ entityId, strip }) => {
  const t = useT();
  const entity = useEntity(entityId);
  if (!entity) return null;
  const on = entity.state === 'on';
  const attributes = entity.attributes as Record<string, unknown>;
  const color = lightColor(attributes);
  const percent = brightnessPercent(on, attributes.brightness as number | undefined);
  const dimmable = lightFeatures(attributes.supported_color_modes as string[] | undefined).brightness;
  return (
    <div className='member' data-on={on} style={{ '--member-color': color } as React.CSSProperties}>
      <button
        type='button'
        className='toggle'
        aria-pressed={on}
        aria-label={shortName(entity, entityId, strip)}
        onClick={() => void callService('light', 'toggle', undefined, { entity_id: entityId })}
      >
        <Icon entity={entity} entityId={entityId} />
      </button>
      <span className='text'>
        <span className='name'>{shortName(entity, entityId, strip)}</span>
        <span className='sub'>{on ? (dimmable ? `${percent} %` : t('on')) : formatState(getHass(), entity, t)}</span>
      </span>
      {on && dimmable && (
        <Slider
          value={percent}
          min={1}
          height={3.2}
          exclusive
          color={color}
          ariaLabel={t('brightness')}
          onChange={brightness_pct => void callService('light', 'turn_on', { brightness_pct }, { entity_id: entityId })}
        />
      )}
    </div>
  );
});

interface RoomParts {
  status: React.ReactNode;
  scenes: React.ReactNode;
  extra: React.ReactNode;
}

/** A Better Lighting room's own part: why it is lit as it is, and its scenes; nothing for another light. */
function useRoomParts(entity: HassEntity): RoomParts | null {
  const t = useT();
  const id = entity.entity_id;
  const attributes = entity.attributes as RoomAttributes & Record<string, unknown>;
  const on = entity.state === 'on';
  const options = useConfig().rooms.lighting[id];
  const selectId = useRoomSelect(id);
  const select = useEntity(selectId);
  const badges = roomBadges(attributes, on, Boolean(attributes.bl_off_at));
  const hidden = new Set(options?.hidden_scenes ?? []);
  const scenes = ((select?.attributes.options as string[] | undefined) ?? []).filter(scene => !hidden.has(scene));
  const icons = (select?.attributes.bl_option_icons as Record<string, string> | undefined) ?? {};
  const current = select?.state;
  const adaptiveOff = on && attributes.bl_adaptive === false;
  if (!isRoomLight(id, attributes)) return null;
  return {
    status:
      badges.length || attributes.bl_off_at || adaptiveOff || options?.button ? (
        <div className='status'>
          {badges.map(badge => (
            <span key={badge} className='chip'>
              <Icon className='badge' icon={BADGES[badge].icon} />
              {t(BADGES[badge].label)}
            </span>
          ))}
          {attributes.bl_off_at && (
            <span className='chip'>
              <Countdown offAt={attributes.bl_off_at} />
            </span>
          )}
          {adaptiveOff && (
            <button
              type='button'
              className='chip adaptive'
              onClick={() => void callService('better_lighting', 'set_adaptive', { entity_id: id })}
            >
              <Icon className='icon' icon='mdi:white-balance-sunny' />
              {t('bl_back_to_adaptive')}
            </button>
          )}
        </div>
      ) : null,
    scenes:
      selectId && scenes.length > 0 ? (
        <div className='section'>
          <StyledLabel>{t('bl_scenes')}</StyledLabel>
          <div className='scenes'>
            {scenes.map(scene => (
              <button
                key={scene}
                type='button'
                className='scene'
                aria-pressed={scene === current}
                onClick={() => {
                  if (scene !== current) void callService('select', 'select_option', { option: scene }, { entity_id: selectId });
                }}
              >
                <Icon className='icon' icon={icons[scene] ?? 'mdi:palette'} />
                <span className='name'>{scene}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null,
    extra: options?.button ? <ExtraButton entityId={options.button} /> : null,
  };
}

/** The lights a group or a room is made of, each once, itself left out. */
function useMembers(entity: HassEntity): string[] {
  const own = entity.entity_id;
  const listed = [entity.attributes.entity_id, entity.attributes.group_entities]
    .filter(Array.isArray)
    .flat()
    .filter((id): id is string => typeof id === 'string' && id.startsWith('light.') && id !== own);
  const key = [...new Set(listed)].join(' ');
  return useHassSelector(
    hass =>
      key
        .split(' ')
        .filter(id => id && hass.states[id])
        .join(' '),
    ''
  )
    .split(' ')
    .filter(Boolean);
}

/**
 * A light up close, as Home Assistant's own dialog has it and the wall
 * dashboard draws it: how bright it is, one tall control for brightness,
 * colour or white with a switch between them, quick colours under it --
 * and, for a Better Lighting room, why it is lit as it is and its scenes;
 * for a group or a room, each of its lamps on its own row.
 */
const LightPanel: React.FC<{ entity: HassEntity; area: string }> = ({ entity, area }) => {
  const t = useT();
  const now = useNow();
  const id = entity.entity_id;
  const attributes = entity.attributes as Record<string, unknown>;
  const features = lightFeatures(attributes.supported_color_modes as string[] | undefined);
  const [mode, setMode] = useState<Mode>(() =>
    features.brightness ? 'brightness' : features.color ? 'color' : features.temperature ? 'temperature' : 'brightness'
  );
  const members = useMembers(entity);
  const parts = useRoomParts(entity);

  const on = entity.state === 'on';
  const color = lightColor(attributes);
  const percent = brightnessPercent(on, attributes.brightness as number | undefined);
  const turnOn = (data: Record<string, unknown>) => void callService('light', 'turn_on', data, { entity_id: id });
  const min = (attributes.min_color_temp_kelvin as number | undefined) ?? 2000;
  const max = (attributes.max_color_temp_kelvin as number | undefined) ?? 6500;
  const presets = [
    ...(features.temperature ? WHITE_PRESETS.filter(kelvin => kelvin >= min && kelvin <= max) : []).map(kelvin => ({
      key: `k${kelvin}`,
      color: `rgb(${kelvinToRgb(kelvin).join(', ')})`,
      label: `${kelvin} K`,
      apply: () => turnOn({ color_temp_kelvin: kelvin }),
    })),
    ...(features.color ? COLOR_PRESETS : []).map(rgb => ({
      key: rgb.join(','),
      color: `rgb(${rgb.join(', ')})`,
      label: `rgb(${rgb.join(', ')})`,
      apply: () => turnOn({ rgb_color: rgb }),
    })),
  ];
  const shown: Mode = (mode === 'color' && !features.color) || (mode === 'temperature' && !features.temperature) ? 'brightness' : mode;
  const state = on ? (features.brightness ? `${percent} %` : t('on')) : formatState(getHass(), entity, t);
  const switches = (features.color || features.temperature) && features.brightness;

  return (
    <StyledPanel style={{ '--on-color': on ? color : theme.text.secondary } as React.CSSProperties}>
      <div className='hero'>
        <div className='state' style={on ? { color: tintText(color) } : undefined}>
          {state}
        </div>
        <div className='since'>{relativeTime(entity.last_changed, t, now)}</div>
      </div>
      {parts?.status}
      <div className='control'>
        {shown === 'color' ? (
          <ColorWheel
            label={t('light_color')}
            reported={entity.last_updated}
            hs={on ? (attributes.hs_color as [number, number] | undefined) : undefined}
            onChange={hs_color => turnOn({ hs_color })}
          />
        ) : shown === 'temperature' ? (
          <TemperatureColumn
            label={t('light_temperature')}
            reported={entity.last_updated}
            kelvin={on ? (attributes.color_temp_kelvin as number | undefined) : undefined}
            min={min}
            max={max}
            onChange={color_temp_kelvin => turnOn({ color_temp_kelvin })}
          />
        ) : (
          features.brightness && (
            <LevelColumn
              label={t('brightness')}
              reported={entity.last_updated}
              percent={percent}
              color={color}
              onChange={brightness_pct => turnOn({ brightness_pct })}
            />
          )
        )}
        <div className='modes'>
          <button
            type='button'
            className='mode power'
            aria-pressed={on}
            aria-label={t('light_power')}
            onClick={() => void callService('light', 'toggle', undefined, { entity_id: id })}
          >
            <Icon icon='mdi:power' />
          </button>
          {(features.color || features.temperature) && <span className='divider' />}
          {switches && (
            <button
              type='button'
              className='mode'
              data-selected={shown === 'brightness'}
              aria-label={t('brightness')}
              onClick={() => setMode('brightness')}
            >
              <Icon icon='mdi:brightness-6' />
            </button>
          )}
          {features.color && (
            <button
              type='button'
              className='mode'
              data-selected={shown === 'color'}
              aria-label={t('light_color')}
              onClick={() => setMode('color')}
            >
              <span className='swatch wheel' />
            </button>
          )}
          {features.temperature && (
            <button
              type='button'
              className='mode'
              data-selected={shown === 'temperature'}
              aria-label={t('light_temperature')}
              onClick={() => setMode('temperature')}
            >
              <span className='swatch white' />
            </button>
          )}
          {parts?.extra && (
            <>
              <span className='divider' />
              {parts.extra}
            </>
          )}
        </div>
      </div>
      {parts?.scenes}
      {presets.length > 0 && (
        <div className='section'>
          <StyledLabel>{t('light_presets')}</StyledLabel>
          <div className='presets'>
            {presets.map(preset => (
              <button
                key={preset.key}
                type='button'
                className='preset'
                style={{ background: preset.color }}
                aria-label={preset.label}
                onClick={preset.apply}
              />
            ))}
          </div>
        </div>
      )}
      {members.length > 0 && (
        <div className='section'>
          <StyledLabel>{t('light_members')}</StyledLabel>
          <div className='members'>
            {members.map(member => (
              <MemberLight key={member} entityId={member} strip={[area]} />
            ))}
          </div>
        </div>
      )}
    </StyledPanel>
  );
};

export default LightPanel;
