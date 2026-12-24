import { useCallback, useEffect, useState } from 'react';
import { callWS, getHass, useEntity, useHassReady } from '../ha/store';
import {
  chooseTarget,
  libraryItems,
  NO_QUEUE,
  readQueue,
  searchItems,
  type LibraryKind,
  type MaPlayer,
  type MaQueue,
  type MusicItem,
} from '../wall/musicAssistant';
import { playerOn, playerPicture } from '../wall/media';

/*
 * Music Assistant, through the integration's commands (music_assistant.py):
 * every player it has, the queue one plays from, its library and search.
 * Better Wall Dashboard's hooks, on this dashboard's store.
 */

const CMD = 'better_mobile_dashboard/music_assistant';

/** Every player Music Assistant has, asked every few seconds while `fast` (the sheet is open), less often otherwise. */
export function useMaPlayers(entityId: string | undefined, fast: boolean): MaPlayer[] {
  const ready = useHassReady();
  const [players, setPlayers] = useState<MaPlayer[]>([]);
  useEffect(() => {
    if (!ready || !entityId) return;
    let alive = true;
    const ask = () =>
      callWS<MaPlayer[]>({ type: `${CMD}/players`, entity_id: entityId })
        .then(result => alive && setPlayers(Array.isArray(result) ? result : []))
        .catch(() => undefined);
    void ask();
    const timer = window.setInterval(() => void ask(), fast ? 4000 : 20_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [ready, entityId, fast]);
  return players;
}

export function useMaEntry(entityId: string | undefined): string | null {
  const ready = useHassReady();
  const [entry, setEntry] = useState<string | null>(null);
  useEffect(() => {
    if (!ready || !entityId) return;
    let alive = true;
    callWS<{ entry_id: string | null }>({ type: `${CMD}/entry`, entity_id: entityId })
      .then(result => alive && setEntry(result.entry_id))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [ready, entityId]);
  return entry;
}

const TARGET_KEY = 'better-mobile-dashboard:music-target';

/** Music Assistant's players, the one this phone plays on (remembered on the phone), and a way to command one. */
export function useMusicAssistant(entity: string, fast: boolean) {
  const players = useMaPlayers(entity || undefined, fast);
  const entryId = useMaEntry(entity || undefined);
  const [chosen, setChosen] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(TARGET_KEY);
    } catch {
      return null;
    }
  });
  const setTarget = useCallback((playerId: string) => {
    setChosen(playerId);
    try {
      window.localStorage.setItem(TARGET_KEY, playerId);
    } catch {
      // Private mode: not remembered.
    }
  }, []);
  const target = chooseTarget(players, chosen, entity);
  const command = useCallback(
    (name: string, args: Record<string, unknown>) => callWS({ type: `${CMD}/command`, entity_id: entity, command: name, args }),
    [entity]
  );
  return { entity, players, entryId, target, setTarget, command };
}

export type MusicAssistant = ReturnType<typeof useMusicAssistant>;

