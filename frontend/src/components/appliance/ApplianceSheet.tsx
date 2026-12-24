import { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../theme/theme';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import { StyledCard, StyledIconButton, StyledRow, Switch } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useAppliance, type ApplianceView } from '../../hooks/useAppliance';
import { useT } from '../../lib/i18n';
import { closeSheet } from '../../layout/ui';
import { formatState } from '../../lib/format';
import { formatDuration, programName, settingValue } from '../../wall/appliance';
import { formatTime } from '../../wall/compat';
import { APPLIANCE_ICONS, applianceColor, useApplianceState } from './applianceView';
import ApplianceArt from './ApplianceArt';
import { kindFromId } from '../tiles/ApplianceTile';

/*
 * An appliance's details, from the top down by how often they matter: what
 * it does now, the buttons that work now, then -- folded, a tap away -- what
 * the next run will be, and the counters. A Bosch washer brings a hundred
 * entities; this shows the few that answer "is it done?" and "start it".
 */

const UNAVAILABLE = new Set(['unavailable', 'unknown', '', 'none']);

const StyledHero = styled.div`
  display: grid;
  grid-template-columns: ${u(8)} minmax(0, 1fr);
  gap: ${u(1.2)};
  align-items: center;

  .art {
    position: relative;
    height: ${u(9)};
  }

  .art > svg {
    position: absolute;
    inset: 0;
  }

  .status {
    font-size: ${u(1.9)};
    font-weight: 600;
    color: var(--tint);
    line-height: 1.15;
  }

  .program {
    margin-top: ${u(0.3)};
    font-size: ${u(1.05)};
  }

  .phase,
  .times {
    margin-top: ${u(0.2)};
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .bar {
    grid-column: 1 / -1;
    height: ${u(0.6)};
    border-radius: ${u(0.3)};
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: var(--tint);
    transition: width 1s ease;
  }
`;

const StyledWarnings = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${u(0.5)};

  span {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
    padding: ${u(0.45)} ${u(0.8)};
    border-radius: ${u(1.2)};
    font-size: ${u(0.92)};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.warm};
    background: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 14%, transparent);
  }
`;

/** The buttons that do something now, round and in a row, as a remote has them. */
const StyledActions = styled.div`
  display: flex;
  justify-content: center;
  gap: ${u(1.6)};

  .action {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.4)};
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

const StyledList = styled(StyledCard)`
  padding: 0 ${u(1.2)};
`;

const StyledFold = styled.button`
  display: flex;
  align-items: center;
  gap: ${u(0.9)};
  width: 100%;
  min-height: ${u(4.4)};
  text-align: left;

  .icon {
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    color: ${({ theme }) => theme.text.secondary};
    background: ${({ theme }) => theme.surface.icon};
  }

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .name {
    font-size: ${u(1.05)};
    font-weight: 600;
  }

  .sub {
    font-size: ${u(0.92)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  & + * {
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }
`;

const StyledChoices = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${u(0.5)};
  padding: ${u(0.2)} 0 ${u(1)};

  button {
    padding: ${u(0.55)} ${u(0.9)};
    border-radius: ${u(1.4)};
    font-size: ${u(0.92)};
    font-weight: 600;
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  button[aria-pressed='true'] {
    color: #fff;
    background: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 40%, transparent);
  }
