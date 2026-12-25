import { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import { StyledCard, StyledIconButton, StyledLabel, StyledRow, Switch } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useNow } from '../../hooks/useNow';
import { useT } from '../../lib/i18n';
import { closeSheet, openSheet } from '../../layout/ui';
import { useConfig } from '../../layout/LayoutProvider';
import { formatState } from '../../lib/format';
import { shortName } from '../../lib/entities';
import type { Cinema } from '../../layout/types';
import {
  activePlayer,
  appIcon,
  audioSensors,
  denonDb,
  formatPlayTime,
  mediaConfig,
  mediaFeatures,
  mediaProgress,
  playerApp,
  playerOn,
  playerPicture,
  presetActive,
  presetCalls,
  volumeIcon,
  volumeInDb,
  type AudioSensor,
  type MediaConfig,
  type MediaDevice,
  type MediaPreset,
} from '../../wall/media';
import { formatNumber } from '../../wall/support';
import theme from '../../theme/theme';
import { hasIconSet, loadIconSets, useIconSetsVersion } from '../../lib/iconSets';
import { SUBS, speakerStates } from '../../wall/speakers';
import { useImageUrl } from '../../hooks/useImageUrl';
import SpeakerRoom from './SpeakerRoom';

/** The brand icon sets there are, of those app names are known in; loaded with the dashboard's resources if need be. */
function useIconSets(): string[] {
  useIconSetsVersion();
  useEffect(() => {
    if (customElements.get('ha-icon') && !hasIconSet('phu') && !hasIconSet('si')) void loadIconSets();
  }, []);
  return ['phu', 'si'].filter(prefix => Boolean(customElements.get('ha-icon')) && hasIconSet(prefix));
}

/** The player that has the most going on, of the cinema's players, kept in step with the house. */
function useActive(config: MediaConfig): string | undefined {
  return useHassSelector(hass => activePlayer(config.players, hass.states), undefined);
}

function useVolumeText(config: MediaConfig): { level: number | null; text: string; muted: boolean } {
  const language = useLanguage();
  const entity = useEntity(config.volume);
  const platform = useHassSelector(hass => hass.entities[config.volume]?.platform, undefined);
  const raw = Number(entity?.attributes.volume_level);
  const level = entity?.attributes.volume_level === undefined || !Number.isFinite(raw) ? null : raw;
  const db = volumeInDb(config.volumeUnit, platform);
  const text = level === null ? '' : db ? `${formatNumber(denonDb(level), language, 1)} dB` : `${Math.round(level * 100)} %`;
  return { level, text, muted: entity?.attributes.is_volume_muted === true };
}

const StyledCinemaCard = styled.button`
  ${card}
  ${pressable}
  width: 100%;
  display: grid;
  grid-template-columns: ${u(5.2)} minmax(0, 1fr) auto;
  align-items: center;
  gap: ${u(1)};
  padding: ${u(0.9)};
  text-align: left;

  .art {
    width: ${u(5.2)};
    height: ${u(5.2)};
    border-radius: ${u(1)};
    background: ${({ theme }) => theme.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2.2)};
    color: ${({ theme }) => theme.colors.media};
  }

  .name {
    font-size: ${u(0.9)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .title {
    font-weight: 600;
    font-size: ${u(1.1)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .volume {
    font-size: ${u(0.95)};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.media};
    white-space: nowrap;
  }
`;

