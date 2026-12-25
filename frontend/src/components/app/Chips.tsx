import styled from 'styled-components';
import { u } from '../../theme/theme';
import { glass, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { getHass, useHassSelector, useIsAdmin } from '../../ha/store';
import type { Hass } from '../../ha/types';
import { batteryLevel, domainOf, isListed, isListedDiagnostic } from '../../lib/entities';
import { openingIds } from '../../lib/openings';
import { countOpen } from '../../wall/openings';
import { badgeShown, haColor } from '../../lib/status';
import { useNow } from '../../hooks/useNow';
import { formatState, entityPicture } from '../../lib/format';
import { useT } from '../../lib/i18n';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { goTo, openEntity, openSheet, useUi } from '../../layout/ui';
import { move, toggleIn } from '../../layout/order';
import type { ChipId, Config, StatusBadge } from '../../layout/types';
import { useNotifications } from '../../hooks/useNotifications';
import theme from '../../theme/theme';

/**
 * One line that scrolls sideways when the chips are many, centred when
 * they fit -- three lines of chips would push the page off the screen.
 * Centred by auto margins on the ends, not by justify-content: centring
 * an overflowing row pushes its start out of reach on the left.
 */
const StyledChips = styled.div`
  display: flex;
  gap: ${u(0.6)};
  overflow-x: auto;
  margin: 0 calc(-1 * var(--page-pad));
  padding: ${u(0.1)} var(--page-pad) ${u(0.3)};
  scrollbar-width: none;
  overscroll-behavior-x: contain;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex: none;
  }

  > :first-child {
    margin-left: auto;
  }

  > :last-child {
    margin-right: auto;
  }
`;

const StyledChip = styled.button`
  ${({ theme }) => glass(theme.surface.base)}
  ${pressable}
  box-shadow: none;
  display: inline-flex;
  align-items: center;
  gap: ${u(0.45)};
  height: ${u(3)};
  padding: 0 ${u(1)} 0 ${u(0.5)};
  border-radius: ${u(1.5)};
  font-size: ${u(0.98)};
  font-weight: 600;
  white-space: nowrap;

  .chip-icon {
    width: ${u(2.1)};
    height: ${u(2.1)};
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.15)};
    color: var(--chip, ${({ theme }) => theme.text.secondary});
    background: color-mix(in srgb, var(--chip, rgb(var(--bmd-ink))) 18%, transparent);
  }

  .avatars {
    display: inline-flex;
  }

  .avatars img,
  .avatars .initial {
    width: ${u(2.1)};
    height: ${u(2.1)};
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--bmd-ring-chip);
    background: ${({ theme }) => theme.surface.icon};
    font-size: ${u(0.85)};
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .avatars > * + * {
    margin-left: ${u(-0.7)};
  }

  &[data-off='true'] {
    opacity: 0.4;
  }
`;

interface ChipData {
  /** Nothing to say: the chip is not drawn (unless editing). */
  hidden: boolean;
  icon: string;
  color?: string;
  text: string;
  onClick: () => void;
}

function count(hass: Hass, hidden: ReadonlySet<string>, test: (id: string) => boolean, listed = isListed): number {
  let n = 0;
  for (const id in hass.states) if (test(id) && listed(id, hass, hass.states, hidden)) n++;
  return n;
}

/** Every chip's figures, in one pass, as one comparable string. */
function chipFigures(hass: Hass, layout: Config, hidden: ReadonlySet<string>): string {
  const states = hass.states;
  let alarm = '';
  const openings = openingIds(hass, layout, hidden);
  const open = countOpen(openings.map(id => ({ entityId: id, state: states[id]?.state })));
  for (const id in states) if (domainOf(id) === 'alarm_control_panel' && !alarm && isListed(id, hass, states, hidden)) alarm = id;
  const lights = count(hass, hidden, id => domainOf(id) === 'light' && states[id].state === 'on' && !states[id].attributes.entity_id);
  const media = count(hass, hidden, id => domainOf(id) === 'media_player' && states[id].state === 'playing');
  const updates = hass.user?.is_admin
    ? count(hass, new Set(), id => domainOf(id) === 'update' && states[id].state === 'on', isListedDiagnostic)
    : 0;
  const batteries = count(
    hass,
    hidden,
    id => {
      const level = batteryLevel(states[id]);
      return level !== null && level <= layout.battery_threshold;
    },
    isListedDiagnostic
  );
  return [alarm, open, lights, media, updates, batteries].join('|');
}

/** The people chip: who is home, as their pictures. */
const PeopleChip: React.FC<{ editing: boolean; off: boolean; controls?: React.ReactNode }> = ({ editing, off, controls }) => {
  const t = useT();
  const joined = useHassSelector(
    hass =>
      Object.keys(hass.states)
        .filter(id => id.startsWith('person.'))
        .map(id => `${id}:${hass.states[id].state}`)
        .join(','),
    ''
  );
  const people = joined ? joined.split(',').map(item => item.split(':')) : [];
  const home = people.filter(([, state]) => state === 'home');
  // The faces of who is home; with nobody home, it says so. Only a house without people has no chip.
  if (!people.length && !editing) return null;
  const hass = getHass();
  return (
    <StyledChip type='button' data-off={off} onClick={() => !editing && openSheet({ kind: 'people' })}>
      {!home.length && people.length > 0 && (
        <span className='chip-icon'>
          <Icon icon='mdi:home-export-outline' />
        </span>
      )}
      {home.length > 0 && (
        <span className='avatars'>
          {home.slice(0, 3).map(([id]) => {
            const entity = hass?.states[id];
            const picture = entityPicture(hass, entity);
            return picture ? (
              <img key={id} src={picture} alt='' />
            ) : (
              <span key={id} className='initial'>
                {((entity?.attributes.friendly_name as string | undefined) ?? '?').charAt(0)}
              </span>
            );
          })}
        </span>
      )}
      {home.length ? t('n_home', { n: home.length }) : people.length ? t('nobody_home') : t('chip_people')}
      {controls}
    </StyledChip>
  );
};

/**
 * A status badge: a mode while it is on, a door while it is open, the next
 * bin collection while it is near -- its own name and its state, in its
 * colour. Tapped, the entity's details.
 */
const StatusChip: React.FC<{ badge: StatusBadge; editing: boolean }> = ({ badge, editing }) => {
  const entity = useHassSelector(hass => hass.states[badge.entity], undefined);
  const now = useNow();
  if (!entity) return null;
  const shown = badgeShown(badge, entity.state, now);
  if (!shown && !editing) return null;
  const name = badge.name || ((entity.attributes.friendly_name as string | undefined) ?? badge.entity);
  // A mode says its name; what counts down says when.
  const text = badge.when === 'on' ? name : `${name} · ${formatState(getHass(), entity)}`;
  const color = haColor(badge.color) ?? theme.colors.accent;
  return (
    <StyledChip
      type='button'
      data-off={editing && !shown}
      style={{ '--chip': color } as React.CSSProperties}
      onClick={() => openEntity(badge.entity)}
    >
      <span className='chip-icon'>{badge.icon ? <Icon icon={badge.icon} /> : <Icon entity={entity} entityId={badge.entity} />}</span>
      {text}
    </StyledChip>
  );
};

/**
 * The house's state in a row of chips under the title -- each only while it
 * has something to say, so the row is short when all is well. In edit mode
 * every chip shows, with its place and whether it is wanted.
 */
const Chips: React.FC = () => {
  const t = useT();
  const { editing } = useUi();
  const { config: layout, hidden, updateConfig } = useLayoutContext();
  // Arranging the chips is the house's, not one phone's: admins only.
  const arranging = editing && updateConfig !== null;
  const update = updateConfig ?? (() => undefined);
  const isAdmin = useIsAdmin();
  const notifications = useNotifications();
  const figures = useHassSelector(hass => chipFigures(hass, layout, hidden), '');
  const [alarmId, open, lights, media, updates, batteries] = figures.split('|');
  const alarm = useHassSelector(hass => (alarmId ? hass.states[alarmId] : undefined), undefined);

  const data: Record<ChipId, ChipData> = {
    people: { hidden: false, icon: '', text: '', onClick: () => undefined },
    alarm: {
      hidden: !alarm,
      icon: alarm?.state === 'disarmed' ? 'mdi:shield-off-outline' : 'mdi:shield-lock',
      color: alarm?.state === 'triggered' ? theme.colors.alert : alarm?.state === 'disarmed' ? undefined : theme.colors.success,
      text: alarm ? formatState(getHass(), alarm) : t('alarm'),
      onClick: () => goTo('security'),
    },
    openings: {
      // Only while something is open: all closed is the quiet case.
      hidden: !Number(open),
      icon: 'mdi:window-open-variant',
      color: theme.colors.alert,
      text: t('n_open', { n: open }),
      onClick: () => openSheet({ kind: 'openings' }),
    },
    lights: {
      hidden: !Number(lights),
      icon: 'mdi:lightbulb-on',
      color: theme.colors.warm,
      text: t('n_lights', { n: lights }),
      onClick: () => goTo('rooms'),
    },
    media: {
      hidden: !Number(media),
      icon: 'mdi:music',
      color: theme.colors.media,
      text: t('n_playing', { n: media }),
      onClick: () => goTo('media'),
    },
    updates: {
      hidden: !Number(updates) || !isAdmin,
      icon: 'mdi:package-up',
      color: theme.colors.accent,
      text: t('n_updates', { n: updates }),
      onClick: () => goTo('system'),
    },
    batteries: {
      hidden: !Number(batteries),
      icon: 'mdi:battery-alert-variant-outline',
      color: theme.colors.alert,
      text: t('n_low', { n: batteries }),
      onClick: () => goTo('system'),
    },
    notifications: {
      hidden: !notifications.length,
      icon: 'mdi:bell-badge',
      color: theme.colors.accent,
      text: t('n_notifications', { n: notifications.length }),
      onClick: () => openSheet({ kind: 'notifications' }),
    },
  };

  const chips = layout.home.chips;
  const controls = (id: ChipId, off: boolean) =>
    arranging && (
      <>
        <Icon icon='mdi:chevron-left' className='move' />
        <span
          role='button'
          aria-label={t(off ? 'unhide' : 'hide')}
          onClick={event => {
            event.stopPropagation();
            update(l => ({ ...l, home: { ...l.home, hidden_chips: toggleIn(l.home.hidden_chips, id, !off) } }));
          }}
        >
          <Icon icon={off ? 'mdi:eye-off' : 'mdi:eye'} />
        </span>
      </>
    );

  return (
    <StyledChips data-editing={arranging}>
      {layout.home.status.map(badge => (
        <StatusChip key={badge.entity} badge={badge} editing={arranging} />
      ))}
      {chips.map(id => {
        const off = layout.home.hidden_chips.includes(id);
        if (off && !arranging) return null;
        const moveLeft = () => update(l => ({ ...l, home: { ...l.home, chips: move(l.home.chips, id, -1) } }));
        if (id === 'people') return <PeopleChip key={id} editing={arranging} off={off} controls={controls(id, off)} />;
        const chip = data[id];
        if (chip.hidden && !arranging) return null;
        return (
          <StyledChip
            key={id}
            type='button'
            data-off={arranging && (off || chip.hidden)}
            style={chip.color ? ({ '--chip': chip.color } as React.CSSProperties) : undefined}
            onClick={arranging ? moveLeft : chip.onClick}
            aria-label={arranging ? `${t(`chip_${id}`)} – ${t('move_up')}` : undefined}
          >
            <span className='chip-icon'>
              <Icon icon={chip.icon} />
            </span>
            {arranging && chip.hidden ? t(`chip_${id}`) : chip.text}
            {controls(id, off)}
          </StyledChip>
        );
      })}
    </StyledChips>
  );
};

export default Chips;
