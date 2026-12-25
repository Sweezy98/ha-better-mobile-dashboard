import styled from 'styled-components';
import { u } from '../../theme/theme';
import Icon from './Icon';
import { StyledCard, StyledPill, StyledRow, Switch } from './ui';
import { useEntity } from '../../ha/store';
import { useT } from '../../lib/i18n';
import { shortName } from '../../lib/entities';
import theme from '../../theme/theme';

export const StyledList = styled(StyledCard)`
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

export const StyledHint = styled.p`
  font-size: ${u(0.95)};
  line-height: 1.4;
  color: ${({ theme }) => theme.text.secondary};
  padding: 0 ${u(0.2)};
`;

const StyledDivider = styled.div`
  height: 0;
  margin: 0 ${u(-0.8)} 0 ${u(-1.2)};
  border-top: 2px dashed rgba(var(--bmd-ink), 0.14);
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
export function OrderList<T extends string>({ items, off, label, icon, onMove, onShow, cut }: OrderListProps<T>) {
  const t = useT();
  let visible = 0;
  return (
    <StyledList>
      {items.map((item, index) => {
        const shown = !off.includes(item);
        if (shown) visible++;
        const line = cut !== undefined && shown && visible === cut + 1;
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

export const HiddenRow: React.FC<{ entityId: string; onShow: () => void }> = ({ entityId, onShow }) => {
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
