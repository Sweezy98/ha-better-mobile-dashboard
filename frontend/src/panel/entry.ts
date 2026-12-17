/**
 * The URL the app was loaded from, `?v=<fingerprint>` and all -- recorded by
 * the loader, because `import.meta.url` anywhere else is the URL of
 * whichever chunk the bundler put that code in.
 */
let entryUrl: string | null = null;

export const setEntryUrl = (url: string): void => {
  entryUrl = url;
};

export const getEntryUrl = (): string | null => entryUrl;

/** The fingerprint this page is running, or null on the dev server. */
export function runningFingerprint(): string | null {
  if (!entryUrl) return null;
  try {
    return new URL(entryUrl).searchParams.get('v');
  } catch {
    return null;
  }
}
