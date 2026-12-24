import { memo } from 'react';
import styled, { keyframes } from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import { StyledCard, StyledPill, StyledRow, Switch } from '../base/ui';
import { callService, getHass, useEntity, useHassSelector, useLanguage } from '../../ha/store';
import { useAdaptiveCover } from '../../hooks/useAdaptiveCover';
import { useT } from '../../lib/i18n';
import { closeSheet, openSheet, useUi } from '../../layout/ui';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { toggleIn } from '../../layout/order';
import { usePress } from '../../hooks/usePress';
import { COVER_STATES, coverActive, coverFeatures, coverView } from '../../wall/cover';
import { formatState } from '../../lib/format';
import { namePrefixes, shortName } from '../../lib/entities';
import { formatTime } from '../../wall/compat';
import { ACP_BADGES, type AcpEntities } from '../../wall/adaptiveCover';
import { useSteering } from './useSteering';
import { BADGE_LABELS, CONTROL_STATUS, handlerKey } from './acpLabels';
import theme from '../../theme/theme';

/** Moving, the icon holds still and its shade runs: slats sliding up while it opens, down while it closes. */
const shade = (from: number, to: number) => keyframes`
  0% { transform: translateY(${from}px); }
  85%, 100% { transform: translateY(${to}px); }
`;
const opening = shade(0, -12);
const closing = shade(-12, 0);

const StyledShade = styled.svg<{ $direction: 'up' | 'down' }>`
  width: 1em;
  height: 1em;

  .slats {
    animation: ${({ $direction }) => ($direction === 'up' ? opening : closing)} 1.4s ease-in-out infinite;
  }
`;

const MovingShade: React.FC<{ direction: 'up' | 'down' }> = ({ direction }) => (
  <StyledShade $direction={direction} viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
    <rect x={3} y={3} width={18} height={3} rx={0.6} />
    <clipPath id={`shade-${direction}`}>
      <rect x={4} y={6} width={16} height={15} />
    </clipPath>
    <g clipPath={`url(#shade-${direction})`}>
      <g className='slats'>
        {[0, 1, 2, 3, 4].map(slat => (
          <rect key={slat} x={5} y={7 + slat * 3} width={14} height={2} rx={0.4} />
        ))}
      </g>
    </g>
  </StyledShade>
);

const StyledTile = styled.div`
  ${card}
  ${pressable}
  display: flex;
  flex-direction: column;
  gap: ${u(0.7)};
  padding: ${u(0.9)};
  min-width: 0;
  cursor: pointer;
  touch-action: manipulation;

  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.7)};
    min-width: 0;
  }

  .icon {
    flex: none;
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.5)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, ${({ theme }) => theme.colors.cover} 22%, transparent);
    color: ${({ theme }) => theme.colors.cover};
  }

  /* At the head's end, as the Better Lighting card's "back to adaptive". */
  .round {
    flex: none;
    margin-left: auto;
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    background-color: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 16%, transparent);
    color: ${({ theme }) => theme.colors.warm};
  }

  .star {
    flex: none;
    margin-left: auto;
    align-self: flex-start;
    width: ${u(2.6)};
    height: ${u(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.3)};
    background: rgba(0, 0, 0, 0.35);
    color: ${({ theme }) => theme.text.secondary};
  }

  .star[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.warm};
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${u(0.25)};
    min-width: 0;
  }

  .name {
    font-size: ${u(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Where it stands, then small grey signs of what is steering it. */
  .state {
    display: flex;
    align-items: center;
    gap: ${u(0.35)};
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    min-width: 0;
  }

  .state .where {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state .sign {
    display: inline-flex;
    flex: none;
    font-size: ${u(1.05)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${u(0.5)};
  }

  .buttons button {
    height: ${u(3)};
    border-radius: ${u(1.5)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    color: ${({ theme }) => theme.text.primary};
    background-color: ${({ theme }) => theme.surface.icon};
  }

  .buttons button:disabled {
    opacity: 0.35;
  }
`;

/** What steers the cover, as small grey icons after where it stands -- the wall dashboard's signs. */
const AcpSigns: React.FC<{ entities: AcpEntities }> = ({ entities }) => {
  const t = useT();
  const steering = useSteering(entities);
  const signs = [...(steering.auto ? (['auto'] as const) : []), ...(steering.badge ? [steering.badge] : [])];
  return (
    <>
      {signs.map(kind => (
        <span key={kind} className='sign' title={t(BADGE_LABELS[kind])} aria-label={t(BADGE_LABELS[kind])}>
          <Icon icon={ACP_BADGES[kind].icon} />
        </span>
      ))}
      {steering.sunAway && (
        <span className='sign' title={t('acp_sun_away')} aria-label={t('acp_sun_away')}>
          <Icon icon='mdi:weather-sunny-off' />
        </span>
      )}
    </>
  );
};

