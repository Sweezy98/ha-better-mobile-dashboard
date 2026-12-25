import { useState } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card, pressable } from '../../theme/glass';
import Sheet from '../base/Sheet';
import Icon from '../base/Icon';
import Slider from '../base/Slider';
import { StyledIconButton, StyledSegments } from '../base/ui';
import { useT } from '../../lib/i18n';
import { closeSheet, openSheet } from '../../layout/ui';
import {
  useMaQueue,
  useMusicAssistant,
  useMusicLibrary,
  useNowPlaying,
  useParty,
  useSignedImages,
  type MusicAssistant,
} from '../../hooks/useMusicAssistant';
import PartyView from './PartyView';
import { LIBRARY_KINDS, queueItemFree, type LibraryKind, type MusicItem } from '../../wall/musicAssistant';
import theme from '../../theme/theme';

const StyledNow = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1)};

  .art {
    width: min(100%, ${u(22)});
    aspect-ratio: 1;
    align-self: center;
    border-radius: ${u(1.6)};
    background: ${({ theme }) => theme.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(5)};
    color: ${({ theme }) => theme.text.muted};
    box-shadow: 0 ${u(1)} ${u(3)} rgba(0, 0, 0, 0.45);
  }

  .title {
    font-size: ${u(1.4)};
    font-weight: 600;
    text-align: center;
  }

  .artist {
    text-align: center;
    color: ${({ theme }) => theme.text.secondary};
    margin-top: ${u(-0.6)};
  }

  .transport {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: ${u(1.6)};
  }
`;

const StyledPlayers = styled.div`
  display: flex;
  gap: ${u(0.5)};
  overflow-x: auto;
  margin: 0 ${u(-1.6)};
  padding: 0 ${u(1.6)};
  scrollbar-width: none;
  touch-action: pan-x;

  &::-webkit-scrollbar {
    display: none;
  }

  button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
    padding: ${u(0.6)} ${u(1)};
    border-radius: ${u(1.5)};
    font-size: ${u(0.95)};
    font-weight: 600;
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  button[aria-pressed='true'] {
    color: var(--bmd-strong);
    background: color-mix(in srgb, ${({ theme }) => theme.colors.media} 40%, transparent);
  }

  .playing {
    color: ${({ theme }) => theme.colors.media};
  }
`;

const StyledSearch = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: ${u(0.9)} ${u(1.1)};
  border-radius: ${u(1.2)};
  border: 1px solid rgba(var(--bmd-ink), 0.12);
  background: rgba(var(--bmd-ink), 0.04);
  color: inherit;
  font: inherit;
  font-size: ${u(1.05)};
`;

const StyledItems = styled.div`
  display: flex;
  flex-direction: column;
`;

const StyledItem = styled.button`
  display: grid;
  grid-template-columns: ${u(4)} minmax(0, 1fr) auto;
  align-items: center;
  gap: ${u(0.9)};
  padding: ${u(0.5)} 0;
  text-align: left;

  .thumb {
    width: ${u(4)};
    height: ${u(4)};
    border-radius: ${u(0.7)};
    background: ${({ theme }) => theme.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.text.muted};
  }

  .name {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .by {
    font-size: ${u(0.9)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &[data-current='true'] .name {
    color: ${({ theme }) => theme.colors.media};
  }
`;

const StyledEmpty = styled.p`
  padding: ${u(1.5)} 0;
  text-align: center;
  color: ${({ theme }) => theme.text.secondary};
`;

const KIND_LABELS: Record<LibraryKind, Parameters<ReturnType<typeof useT>>[0]> = {
  playlist: 'music_playlists',
  album: 'music_albums',
  artist: 'music_artists',
  track: 'music_tracks',
  radio: 'music_radio',
};

