/**
 * Coax Home Assistant's own form controls into being defined.
 *
 * `ha-selector` and the controls it draws are registered lazily, with the
 * dashboard's config editors, so a custom panel opened on its own never has
 * them (CLAUDE.md, section 6). Asking the card helpers for the editors of a
 * few cards pulls `ha-selector` in -- the recipe custom cards use, and Better
 * Lighting's settings app with them.
 *
 * Only `ha-selector` itself is waited for: it imports the part for each kind
 * of selector -- the entity picker, the icon picker, the switch -- as it first
 * draws one. Up to 2026.9 the entities card's editor also brought the entity
 * picker, and this waited for that too; Home Assistant 2026.12 stopped
 * bringing it there, so the wait never ended and every field of the editor
 * fell back to its plain control.
 *
 * Progressive: when any of it fails -- the dev server has no Home Assistant
 * page around it at all -- every field keeps its plain control. Nothing
 * depends on this succeeding; it leans on an arrangement Home Assistant never
 * promised to keep.
 */
const WANTED = ['ha-selector'];

/**
 * The kinds of selector the editor draws most, each drawn unseen once before
 * the controls are used: see `selectorPartsLoad`.
 */
export const PROBED_PARTS: Record<string, Record<string, unknown>> = {
  text: { text: {} },
  select: { select: { options: ['a', 'b'], mode: 'dropdown' } },
  entity: { entity: {} },
  boolean: { boolean: {} },
  icon: { icon: {} },
  number: { number: { mode: 'box' } },
};

/**
 * Cards whose editors bring the controls. More than one, because which
 * editor brings what moves between releases of Home Assistant.
 */
const EDITORS = [
  { tag: 'hui-button-card', config: { type: 'button' } },
  { tag: 'hui-entities-card', config: { type: 'entities', entities: [] } },
  { tag: 'hui-tile-card', config: { type: 'tile', entity: '' } },
];

type CardClass = { getConfigElement?: () => Promise<unknown> };

interface CardHelpers {
  createCardElement(config: Record<string, unknown>): Promise<HTMLElement> | HTMLElement;
}

interface CardEditor extends HTMLElement {
  hass?: unknown;
  setConfig?: (config: Record<string, unknown>) => void;
}

let loading: Promise<boolean> | null = null;
let partsLoad = false;

export function haControlsReady(): boolean {
  return partsLoad && WANTED.every(tag => customElements.get(tag));
}

/** How long the parts of `ha-selector` may take to arrive. */
const PARTS_WAIT = 60_000;

const wait = (ms: number) => new Promise<false>(resolve => window.setTimeout(() => resolve(false), ms));

const defined = (tag: string, ms: number): Promise<boolean> =>
  customElements.get(tag) ? Promise.resolve(true) : Promise.race([customElements.whenDefined(tag).then(() => true), wait(ms)]);

/**
 * `ha-selector` fetches the part for each kind of selector as it first draws
 * one. When Home Assistant's chunk fails to arrive -- it did, now and then --
 * the selector draws as nothing, and a failed import is never tried again on
 * that page. So each kind the editor uses most is drawn unseen first, and the
 * controls are used only if every part arrives: all Home Assistant's, or all
 * plain, never a form of both.
 */
async function selectorPartsLoad(hass: unknown): Promise<boolean> {
  const probes = Object.entries(PROBED_PARTS).map(([, selector]) =>
    Object.assign(document.createElement('ha-selector'), { selector, hass, hidden: true })
  );
  probes.forEach(probe => document.body.append(probe));
  try {
    // Generous: over a slow connection -- a tablet reaching Home Assistant
    // through a tunnel -- the parts took longer than the five seconds this
    // once allowed, and the whole editor stayed plain for good. Until they
    // come the fields are plain, and they turn into Home Assistant's own the
    // moment they do; only a part that never comes keeps them plain.
    const arrived = await Promise.all(Object.keys(PROBED_PARTS).map(part => defined(`ha-selector-${part}`, PARTS_WAIT)));
    return arrived.every(Boolean);
  } finally {
    probes.forEach(probe => probe.remove());
  }
}

/**
 * An editor whose module was loaded but which did not bring `ha-selector` by
 * itself is drawn, unseen, for a moment: the form it draws imports the
 * selector as it renders.
 */
async function drawEditor(editor: CardEditor, config: Record<string, unknown>, hass: unknown): Promise<void> {
  editor.hidden = true;
  editor.hass = hass;
  try {
    editor.setConfig?.(config);
  } catch {
    // An editor that refuses the empty config still drew nothing harmful.
  }
  document.body.append(editor);
  try {
    await defined('ha-selector', 15_000);
  } finally {
    editor.remove();
  }
}

export function ensureHaControls(hass: unknown = null): Promise<boolean> {
  if (haControlsReady()) return Promise.resolve(true);
  loading ??= (async () => {
    // A card class already defined -- Home Assistant loads some with its
    // Home dashboard -- opens its editor directly. `loadCardHelpers` exists
    // only once a Lovelace dashboard has been, and was missing here.
    const load = (window as unknown as { loadCardHelpers?: () => Promise<CardHelpers> }).loadCardHelpers;
    let helpers: CardHelpers | null = null;
    const editors: { element: CardEditor; config: Record<string, unknown> }[] = [];
    for (const editor of EDITORS) {
      if (customElements.get('ha-selector')) break;
      try {
        let card = customElements.get(editor.tag) as CardClass | undefined;
        if (!card?.getConfigElement && load) {
          helpers ??= await load();
          card = (await helpers.createCardElement(editor.config)).constructor as CardClass;
        }
        const element = await card?.getConfigElement?.();
        if (element instanceof HTMLElement) editors.push({ element, config: editor.config });
      } catch {
        // This one is unavailable; the next may not be.
      }
    }
    for (const { element, config } of editors) {
      if (customElements.get('ha-selector')) break;
      await drawEditor(element, config, hass);
    }
    partsLoad = Boolean(customElements.get('ha-selector')) && (await selectorPartsLoad(hass));
    return haControlsReady();
  })();
  return loading;
}