/** Back to automatic control while a hand holds the cover: Adaptive Cover Pro's own reset button. */
const AcpResume: React.FC<{ entities: AcpEntities }> = ({ entities }) => {
  const t = useT();
  const { manual } = useSteering(entities);
  if (!manual || !entities.resetManual) return null;
  return (
    <button
      type='button'
      className='round'
      aria-label={t('acp_reset_manual')}
      onPointerDown={stop}
      onPointerUp={stop}
      onClick={event => {
        stop(event);
        void callService('button', 'press', undefined, { entity_id: entities.resetManual });
      }}
    >
      <Icon icon='mdi:window-shutter-auto' />
    </button>
  );
};

const stop = (event: React.SyntheticEvent) => event.stopPropagation();

/** In edit mode, the star a tile has: in or out of the user's favourites. */
const FavoriteStar: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const { personal, updatePersonal } = useLayoutContext();
  const favorite = personal.favorites.includes(entityId);
  return (
    <button
      type='button'
      className='star'
      aria-pressed={favorite}
      aria-label={t(favorite ? 'unfavorite' : 'favorite')}
      onPointerDown={stop}
      onPointerUp={stop}
      onClick={event => {
        stop(event);
        updatePersonal(p => ({ ...p, favorites: toggleIn(p.favorites, entityId, !favorite) }));
      }}
    >
      <Icon icon={favorite ? 'mdi:star' : 'mdi:star-outline'} />
    </button>
  );
};

/**
 * A cover, as the wall dashboard's cover tile draws it: what it is, where
 * it stands -- with Adaptive Cover Pro's signs of what steers it, and its
 * "back to automatic" while a hand holds it -- and up, stop and down. A tap
 * anywhere else moves it the other way, or stops it while it moves; a long
 * press opens its details. A cover Adaptive Cover Pro steers is lit while
 * it shades, any other while it is open.
 */
export const CoverTile: React.FC<{ entityId: string }> = memo(({ entityId }) => {
  const t = useT();
  const { editing } = useUi();
  const entity = useEntity(entityId);
  const entities = useAdaptiveCover(entityId);
  const prefixes = useHassSelector(hass => namePrefixes(entityId, hass).join('\u0000'), '');
  const call = (service: string) => void callService('cover', service, undefined, { entity_id: entityId });
  const press = usePress(
    () => entity && call('toggle'),
    () => openSheet({ kind: 'cover', entityId })
  );
  if (!entity) return null;
  const attributes = entity.attributes as Record<string, unknown>;
  const features = coverFeatures(attributes.supported_features as number | undefined);
  const view = coverView(entity.state, attributes.current_position as number | undefined);
  const stateKey = COVER_STATES[entity.state];
  const where = [stateKey ? t(stateKey) : formatState(getHass(), entity), view.position !== undefined ? `${view.position} %` : '']
    .filter(Boolean)
    .join(' · ');
  const active = coverActive(view, entities ? 'closed' : 'open', true);
  const moving = entity.state === 'opening' ? 'up' : entity.state === 'closing' ? 'down' : null;
  const name = shortName(entity, entityId, prefixes.split('\u0000'));
  return (
    <StyledTile data-on={active} role='button' tabIndex={0} aria-label={name} {...press}>
      <div className='head'>
        <span className='icon'>{moving ? <MovingShade direction={moving} /> : <Icon entity={entity} entityId={entityId} />}</span>
        <span className='text'>
          <span className='name'>{name}</span>
          <span className='state'>
            <span className='where'>{where}</span>
            {entities && <AcpSigns entities={entities} />}
          </span>
        </span>
        {editing ? <FavoriteStar entityId={entityId} /> : entities && <AcpResume entities={entities} />}
      </div>
      <div className='buttons' onPointerDown={stop} onPointerUp={stop} onClick={stop}>
        <button type='button' aria-label={t('cover_up')} disabled={!features.open || !view.canOpen} onClick={() => call('open_cover')}>
          <Icon icon='mdi:arrow-up' />
        </button>
        <button type='button' aria-label={t('cover_stop')} disabled={!features.stop} onClick={() => call('stop_cover')}>
          <Icon icon='mdi:stop' />
        </button>
        <button type='button' aria-label={t('cover_down')} disabled={!features.close || !view.canClose} onClick={() => call('close_cover')}>
          <Icon icon='mdi:arrow-down' />
        </button>
      </div>
    </StyledTile>
  );
});