/** The home cinema on the media page: what plays, how loud. Tapped, all of it. */
export const CinemaCard: React.FC<{ cinema: Cinema; index: number }> = ({ cinema, index }) => {
  const iconSets = useIconSets();
  const t = useT();
  const config = mediaConfig(cinema.entity, cinema.options);
  const activeId = useActive(config);
  const active = useEntity(activeId);
  const main = useEntity(config.main);
  const volume = useVolumeText(config);
  const on = playerOn(main) || playerOn(active);
  const picture = active && !config.noArt.includes(activeId!) ? playerPicture(active.attributes) : undefined;
  const hass = getHass();
  const art = picture && picture.startsWith('/') && hass?.hassUrl ? hass.hassUrl(picture) : picture;
  const app = playerApp(active);
  return (
    <StyledCinemaCard type='button' onClick={() => openSheet({ kind: 'cinema', index })}>
      <span className='art' style={art ? { backgroundImage: `url("${art}")` } : undefined}>
        {!art && <Icon icon={appIcon(app, iconSets) ?? 'mdi:theater'} />}
      </span>
      <span style={{ minWidth: 0 }}>
        <div className='name'>{cinema.name || shortName(main, config.main)}</div>
        <div className='title'>
          {on ? (active?.attributes.media_title as string | undefined) || app || formatState(hass, main) : t('off')}
        </div>
      </span>
      {on && volume.text && <span className='volume'>{volume.text}</span>}
    </StyledCinemaCard>
  );
};

const StyledNow = styled.div`
  display: grid;
  grid-template-columns: ${u(7)} minmax(0, 1fr);
  gap: ${u(1)};
  align-items: center;

  .art {
    width: ${u(7)};
    height: ${u(7)};
    border-radius: ${u(1.2)};
    background: ${({ theme }) => theme.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(3)};
    color: ${({ theme }) => theme.colors.media};
  }

  .title {
    font-size: ${u(1.25)};
    font-weight: 600;
  }

  .sub {
    color: ${({ theme }) => theme.text.secondary};
  }

  .transport {
    grid-column: 1 / -1;
    display: flex;
    justify-content: center;
    gap: ${u(1.4)};
  }

  .progress {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: ${u(0.6)};
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.text.secondary};
    font-variant-numeric: tabular-nums;
  }

  .bar {
    height: ${u(0.35)};
    border-radius: ${u(0.2)};
    background: rgba(var(--bmd-ink), 0.1);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: ${({ theme }) => theme.colors.media};
  }
`;

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(7.4)}, 1fr));
  gap: ${u(0.6)};
`;

const StyledChoice = styled.button`
  ${card}
  ${pressable}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${u(0.4)};
  min-height: ${u(6.4)};
  padding: ${u(0.6)};
  font-size: ${u(0.92)};
  font-weight: 600;
  text-align: center;

  .glyph {
    font-size: ${u(2)};
    color: ${({ theme }) => theme.text.secondary};
  }

  &[aria-pressed='true'] {
    border-color: ${({ theme }) => theme.colors.media};
    background: color-mix(in srgb, ${({ theme }) => theme.colors.media} 22%, transparent);
  }

  &[aria-pressed='true'] .glyph {
    color: var(--bmd-strong);
  }
`;

const StyledList = styled(StyledCard)`
  padding: 0 ${u(1.2)};
`;

const StyledPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${u(0.5)};
  padding: 0 0 ${u(0.8)};

  button {
    padding: ${u(0.5)} ${u(0.9)};
    border-radius: ${u(1.4)};
    font-size: ${u(0.92)};
    font-weight: 600;
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  button[aria-pressed='true'] {
    color: var(--bmd-strong);
    background: color-mix(in srgb, ${({ theme }) => theme.colors.media} 40%, transparent);
  }
`;

const playerCall = (entityId: string, service: string, data?: Record<string, unknown>) =>
  void callService('media_player', service, data, { entity_id: entityId });

