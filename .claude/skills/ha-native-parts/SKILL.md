---
name: ha-native-parts
description: Use whenever you add or change a place in Better Mobile Dashboard that shows an entity, its state, its icon or its details, or that talks to Home Assistant's frontend (sidebar, more-info). Home Assistant's own parts are required wherever it has one; our fallbacks exist only for the dev server.
---

# Home Assistant's own parts, wherever it has one

The dashboard draws its own tiles, cards and sheets — that is the design. What an
entity *is* and *says* comes from Home Assistant, so a state reads on the phone
exactly as it reads everywhere else in Home Assistant, in the user's language
(CLAUDE.md, sections 6 and 13).

## What to use

| Need | Use | Never |
| --- | --- | --- |
| An entity's icon | `<Icon entity={entity} />` (draws `ha-state-icon`) | `entity.attributes.icon` alone, a domain map |
| An icon by name | `<Icon icon='mdi:…' />` (draws `ha-icon`) | inline SVG paths |
| A state as text | `formatState(getHass(), entity, t)` (`hass.formatEntityState`) | `entity.state`, a translation table of our own |
| An attribute value / name | `formatAttribute`, `hass.formatEntityAttributeName` | `String(value)` |
| A weather condition | `formatState` on the weather entity | a condition label table |
| Everything we do not show | `openMoreInfo(entityId)` (`hass-more-info`) | a second, home-made details view |
| Home Assistant's sidebar | `toggleHaMenu()` (`hass-toggle-menu`) | navigating to `/config` |
| A picture (camera, media, person) | `entityPicture(getHass(), entity)` | the attribute as is (relative, or MA's own address) |
| A setting's on/off | `Switch` in `components/base/ui.tsx` | `<input type="checkbox">` |

The dashboard's own words — labels, headings, hints — are `useT()` keys in
`src/lib/i18n.ts`, in English and German, with the same keys and placeholders.

## Why there are fallbacks at all

`ha-state-icon`, `ha-icon` and the formatters exist inside Home Assistant's page.
On the dev server (`npm run dev`, `?mock`) they do not: `src/dev/main.ts` gives
`Icon` an `@mdi/js` lookup, and the mock implements a small `formatEntityState`.
Neither is imported by `panel/boot.ts`, so neither ships — `tests/ha/test_packaging.py`
checks the mock does not.

## Checks before you finish

1. `npm run check` and `npm run build` in `frontend/`.
2. Look at the change at 390×844 with `?mock` (the `verify-mobile-ui` skill).
3. In a real Home Assistant (a local `hass -c <scratch>` on another port, never the
   user's own instance), confirm the icon is `ha-state-icon` and the state is
   localised: switch the user's language to German and look again.
