import styled from 'styled-components';
import { u } from '../../theme/theme';
import { glass, pressable } from '../../theme/glass';
import Icon from '../base/Icon';
import { useT } from '../../lib/i18n';
import { setEditing, useUi } from '../../layout/ui';
import { toggleHaMenu } from '../../lib/actions';
import { useNarrow } from '../../panel/mode';

const StyledHeader = styled.header`
  display: grid;
  grid-template-columns: ${u(3.6)} minmax(0, 1fr) ${u(3.6)};
  align-items: center;
  gap: ${u(0.6)};
  padding-top: ${u(0.6)};

  .title {
    text-align: center;
    min-width: 0;
  }

  .eyebrow {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
    margin-bottom: ${u(0.2)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  h1 {
    font-size: ${u(2.1)};
    font-weight: 600;
    letter-spacing: -0.01em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const StyledRound = styled.button`
  ${({ theme }) => glass(theme.surface.base)}
  ${pressable}
  box-shadow: none;
  width: ${u(3.6)};
  height: ${u(3.6)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${u(1.6)};
  color: ${({ theme }) => theme.text.secondary};

  &[aria-pressed='true'] {
    color: #111;
    background: ${({ theme }) => theme.colors.warm};
    border-color: transparent;
  }
`;

interface PageHeaderProps {
  title: string;
  eyebrow?: string;
  /** Replaces the menu button: a room's way back to the list. */
  onBack?: () => void;
  /** Whether this page has anything to edit. */
  editable?: boolean;
}

/**
 * The page's name, large and centred. Left, Home Assistant's menu -- on a
 * phone its sidebar is a drawer, and the dashboard is full screen -- or the
 * way back out of a room. Right, the pencil that turns on edit mode.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({ title, eyebrow, onBack, editable = false }) => {
  const t = useT();
  const { editing } = useUi();
  const narrow = useNarrow();
  return (
    <StyledHeader>
      {onBack ? (
        <StyledRound type='button' aria-label={t('back')} onClick={onBack}>
          <Icon icon='mdi:chevron-left' />
        </StyledRound>
      ) : narrow ? (
        <StyledRound type='button' aria-label={t('ha_menu')} onClick={() => toggleHaMenu()}>
          <Icon icon='mdi:menu' />
        </StyledRound>
      ) : (
        <span />
      )}
      <div className='title'>
        {eyebrow && <div className='eyebrow'>{eyebrow}</div>}
        <h1>{title}</h1>
      </div>
      {editable ? (
        <StyledRound type='button' aria-label={t(editing ? 'done' : 'edit')} aria-pressed={editing} onClick={() => setEditing(!editing)}>
          <Icon icon={editing ? 'mdi:check' : 'mdi:pencil-outline'} />
        </StyledRound>
      ) : (
        <span />
      )}
    </StyledHeader>
  );
};

/** A page's column: as wide as a phone, centred on anything wider. */
export const StyledPage = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1.8)};
  width: 100%;
  max-width: ${u(52)};
  margin: 0 auto;
`;