const NowPlayingView: React.FC<{ music: MusicAssistant }> = ({ music }) => {
  const t = useT();
  const now = useNowPlaying(music.target);
  if (!music.target || !now) return null;
  const id = music.target.player_id;
  const send = (command: string, args: Record<string, unknown> = {}) => void music.command(command, { player_id: id, ...args });
  return (
    <StyledNow>
      <div className='art' style={now.image ? { backgroundImage: `url("${now.image}")` } : undefined}>
        {!now.image && <Icon icon='mdi:music' />}
      </div>
      <div className='title'>{now.title || now.name}</div>
      {now.artist && <div className='artist'>{now.artist}</div>}
      <div className='transport'>
        <StyledIconButton type='button' $size={4} aria-label={t('previous')} onClick={() => send('players/cmd/previous')}>
          <Icon icon='mdi:skip-previous' />
        </StyledIconButton>
        <StyledIconButton
          type='button'
          $size={5.6}
          $tint={theme.colors.media}
          aria-label={t('play_pause')}
          onClick={() => send('players/cmd/play_pause')}
        >
          <Icon icon={now.playing ? 'mdi:pause' : 'mdi:play'} />
        </StyledIconButton>
        <StyledIconButton type='button' $size={4} aria-label={t('next')} onClick={() => send('players/cmd/next')}>
          <Icon icon='mdi:skip-next' />
        </StyledIconButton>
      </div>
      {now.volume !== null && (
        <Slider
          value={Math.round(now.volume * 100)}
          color={theme.colors.media}
          exclusive
          ariaLabel={t('volume')}
          label={<Icon icon={now.muted ? 'mdi:volume-off' : 'mdi:volume-high'} />}
          onChange={value => send('players/cmd/volume_set', { volume_level: value })}
        />
      )}
    </StyledNow>
  );
};

const Thumb: React.FC<{ image?: string | null; icon: string }> = ({ image, icon }) => {
  const signed = useSignedImages(image ? [image] : []);
  const url = image ? signed[image] : '';
  return (
    <span className='thumb' style={url ? { backgroundImage: `url("${url}")` } : undefined}>
      {!url && <Icon icon={icon} />}
    </span>
  );
};

const Queue: React.FC<{ music: MusicAssistant }> = ({ music }) => {
  const t = useT();
  const { queue, refresh } = useMaQueue(music.entity, music.target?.player_id, true);
  if (!queue.items.length) return <StyledEmpty>{t('music_queue_empty')}</StyledEmpty>;
  return (
    <StyledItems>
      {queue.items.map(item => (
        <StyledItem
          key={item.id}
          type='button'
          data-current={item.index === queue.currentIndex}
          onClick={() =>
            queue.queueId &&
            void music.command('player_queues/play_index', { queue_id: queue.queueId, index: item.index })?.finally(refresh)
          }
        >
          <Thumb image={item.image} icon='mdi:music-note' />
          <span>
            <div className='name'>{item.name}</div>
            <div className='by'>{item.artist ?? item.album ?? ''}</div>
          </span>
          {queueItemFree(queue, item) && (
            <span
              role='button'
              aria-label={t('music_remove_from_queue')}
              onClick={event => {
                event.stopPropagation();
                if (queue.queueId)
                  void music.command('player_queues/delete_item', { queue_id: queue.queueId, item_id_or_index: item.id })?.finally(refresh);
              }}
            >
              <Icon icon='mdi:close' />
            </span>
          )}
        </StyledItem>
      ))}
    </StyledItems>
  );
};

const Library: React.FC<{ music: MusicAssistant }> = ({ music }) => {
  const t = useT();
  const [kind, setKind] = useState<LibraryKind>('playlist');
  const [query, setQuery] = useState('');
  const { items, loading, failed } = useMusicLibrary(music.entryId, kind, query);
  const play = (item: MusicItem, option: 'play' | 'add') =>
    music.target && void music.command('player_queues/play_media', { queue_id: music.target.player_id, media: [item.uri], option });
  return (
    <>
      <StyledSearch value={query} placeholder={t('music_search')} onChange={event => setQuery(event.target.value)} />
      <StyledSegments>
        {LIBRARY_KINDS.map(name => (
          <button key={name} type='button' aria-pressed={kind === name} onClick={() => setKind(name)}>
            {t(KIND_LABELS[name])}
          </button>
        ))}
      </StyledSegments>
      {loading && !items.length && <StyledEmpty>{t('music_loading')}</StyledEmpty>}
      {!loading && failed && <StyledEmpty>{t('music_failed')}</StyledEmpty>}
      {!loading && !failed && !items.length && <StyledEmpty>{t('music_nothing_found')}</StyledEmpty>}
      <StyledItems>
        {items.map(item => (
          <StyledItem key={item.uri} type='button' onClick={() => play(item, 'play')}>
            <Thumb image={item.image} icon={kind === 'artist' ? 'mdi:account-music' : kind === 'radio' ? 'mdi:radio' : 'mdi:music'} />
            <span>
              <div className='name'>{item.name}</div>
              <div className='by'>{item.by}</div>
            </span>
            {kind === 'track' && (
              <span
                role='button'
                aria-label={t('music_add_to_queue')}
                onClick={event => {
                  event.stopPropagation();
                  play(item, 'add');
                }}
              >
                <Icon icon='mdi:playlist-plus' />
              </span>
            )}
          </StyledItem>
        ))}
      </StyledItems>
    </>
  );
};

