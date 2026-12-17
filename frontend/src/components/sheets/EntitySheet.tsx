import styled from 'styled-components';
import { u } from '../../theme/theme';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import Sparkline from '../base/Sparkline';
import { StyledLabel, StyledPill, StyledSegments, Switch } from '../base/ui';
import ThermostatCard from '../cards/ThermostatCard';
import MediaCard from '../cards/MediaCard';
import AlarmCard from '../cards/AlarmCard';
import CameraCard from '../cards/CameraCard';
import DoorButton from '../cards/DoorButton';
import { callService, getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import type { HassEntity } from '../../ha/types';
import { useHistory } from '../../hooks/useHistory';
import { useNow } from '../../hooks/useNow';
import { useT } from '../../lib/i18n';
import { brightnessPercent, formatNumber, formatState, relativeTime, toNumber } from '../../lib/format';
import { domainOf, isActive, isRunnable, isToggleable, namePrefixes, shortName } from '../../lib/entities';
import { openMoreInfo, setBrightness, supports, toggle } from '../../lib/actions';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { toggleIn } from '../../layout/order';
import { onColorOf } from '../tiles/Tile';
import theme from '../../theme/theme';

const StyledHero = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${u(0.3)};
  padding: ${u(0.6)} 0;

  .state {
    font-size: ${u(2.4)};
    font-weight: 500;
    letter-spacing: -0.01em;
    text-align: center;
  }

  .since {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

const StyledIcon = styled.span`
  flex: none;
  width: ${u(3.4)};
  height: ${u(3.4)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${u(1.6)};
  background: color-mix(in srgb, var(--on-color) 22%, transparent);
  color: var(--on-color);
`;

const StyledActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${u(0.6)};
  padding-top: ${u(0.4)};
`;

const StyledRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${u(1)};
  font-size: ${u(1.1)};
  font-weight: 500;
`;

const StyledGraph = styled.div`
  margin: 0 ${u(-1.6)};
`;

const COLOR_PRESETS = ['#ffb43c', '#ffe2b8', '#d6e6ff', '#ff5a5a', '#5fce7e', '#4aa8e0', '#b388ff', '#e57bd8'];

const LightControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const t = useT();
  const id = entity.entity_id;
  const modes = (entity.attributes.supported_color_modes as string[] | undefined) ?? [];
  const dimmable = modes.some(mode => mode !== 'onoff');
  const temperature = modes.includes('color_temp');
  const colour = modes.some(mode => ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'].includes(mode));
  const minK = toNumber(entity.attributes.min_color_temp_kelvin) ?? 2000;
  const maxK = toNumber(entity.attributes.max_color_temp_kelvin) ?? 6500;
  const kelvin = toNumber(entity.attributes.color_temp_kelvin) ?? Math.round((minK + maxK) / 2);
  const color = onColorOf(id, entity.attributes);
  return (
    <>
      <StyledRow>
        <span>{t('on')}</span>
        <Switch checked={entity.state === 'on'} onChange={() => void toggle(id)} label={t('on')} />
      </StyledRow>
      {dimmable && (
        <>
          <StyledLabel>{t('brightness')}</StyledLabel>
          <Slider
            value={brightnessPercent(entity)}
            height={5}
            exclusive
            color={entity.state === 'on' ? color : 'rgba(255,255,255,0.2)'}
            label={<span>{brightnessPercent(entity)}%</span>}
            onChange={value => void setBrightness(id, value)}
            ariaLabel={t('brightness')}
          />
        </>
      )}
      {temperature && (
        <>
          <StyledLabel>{t('color_temp')}</StyledLabel>
          <div style={{ '--slider-color': 'transparent' } as React.CSSProperties}>
            <div style={{ borderRadius: 999, background: 'linear-gradient(to right, #ffa24d, #fff1dc, #cfe0ff)' }}>
              <Slider
                value={kelvin}
                min={minK}
                max={maxK}
                step={50}
                height={3.4}
                exclusive
                color='rgba(0,0,0,0.18)'
                label={<span>{kelvin} K</span>}
                onChange={value => void callService('light', 'turn_on', { color_temp_kelvin: value }, { entity_id: id })}
                ariaLabel={t('color_temp')}
              />
            </div>
          </div>
        </>
      )}
      {colour && (
        <>
          <StyledLabel>{t('color')}</StyledLabel>
          <StyledSegments>
            {COLOR_PRESETS.map(preset => (
              <button
                key={preset}
                type='button'
                aria-label={preset}
                style={{ width: 'calc(var(--u) * 3.2)', padding: 0, background: preset, borderColor: 'transparent' }}
                onClick={() => {
                  const [r, g, b] = [1, 3, 5].map(i => parseInt(preset.slice(i, i + 2), 16));
                  void callService('light', 'turn_on', { rgb_color: [r, g, b] }, { entity_id: id });
                }}
              />
            ))}
          </StyledSegments>
        </>
      )}
    </>
  );
};

const CoverControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const t = useT();
  const id = entity.entity_id;
  const position = toNumber(entity.attributes.current_position);
  const call = (service: string, data?: Record<string, unknown>) => void callService('cover', service, data, { entity_id: id });
  const gate = ['garage', 'gate', 'door'].includes(entity.attributes.device_class ?? '');
  return (
    <>
      {gate ? (
        <DoorButton entityId={id} label={entity.state === 'closed' ? t('open') : t('close')} />
      ) : (
        <StyledActions style={{ justifyContent: 'center' }}>
          <StyledPill type='button' onClick={() => call('open_cover')}>
            <Icon className='icon' icon='mdi:arrow-up' />
            {t('open')}
          </StyledPill>
          <StyledPill type='button' onClick={() => call('stop_cover')}>
            <Icon className='icon' icon='mdi:stop' />
            {t('stop')}
          </StyledPill>
          <StyledPill type='button' onClick={() => call('close_cover')}>
            <Icon className='icon' icon='mdi:arrow-down' />
            {t('close')}
          </StyledPill>
        </StyledActions>
      )}
      {position !== null && supports(entity, 4) && (
        <>
          <StyledLabel>{t('position')}</StyledLabel>
          <Slider
            value={position}
            height={4.4}
            exclusive
            color={theme.colors.cover}
            label={<span>{position}%</span>}
            onChange={value => call('set_cover_position', { position: value })}
            ariaLabel={t('position')}
          />
        </>
      )}
    </>
  );
};

const FanControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const t = useT();
  const percentage = toNumber(entity.attributes.percentage);
  return (
    <>
      <StyledRow>
        <span>{t('on')}</span>
        <Switch checked={entity.state === 'on'} onChange={() => void toggle(entity.entity_id)} label={t('on')} />
      </StyledRow>
      {percentage !== null && (
        <>
          <StyledLabel>{t('speed')}</StyledLabel>
          <Slider
            value={percentage}
            height={4.4}
            exclusive
            step={toNumber(entity.attributes.percentage_step) ?? 1}
            color={theme.colors.accent}
            label={<span>{percentage}%</span>}
            onChange={value => void callService('fan', 'set_percentage', { percentage: value }, { entity_id: entity.entity_id })}
            ariaLabel={t('speed')}
          />
        </>
      )}
    </>
  );
};

const OptionControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const options = (entity.attributes.options as string[] | undefined) ?? [];
  const domain = domainOf(entity.entity_id);
  return (
    <StyledSegments>
      {options.map(option => (
        <button
          key={option}
          type='button'
          aria-pressed={entity.state === option}
          onClick={() => void callService(domain, 'select_option', { option }, { entity_id: entity.entity_id })}
        >
          {formatState(getHass(), { ...entity, state: option })}
        </button>
      ))}
    </StyledSegments>
  );
};

const NumberControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const min = toNumber(entity.attributes.min) ?? 0;
  const max = toNumber(entity.attributes.max) ?? 100;
  const step = toNumber(entity.attributes.step) ?? 1;
  const value = toNumber(entity.state) ?? min;
  return (
    <Slider
      value={value}
      min={min}
      max={max}
      step={step}
      height={4.4}
      exclusive
      color={theme.colors.accent}
      label={<span>{formatState(getHass(), entity)}</span>}
      onChange={next => void callService(domainOf(entity.entity_id), 'set_value', { value: next }, { entity_id: entity.entity_id })}
    />
  );
};

const LockControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const t = useT();
  if (entity.state === 'locked') return <DoorButton entityId={entity.entity_id} label={t('unlock')} unlockOnly />;
  return (
    <StyledPill type='button' onClick={() => void callService('lock', 'lock', undefined, { entity_id: entity.entity_id })}>
      <Icon className='icon' icon='mdi:lock' />
      {t('lock')}
    </StyledPill>
  );
};

