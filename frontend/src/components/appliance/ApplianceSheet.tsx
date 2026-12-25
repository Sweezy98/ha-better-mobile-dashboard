import { useEffect, useState } from 'react';
import PlugDetails from './PlugDetails';
import styled, { useTheme } from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import { StyledFacts } from '../weather/WeatherFacts.styled';
import { callService, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useAppliance, type ApplianceView } from '../../hooks/useAppliance';
import { useT, type T } from '../../lib/i18n';
import { closeSheet } from '../../layout/ui';
import { formatDuration, percent, programName, settingValue } from '../../wall/appliance';
import { withoutDevice } from '../../wall/intercom';
import { formatTime } from '../../wall/compat';
import { APPLIANCE_ICONS, applianceColor, useApplianceState } from './applianceView';
import ApplianceArt from './ApplianceArt';
import { kindFromId } from '../tiles/ApplianceTile';

/*
 * A dishwasher, washer or dryer up close, as the wall dashboard's popup has
 * it: the run beside the appliance drawn as itself, its buttons and the
 * options for the next run as bubbles, and what it needs as facts.
 */

const StyledBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1.1)};

  .top {
    display: grid;
    grid-template-columns: ${u(9.5)} minmax(0, 1fr);
    gap: ${u(1.2)};
    align-items: center;
  }

  .picture {
    position: relative;
    height: ${u(10.5)};
  }

  .picture > svg {
    position: absolute;
    inset: 0;
  }

  .run {
    display: flex;
    flex-direction: column;
    gap: ${u(0.45)};
    min-width: 0;
  }

  .program {
    font-size: ${u(1.45)};
    font-weight: 700;
  }

  .phase {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .bar {
    height: ${u(0.6)};
    border-radius: ${u(0.3)};
    background: ${({ theme }) => theme.surface.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--appliance-color);
    transition: width 1s ease;
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
  }

  h3 {
    font-size: ${u(1.05)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${u(0.6)};
  }

  /* The options for the next run: chips that light while on. */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: ${u(0.5)};
  }

  .warning {
    display: flex;
    align-items: center;
    gap: ${u(0.6)};
    padding: ${u(0.6)} ${u(0.8)};
    border-radius: ${u(1)};
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.colors.warm};
    background: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 12%, transparent);
  }
`;

/** The wall dashboard's bubble: a round icon, a name and a state, lit while on. */
const StyledBubble = styled.button`
  ${card}
  ${pressable}
  display: flex;
  align-items: center;
  gap: ${u(0.7)};
  min-width: 0;
  min-height: ${u(4.6)};
  padding: ${u(0.6)} ${u(0.8)};
  text-align: left;

  .glyph {
    flex: none;
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    color: var(--glyph, ${({ theme }) => theme.text.secondary});
    background: ${({ theme }) => theme.surface.icon};
  }

  &[data-lit='true'] .glyph {
    background: color-mix(in srgb, var(--glyph) 20%, transparent);
  }

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .name {
    font-size: ${u(0.98)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${u(0.88)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const Bubble: React.FC<{
  name: string;
  state?: string;
  icon: string;
  color?: string;
  lit?: boolean;
  trailing?: React.ReactNode;
  onClick?: () => void;
}> = ({ name, state, icon, color, lit, trailing, onClick }) => (
  <StyledBubble
    type='button'
    data-lit={lit}
    disabled={!onClick}
    style={color ? ({ '--glyph': color } as React.CSSProperties) : undefined}
    onClick={onClick}
  >
    <span className='glyph'>
      <Icon icon={icon} />
    </span>
    <span className='text'>
      <span className='name'>{name}</span>
      {state && <span className='state'>{state}</span>}
    </span>
    {trailing}
  </StyledBubble>
);

const StyledChoices = styled.div`
  display: flex;
  flex-direction: column;

  button {
    display: flex;
    align-items: center;
    gap: ${u(0.8)};
    min-height: ${u(4.4)};
    font-size: ${u(1.05)};
    text-align: left;
  }

  button + button {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  .name {
    flex: 1;
  }

  button[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }
`;

/** An entity's name without its device's: "Prewash" rather than "Bosch Washer Prewash". */
function ownName(friendly: string | undefined, device: string): string {
  if (!friendly) return '';
  if (!device) return friendly;
  const rest = friendly.toLowerCase().startsWith(`${device.toLowerCase()} `) ? friendly.slice(device.length + 1).trim() : '';
  return rest || withoutDevice(friendly, `${device} x`);
}

/** One of its buttons -- start, pause, resume, stop -- pressed; stop on a second tap. */
const PressBubble: React.FC<{ entityId: string; label: Parameters<T>[0]; icon: string; confirm?: boolean; color?: string }> = ({
  entityId,
  label,
  icon,
  confirm = false,
  color,
}) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => setArmed(false), 3000);
    return () => window.clearTimeout(timer);
  }, [armed]);
  if (!entity || entity.state === 'unavailable') return null;
  return (
    <Bubble
      name={t(label)}
      state={armed ? t('tap_again') : undefined}
      icon={icon}
      color={armed ? theme.colors.warm : color}
      lit={armed}
      onClick={() => {
        if (confirm && !armed) return setArmed(true);
        setArmed(false);
        void callService('button', 'press', undefined, { entity_id: entityId });
      }}
    />
  );
};

