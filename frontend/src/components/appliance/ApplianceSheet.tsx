import styled, { useTheme } from 'styled-components';
import { u } from '../../theme/theme';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import { StyledCard, StyledLabel, StyledPill, StyledRow, Switch } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useAppliance } from '../../hooks/useAppliance';
import { useT } from '../../lib/i18n';
import { closeSheet } from '../../layout/ui';
import { formatState } from '../../lib/format';
import { formatDuration, programName } from '../../wall/appliance';
import { formatTime } from '../../wall/compat';
import { APPLIANCE_ICONS, applianceColor, useApplianceState } from './applianceView';
import { kindFromId } from '../tiles/ApplianceTile';

const StyledHero = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(0.5)};

  .status {
    font-size: ${u(2.2)};
    font-weight: 600;
    color: var(--tint);
  }

  .program {
    font-size: ${u(1.15)};
  }

  .phase {
    color: ${({ theme }) => theme.text.secondary};
  }

  .bar {
    height: ${u(0.8)};
    margin-top: ${u(0.5)};
    border-radius: ${u(0.4)};
    background: rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: var(--tint);
  }

  .times {
    display: flex;
    justify-content: space-between;
    color: ${({ theme }) => theme.text.secondary};
    font-size: ${u(1)};
  }
`;

const StyledList = styled(StyledCard)`
  padding: 0 ${u(1.2)};
`;

const StyledButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${u(0.6)};
`;

const StyledWarning = styled.div`
  display: flex;
  align-items: center;
  gap: ${u(0.6)};
  padding: ${u(0.8)} ${u(1)};
  border-radius: ${u(1)};
  color: ${({ theme }) => theme.colors.warm};
  background: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 12%, transparent);
`;

const press = (entityId: string | undefined) => entityId && void callService('button', 'press', undefined, { entity_id: entityId });

const OptionRow: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const prefix = useHassSelector(hass => {
    const device = hass.entities[entityId]?.device_id;
    return (device && (hass.devices[device]?.name_by_user || hass.devices[device]?.name)) || '';
  }, '');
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