const VacuumControls: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const call = (service: string) => void callService('vacuum', service, undefined, { entity_id: entity.entity_id });
  return (
    <StyledActions style={{ justifyContent: 'center' }}>
      <StyledPill type='button' onClick={() => call('start')}>
        <Icon className='icon' icon='mdi:play' />
      </StyledPill>
      <StyledPill type='button' onClick={() => call('pause')}>
        <Icon className='icon' icon='mdi:pause' />
      </StyledPill>
      <StyledPill type='button' onClick={() => call('return_to_base')}>
        <Icon className='icon' icon='mdi:home-import-outline' />
      </StyledPill>
    </StyledActions>
  );
};

/** What a reading did over the last day. */
const History: React.FC<{ entity: HassEntity }> = ({ entity }) => {
  const t = useT();
  const history = useHistory(entity.entity_id);
  const value = toNumber(entity.state);
  if (value === null) return null;
  const color = entity.attributes.device_class === 'humidity' ? theme.colors.humidity : theme.colors.temperature;
  return (
    <>
      <StyledLabel>{t('history_24h')}</StyledLabel>
      <StyledGraph>
        <Sparkline points={history} color={color} height={110} current={value} />
      </StyledGraph>
    </>
  );
};

/** The controls a domain gets; null for those whose card says it all. */
function controlsFor(entity: HassEntity): React.ReactNode {
  const domain = domainOf(entity.entity_id);
  switch (domain) {
    case 'light':
      return <LightControls entity={entity} />;
    case 'cover':
    case 'valve':
      return <CoverControls entity={entity} />;
    case 'fan':
      return <FanControls entity={entity} />;
    case 'select':
    case 'input_select':
      return <OptionControls entity={entity} />;
    case 'number':
    case 'input_number':
      return <NumberControls entity={entity} />;
    case 'vacuum':
      return <VacuumControls entity={entity} />;
    case 'lock':
      return <LockControls entity={entity} />;
    case 'sensor':
      return <History entity={entity} />;
    default:
      return null;
  }
}

/** A card shown instead of the hero and controls: it has them already. */
function cardFor(entityId: string): React.ReactNode {
  switch (domainOf(entityId)) {
    case 'climate':
      return <ThermostatCard entityId={entityId} />;
    case 'media_player':
      return <MediaCard entityId={entityId} />;
    case 'alarm_control_panel':
      return <AlarmCard entityId={entityId} />;
    case 'camera':
      return <CameraCard entityId={entityId} refresh={3} />;
    default:
      return null;
  }
}

/**
 * Everything about one device, a long press away: its state, the controls
 * for its kind, and pinning, hiding and Home Assistant's own details --
 * history, settings, every attribute -- for the rest.
 */
