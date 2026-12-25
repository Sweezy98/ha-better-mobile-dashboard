# Home Assistant + HACS integration — hard-won spec

Everything in here was learned by getting it wrong first, in a real HACS custom
integration (`better_lighting`, HA 2026.x, Python 3.14). Each item is a rule
followed by **the failure it prevents**, because a rule without its failure gets
argued away in six months.

Drop this in a new integration repo (as `CLAUDE.md`, or `docs/HA_SPEC.md` and
referenced from `CLAUDE.md`) so an assistant working there starts from the far
side of these bugs.

Verified against Home Assistant 2026.9 unless noted. Where something is a fact
about HA's own source, the file is named so it can be re-checked.

---

## 1. Repository and packaging

- **Everything shippable lives under `custom_components/<domain>/`.** HACS
  copies that one directory for an integration repository and nothing else.
  *Failure: assets kept in `docs/` or repo-root `www/` simply do not exist on a
  user's install.*
- **There is no build step.** HACS copies files and runs nothing. All frontend
  code is plain JS, no bundler, no TypeScript, no npm.
  *Failure: a `dist/` that only exists on your machine.*
- **`/hacsfiles/…` is not available to an integration.** That URL is a static
  route HACS registers onto `config/www/community`, and only *plugin*
  (Lovelace) repositories are downloaded there — see `hacs/base.py`,
  `async_setup_frontend_endpoint_plugin`, and `URL_BASE = "/hacsfiles"` in
  `hacs/const.py`. An integration that ships a dashboard card **must serve it
  itself**.
  *Failure: copying a card's URL style from a HACS plugin and getting a 404.*
- **`hacs.json`** needs at least `name` and the `homeassistant` version floor.
  Repository **topics**, a **description** and **releases** are what make it
  listable.
- **Docs that both GitHub and the app read should be one file**, shipped inside
  the component and fetched by the frontend at runtime.
  *Failure: a copy in `docs/` and a copy in the component, which drift within a
  month.*

---

## 2. Manifest

- Required for a custom integration: `domain`, `name`, `version`,
  `documentation`, `issue_tracker`, `codeowners`, `config_flow`, `iot_class`,
  `integration_type`. `version` is mandatory for custom components and HACS
  reads it.
- **`"single_config_entry": true`** if one hub entry owns everything — HA then
  hides "add entry".
- `"dependencies": ["http", "websocket_api", …]` for anything you call during
  setup. `"after_dependencies": ["recorder"]` for optional ones.
  *Failure: `hass.http` missing during setup because `http` was only an
  after-dependency.*
- Do **not** add `frontend`/`panel_custom` as dependencies if the integration
  must survive a headless install. Call
  `await async_setup_component(hass, "panel_custom", {})` and degrade
  gracefully when it returns `False`.
  *Failure: the whole integration refuses to load on a system with no frontend,
  costing the user their automations to save their settings page.*

---

## 3. Config entries and subentries

All verified against a real install rather than assumed:

- `async_add_subentry(entry, subentry)`,
  `async_update_subentry(entry, subentry, *, data, title, unique_id) -> bool`,
  `async_remove_subentry(entry, subentry_id)` all exist and behave as named.
- **Subentry mutations DO fire the parent entry's update listeners** — all three
  route through `_async_update_entry` / `_async_save_and_notify`. No explicit
  `async_schedule_reload` needed.
- **`async_update_subentry` cannot change `subentry_type`.** Plan the type
  taxonomy before shipping; changing it later means delete + recreate, which
  loses the id every reference is keyed on.
- **`async_remove_subentry` already calls `async_clear_config_subentry` on both
  the device and entity registries.** Do not hand-clean.
- **There is no pre-delete hook for a subentry.** So cross-references must be
  *lenient at runtime*: a dangling reference raises a fixable repair issue and
  the slot is skipped, never raises.
  *Failure: deleting a scene three switches point at takes down the integration
  with a `KeyError`.*
