import styled from 'styled-components';
import { u } from '../../theme/theme';
import { glass } from '../../theme/glass';
import { StyledPill } from '../base/ui';
import Icon from '../base/Icon';
import { openSheet, setEditing, useUi } from '../../layout/ui';
import { useT } from '../../lib/i18n';
import theme from '../../theme/theme';

const StyledBar = styled.div`
  position: absolute;
  left: max(${u(1)}, env(safe-area-inset-left));
  right: max(${u(1)}, env(safe-area-inset-right));
  bottom: max(${u(1)}, env(safe-area-inset-bottom));
  z-index: 11;
  max-width: ${u(40)};
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: ${u(0.8)};
  padding: ${u(0.75)} ${u(0.75)} ${u(0.75)} ${u(1.4)};
  border-radius: ${u(2.6)};
  ${glass('rgba(40, 32, 18, 0.8)', 22)}

  p {
    flex: 1;
    min-width: 0;
    font-size: ${u(0.95)};
    line-height: 1.35;
    color: ${({ theme }) => theme.text.secondary};
  }
`;

/** Over the bottom bar while editing: what editing does, the rest of the settings, and done. */
const EditBar: React.FC = () => {
  const t = useT();
  const { editing } = useUi();
  if (!editing) return null;
  return (
    <StyledBar>
      <p>{t('customize_hint')}</p>
      <StyledPill type='button' onClick={() => openSheet({ kind: 'customize' })}>
        <Icon className='icon' icon='mdi:tune-variant' />
      </StyledPill>
      <StyledPill type='button' $tint={theme.colors.warm} $solid onClick={() => setEditing(false)}>
        {t('done')}
      </StyledPill>
    </StyledBar>
  );
};

export default EditBar;
