import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { u } from '../theme/theme';
import { PageHeader, StyledPage } from '../components/app/PageFrame';
import Icon from '../components/base/Icon';
import Reading from '../components/cards/Reading';
import {
  StyledCard,
  StyledEmpty,
  StyledPill,
  StyledRow,
  StyledRowButton,
  StyledSection,
  StyledSectionHead,
  Switch,
} from '../components/base/ui';
import { callService, callWS, getHass, useEntity, useHassSelector, useIsAdmin } from '../ha/store';
import { useIdList } from '../hooks/useIdList';
import { useNotifications, dismissNotification } from '../hooks/useNotifications';
import { useVersion } from '../hooks/useVersion';
import { useNow } from '../hooks/useNow';
import { useT } from '../lib/i18n';
import { useLayoutContext } from '../layout/LayoutProvider';
import { openEntity, openSheet } from '../layout/ui';
import { batteryLevel, domainOf, findEntities, isListedDiagnostic, systemStats } from '../lib/entities';
import { entityPicture, formatState, relativeTime } from '../lib/format';
import { reloadDashboard } from '../lib/reload';
import { setStartsHere, startsHere } from '../lib/startPage';
import theme from '../theme/theme';

const StyledList = styled(StyledCard)`
  padding: ${u(0.2)} ${u(1.2)};
`;

const StyledStats = styled(StyledCard)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(14)}, 1fr));
  gap: 0 ${u(1)};
  padding: ${u(0.4)} ${u(1.2)};
`;

const StyledBattery = styled.span`
  font-weight: 600;
  color: var(--level);
