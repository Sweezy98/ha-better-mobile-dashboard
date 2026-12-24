import { describe, expect, it } from 'vitest';
import {
  chooseTarget,
  libraryItems,
  musicDisplays,
  musicItem,
  musicPlayers,
  NO_QUEUE,
  queueItemFree,
  readQueue,
  searchItems,
  showsParty,
  type MaPlayer,
} from './musicAssistant';

describe('music assistant', () => {
  it('reads an item leniently', () => {
    expect(
      musicItem({
        uri: 'library://playlist/1',
        name: 'Party',
        media_type: 'playlist',
        image: 'http://ma/imageproxy/x',
        artists: [{ name: 'A' }, { name: 'B' }],
        favorite: true,
      })
    ).toEqual({
      uri: 'library://playlist/1',
      name: 'Party',
      kind: 'playlist',
      by: 'A, B',
      image: 'http://ma/imageproxy/x',
      favorite: true,
    });
    expect(musicItem({ name: 'No uri' })).toBeNull();
    expect(musicItem({ uri: 'x://1', name: 'Song', version: 'Live' }, 'track')).toMatchObject({ name: 'Song (Live)', kind: 'track' });
  });

  it('reads the library and the search', () => {
    expect(libraryItems({ items: [{ uri: 'a://1', name: 'One' }, null] }, 'album')).toHaveLength(1);
    expect(libraryItems(undefined, 'album')).toEqual([]);
    const found = { tracks: [{ uri: 't://1', name: 'T' }], playlists: [{ uri: 'p://1', name: 'P' }] };
    expect(searchItems(found, 'track').map(item => item.uri)).toEqual(['t://1']);
    expect(searchItems(found).map(item => item.kind)).toEqual(['playlist', 'track']);
  });

  it("lists Music Assistant's own players, by name", () => {
    const entities = {
      'media_player.b': { state: 'idle', attributes: { friendly_name: 'Bedroom' } },
      'media_player.a': { state: 'playing', attributes: { friendly_name: 'Attic' } },
      'media_player.gone': { state: 'unavailable', attributes: {} },
      'media_player.tv': { state: 'on', attributes: {} },
    };
    const platform = (id: string) => (id === 'media_player.tv' ? 'cast' : 'music_assistant');
    expect(musicPlayers(entities, platform)).toEqual(['media_player.a', 'media_player.b']);
  });

  it('tells its dashboard displays from its speakers', () => {
    const entities = {
      'media_player.tv': { state: 'playing', attributes: { device_class: 'tv', media_content_id: 'party' } },
      'media_player.kitchen': { state: 'idle', attributes: { device_class: 'speaker' } },
    };
    const platform = () => 'music_assistant';
    expect(musicDisplays(entities, platform)).toEqual(['media_player.tv']);
    expect(musicPlayers(entities, platform)).toEqual(['media_player.kitchen']);
    expect(showsParty(entities['media_player.tv'])).toBe(true);
    expect(showsParty({ state: 'playing', attributes: { media_title: 'Now playing' } })).toBe(false);
    expect(showsParty({ state: 'idle', attributes: { media_content_id: 'party' } })).toBe(false);
  });

  it('plays on the player chosen, else the tile own, else one that plays', () => {
    const player = (player_id: string, state = 'idle', entity_id: string | null = null): MaPlayer => ({
      player_id,
      name: player_id,
      available: true,
      state,
      powered: true,
      volume: null,
      muted: false,
      entity_id,
    });
    const players = [player('a'), player('b', 'playing'), player('c', 'idle', 'media_player.c')];
    expect(chooseTarget(players, 'a', 'media_player.c')?.player_id).toBe('a');
    expect(chooseTarget(players, 'gone', 'media_player.c')?.player_id).toBe('c');
    expect(chooseTarget(players, null, 'media_player.x')?.player_id).toBe('b');
    expect(chooseTarget([], null, '')).toBeUndefined();
  });
});

describe('music assistant queue', () => {
  const raw = {
    queue_id: 'kitchen',
    current_index: 2,
    total: 6,
    locked_index: 3,
    items: [
      { queue_item_id: 'q3', index: 2, name: 'Now', artist: 'Band', album: 'Record', duration: 200, image: 'http://ma/x', available: true },
      { queue_item_id: 'q4', index: 3, name: 'Buffered', duration: 0 },
      { queue_item_id: 'q5', index: 4, name: '', available: false },
      { queue_item_id: 'q6' },
      'nonsense',
    ],
  };

  it('reads the integration answer leniently', () => {
    const queue = readQueue(raw);
    expect(queue).toMatchObject({ queueId: 'kitchen', currentIndex: 2, total: 6, lockedIndex: 3 });
    expect(queue.items.map(item => item.id)).toEqual(['q3', 'q4', 'q5']);
    expect(queue.items[0]).toEqual({
      id: 'q3',
      index: 2,
      name: 'Now',
      artist: 'Band',
      album: 'Record',
      duration: 200,
      image: 'http://ma/x',
      available: true,
    });
    expect(queue.items[1].duration).toBeNull();
    expect(queue.items[2]).toMatchObject({ name: 'q5', available: false });
    expect(readQueue(null)).toEqual(NO_QUEUE);
    expect(readQueue({ items: 'x' }).items).toEqual([]);
  });

  it('frees only what is neither playing nor with the player', () => {
    const queue = readQueue(raw);
    expect(queue.items.map(item => queueItemFree(queue, item))).toEqual([false, false, true]);
    const unlocked = { ...queue, lockedIndex: null };
    expect(unlocked.items.map(item => queueItemFree(unlocked, item))).toEqual([false, true, true]);
  });
});
