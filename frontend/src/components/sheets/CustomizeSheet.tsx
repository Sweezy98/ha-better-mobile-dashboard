import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import { StyledCard, StyledLabel, StyledPill, StyledRow, StyledSegments, Switch } from '../base/ui';
import { useEntity, useHassSelector } from '../../ha/store';
import { useT } from '../../lib/i18n';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { closeSheet } from '../../layout/ui';
import { move, toggleIn } from '../../layout/order';
import { MAX_NAV_PAGES } from '../../layout/types';
import { PAGE_ICONS } from '../app/BottomNav';
import { orderedAreas, shortName } from '../../lib/entities';
import theme from '../../theme/theme';

const StyledList = styled(StyledCard)`
  padding: 0 ${u(0.8)} 0 ${u(1.2)};
`;

const StyledMove = styled.span`
  display: flex;
  gap: ${u(0.2)};

  button {
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    color: ${({ theme }) => theme.text.secondary};
  }

  button:disabled {
    opacity: 0.25;
  }
`;

const StyledHint = styled.p`
  font-size: ${u(0.95)};
  line-height: 1.4;
  color: ${({ theme }) => theme.text.secondary};
  padding: 0 ${u(0.2)};
`;

const StyledDivider = styled.div`
  height: 0;
  margin: 0 ${u(-0.8)} 0 ${u(-1.2)};
  border-top: 2px dashed rgba(255, 255, 255, 0.14);
`;

interface OrderListProps<T extends string> {
  items: T[];
  off: T[];
  label: (item: T) => string;
  icon?: (item: T) => string;
  onMove: (item: T, step: -1 | 1) => void;
  onShow: (item: T, show: boolean) => void;
  /** A line after this many visible items: where the bottom bar ends. */
  cut?: number;
}

/** A list to put in order and to switch items of on and off. */
function OrderList<T extends string>({ items, off, label, icon, onMove, onShow, cut }: OrderListProps<T>) {
  const t = useT();
  let visible = 0;
  return (
    <StyledList>
      {items.map((item, index) => {
        const shown = !off.includes(item);
        if (shown) visible++;
        const line = cut !== undefined && shown && visible === cut + 1 && items.filter(i => !off.includes(i)).length > MAX_NAV_PAGES;
        return (
          <div key={item}>
            {line && <StyledDivider />}
            <StyledRow>
              {icon && (
                <span className='icon'>
                  <Icon icon={icon(item)} />
                </span>
              )}
              <span className='text'>
                <span className='name' style={shown ? undefined : { color: theme.text.muted }}>
                  {label(item)}
                </span>
              </span>
              <span className='end'>
                <StyledMove>
                  <button type='button' aria-label={t('move_up')} disabled={index === 0} onClick={() => onMove(item, -1)}>
                    <Icon icon='mdi:chevron-up' />
                  </button>
                  <button type='button' aria-label={t('move_down')} disabled={index === items.length - 1} onClick={() => onMove(item, 1)}>
                    <Icon icon='mdi:chevron-down' />
                  </button>
                </StyledMove>
                <Switch checked={shown} onChange={value => onShow(item, value)} label={label(item)} />
              </span>
            </StyledRow>
          </div>
        );
      })}
    </StyledList>
  );
}

const HiddenRow: React.FC<{ entityId: string; onShow: () => void }> = ({ entityId, onShow }) => {
  const entity = useEntity(entityId);
  const t = useT();
  return (
    <StyledRow>
      <span className='icon'>
        <Icon entity={entity} entityId={entityId} />
      </span>
      <span className='text'>
        <span className='name'>{shortName(entity, entityId)}</span>
        <span className='sub'>{entityId}</span>
      </span>
      <span className='end'>
        <StyledPill type='button' onClick={onShow}>
          {t('unhide')}
        </StyledPill>
      </span>
    </StyledRow>
  );
};

/**
 * Everything that can be arranged, in one place: the pages and the bar,
 * the home page's blocks and chips, the rooms, what is hidden -- and, for
 * an admin, making this arrangement everyone's default.
 */