/**
 * Music Assistant on the phone, as its wall dashboard popup has it: the
 * player to play on, what plays, the queue, and the library with search.
 */
export const MusicSheet: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const music = useMusicAssistant(entityId, true);
  const party = useParty(entityId, true);
  const [tab, setTab] = useState<'queue' | 'library' | 'party'>('queue');
  // The player and the tabs stay in view; what is under them scrolls.
  const pinned = (
    <>
      {music.players.length > 1 && (
        <StyledPlayers aria-label={t('music_play_on')}>
          {music.players.map(player => (
            <button
              key={player.player_id}
              type='button'
              aria-pressed={player.player_id === music.target?.player_id}
              onClick={() => music.setTarget(player.player_id)}
            >
              {player.state === 'playing' && <Icon className='playing' icon='mdi:volume-high' />}
              {player.name}
            </button>
          ))}
        </StyledPlayers>
      )}
      <NowPlayingView music={music} />
      <StyledSegments>
        <button type='button' aria-pressed={tab === 'queue'} onClick={() => setTab('queue')}>
          {t('music_queue')}
        </button>
        <button type='button' aria-pressed={tab === 'library'} onClick={() => setTab('library')}>
          {t('music_library')}
        </button>
        {party.party.available && (
          <button type='button' aria-pressed={tab === 'party'} onClick={() => setTab('party')}>
            {party.party.enabled && (
              <span style={{ color: theme.colors.warm }}>
                <Icon icon='mdi:party-popper' />
              </span>
            )}{' '}
            {t('music_party')}
          </button>
        )}
      </StyledSegments>
    </>
  );
  return (
    <Sheet open onClose={closeSheet} title='Music Assistant' leading={<Icon icon='mdi:music-circle' />} pinned={pinned}>
      {tab === 'party' && party.party.available ? (
        <PartyView party={party} />
      ) : tab === 'library' ? (
        <Library music={music} />
      ) : (
        <Queue music={music} />
      )}
    </Sheet>
  );
};

const StyledCard = styled.button`
  ${card}
  ${pressable}
  width: 100%;
  display: grid;
  grid-template-columns: ${u(5.2)} minmax(0, 1fr) auto;
  align-items: center;
  gap: ${u(1)};
  padding: ${u(0.9)};
  text-align: left;

  .art {
    width: ${u(5.2)};
    height: ${u(5.2)};
    border-radius: ${u(1)};
    background: ${({ theme }) => theme.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2.2)};
    color: ${({ theme }) => theme.colors.media};
  }

  .name {
    font-size: ${u(0.9)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .title {
    font-weight: 600;
    font-size: ${u(1.1)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

/** Music Assistant on the media page: what plays on the phone's player; tapped, everything else. */
export const MusicCard: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const music = useMusicAssistant(entityId, false);
  const now = useNowPlaying(music.target);
  const send = (command: string) => music.target && void music.command(command, { player_id: music.target.player_id });
  return (
    <StyledCard type='button' onClick={() => openSheet({ kind: 'music', entityId })}>
      <span className='art' style={now?.image ? { backgroundImage: `url("${now.image}")` } : undefined}>
        {!now?.image && <Icon icon='mdi:music-circle' />}
      </span>
      <span style={{ minWidth: 0 }}>
        <div className='name'>Music Assistant{now ? ` · ${now.name}` : ''}</div>
        <div className='title'>{now?.title || t('music_library')}</div>
        {now?.artist && <div className='name'>{now.artist}</div>}
      </span>
      {now && (
        <StyledIconButton
          as='span'
          role='button'
          $size={4}
          $tint={theme.colors.media}
          aria-label={t('play_pause')}
          onClick={(event: React.MouseEvent) => {
            event.stopPropagation();
            send('players/cmd/play_pause');
          }}
        >
          <Icon icon={now.playing ? 'mdi:pause' : 'mdi:play'} />
        </StyledIconButton>
      )}
    </StyledCard>
  );
};