/** An option for the next run, or the power: toggled, lit while on. */
const SwitchBubble: React.FC<{ entityId: string; device: string; label?: string; icon?: string }> = ({ entityId, device, label, icon }) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  if (!entity || entity.state === 'unavailable') return null;
  const on = entity.state === 'on';
  return (
    <Bubble
      name={label ?? ownName(entity.attributes.friendly_name as string | undefined, device)}
      state={on ? t('on') : t('off')}
      icon={icon ?? ((entity.attributes.icon as string | undefined) || 'mdi:tune-variant')}
      color={on ? theme.colors.accent : undefined}
      lit={on}
      onClick={() => void callService('switch', 'toggle', undefined, { entity_id: entityId })}
    />
  );
};

/** An option for the next run, as a chip: its own name, lit while on, toggled on a tap. */
const StyledChip = styled.button`
  ${pressable}
  display: inline-flex;
  align-items: center;
  gap: ${u(0.4)};
  min-height: ${u(3.2)};
  max-width: 100%;
  padding: 0 ${u(1)} 0 ${u(0.75)};
  border-radius: ${u(1.6)};
  font-size: ${u(0.98)};
  font-weight: 600;
  color: ${({ theme }) => theme.text.secondary};
  background: rgba(var(--bmd-ink), 0.05);
  border: 1px solid rgba(var(--bmd-ink), 0.08);
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .mark {
    flex: none;
    font-size: ${u(1.15)};
  }

  &[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.accent};
    background: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 16%, transparent);
    border-color: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 35%, transparent);
  }

  &:disabled {
    opacity: 0.45;
  }
`;

const OptionChip: React.FC<{ entityId: string; device: string; locked: boolean }> = ({ entityId, device, locked }) => {
  const entity = useEntity(entityId);
  if (!entity || entity.state === 'unavailable') return null;
  const on = entity.state === 'on';
  return (
    <StyledChip
      type='button'
      aria-pressed={on}
      disabled={locked}
      onClick={() => void callService('switch', 'toggle', undefined, { entity_id: entityId })}
    >
      <Icon className='mark' icon={on ? 'mdi:check-circle' : 'mdi:plus-circle-outline'} />
      <span>{ownName(entity.attributes.friendly_name as string | undefined, device)}</span>
    </StyledChip>
  );
};

/** The program for the next run: its name, and on a tap the appliance's list of them. */
const ProgramBubble: React.FC<{ entityId: string; disabled: boolean }> = ({ entityId, disabled }) => {
  const t = useT();
  const language = useLanguage();
  const entity = useEntity(entityId);
  const [open, setOpen] = useState(false);
  if (!entity || entity.state === 'unavailable') return null;
  const options = Array.isArray(entity.attributes.options) ? (entity.attributes.options as string[]) : [];
  const name = (key: string) => programName(key, language) ?? key;
  return (
    <>
      <Bubble
        name={t('appliance_program')}
        state={name(entity.state)}
        icon='mdi:format-list-bulleted'
        trailing={disabled ? undefined : <Icon icon='mdi:chevron-down' />}
        onClick={disabled ? undefined : () => setOpen(true)}
      />
      {open && (
        <Sheet open onClose={() => setOpen(false)} title={t('appliance_program')} leading={<Icon icon='mdi:format-list-bulleted' />}>
          <StyledChoices>
            {options.map(option => (
              <button
                key={option}
                type='button'
                aria-pressed={entity.state === option}
                onClick={() => {
                  void callService('select', 'select_option', { option }, { entity_id: entityId });
                  setOpen(false);
                }}
              >
                <span className='name'>{name(option)}</span>
                {entity.state === option && <Icon icon='mdi:check' />}
              </button>
            ))}
          </StyledChoices>
        </Sheet>
      )}
    </>
  );
};