/** The queue a player plays from, asked again every few seconds while it shows. */
export function useMaQueue(entityId: string | undefined, playerId: string | undefined, active: boolean) {
  const ready = useHassReady();
  const [state, setState] = useState<{ key: string; queue: MaQueue }>({ key: '', queue: NO_QUEUE });
  const [asked, setAsked] = useState(0);
  const refresh = useCallback(() => setAsked(count => count + 1), []);
  const key = `${entityId}|${playerId}`;
  useEffect(() => {
    if (!ready || !entityId || !playerId || !active) return;
    let alive = true;
    const ask = () =>
      callWS<unknown>({ type: `${CMD}/queue`, entity_id: entityId, player_id: playerId })
        .then(result => alive && setState({ key, queue: readQueue(result) }))
        .catch(() => alive && setState({ key, queue: NO_QUEUE }));
    void ask();
    const timer = window.setInterval(() => void ask(), 4000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [ready, entityId, playerId, active, asked, key]);
  return { queue: state.key === key ? state.queue : NO_QUEUE, refresh };
}

const signed = new Map<string, string>();

/** Signed links through the integration's proxy for pictures Music Assistant serves over plain HTTP. */
export function useSignedImages(urls: string[]): Record<string, string> {
  const ready = useHassReady();
  const [, setVersion] = useState(0);
  const missing = urls.filter(url => url.startsWith('http://') && !signed.has(url)).join('\n');
  useEffect(() => {
    if (!ready || !missing) return;
    let alive = true;
    callWS<Record<string, string>>({ type: `${CMD}/images`, urls: missing.split('\n') })
      .then(links => {
        for (const [url, link] of Object.entries(links)) signed.set(url, link);
        if (alive) setVersion(version => version + 1);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [ready, missing]);
  return Object.fromEntries(urls.map(url => [url, url.startsWith('http://') ? (signed.get(url) ?? '') : url]));
}

/** A service that answers, as Home Assistant's own frontend calls one. */
const ask = (service: string, data: Record<string, unknown>) =>
  callWS<{ response: unknown }>({
    type: 'call_service',
    domain: 'music_assistant',
    service,
    service_data: data,
    return_response: true,
  }).then(result => result?.response);

/** The library of one kind, or what a search finds. */
export function useMusicLibrary(entryId: string | null, kind: LibraryKind, query: string) {
  const [state, setState] = useState<{ key: string; items: MusicItem[]; failed: boolean }>({ key: '', items: [], failed: false });
  const words = query.trim();
  const key = `${entryId}|${kind}|${words}`;
  useEffect(() => {
    if (!entryId) return;
    let alive = true;
    const timer = window.setTimeout(
      () => {
        const found = words
          ? ask('search', { config_entry_id: entryId, name: words, media_type: [kind], limit: 40 }).then(response =>
              searchItems(response, kind)
            )
          : ask('get_library', {
              config_entry_id: entryId,
              media_type: kind,
              limit: 120,
              order_by: kind === 'track' ? 'last_played_desc' : 'name',
            }).then(response => libraryItems(response, kind));
        found
          .then(items => alive && setState({ key, items, failed: false }))
          .catch(() => alive && setState({ key, items: [], failed: true }));
      },
      words ? 400 : 0
    );
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [entryId, kind, words, key]);
  return {
    items: state.key === key ? state.items : [],
    loading: Boolean(entryId) && state.key !== key,
    failed: state.key === key && state.failed,
  };
}

export interface NowPlaying {
  entityId?: string;
  name: string;
  playing: boolean;
  on: boolean;
  title?: string;
  artist?: string;
  image?: string;
  volume: number | null;
  muted: boolean;
}

/** What a Music Assistant player plays: live from its Home Assistant media player where it has one, else as Music Assistant last said. */
export function useNowPlaying(player: MaPlayer | undefined): NowPlaying | undefined {
  const entity = useEntity(player?.entity_id ?? undefined);
  const picture = useSignedImages(player?.image ? [player.image] : []);
  if (!player) return undefined;
  if (entity) {
    const attributes = entity.attributes as Record<string, unknown>;
    const image = playerPicture(attributes);
    const level = Number(attributes.volume_level);
    const hass = getHass();
    return {
      entityId: player.entity_id!,
      name: (attributes.friendly_name as string | undefined) ?? player.name,
      playing: entity.state === 'playing',
      on: playerOn(entity),
      title: attributes.media_title as string | undefined,
      artist: attributes.media_artist as string | undefined,
      image: image && image.startsWith('/') && hass?.hassUrl ? hass.hassUrl(image) : image,
      volume: Number.isFinite(level) && attributes.volume_level !== undefined ? level : null,
      muted: attributes.is_volume_muted === true,
    };
  }
  return {
    name: player.name,
    playing: player.state === 'playing',
    on: player.powered !== false && (player.state !== 'idle' || Boolean(player.title)),
    title: player.title ?? undefined,
    artist: player.artist ?? undefined,
    image: player.image ? picture[player.image] || undefined : undefined,
    volume: player.volume,
    muted: player.muted,
  };
}
