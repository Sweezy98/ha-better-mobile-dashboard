import { memo, useEffect } from 'react';
import { getHass } from '../../ha/store';
import type { HassEntity } from '../../ha/types';
import { entityIcon } from '../../lib/icons';
import { loadIconSets, needsIconSet, useIconSetsVersion } from '../../lib/iconSets';

/**
 * Where the dev server and the mock get their icons from, when Home
 * Assistant's elements are not on the page. Set only by src/dev, so the
 * production build never carries an icon set of its own.
 */
type Fallback = (name: string) => string | undefined;
let fallback: Fallback | null = null;
export const setIconFallback = (lookup: Fallback): void => {
  fallback = lookup;
};

const FallbackSvg: React.FC<{ icon: string; className?: string }> = ({ icon, className }) => {
  const path = fallback?.(icon);
  return (
    <svg className={className} viewBox='0 0 24 24' width='1em' height='1em' aria-hidden='true' style={{ display: 'block' }}>
      {path && <path d={path} fill='currentColor' />}
    </svg>
  );
};

interface IconProps {
  /** An `mdi:` name. Overrides the entity's own. */
  icon?: string;
  /** Draw the icon Home Assistant would for this entity in its state. */
  entity?: HassEntity;
  entityId?: string;
  className?: string;
}

/**
 * Home Assistant's own icon elements, so an entity looks as it does in Home
 * Assistant: its own icon, or its device class's for its state, with
 * custom icon sets (custom-brand-icons and the like) working too.
 */
const Icon: React.FC<IconProps> = ({ icon, entity, entityId, className }) => {
  const style = { display: 'inline-flex', '--mdc-icon-size': '1em' } as React.CSSProperties;
  const name = icon || entityIcon(entity, entity?.entity_id ?? entityId ?? '');
  // An icon of a set this page has not loaded: load the dashboard's resources, and draw it again once they are.
  const version = useIconSetsVersion();
  const missing = needsIconSet(name);
  useEffect(() => {
    if (missing) void loadIconSets();
  }, [missing]);
  if (entity && !icon && customElements.get('ha-state-icon')) {
    // Not reactive on purpose: the icon redraws when its entity does, and
    // `hass` only lends it the registry and the icon translations.
    return <ha-state-icon key={version} className={className} style={style} hass={getHass()} stateObj={entity} />;
  }
  if (customElements.get('ha-icon')) return <ha-icon key={version} className={className} style={style} icon={name} />;
  return <FallbackSvg icon={name} className={className} />;
};

export default memo(Icon);