const CustomizeSheet: React.FC = () => {
  const t = useT();
  const { layout, update, view, reset, saveDefault } = useLayoutContext();
  const [note, setNote] = useState<string | null>(null);
  const areas = useHassSelector(hass => hass.areas, {});
  const floors = useHassSelector(hass => hass.floors, {});
  const roomIds = useMemo(
    () => orderedAreas({ areas, floors, entities: {}, devices: {} }, layout.rooms.order, new Set(), true).map(area => area.area_id),
    [areas, floors, layout.rooms.order]
  );

  return (
    <Sheet open onClose={closeSheet} title={t('customize')}>
      <StyledHint>{t('customize_hint')}</StyledHint>

      <StyledLabel>{t('pages')}</StyledLabel>
      <OrderList
        items={layout.pages}
        off={layout.hidden_pages}
        label={page => t(`page_${page}`)}
        icon={page => PAGE_ICONS[page]}
        cut={MAX_NAV_PAGES - 1}
        onMove={(page, step) => update(l => ({ ...l, pages: move(l.pages, page, step) }))}
        onShow={(page, show) =>
          update(l => {
            const hidden = toggleIn(l.hidden_pages, page, !show);
            // At least one page, or there is no bar to get them back from.
            return hidden.length >= l.pages.length ? l : { ...l, hidden_pages: hidden };
          })
        }
      />
      <StyledHint>{t('pages_hint')}</StyledHint>

      <StyledLabel>{t('home_sections')}</StyledLabel>
      <OrderList
        items={layout.home.sections}
        off={layout.home.hidden_sections}
        label={section => t(`section_${section}`)}
        onMove={(section, step) => update(l => ({ ...l, home: { ...l.home, sections: move(l.home.sections, section, step) } }))}
        onShow={(section, show) =>
          update(l => ({ ...l, home: { ...l.home, hidden_sections: toggleIn(l.home.hidden_sections, section, !show) } }))
        }
      />

      <StyledLabel>{t('chips')}</StyledLabel>
      <OrderList
        items={layout.home.chips}
        off={layout.home.hidden_chips}
        label={chip => t(`chip_${chip}`)}
        onMove={(chip, step) => update(l => ({ ...l, home: { ...l.home, chips: move(l.home.chips, chip, step) } }))}
        onShow={(chip, show) => update(l => ({ ...l, home: { ...l.home, hidden_chips: toggleIn(l.home.hidden_chips, chip, !show) } }))}
      />

      {roomIds.length > 0 && (
        <>
          <StyledLabel>{t('rooms_order')}</StyledLabel>
          <OrderList
            items={roomIds}
            off={layout.rooms.hidden}
            label={id => areas[id]?.name ?? id}
            icon={id => areas[id]?.icon || 'mdi:texture-box'}
            onMove={(id, step) => update(l => ({ ...l, rooms: { ...l.rooms, order: move(roomIds, id, step) } }))}
            onShow={(id, show) => update(l => ({ ...l, rooms: { ...l.rooms, hidden: toggleIn(l.rooms.hidden, id, !show) } }))}
          />
        </>
      )}

      <StyledLabel>{t('hidden_items')}</StyledLabel>
      {layout.hidden_entities.length ? (
        <StyledList>
          {layout.hidden_entities.map(id => (
            <HiddenRow
              key={id}
              entityId={id}
              onShow={() => update(l => ({ ...l, hidden_entities: l.hidden_entities.filter(other => other !== id) }))}
            />
          ))}
        </StyledList>
      ) : (
        <StyledHint>{t('hidden_none')}</StyledHint>
      )}

      <StyledLabel>{t('battery_threshold')}</StyledLabel>
      <StyledSegments>
        {[10, 15, 20, 25, 30, 40].map(value => (
          <button
            key={value}
            type='button'
            aria-pressed={layout.battery_threshold === value}
            onClick={() => update(l => ({ ...l, battery_threshold: value }))}
          >
            {value}%
          </button>
        ))}
      </StyledSegments>

      <StyledList>
        <StyledRow>
          <span className='text'>
            <span className='name'>{t('confirm_unlock')}</span>
            <span className='sub' style={{ whiteSpace: 'normal' }}>
              {t('confirm_unlock_hint')}
            </span>
          </span>
          <span className='end'>
            <Switch
              checked={layout.confirm_unlock}
              onChange={value => update(l => ({ ...l, confirm_unlock: value }))}
              label={t('confirm_unlock')}
            />
          </span>
        </StyledRow>
      </StyledList>

      {(view?.custom || view?.is_admin) && (
        <StyledList>
          {view?.custom && (
            <StyledRow>
              <span className='text'>
                <span className='name'>{t('reset_layout')}</span>
                <span className='sub' style={{ whiteSpace: 'normal' }}>
                  {t('reset_hint')}
                </span>
              </span>
              <span className='end'>
                <StyledPill type='button' $tint={theme.colors.alert} onClick={() => void reset().then(() => setNote(t('saved')))}>
                  <Icon className='icon' icon='mdi:restore' />
                </StyledPill>
              </span>
            </StyledRow>
          )}
          {view?.is_admin && (
            <StyledRow>
              <span className='text'>
                <span className='name'>{t('make_default')}</span>
                <span className='sub' style={{ whiteSpace: 'normal' }}>
                  {t('make_default_hint')}
                </span>
              </span>
              <span className='end'>
                <StyledPill
                  type='button'
                  $tint={theme.colors.accent}
                  onClick={() => void saveDefault().then(() => setNote(t('saved_default')))}
                >
                  <Icon className='icon' icon='mdi:account-group' />
                </StyledPill>
              </span>
            </StyledRow>
          )}
        </StyledList>
      )}
      {note && <StyledHint style={{ color: theme.colors.success, textAlign: 'center' }}>{note}</StyledHint>}
    </Sheet>
  );
};

export default CustomizeSheet;
