import { useEffect, useState } from 'react';
import { StyledPill } from '../base/ui';
import Icon from '../base/Icon';
import { callService, useEntity } from '../../ha/store';
import { domainOf, shortName } from '../../lib/entities';
import { useT } from '../../lib/i18n';
import { useLayout } from '../../layout/LayoutProvider';
import theme from '../../theme/theme';

/**
 * A door opener -- a lock to unlock or a button to press -- that asks for a
 * second tap first, unless the user turned that off: a door opened by a
 * phone brushing a pocket lets somebody in.
 */
const DoorButton: React.FC<{ entityId: string; label?: string; unlockOnly?: boolean }> = ({ entityId, label, unlockOnly }) => {
  const entity = useEntity(entityId);
  const t = useT();
  const { confirm_unlock } = useLayout();
  const [armed, setArmed] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!armed && !done) return;
    const timer = window.setTimeout(() => {
      setArmed(false);
      setDone(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [armed, done]);
  const press = () => {
    if (confirm_unlock && !armed) {
      navigator.vibrate?.(8);
      return setArmed(true);
    }
    setArmed(false);
    setDone(true);
    if (domainOf(entityId) === 'lock')
      void callService('lock', !unlockOnly && (entity?.attributes.supported_features ?? 0) & 1 ? 'open' : 'unlock', undefined, {
        entity_id: entityId,
      });
    else void callService(domainOf(entityId), 'press', undefined, { entity_id: entityId });
  };
  return (
    <StyledPill
      type='button'
      $tint={armed ? theme.colors.warm : done ? theme.colors.success : undefined}
      $solid={armed}
      onClick={press}
      disabled={!entity}
    >
      <Icon className='icon' icon={done ? 'mdi:check' : 'mdi:door-open'} />
      {armed ? t('tap_again') : (label ?? shortName(entity, entityId))}
    </StyledPill>
  );
};

export default DoorButton;