const ReadingRow: React.FC<{ entityId: string | undefined; label: string }> = ({ entityId, label }) => {
  const entity = useEntity(entityId);
  if (!entity || ['unknown', 'unavailable'].includes(entity.state)) return null;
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
 * A dishwasher, washer or dryer: what it does and how long it takes, what it
 * wants refilled, and -- where it allows starting from afar -- its buttons.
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
  const name = useHassSelector(hass => {
    const device = hass.entities[entityId]?.device_id;
    const entry = device ? hass.devices[device] : undefined;
    return entry?.name_by_user || entry?.name || entityId;
  }, entityId);
  const tint = applianceColor(view.status, theme);
  const options = (selected?.attributes.options as string[] | undefined) ?? [];
  const canStart = Boolean(e?.start) && !view.busy && remoteStart?.state !== 'off';
  const LOW: Record<string, Parameters<typeof t>[0]> = {
    salt: 'appliance_low_salt',
    rinse_aid: 'appliance_low_rinse_aid',
    idos1: 'appliance_low_idos1',
    idos2: 'appliance_low_idos2',
  };

  return (
    <Sheet
      open
      onClose={closeSheet}
      title={name}
      leading={<Icon icon={APPLIANCE_ICONS[view.kind]} />}
      onColor={view.busy ? tint : undefined}
    >
      <StyledHero style={{ '--tint': tint } as React.CSSProperties}>
        <span className='status'>{state}</span>
        {view.program && <span className='program'>{view.program}</span>}
        {view.phase && <span className='phase'>{view.phase}</span>}
        {view.progress !== null && (
          <div className='bar'>
            <span style={{ width: `${view.progress}%` }} />
          </div>
        )}
        {(view.remaining !== null || view.at) && (
          <div className='times'>
            <span>{view.remaining !== null ? t('appliance_left', { time: formatDuration(view.remaining) }) : ''}</span>
            <span>
              {view.at
                ? t(view.status === 'delayed' ? 'appliance_starts_at' : 'appliance_done_at', { time: formatTime(view.at, language) })
                : ''}
            </span>
          </div>
        )}
      </StyledHero>

      {view.low.map(item => (
        <StyledWarning key={item}>
          <Icon icon='mdi:alert-circle-outline' />
          {t(LOW[item])}
        </StyledWarning>
      ))}
      {view.doorOpen && !view.busy && (
        <StyledWarning>
          <Icon icon='mdi:door-open' />
          {t('appliance_door_open')}
        </StyledWarning>
      )}

      {(e?.start || e?.pause || e?.resume || e?.abort || power) && (
        <>
          <StyledLabel>{t('appliance_controls')}</StyledLabel>
          <StyledButtons>
            {power && (
              <StyledPill
                type='button'
                $tint={power.state === 'on' ? theme.colors.success : undefined}
                onClick={() =>
                  void callService('switch', power.state === 'on' ? 'turn_off' : 'turn_on', undefined, { entity_id: e?.power })
                }
              >
                <Icon className='icon' icon='mdi:power' />
                {t('appliance_power')}
              </StyledPill>
            )}
            {canStart && (
              <StyledPill type='button' $tint={theme.colors.accent} onClick={() => press(e?.start)}>
                <Icon className='icon' icon='mdi:play' />
                {t('appliance_start')}
              </StyledPill>
            )}
            {view.status === 'running' && e?.pause && (
              <StyledPill type='button' onClick={() => press(e.pause)}>
                <Icon className='icon' icon='mdi:pause' />
                {t('appliance_pause')}
              </StyledPill>
            )}
            {view.status === 'paused' && e?.resume && (
              <StyledPill type='button' $tint={theme.colors.accent} onClick={() => press(e.resume)}>
                <Icon className='icon' icon='mdi:play' />
                {t('appliance_resume')}
              </StyledPill>
            )}
            {view.busy && e?.abort && (
              <StyledPill type='button' $tint={theme.colors.alert} onClick={() => press(e.abort)}>
                <Icon className='icon' icon='mdi:stop' />
                {t('appliance_abort')}
              </StyledPill>
            )}
          </StyledButtons>
        </>
      )}

      {!view.busy && options.length > 0 && e?.program && (
        <>
          <StyledLabel>{t('appliance_program')}</StyledLabel>
          <StyledButtons>
            {options.map(option => (
              <StyledPill
                key={option}
                type='button'
                $tint={selected?.state === option ? theme.colors.accent : undefined}
                onClick={() => void callService('select', 'select_option', { option }, { entity_id: e.program })}
              >
                {programName(option, language) ?? option}
              </StyledPill>
            ))}
          </StyledButtons>
        </>
      )}

      {e && e.options.length > 0 && !view.busy && (
        <>
          <StyledLabel>{t('appliance_options')}</StyledLabel>
          <StyledList>
            {e.options.map(id => (
              <OptionRow key={id} entityId={id} />
            ))}
          </StyledList>
        </>
      )}

      <StyledList>
        <ReadingRow entityId={e?.salt} label={t('appliance_salt')} />
        <ReadingRow entityId={e?.rinseAid} label={t('appliance_rinse_aid')} />
        <ReadingRow entityId={e?.temperature} label={t('appliance_temperature')} />
        <ReadingRow entityId={e?.spin} label={t('appliance_spin')} />
        <ReadingRow entityId={e?.dryingTarget} label={t('appliance_drying_target')} />
        <ReadingRow entityId={e?.load} label={t('appliance_load')} />
        <ReadingRow entityId={e?.energy} label={t('appliance_energy')} />
        <ReadingRow entityId={e?.water} label={t('appliance_water')} />
        <ReadingRow entityId={e?.starts} label={t('appliance_starts')} />
      </StyledList>
    </Sheet>
  );
};

export default ApplianceSheet;