/** A reading of the appliance's, worded by `word`; undefined while it has none. */
function useFact(entityId: string | undefined, word?: (state: string) => string | undefined): string | undefined {
  const entity = useEntity(entityId);
  const state = entity?.state;
  if (!state || ['unknown', 'unavailable'].includes(state)) return undefined;
  return word ? word(state) : state;
}

const LEVELS: Record<string, Parameters<T>[0]> = {
  full: 'appliance_level_full',
  filled: 'appliance_level_full',
  nearly_empty: 'appliance_level_low',
  poor: 'appliance_level_low',
  empty: 'appliance_level_empty',
};

const Facts: React.FC<{ view: ApplianceView }> = ({ view }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const e = view.entities!;
  const level = (state: string) => (LEVELS[state] ? t(LEVELS[state]) : state);
  const pct = (state: string) => (percent(state) === null ? undefined : `${Math.round(percent(state)!)} %`);
  const setting = (state: string) => settingValue(state, language);
  const salt = useFact(e.salt, level);
  const rinseAid = useFact(e.rinseAid, level);
  const idos1 = useFact(e.idos1, level);
  const idos2 = useFact(e.idos2, level);
  const spin = useFact(e.spin, setting);
  const temperature = useFact(e.temperature, setting);
  const target = useFact(e.dryingTarget, setting);
  const energy = useFact(e.energy, pct);
  const water = useFact(e.water, pct);
  const starts = useFact(e.starts);
  const load = useFact(e.load);
  const facts: { icon: string; label: string; value: string | undefined; warn?: boolean }[] = [
    { icon: 'mdi:shaker-outline', label: t('appliance_salt'), value: salt, warn: view.low.includes('salt') },
    { icon: 'mdi:water-outline', label: t('appliance_rinse_aid'), value: rinseAid, warn: view.low.includes('rinse_aid') },
    { icon: 'mdi:cup-water', label: 'i-DOS 1', value: idos1, warn: view.low.includes('idos1') },
    { icon: 'mdi:cup-water', label: 'i-DOS 2', value: idos2, warn: view.low.includes('idos2') },
    { icon: 'mdi:thermometer', label: t('appliance_temperature'), value: temperature },
    { icon: 'mdi:rotate-right', label: t('appliance_spin'), value: spin },
    { icon: 'mdi:tshirt-crew-outline', label: t('appliance_drying_target'), value: target },
    { icon: 'mdi:weight-kilogram', label: t('appliance_load'), value: load && `${load} kg` },
    { icon: 'mdi:lightning-bolt', label: t('appliance_energy'), value: energy },
    { icon: 'mdi:water', label: t('appliance_water'), value: water },
    { icon: 'mdi:counter', label: t('appliance_starts'), value: starts },
  ];
  const shown = facts.filter(fact => fact.value);
  if (!shown.length) return null;
  return (
    <StyledFacts>
      {shown.map(fact => (
        <div key={fact.label} style={fact.warn ? { color: theme.colors.warm } : undefined}>
          <Icon className='icon' icon={fact.warn ? 'mdi:alert-circle-outline' : fact.icon} />
          <span className='label'>{fact.label}</span>
          <span className='value'>{fact.value}</span>
        </div>
      ))}
    </StyledFacts>
  );
};

/** A warning sensor that is on, by its own name. */
const Warning: React.FC<{ entityId: string; device: string }> = ({ entityId, device }) => {
  const entity = useEntity(entityId);
  return (
    <div className='warning'>
      <Icon icon='mdi:alert-outline' />
      <span>{ownName(entity?.attributes.friendly_name as string | undefined, device) || entityId}</span>
    </div>
  );
};