const NowPlaying: React.FC<{ config: MediaConfig }> = ({ config }) => {
  const iconSets = useIconSets();
  const t = useT();
  const activeId = useActive(config);
  const active = useEntity(activeId);
  const now = useNow(1000);
  if (!activeId || !active || !playerOn(active)) return null;
  const features = mediaFeatures(active.attributes.supported_features);
  const picture = !config.noArt.includes(activeId) ? playerPicture(active.attributes) : undefined;
  const hass = getHass();
  const art = picture && picture.startsWith('/') && hass?.hassUrl ? hass.hassUrl(picture) : picture;
  const app = playerApp(active);
  const progress = mediaProgress(active, now);
  return (
    <StyledNow>
      <span className='art' style={art ? { backgroundImage: `url("${art}")` } : undefined}>
        {!art && <Icon icon={appIcon(app, iconSets) ?? 'mdi:play-circle'} />}
      </span>
      <span style={{ minWidth: 0 }}>
        <div className='title'>{(active.attributes.media_title as string | undefined) || app || formatState(hass, active)}</div>
        <div className='sub'>{[active.attributes.media_artist, app].filter(Boolean).join(' · ')}</div>
      </span>
      {progress && (
        <div className='progress'>
          <span>{formatPlayTime(progress.position)}</span>
          <span className='bar'>
            <span style={{ width: `${(progress.position / progress.duration) * 100}%` }} />
          </span>
          <span>{formatPlayTime(progress.duration)}</span>
        </div>
      )}
      {(features.pause || features.play || features.next || features.previous) && (
        <div className='transport'>
          {features.previous && (
            <StyledIconButton
              type='button'
              $size={4}
              aria-label={t('previous')}
              onClick={() => playerCall(activeId, 'media_previous_track')}
            >
              <Icon icon='mdi:skip-previous' />
            </StyledIconButton>
          )}
          <StyledIconButton
            type='button'
            $size={5}
            $tint={theme.colors.media}
            aria-label={t('play_pause')}
            onClick={() => playerCall(activeId, 'media_play_pause')}
          >
            <Icon icon={active.state === 'playing' ? 'mdi:pause' : 'mdi:play'} />
          </StyledIconButton>
          {features.next && (
            <StyledIconButton type='button' $size={4} aria-label={t('next')} onClick={() => playerCall(activeId, 'media_next_track')}>
              <Icon icon='mdi:skip-next' />
            </StyledIconButton>
          )}
        </div>
      )}
    </StyledNow>
  );
};

const Preset: React.FC<{ preset: MediaPreset }> = ({ preset }) => {
  const iconSets = useIconSets();
  const player = useEntity(preset.entity);
  const active = presetActive(preset, player);
  const icon = preset.icon || appIcon(preset.name || preset.value, iconSets) || 'mdi:play-box-outline';
  const press = async () => {
    for (const call of presetCalls(preset, player)) {
      const target = call.domain === 'media_player' ? { entity_id: preset.entity } : undefined;
      await callService(
        call.domain,
        call.service,
        call.data ?? (call.domain === 'media_player' ? undefined : { entity_id: preset.entity }),
        target
      );
    }
  };
  return (
    <StyledChoice type='button' aria-pressed={active} onClick={() => void press()}>
      <Icon className='glyph' icon={icon} />
      {preset.name || preset.value}
    </StyledChoice>
  );
};

const DeviceRow: React.FC<{ device: MediaDevice }> = ({ device }) => {
  const entity = useEntity(device.entity);
  const [choosing, setChoosing] = useState(false);
  if (!entity) return null;
  const on = playerOn(entity);
  const sources = (entity.attributes.source_list as string[] | undefined) ?? [];
  const name = device.name || shortName(entity, device.entity);
  return (
    <>
      <StyledRow>
        <span className='icon' style={on ? { color: theme.colors.media } : undefined}>
          {device.icon ? <Icon icon={device.icon} /> : <Icon entity={entity} entityId={device.entity} />}
        </span>
        <span
          className='text'
          role={device.sources && on ? 'button' : undefined}
          onClick={() => device.sources && on && setChoosing(value => !value)}
        >
          <span className='name'>{name}</span>
          <span className='sub'>
            {on && device.sources && entity.attributes.source ? `${entity.attributes.source} ▾` : formatState(getHass(), entity)}
          </span>
        </span>
        <span className='end'>
          <Switch checked={on} onChange={value => playerCall(device.entity, value ? 'turn_on' : 'turn_off')} label={name} />
        </span>
      </StyledRow>
      {choosing && sources.length > 0 && (
        <StyledPills>
          {sources.map(source => (
            <button
              key={source}
              type='button'
              aria-pressed={entity.attributes.source === source}
              onClick={() => {
                playerCall(device.entity, 'select_source', { source });
                setChoosing(false);
              }}
            >
              {source}
            </button>
          ))}
        </StyledPills>
      )}
    </>
  );
};

