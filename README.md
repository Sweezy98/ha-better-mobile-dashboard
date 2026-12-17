# Better Mobile Dashboard

![Better Mobile Dashboard — your house, in your hand](images/header.png)

A Home Assistant integration that puts a dashboard for phones into the sidebar: the most
important things in the house at a glance, the things you do most a tap away, and every room
one step further — with the pages along the bottom, where a thumb reaches them.

It builds itself. There are no cards to configure: the dashboard reads your **areas, floors,
devices and entities** from Home Assistant and lays them out. A lamp you add tomorrow is in its
room tomorrow. What you change — the order of the pages and rooms, what is hidden, what is
pinned — is **saved per person** and follows you to every device you sign in on. An admin can
publish an arrangement as everyone's default.

It is not a Lovelace dashboard but one React app that Home Assistant serves as a panel, sibling
of [Better Wall Dashboard] and drawn in the same frosted glass. States, units and icons are
Home Assistant's own, so everything reads in your language, exactly as it does elsewhere in
Home Assistant.

<p>
  <img src="images/screenshots/home.jpg" width="200" alt="Home">
  <img src="images/screenshots/room.jpg" width="200" alt="A room">
  <img src="images/screenshots/sheet.jpg" width="200" alt="A light's details">
  <img src="images/screenshots/security.jpg" width="200" alt="Security">
</p>

## The pages

Up to five pages sit in the bottom bar; with more, the fifth place is **More** — always called
that, lit while one of its pages is open, with the open one ticked in its list. A page with
something to tell you wears a dot: a window open (security), the alarm going off, an update
waiting (system), a ring at the door in the last minutes (intercom).

The bar sits in a dock that reaches the bottom edge of the screen: what scrolls under it fades
out and cannot be touched through it — so the swipe up from Android's gesture bar to leave the
app never presses a tile behind the bar.

### Home

- **A greeting** by the time of day, and **status chips** that each appear only while they have
  something to say: who is home (with their pictures), the alarm's state, open windows and doors
  (or *All closed*), lights on, what is playing, rooms heating, updates waiting (admins), low
  batteries, new notifications. Each opens what it is about.
- **At a glance**: the weather — animated icon, temperature, today's high and low, the forecast
  behind a tap — and your rooms' temperatures, each with its last day drawn under it. Found by
  itself, or the sensors you choose.
- **Quick actions**: scenes, scripts and modes as a row of big round-cornered buttons.
- **Favorites**: anything you starred, as tiles.
- **Active now**: every light on, everything playing, open, heating or running, house-wide — with
  **All off** for the lights.
- **Rooms**: a strip of room cards to jump into.

### Rooms

Every area, under its floor, top floor first. A room's card shows its temperature and humidity
and badges for lights on, windows open, music playing, heating and motion. Inside a room its
devices come grouped — lights (with **All on / All off**), climate, covers, media, switches,
security, appliances, scenes, cameras, the rest — and its readings as a list. Names lose the
room's name in front: *Ceiling light*, not *Living room ceiling light*. Devices without an area
are left out; the phone's own sensors have no place on the house's dashboard.

### Climate

Every thermostat as a card: the target large between **−** and **+** (taps gather for a moment
and go as one change), the room's temperature, what it is doing, and its modes. Under them every
room's temperature and humidity with the last day as a curve, then humidifiers, water heaters and
fans.

### Security

The **alarm** with arm home / away / night / vacation and disarm — with a keypad where the panel
wants a code. **Locks**. **Windows and doors**, the open ones first, garage doors and gates among
them. **Cameras** as stills that refresh every few seconds while you look (a tap opens Home
Assistant's live view), and **motion** with when it last moved.

### Media

Players that are on, as cards: the cover art behind, title and artist, previous / play / next,
power and volume. Those that are off as tiles underneath.

### Intercom

Each doorbell: its camera, **when it last rang**, and a button per door. Doorbells are found by
themselves — a doorbell event, or a camera with a lock or door-opener button on the same device,
[Fermax Blue]'s intercoms among them.

### System

Notifications to read and dismiss, **updates** to install (admins), **batteries** at or under
your threshold — the emptiest first, also those integrations file as diagnostics — System
Monitor's processor, memory and disk, who is where, and the dashboard's own settings: customise,
**open on start** (see below), reload, and restarting Home Assistant (admins, on a second tap).

## Tiles and details

A **tap** does the obvious thing: switches a light or a plug, runs a scene, opens or closes a
cover, opens a thermostat or a player. A **long press** opens the device's details in a sheet
from the bottom:

- a light's on/off, brightness, colour temperature and colours; a cover's open / stop / close and
  position; a fan's speed; a lock; options and numbers; a vacuum's start, pause and dock; a
  sensor's last day as a graph; a thermostat, player, alarm or camera as its full card;
- **Favorite**, **Add to quick actions**, **Add to at a glance**, **Hide** — and **More details**,
  which opens Home Assistant's own dialog with history, settings and every attribute.

Dimmable lights carry their brightness as a bar to drag right on the tile; the value is sent
once, when you let go. A tile that is on wears a shine in its colour — a light in the colour it
is lit in.

**Anything that lets somebody in asks for a second tap**: unlocking, opening a garage door or a
gate, a door opener. (Switch it off in Customize if you prefer.)

Sheets close by dragging them down, tapping beside them, or with the phone's **back** gesture —
which also leaves a room.

## Making it yours

Tap the **pencil** at the top of a page:

- Home's blocks get arrows and an eye: move them, hide them.
- Every tile gets a **star** (favorite) and an **eye** (hide).
- Room cards get arrows and an eye.
- Chips: tap to move one left, the eye to hide it.

**Customize** (in the bar while editing, or on the System page) has everything in one list:
the pages and which of them are in the bar, Home's blocks, the chips, the rooms' order, the
devices you hid (to bring them back), the battery threshold, the second tap for doors, **Back to
the default layout**, and — for admins — **Use as default for everyone**.

Every change is saved within a second, for you, and reaches your other devices at once.

## Installation

### HACS

1. HACS → ⋮ → **Custom repositories** → add
   `https://github.com/Sweezy98/ha-better-mobile-dashboard` as an **Integration**.
2. Install **Better Mobile Dashboard**, then restart Home Assistant.
3. **Settings → Devices & services → Add integration → Better Mobile Dashboard.**

**Mobile** now appears in the sidebar for every user.

### Opening on start

On the dashboard's System page:

- **Open on start on this device** — only the phone, app or browser you switch it on in. Turn it
  on in the companion app on your phone and in the desktop app, and the browser on your laptop
  still opens your usual dashboard. It acts when Home Assistant is opened at its address (the app
  starting, a bookmark of the server); a link to another page, or a reload of one, is left alone.
- **Open on start on all my devices** — Home Assistant's own start page, for your user. (Its
  profile page cannot choose a custom panel; this sets the same setting.)

