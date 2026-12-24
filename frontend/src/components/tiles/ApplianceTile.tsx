import { memo } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { useHassSelector } from '../../ha/store';
import type { Hass } from '../../ha/types';
import { useAppliance, type ApplianceView } from '../../hooks/useAppliance';
import ApplianceArt from '../appliance/ApplianceArt';
import { useLanguage } from '../../ha/store';
import { useT } from '../../lib/i18n';
import { formatTime } from '../../wall/compat';
import { applianceColor, useApplianceState } from '../appliance/applianceView';
import { applianceEntities, applianceStatus, formatDuration, type ApplianceKind } from '../../wall/appliance';
import { openSheet } from '../../layout/ui';

const StyledTile = styled.button`
  ${card}
  ${pressable}
  position: relative;
  display: grid;
  grid-template-columns: ${u(9.5)} minmax(0, 1fr);
  align-items: center;
  gap: ${u(1.1)};
  min-height: ${u(11)};
  padding: ${u(0.9)} ${u(1.1)} ${u(0.9)} ${u(0.9)};
  min-width: 0;
  text-align: left;

  /* The appliance drawn as itself, as on the wall dashboard. */
  .art {
    position: relative;
    height: ${u(9.2)};
  }

  .art > svg {
    position: absolute;
    inset: 0;
  }

  .side {
    display: flex;
    flex-direction: column;
    gap: ${u(0.5)};
    min-width: 0;
  }

  .name {
    font-size: ${u(1.1)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .state[data-tone='on'] {
    color: var(--on-color);
  }

  .row {
    display: flex;
    align-items: center;
    gap: ${u(0.5)};
    font-size: ${u(0.92)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .row.warn {
    color: ${({ theme }) => theme.colors.warm};
  }

  .bar {
    height: ${u(0.45)};
    border-radius: ${u(0.3)};
    background: ${({ theme }) => theme.surface.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--on-color);
    transition: width 1s ease;
  }

  .badge {
    position: absolute;
    top: ${u(0.7)};
    right: ${u(0.7)};
    width: ${u(2)};
    height: ${u(2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.15)};
    color: #1b1b1b;
    background: ${({ theme }) => theme.colors.warm};
  }
`;

/** What its display reads: the time left, "End", or nothing while it is off. */
const readout = (view: ApplianceView): string => {
  if (view.status === 'finished') return 'End';
  if (view.status === 'off' || !view.online) return '';
  if (view.remaining !== null) return formatDuration(view.remaining);
  return view.status === 'ready' ? '--:--' : '';
};

/** The kind an appliance is by its entity's name, for an appliance whose programs do not say. */
export function kindFromId(entityId: string): ApplianceKind {
  if (/dish|spul|geschirr/.test(entityId)) return 'dishwasher';
  if (/dryer|trockner/.test(entityId)) return 'dryer';
  return 'washer';
}

/** Whether a quiet home page shows it: while it runs, waits, is done or wants somebody. */
export function applianceWorthShowing(hass: Hass, entityId: string): boolean {
  const found = applianceEntities(entityId, hass.entities as Parameters<typeof applianceEntities>[1]);
  const operation = found?.operation ? hass.states[found.operation]?.state : hass.states[entityId]?.state;
  const status = applianceStatus(operation, undefined);
  return ['running', 'paused', 'delayed', 'finished', 'attention', 'error', 'aborting'].includes(status);
}

/**
 * A dishwasher, washer or dryer as the wall dashboard's tile draws it, wide:
 * the appliance as itself -- the time left on its display, the drum turning,
 * the door open -- and beside it its name, its state, the program and its
 * phase, when it is done, and how far it is. A tap opens the details.
 */
const ApplianceTile: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const view = useAppliance(entityId, kindFromId(entityId));
  const state = useApplianceState(view);
  const name = useHassSelector(hass => {
    const device = hass.entities[entityId]?.device_id;
    const entry = device ? hass.devices[device] : undefined;
    return entry?.name_by_user || entry?.name || (hass.states[entityId]?.attributes.friendly_name as string | undefined) || entityId;
  }, entityId);
  const color = applianceColor(view.status, theme);
  const lit = view.busy || view.status === 'finished' || view.status === 'attention';
  const needs = view.low.length > 0 || view.warnings.length > 0;
  return (
    <StyledTile
      type='button'
      data-on={lit}
      style={{ '--on-color': color } as React.CSSProperties}
      aria-label={name}
      onClick={() => openSheet({ kind: 'appliance', entityId })}
    >
      <span className='art'>
        <ApplianceArt
          kind={view.kind}
          status={view.online ? view.status : 'off'}
          doorOpen={view.doorOpen}
          progress={view.busy ? view.progress : null}
          readout={readout(view)}
          color={color}
          label={`${name}: ${state}`}
        />
      </span>
      <span className='side'>
        <span className='name'>{name}</span>
        <span className='state' data-tone={lit ? 'on' : undefined}>
          {state}
        </span>
        {view.program && (
          <span className='row'>
            <Icon icon='mdi:format-list-bulleted' />
            {[view.program, view.phase].filter(Boolean).join(' · ')}
          </span>
        )}
        {view.at && view.busy && (
          <span className='row'>
            <Icon icon='mdi:flag-checkered' />
            {t('appliance_done_at', { time: formatTime(view.at, language) })}
          </span>
        )}
        {view.busy && view.progress !== null && (
          <span className='bar' role='progressbar' aria-valuenow={view.progress} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${view.progress}%` }} />
          </span>
        )}
        {view.low.map(item => (
          <span key={item} className='row warn'>
            <Icon icon='mdi:alert-circle-outline' />
            {t(`appliance_low_${item}`)}
          </span>
        ))}
      </span>
      {needs && (
        <span className='badge' title={t('appliance_needs_care')}>
          <Icon icon='mdi:exclamation-thick' />
        </span>
      )}
    </StyledTile>
  );
};

export default memo(ApplianceTile);
