import { useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import { StyledCard, StyledLabel, StyledPill, StyledRow, StyledRowButton, StyledSegments } from '../base/ui';
import { StyledHint } from '../base/OrderList';
import HaSelector from '../editor/ha/HaSelector';
import { useHaControls } from '../editor/ha/useHaControls';
import { useT } from '../../lib/i18n';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { closeSheet } from '../../layout/ui';
import { useImageUrl } from '../../hooks/useImageUrl';
import { openEditor } from '../../panel/navigate';
import backgroundUrl from '../../assets/background.jpg';
import lightBackgroundUrl from '../../assets/background-light.jpg';
import { useDarkMode } from '../../theme/useDarkMode';
import theme from '../../theme/theme';

const StyledList = styled(StyledCard)`
  padding: 0 ${u(1.2)};
`;

const StyledPreview = styled.div`
  position: relative;
  height: ${u(11)};
  border-radius: ${u(1.4)};
  overflow: hidden;
  background: var(--bmd-page) center / cover no-repeat;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(var(--bmd-dim), calc(var(--dim) * var(--bmd-dim-scale)));
  }
`;

const StyledPicker = styled.div`
  /* Home Assistant's media picker, in the sheet's colours. */
  --mdc-theme-surface: transparent;
  --ha-card-background: rgba(var(--bmd-ink), 0.04);
  color: ${({ theme }) => theme.text.primary};

  input {
    width: 100%;
    box-sizing: border-box;
    padding: ${u(1)} ${u(1.1)};
    border-radius: ${u(1)};
    border: 1px solid rgba(var(--bmd-ink), 0.12);
    background: rgba(var(--bmd-ink), 0.04);
    color: inherit;
    font: inherit;
    font-size: ${u(1.05)};
  }
`;

const DIMS = [0.4, 0.55, 0.7, 0.8, 0.9];
const BLURS = [0, 4, 10, 20];

/**
 * The user's own settings, on their phone: the picture behind everything,
 * and their favourites back to the admin's start. What the house shows --
 * pages, rooms, openings -- is set up in the editor, which an admin opens
 * from here.
 */
const CustomizeSheet: React.FC = () => {
  const t = useT();
  const ha = useHaControls();
  const { personal, updatePersonal, view, resetPersonal, isAdmin } = useLayoutContext();
  const [note, setNote] = useState('');
  const background = personal.background;
  const image = useImageUrl(background.image, useDarkMode() ? backgroundUrl : lightBackgroundUrl);
  const setBackground = (patch: Partial<typeof background>) =>
    updatePersonal(current => ({ ...current, background: { ...current.background, ...patch } }));
  const fromMedia = background.image.startsWith('media-source://');

  return (
    <Sheet open onClose={closeSheet} title={t('settings')}>
      <StyledLabel>{t('background')}</StyledLabel>
      <StyledPreview
        style={
          {
            backgroundImage: image ? `url("${image}")` : undefined,
            filter: background.blur ? `blur(${background.blur / 4}px)` : undefined,
            '--dim': background.dim,
          } as React.CSSProperties
        }
      />
      <StyledPicker>
        {ha ? (
          <HaSelector
            selector={{ media: { accept: ['image/*'] } }}
            value={fromMedia ? { media_content_id: background.image, media_content_type: 'image/jpeg' } : undefined}
            label={t('background_pick')}
            onChange={next => setBackground({ image: (next as { media_content_id?: string } | null)?.media_content_id ?? '' })}
          />
        ) : (
          <input
            type='url'
            value={fromMedia ? '' : background.image}
            placeholder='/local/phone.jpg'
            onChange={event => setBackground({ image: event.target.value.trim() })}
            aria-label={t('background_pick')}
          />
        )}
      </StyledPicker>
      {ha && (
        <StyledPicker>
          <input
            type='url'
            value={fromMedia ? '' : background.image}
            placeholder={t('background_url')}
            onChange={event => setBackground({ image: event.target.value.trim() })}
            aria-label={t('background_url')}
          />
        </StyledPicker>
      )}
      {background.image && (
        <StyledPill type='button' onClick={() => setBackground({ image: '' })} style={{ alignSelf: 'flex-start' }}>
          <Icon className='icon' icon='mdi:image-refresh-outline' />
          {t('background_default')}
        </StyledPill>
      )}

      <StyledLabel>{t('background_dim')}</StyledLabel>
      <StyledSegments>
        {DIMS.map(value => (
          <button
            key={value}
            type='button'
            aria-pressed={Math.abs(background.dim - value) < 0.01}
            onClick={() => setBackground({ dim: value })}
          >
            {Math.round(value * 100)}%
          </button>
        ))}
      </StyledSegments>

      <StyledLabel>{t('background_blur')}</StyledLabel>
      <StyledSegments>
        {BLURS.map(value => (
          <button key={value} type='button' aria-pressed={background.blur === value} onClick={() => setBackground({ blur: value })}>
            {value ? t(value > 10 ? 'blur_strong' : value > 4 ? 'blur_medium' : 'blur_light') : t('blur_none')}
          </button>
        ))}
      </StyledSegments>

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
              <StyledPill type='button' $tint={theme.colors.alert} onClick={() => void resetPersonal().then(() => setNote(t('saved')))}>
                <Icon className='icon' icon='mdi:restore' />
              </StyledPill>
            </span>
          </StyledRow>
        )}
        {isAdmin && (
          <StyledRowButton onClick={openEditor}>
            <span className='icon'>
              <Icon icon='mdi:cellphone-cog' />
            </span>
            <span className='text'>
              <span className='name'>{t('open_editor')}</span>
              <span className='sub' style={{ whiteSpace: 'normal' }}>
                {t('open_editor_hint')}
              </span>
            </span>
            <span className='end'>
              <Icon icon='mdi:chevron-right' />
            </span>
          </StyledRowButton>
        )}
      </StyledList>
      {note && <StyledHint style={{ color: theme.colors.success, textAlign: 'center' }}>{note}</StyledHint>}
    </Sheet>
  );
};

export default CustomizeSheet;