Home Assistant's start page is per user or for everyone, so it cannot tell a phone from the same
person's laptop. The per-device switch is a small script the integration loads into Home
Assistant's pages, which moves the first page of a start to the dashboard on the devices that
asked for it.

### Manually

Copy `custom_components/better_mobile_dashboard` into your Home Assistant's
`config/custom_components/`, restart, and add the integration as above. The folder already
contains the built dashboard; there is nothing to build.

Requires Home Assistant **2026.3** or newer.

## Getting the most out of it

The dashboard is as good as your areas. In Home Assistant:

- **Assign devices to areas, and areas to floors.** Rooms, their cards and the room names
  dropped from tile names all come from there.
- **Set an area's temperature and humidity sensor** (area settings) to choose which one its card
  shows; otherwise the first one found is used.
- **Hide** an entity in Home Assistant, or give it an entity category, and it is left out here
  too. Hide it only here with the eye.
- **Doorbells** need a doorbell event entity, or a camera and a lock (or an opener button) on the
  same device.

## Updating

Update through HACS and reload the integration (or restart). A phone keeps the version it loaded
in its cache: on the System page, **Reload the dashboard** fetches the new one — it says
*A new version is ready* when there is one.

## Privacy

Nothing about your house is in this repository or the dashboard's code; the screenshots are of a
made-up house. Layouts are stored in your Home Assistant (`.storage/better_mobile_dashboard`) and
sent only to the user they belong to, over Home Assistant's own authenticated connection.

## Development

The integration is Python under `custom_components/better_mobile_dashboard/`. The dashboard is a
React + TypeScript + Vite app under [`frontend/`](frontend).

```bash
# backend
uv venv --python 3.14 .venv
uv pip install --python .venv/bin/python "homeassistant==2026.10.4" pytest-homeassistant-custom-component ruff pillow
.venv/bin/python -m pytest tests

# frontend
cd frontend
nvm use && npm ci
npm run dev      # http://localhost:5173/?mock — a made-up house, no Home Assistant needed
cp .env.example .env   # or: your Home Assistant's URL and a long-lived token, for the real thing
npm run check    # prettier, eslint, tsc, vitest
npm run build    # into custom_components/better_mobile_dashboard/frontend
```

HACS copies files and runs nothing, so **the build is committed**, inside the integration. CI
rebuilds it and fails if the result differs. `.env` files are never committed; a test fails if a
token, an instance URL or an entity id from one particular house appears in a tracked file.

The brand images and the header above are HTML in [`images/`](images), rendered by
`scripts/make_brand_images.sh`. Working on this repository with an assistant: read
[`CLAUDE.md`](CLAUDE.md) first.

## Credits

- Layout after Jimmy Landry's [HA-Mobile-Dashboard-Config] and LE0N's [Rounded] dashboard; look
  and glass from [Better Wall Dashboard].
- Animated weather icons: [Meteocons] by Bas Milius (MIT).
- Sibling of [Better Wall Dashboard] and [Better Lighting].

## License

MIT

[Better Wall Dashboard]: https://github.com/Sweezy98/ha-better-wall-dashboard
[Better Lighting]: https://github.com/Sweezy98/ha-better-lighting
[HA-Mobile-Dashboard-Config]: https://github.com/jimmy-landry/HA-Mobile-Dashboard-Config
[Rounded]: https://community.home-assistant.io/t/rounded-dashboard-guide/543043
[Meteocons]: https://github.com/basmilius/weather-icons
[Fermax Blue]: https://github.com/bvis/fermax-blue-hass
