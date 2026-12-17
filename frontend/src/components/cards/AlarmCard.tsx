import { memo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, glass, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { StyledPill } from '../base/ui';
import { callService, getHass, useEntity } from '../../ha/store';
import { formatState } from '../../lib/format';
import { supports } from '../../lib/actions';
import { useT, type TranslationKey } from '../../lib/i18n';
import theme from '../../theme/theme';

const StyledAlarm = styled.div`
  ${card}
  display: flex;
  flex-direction: column;
  gap: ${u(1.2)};
  padding: ${u(1.4)};
  --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, var(--alarm) 26%, transparent), transparent 260px);

  .head {
    display: flex;
    align-items: center;
    gap: ${u(1)};
  }

  .shield {
    width: ${u(4.4)};
    height: ${u(4.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2.2)};
    color: var(--alarm);
    background: color-mix(in srgb, var(--alarm) 20%, transparent);
  }

  .state {
    font-size: ${u(1.6)};
    font-weight: 600;
  }

  .name {
    font-size: ${u(0.98)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .modes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${u(7)}, 1fr));
    gap: ${u(0.6)};
  }
`;

const StyledKeypad = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${u(0.9)};

  .code {
    height: ${u(2.4)};
    font-size: ${u(1.6)};
    letter-spacing: 0.4em;
  }

  .keys {
    display: grid;
    grid-template-columns: repeat(3, ${u(5.2)});
    gap: ${u(0.8)};
  }

  .keys button {
    ${({ theme }) => glass(theme.surface.base)}
    ${pressable}
    box-shadow: none;
    width: ${u(5.2)};
    height: ${u(5.2)};
    border-radius: 50%;
    font-size: ${u(1.7)};
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

// AlarmControlPanelEntityFeature
const FEATURES: { feature: number; service: string; key: TranslationKey; icon: string }[] = [
  { feature: 1, service: 'alarm_arm_home', key: 'arm_home', icon: 'mdi:shield-home' },
  { feature: 2, service: 'alarm_arm_away', key: 'arm_away', icon: 'mdi:shield-lock' },
  { feature: 4, service: 'alarm_arm_night', key: 'arm_night', icon: 'mdi:shield-moon' },
  { feature: 32, service: 'alarm_arm_vacation', key: 'arm_vacation', icon: 'mdi:shield-airplane' },
  { feature: 16, service: 'alarm_arm_custom_bypass', key: 'arm_custom_bypass', icon: 'mdi:shield-half-full' },
];

/**
 * The alarm: its state, large, and the ways to arm or disarm it. A panel
 * that wants a code gets a keypad first; the code goes to Home Assistant
 * with the command and is never kept.
 */
const AlarmCard: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const [asking, setAsking] = useState<string | null>(null);
  const [code, setCode] = useState('');
  if (!entity) return null;
  const state = entity.state;
  const color =
    state === 'triggered'
      ? theme.colors.alert
      : state === 'disarmed'
        ? theme.text.secondary
        : state.startsWith('arm')
          ? theme.colors.success
          : theme.colors.warm;
  const needsCode = Boolean(entity.attributes.code_format) && entity.attributes.code_arm_required !== false;
  const disarmCode = Boolean(entity.attributes.code_format);
  const run = (service: string, withCode: boolean) => {
    if (withCode && !asking) {
      setAsking(service);
      setCode('');
      return;
    }
    void callService('alarm_control_panel', service, withCode ? { code } : undefined, { entity_id: entityId });
    setAsking(null);
    setCode('');
  };
  const disarmed = state === 'disarmed';
  return (
    <StyledAlarm style={{ '--alarm': color } as React.CSSProperties}>
      <div className='head'>
        <span className='shield'>
          <Icon icon={disarmed ? 'mdi:shield-off-outline' : state === 'triggered' ? 'mdi:bell-ring' : 'mdi:shield-lock'} />
        </span>
        <span>
          <div className='state'>{formatState(getHass(), entity, t)}</div>
          <div className='name'>{entity.attributes.friendly_name}</div>
        </span>
      </div>
      {asking ? (
        <StyledKeypad>
          <div className='code'>{'•'.repeat(code.length) || t('enter_code')}</div>
          <div className='keys'>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(key => (
              <button key={key} type='button' onClick={() => setCode(code + key)}>
                {key}
              </button>
            ))}
            <button type='button' aria-label={t('back')} onClick={() => setAsking(null)}>
              <Icon icon='mdi:close' />
            </button>
            <button type='button' onClick={() => setCode(code + '0')}>
              0
            </button>
            <button type='button' aria-label='OK' onClick={() => run(asking, true)}>
              <Icon icon='mdi:check' />
            </button>
          </div>
        </StyledKeypad>
      ) : (
        <div className='modes'>
          {disarmed ? (
            FEATURES.filter(item => supports(entity, item.feature)).map(item => (
              <StyledPill key={item.service} type='button' onClick={() => run(item.service, needsCode)}>
                <Icon className='icon' icon={item.icon} />
                {t(item.key)}
              </StyledPill>
            ))
          ) : (
            <StyledPill type='button' $tint={theme.colors.alert} onClick={() => run('alarm_disarm', disarmCode)}>
              <Icon className='icon' icon='mdi:shield-off' />
              {t('disarm')}
            </StyledPill>
          )}
        </div>
      )}
    </StyledAlarm>
  );
};

export default memo(AlarmCard);