const position = (entity: ReturnType<typeof useEntity>) => {
  const value = Number(entity?.attributes.current_position);
  return Number.isFinite(value) ? value : null;
};

const StyledButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${u(0.6)};

  button {
    justify-content: center;
    height: ${u(4.2)};
    font-size: ${u(1.5)};
  }
`;

const StyledHero = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${u(1)};

  .now {
    font-size: ${u(2.6)};
    font-weight: 600;
  }

  .target {
    color: ${({ theme }) => theme.text.secondary};
  }
`;

const StyledList = styled(StyledCard)`
  padding: 0 ${u(1.2)};
`;

const AcpDetails: React.FC<{ entities: AcpEntities }> = ({ entities }) => {
  const t = useT();
  const language = useLanguage();
  const steering = useSteering(entities);
  const control = useEntity(entities.control);
  const automatic = useEntity(entities.automatic);
  const target = useEntity(entities.target);
  const status = control ? CONTROL_STATUS[control.state] : undefined;
  const winner = steering.winner ? handlerKey(steering.winner) : undefined;
  return (
    <>
      <StyledList>
        <StyledRow>
          <span className='text'>
            <span className='name'>{t('acp_control')}</span>
            <span className='sub'>
              {[status ? t(status) : control?.state, winner ? t(winner) : undefined, steering.sunAway ? t('acp_sun_away') : undefined]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </span>
          {steering.badge && (
            <span className='end' style={{ color: ACP_BADGES[steering.badge].color }}>
              <Icon icon={ACP_BADGES[steering.badge].icon} />
            </span>
          )}
        </StyledRow>
        {target && (
          <StyledRow>
            <span className='text'>
              <span className='sub'>{t('acp_target')}</span>
            </span>
            <span className='end'>{formatState(getHass(), target)}</span>
          </StyledRow>
        )}
        {steering.manualUntil && (
          <StyledRow>
            <span className='text'>
              <span className='sub'>{t('acp_manual_until')}</span>
            </span>
            <span className='end'>{formatTime(steering.manualUntil, language)}</span>
          </StyledRow>
        )}
        {automatic && (
          <StyledRow>
            <span className='text'>
              <span className='name'>{t('acp_automatic')}</span>
            </span>
            <span className='end'>
              <Switch
                checked={automatic.state === 'on'}
                onChange={on => void callService('switch', on ? 'turn_on' : 'turn_off', undefined, { entity_id: entities.automatic })}
                label={t('acp_automatic')}
              />
            </span>
          </StyledRow>
        )}
      </StyledList>
      {steering.manual && entities.resetManual && (
        <StyledPill
          type='button'
          $tint={theme.colors.success}
          onClick={() => void callService('button', 'press', undefined, { entity_id: entities.resetManual })}
        >
          <Icon className='icon' icon='mdi:window-shutter-auto' />
          {t('acp_reset_manual')}
        </StyledPill>
      )}
    </>
  );
};

/** A cover: how far open, a bar to set it, open, stop and close -- and what Adaptive Cover Pro is doing with it. */
export const CoverSheet: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const entity = useEntity(entityId);
  const entities = useAdaptiveCover(entityId);
  const now = position(entity);
  if (!entity) return null;
  const run = (service: string, data?: Record<string, unknown>) => void callService('cover', service, data, { entity_id: entityId });
  return (
    <Sheet open onClose={closeSheet} title={shortName(entity, entityId)} leading={<Icon entity={entity} entityId={entityId} />}>
      <StyledHero>
        <span className='now'>{now === null ? formatState(getHass(), entity) : `${now} %`}</span>
      </StyledHero>
      {now !== null && (
        <Slider
          value={now}
          color={theme.colors.cover}
          exclusive
          ariaLabel={t('position')}
          onChange={value => run('set_cover_position', { position: value })}
        />
      )}
      <StyledButtons>
        <StyledPill type='button' aria-label={t('open')} onClick={() => run('open_cover')}>
          <Icon icon='mdi:arrow-up' />
        </StyledPill>
        <StyledPill type='button' aria-label={t('stop')} onClick={() => run('stop_cover')}>
          <Icon icon='mdi:stop' />
        </StyledPill>
        <StyledPill type='button' aria-label={t('close')} onClick={() => run('close_cover')}>
          <Icon icon='mdi:arrow-down' />
        </StyledPill>
      </StyledButtons>
      {entities && <AcpDetails entities={entities} />}
    </Sheet>
  );
};