`;

const StyledFacts = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${u(0.6)};
  padding: ${u(0.2)} 0 ${u(1)};

  div {
    padding: ${u(0.6)} ${u(0.8)};
    border-radius: ${u(1)};
    background: ${({ theme }) => theme.surface.base};
  }

  .label {
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .value {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const press = (entityId: string | undefined) => entityId && void callService('button', 'press', undefined, { entity_id: entityId });

/** A row that opens to show what is under it. */
const Fold: React.FC<{ icon: string; name: string; sub?: string; children: React.ReactNode }> = ({ icon, name, sub, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <StyledFold type='button' aria-expanded={open} onClick={() => setOpen(value => !value)}>
        <span className='icon'>
          <Icon icon={icon} />
        </span>
        <span className='text'>
          <span className='name'>{name}</span>
          {sub && <span className='sub'>{sub}</span>}
        </span>
        <Icon icon={open ? 'mdi:chevron-up' : 'mdi:chevron-down'} />
      </StyledFold>
      {open && children}
    </>
  );
};

/** One of the next run's settings -- temperature, spin, drying -- as a row that opens to its choices. */
const SettingFold: React.FC<{ entityId: string | undefined; icon: string; name: string }> = ({ entityId, icon, name }) => {
  const language = useLanguage();
  const entity = useEntity(entityId);
  if (!entityId || !entity || UNAVAILABLE.has(entity.state) || !entityId.startsWith('select.')) return null;
  const options = (entity.attributes.options as string[] | undefined) ?? [];
  return (
    <Fold icon={icon} name={name} sub={settingValue(entity.state, language)}>
      <StyledChoices>
        {options.map(option => (
          <button
            key={option}
            type='button'
            aria-pressed={entity.state === option}
            onClick={() => void callService('select', 'select_option', { option }, { entity_id: entityId })}
          >
            {settingValue(option, language)}
          </button>
        ))}
      </StyledChoices>
    </Fold>
  );
};

/** Only the options the appliance offers now: the rest are unavailable until a program allows them. */
function useAvailable(ids: string[]): string[] {
  const joined = useHassSelector(hass => ids.filter(id => hass.states[id] && !UNAVAILABLE.has(hass.states[id].state)).join(','), '');
  return joined ? joined.split(',') : [];
}

const OptionRow: React.FC<{ entityId: string; prefix: string }> = ({ entityId, prefix }) => {
  const entity = useEntity(entityId);
  if (!entity) return null;
  const name = String(entity.attributes.friendly_name ?? entityId)
    .replace(prefix, '')
    .trim();
  return (
    <StyledRow>
      <span className='text'>
        <span className='name'>{name}</span>
      </span>
      <span className='end'>
        <Switch
          checked={entity.state === 'on'}
          onChange={on => void callService('switch', on ? 'turn_on' : 'turn_off', undefined, { entity_id: entityId })}
          label={name}
        />
      </span>
    </StyledRow>
  );
};

const Fact: React.FC<{ entityId: string | undefined; label: string }> = ({ entityId, label }) => {
  const entity = useEntity(entityId);
  if (!entity || UNAVAILABLE.has(entity.state)) return null;
  return (
    <div>
      <div className='label'>{label}</div>
      <div className='value'>{formatState(getHass(), entity)}</div>
    </div>
  );
};

const Hero: React.FC<{ view: ApplianceView; state: string; name: string; tint: string }> = ({ view, state, name, tint }) => {
  const t = useT();
  const language = useLanguage();
  const readout =
    view.status === 'finished'
      ? 'End'
      : view.status === 'off' || !view.online
        ? ''
        : view.remaining !== null
          ? formatDuration(view.remaining)
          : '';
  return (
    <StyledHero style={{ '--tint': tint } as React.CSSProperties}>
      <span className='art'>
        <ApplianceArt
          kind={view.kind}
          status={view.online ? view.status : 'off'}
          doorOpen={view.doorOpen}
          progress={view.busy ? view.progress : null}
          readout={readout}
          color={tint}
          label={`${name}: ${state}`}
        />
      </span>
      <span>
        <div className='status'>{state}</div>
        {view.program && (view.busy || view.status === 'finished') && <div className='program'>{view.program}</div>}
        {view.phase && <div className='phase'>{view.phase}</div>}
        {view.at && (
          <div className='times'>
            {t(view.status === 'delayed' ? 'appliance_starts_at' : 'appliance_done_at', { time: formatTime(view.at, language) })}
          </div>
        )}
      </span>
      {view.progress !== null && view.busy && (
        <span className='bar'>
          <span style={{ width: `${view.progress}%` }} />
        </span>
      )}
    </StyledHero>
  );
};

/**
 * A dishwasher, washer or dryer: now, the buttons that work now, and -- a tap
 * away -- the next run's program, settings and options, and the counters.
 */
const ApplianceSheet: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const view = useAppliance(entityId, kindFromId(entityId));
  const state = useApplianceState(view);
  const e = view.entities;
  const remoteStart = useEntity(e?.remoteStart);
  const power = useEntity(e?.power);
  const selected = useEntity(e?.program);
  const options = useAvailable(e?.options ?? []);
  const optionsOn = useHassSelector(hass => options.filter(id => hass.states[id]?.state === 'on').length, 0);
  const device = useHassSelector(hass => {
    const id = hass.entities[entityId]?.device_id;
    const entry = id ? hass.devices[id] : undefined;
    return entry?.name_by_user || entry?.name || entityId;
  }, entityId);
  const tint = applianceColor(view.status, theme);
  const programs = (selected?.attributes.options as string[] | undefined) ?? [];
  const powered = power ? power.state === 'on' : view.status !== 'off';
  const canStart = Boolean(e?.start) && !view.busy && remoteStart?.state === 'on';
  const LOW: Record<string, Parameters<typeof t>[0]> = {
    salt: 'appliance_low_salt',
    rinse_aid: 'appliance_low_rinse_aid',
    idos1: 'appliance_low_idos1',
    idos2: 'appliance_low_idos2',
  };
  const action = (icon: string, label: string, onClick: () => void, tintColor?: string) => (
    <span className='action'>
      <StyledIconButton type='button' $size={4.6} $tint={tintColor} aria-label={label} onClick={onClick}>
        <Icon icon={icon} />
      </StyledIconButton>
      {label}
    </span>
  );

  return (
    <Sheet
      open
      onClose={closeSheet}
      title={device}
      leading={<Icon icon={APPLIANCE_ICONS[view.kind]} />}
      onColor={view.busy ? tint : undefined}
    >
      <Hero view={view} state={state} name={device} tint={tint} />

      {(view.low.length > 0 || (view.doorOpen && !view.busy)) && (
        <StyledWarnings>
          {view.low.map(item => (
            <span key={item}>
              <Icon icon='mdi:alert-circle-outline' />
              {t(LOW[item])}
            </span>
          ))}
          {view.doorOpen && !view.busy && (
            <span>
              <Icon icon='mdi:door-open' />
              {t('appliance_door_open')}
            </span>
          )}
        </StyledWarnings>
      )}

      {(power || canStart || view.busy) && (
        <StyledActions>
          {power &&
            !view.busy &&
            action(
              'mdi:power',
              t('appliance_power'),
              () => void callService('switch', powered ? 'turn_off' : 'turn_on', undefined, { entity_id: e?.power }),
              powered ? theme.colors.success : undefined
            )}
          {canStart && action('mdi:play', t('appliance_start'), () => press(e?.start), theme.colors.accent)}
          {view.status === 'running' && e?.pause && action('mdi:pause', t('appliance_pause'), () => press(e.pause))}
          {view.status === 'paused' && e?.resume && action('mdi:play', t('appliance_resume'), () => press(e.resume), theme.colors.accent)}
          {view.busy && e?.abort && action('mdi:stop', t('appliance_abort'), () => press(e.abort), theme.colors.alert)}
        </StyledActions>
      )}

      {!view.busy && powered && (programs.length > 0 || options.length > 0 || e?.temperature || e?.spin || e?.dryingTarget) && (
        <StyledList>
          {programs.length > 0 && e?.program && (
            <Fold
              icon='mdi:format-list-bulleted'
              name={t('appliance_program')}
              sub={programName(UNAVAILABLE.has(selected?.state ?? '') ? undefined : selected?.state, language) ?? '–'}
            >
              <StyledChoices>
                {programs.map(option => (
                  <button
                    key={option}
                    type='button'
                    aria-pressed={selected?.state === option}
                    onClick={() => void callService('select', 'select_option', { option }, { entity_id: e.program })}
                  >
                    {programName(option, language) ?? option}
                  </button>
                ))}
              </StyledChoices>
            </Fold>
          )}
          <SettingFold entityId={e?.temperature} icon='mdi:thermometer' name={t('appliance_temperature')} />
          <SettingFold entityId={e?.spin} icon='mdi:rotate-right' name={t('appliance_spin')} />
          <SettingFold entityId={e?.dryingTarget} icon='mdi:tumble-dryer' name={t('appliance_drying_target')} />
          {options.length > 0 && (
            <Fold icon='mdi:tune-variant' name={t('appliance_options')} sub={t('appliance_options_on', { n: optionsOn })}>
              {options.map(id => (
                <OptionRow key={id} entityId={id} prefix={device} />
              ))}
            </Fold>
          )}
        </StyledList>
      )}

      <StyledList>
        <Fold icon='mdi:information-outline' name={t('appliance_details')}>
          <StyledFacts>
            <Fact entityId={e?.salt} label={t('appliance_salt')} />
            <Fact entityId={e?.rinseAid} label={t('appliance_rinse_aid')} />
            <Fact entityId={e?.load} label={t('appliance_load')} />
            <Fact entityId={e?.energy} label={t('appliance_energy')} />
            <Fact entityId={e?.water} label={t('appliance_water')} />
            <Fact entityId={e?.starts} label={t('appliance_starts')} />
          </StyledFacts>
        </Fold>
      </StyledList>
    </Sheet>
  );
};

export default ApplianceSheet;