const SwitchRow: React.FC<{ entityId: string; name?: string; icon?: string }> = ({ entityId, name, icon }) => {
  const entity = useEntity(entityId);
  if (!entity) return null;
  const on = entity.state === 'on';
  const label = name || shortName(entity, entityId);
  return (
    <StyledRow>
      <span className='icon' style={on ? { color: theme.colors.media } : undefined}>
        {icon ? <Icon icon={icon} /> : <Icon entity={entity} entityId={entityId} />}
      </span>
      <span className='text'>
        <span className='name'>{label}</span>
      </span>
      <span className='end'>
        <Switch
          checked={on}
          onChange={value => void callService('homeassistant', value ? 'turn_on' : 'turn_off', undefined, { entity_id: entityId })}
          label={label}
        />
      </span>
    </StyledRow>
  );
};

/** One of the receiver's selects -- sound mode, the display's dimmer -- its options a tap away. */
const SelectRow: React.FC<{ entityId: string; name: string; icon: string; shownWhile: string }> = ({
  entityId,
  name,
  icon,
  shownWhile,
}) => {
  const entity = useEntity(entityId);
  const gate = useEntity(shownWhile || undefined);
  const [open, setOpen] = useState(false);
  if (!entity || (shownWhile && !playerOn(gate))) return null;
  const options = (entity.attributes.options as string[] | undefined) ?? [];
  const label = name || shortName(entity, entityId);
  return (
    <>
      <StyledRow role='button' onClick={() => setOpen(value => !value)} style={{ cursor: 'pointer' }}>
        <span className='icon'>{icon ? <Icon icon={icon} /> : <Icon entity={entity} entityId={entityId} />}</span>
        <span className='text'>
          <span className='name'>{label}</span>
          <span className='sub'>{formatState(getHass(), entity)}</span>
        </span>
        <span className='end'>
          <Icon icon={open ? 'mdi:chevron-up' : 'mdi:chevron-down'} />
        </span>
      </StyledRow>
      {open && (
        <StyledPills>
          {options.map(option => (
            <button
              key={option}
              type='button'
              aria-pressed={entity.state === option}
              onClick={() => void callService('select', 'select_option', { option }, { entity_id: entityId })}
            >
              {getHass()?.formatEntityState?.(entity, option) ?? option}
            </button>
          ))}
        </StyledPills>
      )}
    </>
  );
};

const Reading: React.FC<{ entityId: string; label: string }> = ({ entityId, label }) => {
  const entity = useEntity(entityId || undefined);
  if (!entity || ['unknown', 'unavailable', ''].includes(entity.state)) return null;
  return (
    <StyledRow>
      <span className='text'>
        <span className='sub'>{label}</span>
      </span>
      <span className='end'>{formatState(getHass(), entity)}</span>
    </StyledRow>
  );
};

/**
 * The home cinema, as the wall dashboard's media popup has it, in a phone's
 * column: what plays, the volume as the receiver counts it, the apps and
 * inputs to start, the devices with their power, the subwoofers, and the
 * receiver's sound settings.
 */
/** A reading worth taking: not "unknown" in any case, nor a blank. */
const reading = (state: string | undefined) => {
  const text = state?.trim();
  return text && !['unknown', 'unavailable', 'none'].includes(text.toLowerCase()) ? text : undefined;
};