const ApplianceSheet: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const view = useAppliance(entityId, kindFromId(entityId));
  const state = useApplianceState(view);
  const e = view.entities;
  const remoteStart = useEntity(e?.remoteStart);
  const offered = useHassSelector(
    hass => (e?.options ?? []).filter(id => hass.states[id] && hass.states[id].state !== 'unavailable').join(' '),
    ''
  );
  const options = offered.split(' ').filter(Boolean);
  const name = useHassSelector(hass => {
    const device = hass.entities[entityId]?.device_id;
    const entry = device ? hass.devices[device] : undefined;
    return entry?.name_by_user || entry?.name || entityId;
  }, entityId);
  // The device's name, stripped from every entity's: "Prewash", not "Washer Prewash".
  const prefix = name === entityId ? '' : name;
  const color = applianceColor(view.status, theme);
  const startable = (view.status === 'ready' || view.status === 'off') && remoteStart?.state !== 'off';
  // The buttons it has for how it is now: no heading over none.
  const controls = [
    e?.power,
    e?.program,
    startable ? e?.start : undefined,
    view.status === 'running' ? e?.pause : undefined,
    view.status === 'paused' ? e?.resume : undefined,
    view.busy || view.status === 'delayed' ? e?.abort : undefined,
  ].filter((id): id is string => !!id);
  const anyControl = useHassSelector(hass => controls.some(id => hass.states[id] && hass.states[id].state !== 'unavailable'), false);
  return (
    <Sheet
      open
      onClose={closeSheet}
      title={name}
      leading={<Icon icon={APPLIANCE_ICONS[view.kind]} />}
      onColor={view.busy ? color : undefined}
    >
      <StyledBody style={{ '--appliance-color': color } as React.CSSProperties}>
        <div className='top'>
          <div className='picture'>
            <ApplianceArt
              kind={view.kind}
              status={view.online ? view.status : 'off'}
              doorOpen={view.doorOpen}
              progress={view.busy ? view.progress : null}
              readout={view.remaining !== null ? formatDuration(view.remaining) : view.status === 'finished' ? 'End' : ''}
              color={color}
              label={`${name}: ${state}`}
            />
          </div>
          <div className='run'>
            <span className='program'>{view.program && (view.busy || view.status === 'finished') ? view.program : state}</span>
            {view.program && (view.busy || view.status === 'finished') && <span className='phase'>{state}</span>}
            {view.phase && <span className='phase'>{view.phase}</span>}
            {view.busy && view.at && <span className='phase'>{t('appliance_done_at', { time: formatTime(view.at, language) })}</span>}
            {view.status === 'delayed' && view.at && (
              <span className='phase'>{t('appliance_starts_at', { time: formatTime(view.at, language) })}</span>
            )}
            {view.progress !== null && view.busy && (
              <div className='bar' role='progressbar' aria-valuenow={view.progress} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${view.progress}%` }} />
              </div>
            )}
          </div>
        </div>
        {view.warnings.map(id => (
          <Warning key={id} entityId={id} device={prefix} />
        ))}
        {e && anyControl && (
          <section>
            <h3>{t('appliance_controls')}</h3>
            <div className='buttons'>
              {e.power && <SwitchBubble entityId={e.power} device={prefix} label={t('appliance_power')} icon='mdi:power' />}
              {e.program && <ProgramBubble entityId={e.program} disabled={view.busy} />}
              {e.start && startable && (
                <PressBubble entityId={e.start} label='appliance_start' icon='mdi:play' color={theme.colors.success} />
              )}
              {e.pause && view.status === 'running' && <PressBubble entityId={e.pause} label='appliance_pause' icon='mdi:pause' />}
              {e.resume && view.status === 'paused' && <PressBubble entityId={e.resume} label='appliance_resume' icon='mdi:play' />}
              {e.abort && (view.busy || view.status === 'delayed') && (
                <PressBubble entityId={e.abort} label='appliance_abort' icon='mdi:stop' confirm />
              )}
            </div>
          </section>
        )}
        {options.length > 0 && (
          <section>
            <h3>{t('appliance_options')}</h3>
            <div className='chips'>
              {options.map(id => (
                <OptionChip key={id} entityId={id} device={prefix} locked={false} />
              ))}
            </div>
          </section>
        )}
        {view.plug && <PlugDetails view={view} stamp={view.status} />}
        {e && <Facts view={view} />}
      </StyledBody>
    </Sheet>
  );
};

export default ApplianceSheet;
