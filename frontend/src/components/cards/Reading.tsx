import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import Icon from '../base/Icon';
import { getHass, useEntity, useHassSelector } from '../../ha/store';
import { formatState } from '../../lib/format';
import { isActive, namePrefixes, shortName } from '../../lib/entities';
import { openEntity } from '../../layout/ui';
import { usePress } from '../../hooks/usePress';
import { useT } from '../../lib/i18n';

const StyledReading = styled.button`
  display: flex;
  align-items: center;
  gap: ${u(0.7)};
  min-height: ${u(3.4)};
  min-width: 0;
  text-align: left;
  touch-action: manipulation;

  .icon {
    flex: none;
    font-size: ${u(1.3)};
    color: ${({ theme }) => theme.text.secondary};
  }

  &[data-on='true'] .icon {
    color: ${({ theme }) => theme.colors.warm};
  }

  .name {
    flex: 1;
    min-width: 0;
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .value {
    flex: none;
    font-size: ${u(1.05)};
    font-weight: 600;
  }
`;

/** A sensor as one line: what it measures and the value. A tap shows its last day. */
const Reading: React.FC<{ entityId: string }> = ({ entityId }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const prefixes = useHassSelector(hass => namePrefixes(entityId, hass).join('\u0000'), '');
  const press = usePress(
    () => openEntity(entityId),
    () => openEntity(entityId)
  );
  if (!entity) return null;
  return (
    <StyledReading type='button' data-on={entityId.startsWith('binary_sensor.') && isActive(entity)} {...press}>
      <span className='icon'>
        <Icon entity={entity} entityId={entityId} />
      </span>
      <span className='name'>{shortName(entity, entityId, prefixes.split('\u0000'))}</span>
      <span className='value'>{formatState(getHass(), entity, t)}</span>
    </StyledReading>
  );
};

export default memo(Reading);