/**
 * The speakers in the room as the wall dashboard draws them, each lit
 * while the receiver plays through it: what it renders (its sound mode)
 * and what the source brings, the subwoofers whose outlets are off dark.
 */
const CinemaRoom: React.FC<{ config: MediaConfig }> = ({ config }) => {
  const sensorsText = useHassSelector(
    hass => JSON.stringify(audioSensors(config.volume, hass.entities as Parameters<typeof audioSensors>[1], hass.devices)),
    '{}'
  );
  const sensors = useMemo(() => JSON.parse(sensorsText) as Partial<Record<AudioSensor, string>>, [sensorsText]);
  const receiver = useEntity(config.volume || undefined);
  const modeOverride = useEntity(config.modeEntity || undefined);
  const modeInfo = useEntity(sensors.modeInfo);
  const soundMode = useEntity(sensors.soundMode);
  const format = useEntity(config.formatEntity || sensors.format);
  const subOutput = useEntity(config.subOutput || sensors.subOutput);
  const tv = useEntity(config.tvEntity || undefined);
  const activeId = useActive(config);
  const active = useEntity(activeId);
  // The subwoofers whose outlets are off, as one text so the room redraws when that changes.
  const unpowered = useHassSelector(
    hass =>
      config.switches
        .filter(item => hass.states[item.entity]?.state === 'off')
        .flatMap(item => item.subs)
        .join(' '),
    ''
  );
  const picture = useImageUrl(config.screen === 'image' ? config.screenImage : '', '');
  if (!config.layout) return null;
  const attributes = (receiver?.attributes ?? {}) as Record<string, unknown>;
  const sound = {
    on: playerOn(receiver),
    mode:
      reading(modeOverride?.state) ??
      reading(modeInfo?.state) ??
      (attributes.sound_mode_raw as string | undefined) ??
      (attributes.sound_mode as string | undefined) ??
      reading(soundMode?.state),
    format: reading(format?.state),
  };
  // The receiver's own sub output switched off silences every sub, whatever powers them.
  const off = [...unpowered.split(' ').filter(Boolean), ...(subOutput?.state === 'off' ? SUBS : [])];
  const tvOn = config.tvEntity ? playerOn(tv) : sound.on;
  const art =
    config.screen === 'art' && tvOn && activeId && !config.noArt.includes(activeId) ? playerPicture(active?.attributes ?? {}) : undefined;
  const hass = getHass();
  const artUrl = art && art.startsWith('/') && hass?.hassUrl ? hass.hassUrl(art) : art;
  const screen = !tvOn ? undefined : config.screen === 'art' ? artUrl : config.screen === 'image' ? picture : undefined;
  return (
    <StyledRoomWrap>
      <SpeakerRoom
        layout={config.layout}
        mounts={config.mounts}
        sofa={config.sofa}
        states={speakerStates(config.layout, sound, off)}
        on={tvOn}
        listener={config.listener ? (config.sleeps && !sound.on && !tvOn ? 'asleep' : 'awake') : null}
        screenScale={config.screenScale}
        screenFit={config.screenFit}
        movable={config.roomMovable}
        walls={config.walls}
        screen={screen || undefined}
      />
    </StyledRoomWrap>
  );
};

/** The room as wide as the sheet, as tall as the drawing then is. */
const StyledRoomWrap = styled.div`
  > figure svg {
    height: auto;
  }
`;