- **Reference other subentries by `subentry_id`** (HA's auto ULID), never by
  name. Store a `slug` snapshot alongside for logs and service calls only.
- `async_add_entities(..., config_subentry_id=…)` is on
  `AddConfigEntryEntitiesCallback`, and `ConfigFlow.async_get_supported_subentry_types`
  exists. One device per subentry is the clean shape.
- **Every stored key is forever.** When a concept is renamed in the UI, keep the
  stored key and rename only what the user sees, or write an additive migration
  that touches no stored data. Prove it with a literal diff of the stored dict
  before and after an upgrade.
- **Watch for form-key collisions between subentry types.** Two types that both
  want `zone` will collide in a shared schema table; namespace one of them
  (`room_zone`).

---

## 4. Strings, translations, selectors

- **Custom integrations load `translations/`, not `strings.json`.** Ship both
  and assert `translations/en.json == strings.json` in a test.
  *Failure: every string shows as its key in production while looking perfect in
  the repo.*
- **A missing entity translation key silently collapses the entity's name onto
  its device's.** Two entities in one device become `switch.kitchen` and
  `switch.kitchen_2`, and every automation naming them breaks on the next
  rename.
  *Guard: every `_attr_translation_key = "x"` in `<platform>.py` has
  `entity.<platform>.x` in strings.json.*
- **hassfest rejects a `selector.<name>` block that is not exactly
  `{"options": {…}}`.** Checking the key exists is not enough.
- Translated selects need their options translated or users see raw slugs.
  Free-text selects (`custom=True`) are the only exemption.
- **Every language file must have exactly the same key set**, and the same
  `{placeholders}` per key. HA falls back per missing key, so a partial
  translation produces a form that is half one language and half the other.
- `SelectSelectorConfig` exposes `sort` but **no `reorder`**; only
  `EntitySelectorConfig` has `reorder`. Ordered lists need a menu loop or a
  custom UI.

---

## 5. Entities

- **An entity whose attributes come from something other than its own state
  must subscribe to that thing.** Give the controller/coordinator an
  `async_add_listener`, and in `async_added_to_hass` do
  `self.async_on_remove(controller.async_add_listener(self.async_write_ha_state))`.
  *Failure: every derived attribute is only as fresh as the last unrelated state
  change, so a dashboard shows yesterday's answer and nothing looks broken.*
- **`None` and `False` are different answers.** "This room has no sensor" is not
  "nobody is in this room". Publish `None` and let the frontend draw nothing.
  *Failure: a badge for a sensor the user does not own.*
- **Never let a derived attribute's icon imply a source it does not have.** An
  "on automatically" badge drawn as a motion sensor is read as presence
  detection, and it flickers into view during the window before a
  "held by hand" flag catches up.
- Vendor a `GroupEntity`-style base rather than subclassing
  `homeassistant.components.group.light.LightGroup`: not public API, signature
  moves across releases.

---

## 6. Shipping frontend code — the biggest source of pain

This section is most of the bugs.

### Serving files

- **Track each served file separately**, not one "static routes are done" flag
  in `hass.data`.
  ```python
  done: set[str] = hass.data.setdefault(KEY, set())
  wanted = [n for n in names if n not in done]
  ```
  *Failure: a file added by an upgrade is never served, because the flag was set
  earlier in the same run — and reloading the integration rather than restarting
  HA is exactly how people take an upgrade. This shipped a card nobody could
  fetch.*
- **Put a content fingerprint in the query string**, not in the route:
  `f"{ROUTE}/{name}?v={sha256(bytes)[:12]}"`. Hash the *contents*, not the
  version, so it is right when the same version is installed twice.
  *Failure: `cache_headers=True` plus a stable URL means an upgrade silently
  serves the old script forever.*
- Register with `hass.http.async_register_static_paths([StaticPathConfig(url, path, True)])`.

### Getting a card actually loaded

- **`frontend.add_extra_js_url` is not enough on its own.** It writes a
  `<script type="module">` into the page HA serves — so it only reaches pages
  served *after* your setup ran. A browser holding an older page, or one served
  while HA was still starting, never loads the card and Lovelace reports
  "Custom element doesn't exist".
  *Symptom: the card works, then doesn't, then does. Nothing was deleted.*
- **Also register a Lovelace resource** (storage mode only). A dashboard fetches
  its resource list over the websocket every time it is opened, so there is no
  window in which it can be missed:
  ```python
  resources = getattr(hass.data.get("lovelace"), "resources", None)
  if resources is None or not hasattr(resources, "async_create_item"):
      return                       # YAML mode, or no Lovelace: not ours to edit
  await resources.async_get_info() # loads the store
  ...  # create / update / delete by URL path, keeping exactly one row per file
  ```
  Own its lifetime: rewrite it when the fingerprint changes, delete duplicates
  (including one the user added by hand while debugging), and remove it in
  `async_remove_entry` — **not** in `async_unload_entry`, which runs on every
  restart.
- **Remove the stale `extra_js_url` when the fingerprint changes.** Track what
  you added in `hass.data` and call `frontend.remove_extra_js_url` for anything
  no longer wanted.
  *Failure: after an upgrade + reload, two versions of the card load and
  whichever arrives first wins the `customElements.define`.*
- Lovelace may not be set up when your entry is. Retry on
  `EVENT_HOMEASSISTANT_STARTED` if `hass.data["lovelace"]` is absent.
- For the card picker: push to `window.customCards`, and implement
  `static getConfigElement()` and `static getStubConfig(hass)` so it is
  UI-configurable rather than YAML-only.
- Guard every definition: `if (!customElements.get(tag)) customElements.define(tag, Cls)`.
  Two copies of the script will happen.
- **`setConfig` must tolerate an empty entity**, because the card picker draws a
  preview before anything is chosen.

### Borrowing Home Assistant's own components

- **Use Home Assistant's own parts wherever it has one — a rule, not a
  preference.** In Better Wall Dashboard that meant every editor field is
  `ha-selector` through its `fields.tsx` wrappers. This dashboard has no settings
  editor; its own controls (tiles, sheets, sliders) are the design. What Home
  Assistant has, though, is used and never redrawn: `ha-state-icon` / `ha-icon` for
  every icon, `formatEntityState` and friends for every state, the `hass-more-info`
  dialog for every detail we do not draw, the `hass-toggle-menu` drawer for the
  sidebar. The project skill `.claude/skills/ha-native-parts` lists which part to
  use for what; read it before adding a place that shows an entity.
  - A fallback (the dev server's `@mdi/js` icons, a raw state with its unit) exists
    **only** for a page where Home Assistant's are not to be had. It is never the
    design, and never ships in the build.
  - After a Home Assistant upgrade, check icons and states are still Home
    Assistant's: a plain state like `heat` or `partlycloudy` on a tile means a
    formatter is missing, not that Home Assistant changed its wording.
- **`ha-selector`, `ha-entity-picker`, `ha-switch`, `ha-icon-picker`,
  `ha-markdown`, `ha-chart-base` are registered lazily with the dashboard's
  editors.** A custom panel opened on its own may never have them.
  - Reach for them through `window.loadCardHelpers()` →
    `helpers.createCardElement({type: "button"})` →
    `await card.constructor.getConfigElement()`, and if that defined nothing,
    draw the returned editor unseen for a moment: its `ha-form` imports
    `ha-selector` as it renders. The history-graph card brings the chart.
  - **Wait for `ha-selector` only**, never for a control it draws: it imports
    the entity picker, icon picker and switch itself, per kind of selector, as
    it first draws one. Which editor brings which control moves between HA
    releases; `ha-selector` drawing its own parts does not.
  - **Always `customElements.get(tag)` before `createElement(tag)`, and always
    have a plain fallback.** Enforce it with a test: every `createElement("ha-…")`
    must have a matching `customElements.get("…")` in the same file.
  - For long-form content, write your own tiny renderer rather than depend on
    `ha-markdown`.
- **A chart canvas cannot resolve CSS custom properties.** Handing ECharts
  `var(--success-color)` silently falls back to its own palette. Resolve the
  variable to a real colour first (`getComputedStyle(el).getPropertyValue(name)`).
  *Guard: forbid `var(--` inside the chart-building method.*

### The service worker, and "reload" not working

- HA installs a service worker that answers from its own cache before the
  network. A plain `location.reload()` does not beat it, and **on a phone there
  is no hard refresh**. Ship a "reload the frontend" action.
- **Do not empty every cache and unregister the worker.** That throws away HA's
  whole precached frontend — megabytes over mobile data, for files named after
  their own contents and therefore incapable of being stale — and reloads the
  page through a worker whose cache was just pulled out from under it. One chunk
  failing to arrive is enough, and a module that fails to load is never retried.
  *Failure: the "fix it" button breaks the frontend.*
- Do this instead: delete only cache **entries** whose path is under your own
  route or has no file extension (i.e. documents, which carry the script tags),
  call `registration.update()` rather than `unregister()`, then reload. And
  check the file is actually being served first (`fetch(url, {cache: "reload"})`)
  so a genuinely missing file is reported rather than refreshed at.

### Icons in the sidebar

- The sidebar takes an icon *name*, not an image. Register your own set:
  ```js
  window.customIconsets = window.customIconsets || {};
  window.customIconsets["my-domain"] = async (name) => ({ path: PATHS[name] || FALLBACK });
  ```
  and use `"my-domain:thing"` as `sidebar_icon`. Serve and `add_extra_js_url` the
  icon script alongside the panel, or the name resolves to a blank square.

---

## 7. Brand images and the HACS store icon

- **Since HA 2026.3 a custom integration ships brand images in
  `custom_components/<domain>/brand/`** — no configuration, no pull request.
  Sizes are still the brands repository's: `icon.png` 256², `icon@2x.png` 512²,
  landscape `logo.png` / `dark_logo.png` with a 128–256 short side and `@2x`
  doubled, all RGBA.
- **That folder does not fix the HACS store listing.** HACS's bundled frontend
  asks `brands.home-assistant.io` and gets a placeholder. For an icon there you
  need a PR to `home-assistant/brands`.
- **`home-assistant/brands` no longer accepts new custom-integration folders.**
  Its PR template says so (`.github/PULL_REQUEST_TEMPLATE.md`, and the README
  calls `custom_integrations` a "Legacy folder"). The record backs it up: ~1,870
  new `custom_integrations` folders in the twelve months before that change, and
  effectively none since. Track HACS adopting the brands proxy instead
  (`hacs/frontend#949`, `hacs/integration#5223`).
- Serve a copy of the icon from your own route too, so an About dialog works on
  cores older than 2026.3.

---

## 8. Browser and CSS traps (for a panel or card)

- **A panel that animates screens has a transformed ancestor**, and
  `position: fixed` resolves against *that*, not the viewport. Park the element
  at `top:0;left:0`, measure `getBoundingClientRect()`, and offset from there.
  *Failure: a popup at `left=1314` on a 1280-wide window.*
- **`position: fixed` still paints in its host's place in the stacking order.**
  For anything that must be over everything, use the top layer:
  `el.popover = "manual"; el.showPopover();`
- **`position: absolute` inside a scroll container both clips the popup and adds
  its height to the container's scroll area**, which stretches the row it
  belongs to instead of covering it.
- **Measure the chrome, never guess it.** A popup sized `rows * rowHeight + 12`
  is two pixels short once the border is counted, which is a scrollbar for
  nothing. Read `paddingTop/Bottom` and `borderTopWidth/BottomWidth` from
  `getComputedStyle`.
- **Rows are not all the same height.** Sum the actual heights of the rows you
  intend to show rather than multiplying one of them, and `Math.ceil` the total
  — a box asked for a fractional height is laid out at the pixel below while its
  contents keep the fraction.
  *Failure: five 40px rows in a box sized for five 42px rows shows eight pixels
  of a sixth behind a scrollbar.*
- **A grid cell must be occupied even when empty**, and given a height.
  An absent element lets the neighbour take its column (a list of modes rendered
  as "p."); a zero-height one makes exactly the selected row taller than the
  rest and every row count wrong.
- **`box-sizing: border-box`** on anything whose width you set to match another
  element.
- **`focus({ preventScroll: true })`** when a scroll handler closes the popup —
  focusing a row scrolls the container and the menu shuts the instant it opens.
  Arm scroll/resize listeners in `requestAnimationFrame`.
- **Your page CSS leaks into embedded content.** Prose lists inside a panel that
  styles `li` as ruled rows come out as a table. Reset explicitly in the prose
  container.
- Keep one shared element (dropdown, dialog) used by both panel and card, and
  assert in a test that there is only one definition.

---

## 9. Optional integrations

- Import them inside the function, in a `try/except ImportError`, and degrade:
  ```python
  try:
      from homeassistant.components.recorder import get_instance
      from homeassistant.components.recorder.history import get_significant_states
  except ImportError:
      return []
  states = await get_instance(hass).async_add_executor_job(lambda: get_significant_states(...))
  ```
- Recorder queries **must** go through `get_instance(hass).async_add_executor_job`.
- Decide which direction failure goes and write it down. Failing *closed* is
  usually right: an unreadable sensor blocks rather than allows.

---

## 10. Testing

- `pytest-homeassistant-custom-component`, in a **uv-managed venv** on a Python
  new enough for current HA. A distro Python is usually too old.
- **Keep a pure layer with no `homeassistant` imports** — the decision logic,
  the state machine, the maths. It is a third of the code, most of the
  interesting behaviour, and it tests in milliseconds with no fixtures.
- **Packaging guard tests pay for themselves.** Worth copying wholesale:
  - `translations/en.json == strings.json`
  - every language has the same keys and the same `{placeholders}`
  - every `_attr_translation_key` has a name in strings.json
  - every `selector.<name>` is exactly `{"options": {...}}`
  - every declared service is in `services.py`, `services.yaml` **and**
    strings.json
  - every menu step named in strings.json has an `async_step_*` behind it
  - every `__all__` entry resolves (catches a rename that missed one)
  - every UI string key the frontend asks for exists, and none is unread
  - the manifest and `hacs.json` are complete
- **Tests that read source are brittle — anchor them properly.**
  - `source.split("some_call(")[1].split(")")[0]` matches the *function
    definition* the moment the call is reformatted. Use a regex that pins the
    call's own shape, and hoist it to a module constant.
  - A test asserting a pattern is absent will match its own explanatory comment.
    Strip comments, or assert on quoted string literals.
- **Run frontend logic under node** where the same rule exists in Python and JS.
  Lift the function out of the file by string slice and execute it against the
  cases the Python test pins. This caught a chart that disagreed with its engine
  and a Markdown renderer that left `**` as text.
- **Verify by measurement, not by eye.** A headless Chrome harness that prints
  numbers — `getBoundingClientRect`, `scrollHeight` vs `clientHeight`, computed
  colours, element counts — found every layout bug in this project, usually
  after a screenshot had looked fine. Keep small harness pages in a scratch
  directory and drive them with
  `google-chrome --headless --disable-gpu --no-sandbox --virtual-time-budget=6000 --dump-dom`.
  `--dump-dom` plus a `<pre>` of measurements beats a screenshot.
- **`node --check` every shipped `.js`** in CI. No build step means no other
  syntax check.
- CI: `hassfest` and `hacs/action` workflows. hassfest needs Docker locally.

---

## 11. Working method

- **Answer "is this actually true?" from the source, not from memory.** Several
  confident beliefs in this project were wrong: that a brands PR was
  unnecessary, that `/hacsfiles/` would serve an integration's files, that
  emptying the browser cache was a safe way to force a reload. Each cost a
  release. HA's own source is in the venv; HACS's and the Android app's are a
  fetch away.
- **When a symptom is intermittent, suspect *where* something was registered,
  not *whether*.** Twice the answer was "the page was the wrong page".
- Prefer additive change to migration. A feature that changes no stored data
  needs no migration and can be proved not to with a diff.
- Comments should say **why**, and name the failure that made the line
  necessary. Every rule above exists because someone deleted a line that looked
  pointless.

---

## 12. Learned building Better Wall Dashboard

Carried over from the sibling repository `ha-better-wall-dashboard` (React +
Vite panel, HA 2026.3–2026.12, HACS, GitHub Actions), where every item below
was learned. Paths and names in it are that repository's; the rules hold here
unchanged unless section 13 says otherwise. The integration-specific notes
(Adaptive Cover Pro, Denon, Home Connect, Music Assistant) are kept for when
this dashboard grows to show those devices.

### This repo has a build step — and commits its output

- The frontend is React/TypeScript in `frontend/`, built by Vite into
  `custom_components/better_wall_dashboard/frontend/`. **The built files are
  committed**, because HACS copies what is in the repo and runs nothing.
  *Failure: a change that only exists in `frontend/src` ships nothing.*
- CI rebuilds and fails on `git diff --exit-code` over the built folder. Commit
  source and build together, from a fresh `npm run build`.
- The panel's entry URL carries a content fingerprint, set when the integration
  **registers** the panel. After a build on a running HA, reload the config entry
  (or restart); telling open pages to reload makes them fetch the *old* URL, which
  the browser serves from cache.
  *Failure: the user kept seeing last week's code while a fresh headless browser
  showed the new build.* Check `better_wall_dashboard/version` → `app` equals the
  first 12 hex of the sha256 of the entry file.

### CI (GitHub Actions) for a custom component

- **Home Assistant 2026.3 needs Python ≥ 3.14.2.** Pin the runner with
  `uv python install 3.14` and a uv venv; `setup-python`'s 3.13 fails at install.
- Test the oldest supported core and the newest (matrix), and install the
  frontend package **that core pins** (`homeassistant/components/frontend/manifest.json`
  → `requirements[0]`), or panel tests import a mismatched frontend.
- CI runs `ruff check` **and** `ruff format --check`. pytest passing locally is
  not enough. *Failure: a tagged beta with a red build over two long lines.*
  Run the whole workflow's commands locally before every commit and tag.
- Keep `hassfest` and `hacs/action` as separate workflows; hassfest needs Docker.

### Releases and HACS

- **Every finished request ends in a release.** When the user's request is done
  and checked, count up the patch version (all four files below), and hand the
  user the commit, `vX.Y.Z` tag and push commands with the work -- without being
  asked again. The user asked for this once and for good.
- **Version plain `MAJOR.MINOR.PATCH` — no `-beta.N` suffix.** Tag `vX.Y.Z` and
  set `manifest.json` `version` to `X.Y.Z` (also `pyproject.toml`,
  `frontend/package.json`). Count up the patch for each release: `0.2.0`,
  `0.2.1`, … `0.2.10` — never reuse or move a published tag.
  *Failure: releases published as `v0.1.0-beta.6` … `v0.1.0-beta.10` made GitHub —
  and so HACS, which takes GitHub's newest — treat beta.6 as newer than beta.10.
  GitHub compares the pre-release part as text ("6" > "1"); AwesomeVersion gets it
  right, which is why it looked fine in every local check.* Plain numbers are
  compared as numbers everywhere. The move from `0.1.0-beta.10` to `0.2.0` was
  made so the next release sorts above every beta.
- **Releases are made by `.github/workflows/release.yml`, not by hand.** Pushing a
  `vX.Y.Z` tag creates the release titled "Better Mobile Dashboard vX.Y.Z", marked
  latest, with notes from the commit subjects since the previous `v*` tag (bare
  "Version x" bumps dropped, a trailing "; version x" trimmed) and a compare link.
  A tag pushed before the workflow existed, or a release to be rewritten: run the
  workflow by hand (Actions → Release → Run workflow, with the tag).
  *Failure: GitHub's form prefills only the tag as the title and cannot be
  templated, and its "Generate release notes" builds from pull requests — this
  repository commits to main, so they came out empty.* Commit subjects are the
  release notes, so write each as a sentence a user would want to read.
- Publish **idempotently**: create, and if that answers "tag_name already exists",
  fetch the release and update it. *Failure: `gh release create` made the release,
  then failed its own second try with HTTP 422 and turned the run red.*
- The workflow then keeps only the **newest four releases**, newest by version
  (`sort -V`, so `0.2.10` > `0.2.9`), not by date, and deletes the older release
  entries — never their tags, so every version stays in the history. HACS lists
  each release in its version picker; more than a handful is clutter. The release
  list lags a release just published by a few seconds, so the step waits until the
  new tag shows in it. *Failure: read at once, it held one fewer and removed nothing.*
- For a tag push the workflow file is read **from the tagged commit**: a tag on a
  commit older than a workflow change runs the old workflow (or none).
- Check the order as GitHub sees it before telling the user a release is out:
  `https://api.github.com/repos/<owner>/<repo>/releases` lists them newest first
  (public, no token needed). The user publishes the release in GitHub's UI; a
  release of a tag that is not the highest version will not become "Latest".
- If a pre-release is ever wanted, HACS hides it unless the user ticks "Show beta
  versions" on the repository (Redownload dialog) — say so.
- A backend change needs an HA restart after the HACS update; a frontend-only
  change does not, but the integration must be reloaded (see fingerprint above).

### Home Assistant APIs that behave differently than expected

- `config/entity_registry/list` is **not** admin-only and has `unique_id`,
  `platform`, `config_entry_id`. The kit's/`hass.entities` display registry
  (`list_for_display`) has `platform` and `device_id` but **not** `unique_id` or
  `config_entry_id`. Fetch the full list once per connection and cache it.
- `logbook/get_events` returns entity ids and raw states, **no names**: name them
  from states yourself.
- `history/history_during_period` without `minimal_response` returns compressed
  rows `{s, a, lu, lc}`; an attribute not repeated on a row is the previous one's.
  Times are **seconds**.
- A service that only returns data must be called with `return_response: true`;
  one that never returns data refuses it. Ask for it exactly when wanted.
- The websocket connection emits `disconnected`, `reconnect-error` and `ready`.
  A restart is a disconnect of ~10–40 s; show it, with a grace of ~2 s.
- The entity selector takes `include_entities` — the way to narrow a picker to
  entities no `filter` can express (numeric sensors, covers another integration
  steers). `filter.integration` narrows by platform.

### Detecting and reading other integrations from the frontend

- Offer a feature for an integration only where the display registry has an entity
  with that `platform` (compare as one joined string in a selector, so a component
  re-renders when it changes, not on every state change).
- **Better Lighting**: a room light has attribute `bl_room_id`; its scene select is
  the one `select.*` on the same `device_id`. `None` in a `bl_` attribute means
  "does not apply", not "no".
- **Adaptive Cover Pro**: entities are found by `unique_id` = `{entry_id}_{suffix}`
  qualified by domain (`sensor:Cover_Position`, `binary_sensor:manual_override`,
  `switch:Automatic Control`) — **never** by entity_id or device (they may sit on
  the physical cover's device). The covers an instance steers are the keys of the
  Target Position sensor's `actual_positions`. During a manual hold that sensor's
  state is the held position while `linear_position` stays the sun's target.
- **Denon receivers**: Home Assistant's `denonavr` gives `volume_level` as
  `(dB + 80) / 100` and the rendered mode as `sound_mode_raw`; nothing about
  the source's channels. The HACS `denon_avr` integration adds sensors on the
  receiver's device -- volume in dB, `audio_format` ("3/2/.1"), `decoder`,
  `input_signal`, `mode_info` -- found by `translation_key`, which the kit's
  display registry does carry (`tk`), with `device_id` and `platform`.
- Which speakers play is derived where it is not reported: upmixers and object
  formats fill all, stereo the front pair (subwoofers silent), a plain decoder
  the source's own channels. A mode that says neither is `unknown`, never a guess.
  `denon_avr` 1.3 reports `active_speakers` too ("7.1.4", names in `channels`),
  but it was **wrong** on a real AVC-X6500H: do not use it. It also reports
  `input_channels`, `video_input`/`video_output` ("4K:60Hz"), `hdr_input`/
  `hdr_output` ("---" for none), `color_space_*` ("ycbcr_422") and
  `pixel_depth_*` ("bit_12").
- **Some of a receiver's entities sit on a child device** (`denon_avr` hangs its
  speaker settings, the subwoofer switch among them, on "<receiver> Speakers",
  `via_device_id` the receiver). Look on the device and its children: the kit's
  store has the device registry as `devices`.
- **Home Connect (local, `homeconnect_ws`)**: one device per appliance, roles by
  translation key (`sensor_operation_state`, `sensor_remaining_program_time` in
  hours, `select_program`, `binary_sensor_door_state`...). Options are switches
  with no entity category; warnings are diagnostic binary sensors. Many entities
  are `unavailable` until the appliance offers them: hide those, do not grey them.
- **Music Assistant's Party plugin** answers its join link only through Music
  Assistant's own API (`party/url`), which the browser cannot reach with Home
  Assistant's login. Home Assistant's integration keeps a connected client as
  `entry.runtime_data.mass`: the backend reads through it (`send_command`).
  That client is a SERVICE-role account: `config/providers/save` answers "You do
  not have permission". Writing takes an MA admin's long-lived token (our
  options flow), on a connection of its own (`MusicAssistantClient(url,
  session, token=...)`, `url` from the MA entry's data; values are merged).
- **Music Assistant names pictures by its own address** (`entity_picture`
  `http://<ip>:8095/imageproxy/...`): blocked on an HTTPS dashboard (here via
  Cloudflare). Prefer `entity_picture_local`, as Home Assistant's frontend does;
  library covers go through a proxy view by links signed per user
  (`async_sign_path` signs the query too).
- **Do not cast a picture to a TV that Music Assistant plays on**: launching
  another cast app replaces the receiver, and the music stops. Music Assistant
  (2.10+) has "Dashboard displays" -- `media_player` entities of class `tv` --
  shown with `play_media` (`media_content_type: dashboard`, id `party`,
  `music_quiz`, `now_playing/<player id>`) and hidden with `turn_off`.
- Music Assistant's players are not all Home Assistant's: one may be kept from
  it (`expose_to_ha`). List them with `players/all` and play through
  `player_queues/play_media` (`queue_id` = player id); the HA entity, where
  there is one, is found by unique id = player id.
- **A player's queue** is `player_queues/get_active_queue` (player id; a
  grouped player answers the group's queue) then `player_queues/items`
  (`queue_id`, `limit`, `offset` = `current_index`). HA's
  `music_assistant.get_queue` gives only the current and next item. Queue items
  carry a `MediaItemImage` dict, not a URL: build it as MA's client does
  (`<base_url>/imageproxy/<proxy_id>?size=`, else the path if
  `remotely_accessible`, else the double-quoted legacy `?path=&provider=`), and
  sign it like any cover. **`size` must be one MA serves: 0, 80, 160, 256,
  512 or 1024** -- any other answers 400 and the cover stays empty (128 did).
  Items up to `last_locked_index` are with the player:
  `move_item` / `delete_item` fail for them, so offer neither.
- **Moon** integration: `sensor.moon_phase`, eight named states; compute the shape
  yourself from the moon's age if you want to draw it.

### Panel frontend traps (in addition to section 8)

- **Icons load from Home Assistant.** While the connection is lost none arrive:
  anything shown then (the "connection lost" screen) draws its SVG inline.
- **Modal `<dialog>`s nested inside each other in React**: React carries a child
  dialog's `close`/`cancel` up to the parent's handler — check
  `event.target === event.currentTarget`, or closing the inner closes both.
  Each dialog also darkens the page with its own `::backdrop`; give nested ones a
  transparent backdrop and dim the covered dialog instead.
- A dialog rendered inside a tile is still the tile's DOM descendant: the tile's
  class rules (`.icon`, `.power`, `.buttons`) reach into it, and pointer events
  bubble to the page swiper around it. Render popups **beside** the styled tile,
  and ignore drags whose target is inside a `dialog` that is not the scroller's.
- A `dialog` hidden with its ancestor (`display: none` from a container query)
  stays **modal** and makes the whole page inert. Don't put popups inside
  elements that can be hidden.
- `scroll` events are **not composed**: a listener on `window` never hears a
  scroll inside a shadow root. `wheel` is composed.
- The browser's `title` tooltips are replaced by one app-wide tooltip in the top
  layer (`popover="manual"`, shown afresh each time so it is above any dialog),
  driven by `data-tip` and **`pointermove`** on `window` in capture phase.
  *Failure: on `pointerover` it showed once and never again — Chrome stops sending
  `pointerover` once a top-layer element is up, while `pointermove` still comes.*
- **Container queries**: a size query styles the container's descendants, never
  the container itself; measures the **content box**; and `em` in the condition is
  the container's font size — set it to the layout unit to query in units.
  Rules inside `@container` lose to later rules of equal specificity: put the
  queries last.
- **Grid auto placement overflows silently.** A tile two rows high placed in a
  section's last row spills into an implicit row of no height and comes out one
  gap taller than its neighbours. Tiles are placed in JS (`lib/placement`), as
  the grid would, and cut to the rows left.
- A `filter` (or `transform`) on an element makes it the containing block of its
  `position: fixed` descendants. Apply a dimming filter only while needed.
- **Touch**: an element that uses double tap needs `touch-action: manipulation`,
  or the browser takes the double tap as a zoom and passes one tap through. A
  control dragged by finger inside a scroller needs `touch-action: none` (or
  `pan-y` for a horizontal chart), and its pointer listeners must be **native**:
  React's delegated events arrive after an ancestor's native listener.
- A mouse drag must end on a `pointermove` with `buttons === 0`: released outside
  the element, `pointerup` never arrives, and the next plain move became a drag
  that swallowed the following click — "stuck" tiles.
- **A tile's class rules reach into an inline SVG too.** `.body { height: 100% }`
  on a tile restyled an SVG `<rect class="body">`, whose CSS height beat its
  attribute: the drawing ran out of the tile. Prefix an SVG's classes (`aa-body`).
- Don't call `Date.now()` in render, or `setState` synchronously in an effect: the
  React hooks lint rejects both. Tick with a timer hook; derive state instead.

### The README is the feature list

- **`README.md` describes every feature the dashboard has**, grouped as the app is: sidebar,
  pages, tiles, the media tile, the rest, the editor, and where each block's data comes from.
  Any change a user could notice — a new tile, block, option or behaviour, or one that changes
  or goes — updates the README **in the same commit**, before it is tagged. The release notes
  come from commit subjects, the README is what someone reads before installing; both have to
  be true. *Failure: the README still said "early, the device controls come next" three releases
  after covers, lights and a media system had shipped.*

### Testing against a live instance

- Keep a **local** HA (e.g. `hass -c <scratch>/ha-config` on port 18123) with the
  demo integration and the third-party integrations installed from source, and
  drive it with a headless-Chrome harness. Never run automation against the
  user's own Home Assistant.
- To restart it, look up the PID in one command and start it in another: a
  command that both greps for and contains the start string matches — and kills —
  its own shell (`pkill -f` does the same).
- Measure after the thing you measure has had time to happen: a tooltip with a
  350 ms delay read right after the hover looks broken when it is not.

---

## 13. This repository (Better Mobile Dashboard)

A dashboard for the phone in the hand: one React app in two panels --
`better-mobile-dashboard` for everyone, `better-mobile-dashboard-editor` for admins
(told apart by `panel.config.mode`) -- with Better Wall Dashboard's design. Its
**components are written for the phone** (one column, thumb reach, sheets); the
wall dashboard's **pure rules are copied** into `frontend/src/wall/` with their
tests (openings, Better Lighting, Home Connect, Adaptive Cover Pro, Music
Assistant, the home cinema, lightning, the moon, travel), so both dashboards read
the same integrations the same way. Fix one there, copy it here, and back; never
import a wall component.

### Shape

- **Backend** (`custom_components/better_mobile_dashboard/`): a `Store` with one
  `config` for the house (set in the editor, admins only) and each user's
  `personal` choices -- favourites, quick actions, background -- (`model.py` is pure
  and the authority on what may be stored; it migrates 0.1's per-user layouts),
  websocket commands `subscribe`, `save_personal`, `reset_personal`, `save_config`
  (`require_admin`), `start_page`, `version`, Music Assistant's (`music_assistant.py`:
  players, queue, images, command, entry -- the wall dashboard's, without party mode),
  and the two panels. It creates no entities.
- **Frontend** (`frontend/`): React 19 + TypeScript + styled-components, built by
  Vite into `custom_components/better_mobile_dashboard/frontend/` and **committed**.
  No ha-component-kit: the panel renders from the `hass` object Home Assistant hands
  it (see below).
- **The config records only what the admin changed** — page order, hidden pages,
  rooms, chips and blocks, status badges, the weather, openings, players, hidden
  entities; an empty list means "found by itself".
  What there is to show is discovered at runtime from areas, floors, devices and
  entities (`lib/entities.ts`). A device added tomorrow appears without anyone
  editing anything. Do not add a field that stores a list of what is *there*.
- **Who changes what**: on the phone, everybody their own favourites, quick actions
  and background; an admin also the house's arrangement (edit mode calls
  `updateConfig`, null for others). The editor draws the real `Shell` in a phone
  frame through `PreviewProvider`, so a change in the preview is a change of the
  draft.
- `frontend/src/layout/types.ts` mirrors `model.py`. **A field goes into `model.py`
  first**, or the backend drops it on the next save. Every stored key is forever
  (section 3).

### The `hass` object, not a second connection

- The panel element receives `hass` on every state change in the house. It goes into
  an external store (`ha/store.ts`); components read it through
  `useHassSelector`/`useEntity`. **A selector must return something stable**: a state
  object, a registry, a primitive. A list built in a selector is new every call and
  re-renders forever — return a joined string (`useIdList`) and split it.
  *Failure: selecting `hass.states` in a page re-renders every tile on every sensor
  update in the house.*
- Registries come from `hass.entities` / `hass.devices` / `hass.areas` /
  `hass.floors`; Home Assistant replaces those objects only when a registry changes,
  so they key caches (`lib/areaIndex.ts`).
- **Formatting is Home Assistant's**: `hass.formatEntityState`,
  `formatEntityAttributeValue`, `formatEntityAttributeName`. States then read in the
  user's language and units for every language Home Assistant has. The dashboard's
  own strings (`lib/i18n.ts`, English and German) are labels only.
- **Icons are Home Assistant's**: `ha-state-icon` for an entity (its own icon, its
  device class's for its state, custom icon sets), `ha-icon` for a name. The dev
  server and the mock draw `@mdi/js` paths through `setIconFallback`, which only
  `src/dev` calls — so the production build carries no icon set. A test checks the
  mock does not ship.
- **Custom icon sets come with Lovelace's resources, not with Home Assistant**:
  hass-hue-icons, custom-brand-icons and Better Lighting's icons are dashboard
  resources, which Home Assistant loads only when a Lovelace dashboard opens. In
  this panel, opened from the sidebar or as the start page, `ha-icon` then finds no
  set and draws nothing -- and never looks again. `lib/iconSets.ts` loads the
  `module` resources (`lovelace/resources`, open to every user) the first time an
  icon of a missing set is drawn, and `Icon` remounts its element once they have.
  *Failure: `hue:` icons empty on the phone, there on the computer that had a
  dashboard open first.*
- **`recorder/statistic_during_period` takes `calendar` beside `fixed_period`, not
  inside it**: `{calendar: {period: 'day'}}`. Nested, Home Assistant refuses the
  message, and a fallback chained only on success never runs.
  *Failure: today's water meter showed "–" while its details had the numbers.*
- **Details beyond ours are Home Assistant's**: `hass-more-info` opens its own
  dialog (history, settings, every attribute; a camera's live stream). Dispatch it,
  and `hass-toggle-menu`, from the panel host (`panel/host.ts`) — a node inside a
  sheet that has just closed is disconnected and the event goes nowhere.

### Mobile rules

- **Units, not pixels**: every length is `u(n)`; `--u` is set from the width (11 px
  on a 360 px phone, at most 14). Wider screens keep a phone's column, centred.
- **Safe areas** on everything at an edge, through `safeArea(side)` in
  `theme/theme.ts` -- Home Assistant's `--safe-area-inset-*`, which take the
  Android app's `--app-safe-area-inset-*` first -- never `env()` alone; the panel
  registers with `handle_safe_area`. *Failure: `env()` read 0 in the app's web
  view, which draws under the status and gesture bars: sheets reached under the
  gesture bar, their foot out of reach and the cinema's "not scrollable".*
- **Tap does the obvious thing; a long press opens details** (`usePress`): a finger
  that moves more than a few pixels is scrolling, not pressing. Sliders take
  sideways drags only (`touch-action: pan-y`) except inside a sheet, and send their
  value once, on release.
- **Anything that lets somebody in asks for a second tap** (locks, garage doors,
  gates, door openers), unless the user turned that off.
- **Back closes what is open** (`lib/back.ts`): each sheet and each opened room
  pushes one history entry; closing it any other way steps back over its entry.
- **One sheet at a time**, rendered only while open, in the top layer (`showModal`).
- **A phone pays for data**: camera stills refresh every few seconds only while the
  page is visible; history is cached per entity for minutes (`useHistory`).

### Verifying

- `npm run dev` then `http://localhost:5173/?mock` draws a made-up house
  (`src/dev/mock.ts`) whose services change its states. **Look at it at a phone's
  size** — 390×844 at DPR 2 — with a headless browser that also prints numbers
  (overflow, element counts) rather than trusting a screenshot alone. The
  `verify-mobile-ui` skill has the harness.
- Smoke-test the **production** bundle as Home Assistant loads it: the loader with a
  `?v=` query, a panel element given a minimal `hass`, then replaced by a second one
  (Home Assistant does that on navigation). Expect one boot chunk loaded.
- Before every commit, run what CI runs: `ruff check`, `ruff format --check`,
  `pytest`, and in `frontend/` `npm run check` and `npm run build` — then commit the
  build with the source.

### Tests that need a matching harness

- `pytest-homeassistant-custom-component` pins **one** core per release. For a core it
  has no release for, the resolver falls back to an ancient one that cannot import
  (`ast.Str`). CI's newest core is the newest that has a harness release; check with
  PyPI before raising it.

### Images and file bridges

- **A tool that writes files for you may change images.** Written to the user's
  disk through Claude's remote file bridge, every PNG, JPG and SVG came out with a
  C2PA manifest embedded -- a 422-byte weather icon became 8 kB. Vite then emitted
  the icons as files instead of inlining them, renamed the background, and the
  committed build no longer matched a fresh one: CI red on the first push.
  `test_images_are_as_they_were_made` now fails on any stamped image. Move images
  as an archive and unpack them on the machine (or let git carry them), and
  compare checksums after.

### Commits

- **Never add Claude (or any assistant) as a co-author.** No `Co-Authored-By:`
  trailer, no "Generated with" line — commit messages are the release notes
  (section 12) and name only the people who made them.
- Commit or push only when asked.

### The README is the feature list

Same rule as section 12: any change a user could notice updates `README.md` in the
same commit.
