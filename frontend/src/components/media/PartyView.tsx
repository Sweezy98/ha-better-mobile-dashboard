import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card } from '../../theme/glass';
import Icon from '../base/Icon';
import { StyledCard, StyledPill, StyledRow, Switch } from '../base/ui';
import PartyQr from './PartyQr';
import { callService, useEntity } from '../../ha/store';
import { useT, type T } from '../../lib/i18n';
import { showsParty } from '../../wall/musicAssistant';
import type { Party, PartyError } from '../../hooks/useMusicAssistant';
import theme from '../../theme/theme';

/*
 * Music Assistant's party mode, as Better Wall Dashboard has it: guests
 * joining by a code from their own phones, karaoke, and the Party dashboard
 * on the TV. On a phone the code is shown for those beside it to scan, and
 * the link can be sent to those who are not.
 */

const StyledParty = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(0.8)};

  .code {
    ${card}
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${u(0.7)};
    padding: ${u(1.2)};
    box-shadow: inset 0 0 0 1px color-mix(in srgb, ${theme.colors.warm} 40%, transparent);
  }

  .code .qr {
    width: 100%;
    max-width: ${u(16)};
    aspect-ratio: 1;
  }

  .code .scan {
    font-size: ${u(1.1)};
    font-weight: 600;
    text-align: center;
  }

  .code .hint {
    font-size: ${u(0.9)};
    color: ${({ theme }) => theme.text.secondary};
    text-align: center;
  }

  .error {
    font-size: ${u(0.95)};
    color: ${theme.colors.alert};
  }
`;

const ERRORS: Record<PartyError['code'], Parameters<T>[0]> = {
  needs_token: 'music_party_needs_token',
  no_party: 'music_party_no_plugin',
  failed: 'music_party_failed',
};

/** A TV of Music Assistant's: showing the Party dashboard, or not, on a tap. */
const DisplayRow: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const display = useEntity(id);
  if (!display) return null;
  const shown = showsParty(display);
  const name = (display.attributes.friendly_name as string | undefined) ?? id;
  return (
    <StyledRow>
      <span className='icon' style={shown ? { color: theme.colors.warm } : undefined}>
        <Icon icon='mdi:television-play' />
      </span>
      <span className='text'>
        <span className='name'>{t('music_party_on_display', { name })}</span>
        <span className='sub'>{shown ? t('music_party_shown') : t('music_party_show')}</span>
      </span>
      <Switch
        checked={shown}
        label={name}
        onChange={on =>
          void (on
            ? callService('media_player', 'play_media', { media_content_type: 'dashboard', media_content_id: 'party' }, { entity_id: id })
            : callService('media_player', 'turn_off', undefined, { entity_id: id }))
        }
      />
    </StyledRow>
  );
};

const PartyView: React.FC<{ party: Party }> = ({ party: { party, busy, error, setEnabled, setKaraoke, displays } }) => {
  const t = useT();
  const share = party.url && typeof navigator.share === 'function';
  return (
    <StyledParty>
      {party.enabled && party.url && (
        <div className='code'>
          <span className='qr'>
            <PartyQr payload={party.url} />
          </span>
          <span className='scan'>{t('music_party_scan')}</span>
          <span className='hint'>{t('music_party_scan_hint')}</span>
          {share && (
            <StyledPill
              type='button'
              $tint={theme.colors.warm}
              onClick={() => void navigator.share({ title: t('music_party_mode'), url: party.url! }).catch(() => undefined)}
            >
              <Icon className='icon' icon='mdi:share-variant' />
              {t('share')}
            </StyledPill>
          )}
        </div>
      )}
      <StyledCard>
        <StyledRow>
          <span className='icon' style={party.enabled ? { color: theme.colors.warm } : undefined}>
            <Icon icon='mdi:party-popper' />
          </span>
          <span className='text'>
            <span className='name'>{t('music_party_mode')}</span>
            <span className='sub'>{busy ? t('music_party_switching') : party.enabled ? t('music_party_on') : t('off')}</span>
          </span>
          <Switch checked={party.enabled} label={t('music_party_mode')} onChange={on => !busy && setEnabled(on)} />
        </StyledRow>
        {/* Karaoke and the TV belong to a party: offered only while one runs. */}
        {party.enabled && party.karaoke !== null && (
          <StyledRow>
            <span className='icon' style={party.karaoke ? { color: theme.colors.warm } : undefined}>
              <Icon icon='mdi:microphone-variant' />
            </span>
            <span className='text'>
              <span className='name'>{t('music_party_karaoke')}</span>
              <span className='sub'>{party.karaoke ? t('on') : t('off')}</span>
            </span>
            <Switch checked={party.karaoke} label={t('music_party_karaoke')} onChange={on => !busy && setKaraoke(on)} />
          </StyledRow>
        )}
        {party.enabled && displays.map(id => <DisplayRow key={id} id={id} />)}
      </StyledCard>
      {error && <span className='error'>{t(ERRORS[error.code])}</span>}
    </StyledParty>
  );
};

export default PartyView;