const EntitySheet: React.FC<{ entityId: string; onClose: () => void }> = ({ entityId, onClose }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const language = useLanguage();
  const now = useNow();
  const { layout, update, hidden } = useLayoutContext();
  const prefixes = useHassSelector(hass => namePrefixes(entityId, hass).join('\u0000'), '');
  const area = prefixes.split('\u0000')[0];
  const domain = domainOf(entityId);
  const color = onColorOf(entityId, entity?.attributes, entity?.state);
  const active = isActive(entity);
  const favorite = layout.home.favorites.includes(entityId);
  const quick = layout.home.quick_actions.includes(entityId);
  const glance = layout.home.glance.includes(entityId);
  const isHidden = hidden.has(entityId);
  const glanceable = domain === 'weather' || (domain === 'sensor' && toNumber(entity?.state) !== null);
  const card = cardFor(entityId);
  const value = toNumber(entity?.state);
  const stateText =
    domain === 'sensor' && value !== null
      ? `${formatNumber(value, language, getHass()?.entities[entityId]?.display_precision)} ${entity?.attributes.unit_of_measurement ?? ''}`
      : formatState(getHass(), entity, t);

  return (
    <Sheet
      open
      onClose={onClose}
      onColor={active ? color : undefined}
      leading={
        <StyledIcon style={{ '--on-color': active ? color : theme.text.secondary } as React.CSSProperties}>
          <Icon entity={entity} entityId={entityId} />
        </StyledIcon>
      }
      title={
        <>
          {shortName(entity, entityId, prefixes.split('\u0000'))}
          {area && <div style={{ fontSize: 'calc(var(--u) * 0.95)', fontWeight: 400, color: theme.text.secondary }}>{area}</div>}
        </>
      }
    >
      {card ?? (
        <StyledHero>
          <div className='state' style={active ? { color } : undefined}>
            {stateText}
          </div>
          {entity && <div className='since'>{relativeTime(entity.last_changed, t, now)}</div>}
        </StyledHero>
      )}
      {!card && entity && controlsFor(entity)}
      {!card && entity && !controlsFor(entity) && (isToggleable(entityId) || isRunnable(entityId)) && (
        <StyledPill type='button' $tint={color} onClick={() => void toggle(entityId)}>
          <Icon className='icon' icon={isRunnable(entityId) ? 'mdi:play' : 'mdi:power'} />
          {isRunnable(entityId) ? '' : active ? t('off') : t('on')}
        </StyledPill>
      )}
      <StyledActions>
        <StyledPill
          type='button'
          $tint={favorite ? theme.colors.warm : undefined}
          onClick={() => update(l => ({ ...l, home: { ...l.home, favorites: toggleIn(l.home.favorites, entityId, !favorite) } }))}
        >
          <Icon className='icon' icon={favorite ? 'mdi:star' : 'mdi:star-outline'} />
          {favorite ? t('unfavorite') : t('favorite')}
        </StyledPill>
        {(isToggleable(entityId) || isRunnable(entityId)) && (
          <StyledPill
            type='button'
            $tint={quick ? theme.colors.accent : undefined}
            onClick={() => update(l => ({ ...l, home: { ...l.home, quick_actions: toggleIn(l.home.quick_actions, entityId, !quick) } }))}
          >
            <Icon className='icon' icon='mdi:gesture-tap-button' />
            {quick ? t('quick_action_remove') : t('quick_action_add')}
          </StyledPill>
        )}
        {glanceable && (
          <StyledPill
            type='button'
            $tint={glance ? theme.colors.temperature : undefined}
            onClick={() => update(l => ({ ...l, home: { ...l.home, glance: toggleIn(l.home.glance, entityId, !glance) } }))}
          >
            <Icon className='icon' icon='mdi:chart-bell-curve-cumulative' />
            {glance ? t('glance_remove') : t('glance_add')}
          </StyledPill>
        )}
        <StyledPill
          type='button'
          onClick={() => update(l => ({ ...l, hidden_entities: toggleIn(l.hidden_entities, entityId, !isHidden) }))}
        >
          <Icon className='icon' icon={isHidden ? 'mdi:eye' : 'mdi:eye-off-outline'} />
          {isHidden ? t('unhide') : t('hide')}
        </StyledPill>
        <StyledPill
          type='button'
          onClick={() => {
            onClose();
            // After the sheet has gone: Home Assistant's dialog under ours
            // would be covered by it.
            window.setTimeout(() => openMoreInfo(entityId), 250);
          }}
        >
          <Icon className='icon' icon='mdi:dots-horizontal' />
          {t('details')}
        </StyledPill>
      </StyledActions>
    </Sheet>
  );
};

export default EntitySheet;