`;

const UpdateRow: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const t = useT();
  if (!entity) return null;
  const installing = Boolean(entity.attributes.in_progress);
  const title = (entity.attributes.title as string | undefined) || (entity.attributes.friendly_name as string);
  return (
    <StyledRow>
      <span className='icon'>
        {entity.attributes.entity_picture ? (
          <img src={entityPicture(getHass(), entity)} alt='' style={{ width: '70%', height: '70%' }} />
        ) : (
          <Icon icon='mdi:package-up' />
        )}
      </span>
      <span className='text'>
        <span className='name'>{title}</span>
        <span className='sub'>
          {String(entity.attributes.installed_version ?? '')} → {String(entity.attributes.latest_version ?? '')}
        </span>
      </span>
      <span className='end'>
        <StyledPill
          type='button'
          $tint={theme.colors.accent}
          disabled={installing}
          onClick={() => void callService('update', 'install', undefined, { entity_id: entityId })}
        >
          {installing ? t('installing') : t('install')}
        </StyledPill>
      </span>
    </StyledRow>
  );
};

const BatteryRow: React.FC<{ entityId: string; threshold: number }> = ({ entityId, threshold }) => {
  const entity = useEntity(entityId);
  if (!entity) return null;
  const level = batteryLevel(entity);
  const color =
    level === null
      ? theme.text.secondary
      : level <= threshold
        ? theme.colors.alert
        : level <= threshold * 2
          ? theme.colors.warm
          : theme.colors.success;
  return (
    <StyledRowButton onClick={() => openEntity(entityId)}>
      <span className='icon' style={{ color }}>
        <Icon entity={entity} entityId={entityId} />
      </span>
      <span className='text'>
        <span className='name'>{entity.attributes.friendly_name}</span>
      </span>
      <span className='end'>
        <StyledBattery style={{ '--level': color } as React.CSSProperties}>{formatState(getHass(), entity)}</StyledBattery>
      </span>
    </StyledRowButton>
  );
};

/**
 * The switch that lets new Zigbee devices join -- Zigbee2MQTT's
 * `permit_join` -- with how long it stays open, as Zigbee2MQTT counts down.
 */
const PermitJoinRow: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const t = useT();
  if (!entity) return null;
  const on = entity.state === 'on';
  return (
    <StyledRow>
      <span className='icon' style={on ? { color: theme.colors.warm } : undefined}>
        <Icon icon='mdi:zigbee' />
      </span>
      <span className='text'>
        <span className='name'>{t('zigbee_join')}</span>
        <span className='sub' style={{ whiteSpace: 'normal' }}>
          {on ? t('zigbee_join_open') : t('zigbee_join_hint')}
        </span>
      </span>
      <span className='end'>
        <Switch
          checked={on}
          onChange={value => void callService('switch', value ? 'turn_on' : 'turn_off', undefined, { entity_id: entityId })}
          label={t('zigbee_join')}
        />
      </span>
    </StyledRow>
  );
};

/** Zigbee2MQTT's bridge switch, found by its name: one per bridge. */
export function permitJoinSwitches(hass: { states: Record<string, unknown> }): string[] {
  return Object.keys(hass.states)
    .filter(id => id.startsWith('switch.') && id.endsWith('permit_join'))
    .sort();
}

/** Whether Home Assistant opens on this dashboard: read, and set, through the integration. */
function useStartPage(): [boolean | null, (value: boolean) => void] {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  useEffect(() => {
    let cancelled = false;
    callWS<{ enabled: boolean | null }>({ type: 'better_mobile_dashboard/start_page' })
      .then(result => !cancelled && setEnabled(result.enabled))
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  const set = (value: boolean) => {
    setEnabled(value);
    callWS<{ enabled: boolean | null }>({ type: 'better_mobile_dashboard/start_page', enable: value })
      .then(result => setEnabled(result.enabled))
      .catch(() => undefined);
  };
  return [enabled, set];
}

/**
 * The house's housekeeping and the dashboard's own settings: updates to
 * install, batteries running out, notifications, the server's load -- and
 * customising, the start page, reloading.
 */
const SystemPage: React.FC = () => {
  const t = useT();
  const isAdmin = useIsAdmin();
  const { config: layout, hidden } = useLayoutContext();
  const version = useVersion();
  const notifications = useNotifications();
  const now = useNow();
  const [startPage, setStartPage] = useStartPage();
  const [startHere, setStartHere] = useState(startsHere);
  const [restartArmed, setRestartArmed] = useState(false);
  const user = useHassSelector(hass => hass.user?.name ?? '', '');

  const updates = useIdList(hass =>
    hass.user?.is_admin
      ? // Update entities are a device's config (entity_category), which isListed
        // leaves out; every one that is not hidden counts.
        findEntities(
          hass,
          hass.states,
          new Set(),
          entity => domainOf(entity.entity_id) === 'update' && entity.state === 'on',
          isListedDiagnostic
        )
      : []
  );
  const batteries = useIdList(hass => {
    const all = findEntities(hass, hass.states, hidden, entity => batteryLevel(entity) !== null, isListedDiagnostic);
    const level = (id: string) => batteryLevel(hass.states[id]) ?? 100;
    return all.filter(id => level(id) <= layout.battery_threshold).sort((a, b) => level(a) - level(b));
  });
  const stats = useIdList(hass =>
    layout.system.stats.length ? layout.system.stats.filter(id => hass.states[id]) : systemStats(hass, hass.states)
  );
  const zigbee = useIdList(hass =>
    hass.user?.is_admin ? (layout.system.zigbee.length ? layout.system.zigbee.filter(id => hass.states[id]) : permitJoinSwitches(hass)) : []
  );

  useEffect(() => {
    if (!restartArmed) return;
    const timer = window.setTimeout(() => setRestartArmed(false), 3000);
    return () => window.clearTimeout(timer);
  }, [restartArmed]);

  return (
    <StyledPage>
      <PageHeader title={t('page_system')} eyebrow={user} editable={false} />

      {notifications.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('notifications')}</h2>
            <StyledPill type='button' onClick={() => notifications.forEach(item => dismissNotification(item.notification_id))}>
              {t('dismiss_all')}
            </StyledPill>
          </StyledSectionHead>
          <StyledList>
            {notifications.map(item => (
              <StyledRow key={item.notification_id}>
                <span className='icon'>
                  <Icon icon='mdi:bell-outline' />
                </span>
                <span className='text'>
                  <span className='name'>{item.title || item.message}</span>
                  <span className='sub'>{item.title ? item.message : relativeTime(item.created_at, t, now)}</span>
                </span>
                <span className='end'>
                  <button type='button' aria-label={t('dismiss')} onClick={() => dismissNotification(item.notification_id)}>
                    <Icon icon='mdi:close' />
                  </button>
                </span>
              </StyledRow>
            ))}
          </StyledList>
        </StyledSection>
      )}

      {isAdmin && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('updates')}</h2>
          </StyledSectionHead>
          {updates.length ? (
            <StyledList>
              {updates.map(id => (
                <UpdateRow key={id} entityId={id} />
              ))}
            </StyledList>
          ) : (
            <StyledEmpty>{t('up_to_date')}</StyledEmpty>
          )}
        </StyledSection>
      )}

      <StyledSection>
        <StyledSectionHead>
          <h2>{t('batteries')}</h2>
          <span className='count'>≤ {layout.battery_threshold}%</span>
        </StyledSectionHead>
        {batteries.length ? (
          <StyledList>
            {batteries.map(id => (
              <BatteryRow key={id} entityId={id} threshold={layout.battery_threshold} />
            ))}
          </StyledList>
        ) : (
          <StyledEmpty>{t('batteries_ok')}</StyledEmpty>
        )}
      </StyledSection>

      {stats.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('system_stats')}</h2>
          </StyledSectionHead>
          <StyledStats>
            {stats.map(id => (
              <Reading key={id} entityId={id} />
            ))}
          </StyledStats>
        </StyledSection>
      )}

      {zigbee.length > 0 && (
        <StyledSection>
          <StyledSectionHead>
            <h2>{t('zigbee')}</h2>
          </StyledSectionHead>
          <StyledList>
            {zigbee.map(id => (
              <PermitJoinRow key={id} entityId={id} />
            ))}
          </StyledList>
        </StyledSection>
      )}

      <StyledSection>
        <StyledSectionHead>
          <h2>{t('app')}</h2>
        </StyledSectionHead>
        <StyledList>
          <StyledRowButton onClick={() => openSheet({ kind: 'customize' })}>
            <span className='icon'>
              <Icon icon='mdi:tune-variant' />
            </span>
            <span className='text'>
              <span className='name'>{t('customize')}</span>
              <span className='sub'>{t('customize_hint')}</span>
            </span>
            <span className='end'>
              <Icon icon='mdi:chevron-right' />
            </span>
          </StyledRowButton>
          <StyledRow>
            <span className='icon'>
              <Icon icon='mdi:cellphone-arrow-down' />
            </span>
            <span className='text'>
              <span className='name'>{t('start_here')}</span>
              <span className='sub' style={{ whiteSpace: 'normal' }}>
                {startPage ? t('start_here_overridden') : t('start_here_hint')}
              </span>
            </span>
            <span className='end'>
              <Switch checked={startHere} onChange={value => setStartHere(setStartsHere(value))} label={t('start_here')} />
            </span>
          </StyledRow>
          {startPage !== null && (
            <StyledRow>
              <span className='icon'>
                <Icon icon='mdi:home-import-outline' />
              </span>
              <span className='text'>
                <span className='name'>{t('start_page')}</span>
                <span className='sub' style={{ whiteSpace: 'normal' }}>
                  {t('start_page_hint')}
                </span>
              </span>
              <span className='end'>
                <Switch checked={startPage} onChange={setStartPage} label={t('start_page')} />
              </span>
            </StyledRow>
          )}
          <StyledRowButton onClick={() => void reloadDashboard()}>
            <span className='icon' style={version.stale ? { color: theme.colors.accent } : undefined}>
              <Icon icon='mdi:refresh' />
            </span>
            <span className='text'>
              <span className='name'>{version.stale ? t('update_ready') : t('reload')}</span>
              <span className='sub'>
                {t('reload_hint')}
                {version.version ? ` · ${t('version')} ${version.version}` : ''}
              </span>
            </span>
          </StyledRowButton>
          {isAdmin && (
            <StyledRowButton
              onClick={() => {
                if (!restartArmed) return setRestartArmed(true);
                setRestartArmed(false);
                void callService('homeassistant', 'restart');
              }}
            >
              <span className='icon' style={{ color: theme.colors.alert }}>
                <Icon icon='mdi:restart' />
              </span>
              <span className='text'>
                <span className='name' style={restartArmed ? { color: theme.colors.alert } : undefined}>
                  {restartArmed ? t('restart_confirm') : t('restart_ha')}
                </span>
              </span>
            </StyledRowButton>
          )}
        </StyledList>
      </StyledSection>
    </StyledPage>
  );
};

export default SystemPage;
