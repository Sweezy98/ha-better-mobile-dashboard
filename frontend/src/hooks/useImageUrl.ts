import { useEffect, useState } from 'react';
import { getHass, useHassReady } from '../ha/store';

const MEDIA_SOURCE = 'media-source://';
/** How long the signed address of a picture from the media library stays good. */
const EXPIRES_SECONDS = 7 * 86_400;
/** Signed again long before that, for a phone that is never reloaded. */
const REFRESH_MS = 6 * 3_600_000;

const join = (path: string): string => {
  const hass = getHass();
  return hass?.hassUrl ? hass.hassUrl(path) : path;
};

/**
 * The address to draw a picture from, stored as the user chose it: empty for
 * `fallback`, a path on Home Assistant ("/local/phone.jpg"), a full URL, or
 * a picture from Home Assistant's media library ("media-source://…"). That
 * last one has no address of its own -- Home Assistant signs one on request,
 * valid for a while -- so it is asked for here, and again before it lapses.
 * (Better Wall Dashboard's useImageUrl, kept.)
 */
export function useImageUrl(image: string, fallback: string): string {
  const ready = useHassReady();
  const [resolved, setResolved] = useState<{ id: string; url: string } | null>(null);
  const fromMedia = image.startsWith(MEDIA_SOURCE);

  useEffect(() => {
    const hass = getHass();
    if (!fromMedia || !ready || !hass) return;
    let alive = true;
    const resolve = () =>
      hass
        .callWS<{ url: string }>({ type: 'media_source/resolve_media', media_content_id: image, expires: EXPIRES_SECONDS })
        .then(result => alive && setResolved({ id: image, url: result.url }))
        // A picture since deleted from the library: the fallback instead.
        .catch(() => alive && setResolved({ id: image, url: '' }));
    void resolve();
    const timer = window.setInterval(resolve, REFRESH_MS);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [image, fromMedia, ready]);

  if (!image) return fallback;
  if (fromMedia) {
    // Nothing while asking, rather than the fallback for a moment.
    if (resolved?.id !== image) return '';
    return resolved.url ? join(resolved.url) : fallback;
  }
  return image.startsWith('/') ? join(image) : image;
}