export const CinemaSheet: React.FC<{ index: number }> = ({ index }) => {
  const t = useT();
  const cinema = useConfig().media.cinemas[index];
  const config = cinema ? mediaConfig(cinema.entity, cinema.options) : null;
  const main = useEntity(config?.main);
  const power = useEntity(config?.power);
  const volume = useVolumeText(config ?? mediaConfig('', {}));
  // The sound settings shown now: each only while its device is on -- with none, no heading over an empty card.
  const shownMore = useHassSelector(
    hass =>
      (config?.more ?? [])
        .filter(item => hass.states[item.entity] && (!item.shownWhile || playerOn(hass.states[item.shownWhile])))
        .map(item => item.id)
        .join(' '),
    ''
  );
  if (!cinema || !config) return null;
  const more = config.more.filter(item => shownMore.split(' ').includes(item.id));
  const on = playerOn(power) || playerOn(main);
  const volumeEntity = getHass()?.states[config.volume];
  const volumeFeatures = mediaFeatures(volumeEntity?.attributes.supported_features);
  return (
    <Sheet
      open
      onClose={closeSheet}
      title={cinema.name || shortName(main, config.main)}
      leading={<Icon icon='mdi:theater' />}
      onColor={on ? theme.colors.media : undefined}
      trailing={
        <StyledIconButton
          type='button'
          $size={3.6}
          $tint={on ? theme.colors.media : undefined}
          aria-label={t('power')}
          onClick={() => playerCall(config.power, on ? 'turn_off' : 'turn_on')}
        >
          <Icon icon='mdi:power' />
        </StyledIconButton>
      }
    >
      <NowPlaying config={config} />

      {on && volume.level !== null && volumeFeatures.volumeSet && (
        <>
          <StyledLabel>
            {t('volume')} · {volume.text}
          </StyledLabel>
          <Slider
            value={Math.round(volume.level * 100)}
            color={theme.colors.media}
            exclusive
            ariaLabel={t('volume')}
            label={
              <span
                role='button'
                onClick={event => {
                  event.stopPropagation();
                  playerCall(config.volume, 'volume_mute', { is_volume_muted: !volume.muted });
                }}
              >
                <Icon icon={volumeIcon(volume.level, volume.muted)} />
              </span>
            }
            onChange={value => playerCall(config.volume, 'volume_set', { volume_level: value / 100 })}
          />
        </>
      )}

      {config.presets.length > 0 && (
        <>
          <StyledLabel>{t('cinema_presets')}</StyledLabel>
          <StyledGrid>
            {config.presets.map(preset => (
              <Preset key={preset.id} preset={preset} />
            ))}
          </StyledGrid>
        </>
      )}

      {config.layout && (
        <>
          <StyledLabel>{t('media_speakers')}</StyledLabel>
          <CinemaRoom config={config} />
        </>
      )}

      {(config.formatEntity || config.modeEntity) && on && (
        <StyledList>
          <Reading entityId={config.formatEntity} label={t('cinema_format')} />
          <Reading entityId={config.modeEntity} label={t('cinema_mode')} />
        </StyledList>
      )}

      {config.devices.length > 0 && (
        <>
          <StyledLabel>{t('cinema_devices')}</StyledLabel>
          <StyledList>
            {config.devices.map(device => (
              <DeviceRow key={device.id} device={device} />
            ))}
          </StyledList>
        </>
      )}

      {(config.switches.length > 0 || config.night || config.extra.entity) && (
        <>
          <StyledLabel>{config.switchesTitle || t('switches')}</StyledLabel>
          <StyledList>
            {config.switches.map(item => (
              <SwitchRow key={item.id} entityId={item.entity} name={item.name} icon={item.icon} />
            ))}
            {config.night && <SwitchRow entityId={config.night} name={config.nightText} icon='mdi:weather-night' />}
            {config.extra.entity && <SwitchRow entityId={config.extra.entity} name={config.extra.name} icon={config.extra.icon} />}
          </StyledList>
        </>
      )}

      {more.length > 0 && (
        <>
          <StyledLabel>{t('cinema_sound')}</StyledLabel>
          <StyledList>
            {more.map(item => (
              <SelectRow key={item.id} entityId={item.entity} name={item.name} icon={item.icon} shownWhile={item.shownWhile} />
            ))}
          </StyledList>
        </>
      )}
    </Sheet>
  );
};
