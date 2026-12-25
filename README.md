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
of [Better Wall Dashboard] and drawn in the same frosted glass — dark, or light, as your
Home Assistant profile's theme setting has it (Auto follows the phone). States, units and icons
are Home Assistant's own, so everything reads in your language, exactly as it does elsewhere in
Home Assistant.

<p>
  <img src="images/screenshots/home.jpg" width="200" alt="Home">
  <img src="images/screenshots/rooms.jpg" width="200" alt="Rooms">
  <img src="images/screenshots/room.jpg" width="200" alt="A room">
  <img src="images/screenshots/sheet.jpg" width="200" alt="A Better Lighting room's details">
</p>
<p>
  <img src="images/screenshots/climate.jpg" width="200" alt="Climate">
  <img src="images/screenshots/security.jpg" width="200" alt="Security">
  <img src="images/screenshots/media.jpg" width="200" alt="Media">
  <img src="images/screenshots/weather.jpg" width="200" alt="The weather">
</p>

In Home Assistant's light theme — the same glass, over the mountains by day:

<p>
  <img src="images/screenshots/light-home.jpg" width="200" alt="Home, light">
  <img src="images/screenshots/light-room.jpg" width="200" alt="A room, light">
  <img src="images/screenshots/light-sheet.jpg" width="200" alt="A Better Lighting room's details, light">
  <img src="images/screenshots/light-weather.jpg" width="200" alt="The weather, light">
</p>

## The pages

Up to six pages sit in the bottom bar, as icons; with more, the sixth place is **More** — always called
that, lit while one of its pages is open, with the open one ticked in its list. A page with
something to tell you wears a dot: a window open (security), the alarm going off, an update
waiting (system), a ring at the door in the last minutes (intercom).

The bar sits in a dock that reaches the bottom edge of the screen: what scrolls under it fades
out and cannot be touched through it — so the swipe up from Android's gesture bar to leave the
app never presses a tile behind the bar.

### Home

- **A greeting** by the time of day, **status badges** (away or guest mode, Zigbee joining, the
  garage door while it is open, the next bin collection or chimney sweep while it is near) and
  **chips** that each appear only while they have something to say: who is home (only those
  who are), the alarm, what is open, lights on, what plays, updates, low batteries,
  notifications.
- **At a glance**: the weather — animated icon, your own outside temperature, today's range and
  the coming days — and your outside sensors. Tap it for the full forecast, the barometer,
  the moon and the lightning detector (Blitzortung), as on the wall dashboard.
- **Way to work**: minutes to work from a travel-time sensor; tap for the route on Google Maps.
- **Quick actions** and **Favorites**: each user's own, set on their phone. A quick action can
  carry a name of its own — *Good night* for `input_boolean.night_mode`.
- **Appliances**: the dishwasher, washer and dryer (Home Connect), drawn as themselves — off, or
  with the program and how long it has left. One that is not smart can come in too, by the
  smart plug in front of it — see *Appliances behind a smart plug* below.

### Rooms

Every area, under its floor, top floor first. A room's card shows its temperature and humidity
and badges for lights on, windows open, music playing, heating and motion. Inside a room its
devices come grouped — its **Better Lighting** rooms first, two side by side, as on the wall
dashboard (brightness, scenes, presence, night, by hand, the countdown, back to adaptive); a
room with one is named as the room, with two or more each by its own name. Then lights (with
**All on / All off**), climate, covers (with what **Adaptive Cover Pro** is doing and *back to automatic*),
**Home Connect** appliances, switches, security, cameras, the rest — every card in one grid,
the same width in every section. Its temperature and
humidity are graphs from the room's own climate sensor; media, scenes and other readings are
left to their own pages. Names lose the
room's name in front: *Ceiling light*, not *Living room ceiling light*. Devices without an area
are left out; the phone's own sensors have no place on the house's dashboard.

### Climate

Heating and cooling: every thermostat as a card — the target large between **−** and **+**
(taps gather for a moment and go as one change), what it is doing, and its modes — then
humidifiers and water heaters. The rooms' temperatures are in the rooms.

### Security

The **alarm** with arm home / away / night / vacation and disarm — with a keypad where the panel
wants a code. **Locks**. **Windows and doors**, the open ones first, garage doors and gates among
them, as the editor sets them (a balcony door's own sensor counts too; a washer's door does
not). **Cameras** as stills that refresh every few seconds while you look — the intercom's are on
its own page.

### Media

The home cinema as the wall dashboard has it (apps and inputs, volume in dB, devices,
subwoofers, sound modes), Music Assistant with its queue, library and search, and every other
player.


Players that are on, as cards: the cover art behind, title and artist, previous / play / next,
power and volume. Those that are off as tiles underneath.

### Energy

Power now with the last hours drawn under it, today's energy and water, and the devices that
used the most today — from Home Assistant's energy dashboard, or the meters you choose.

### Intercom

Each doorbell: its camera — tap it for the live picture, with the camera switch inside it —
**when it last rang**, a button per door, and **do not disturb**. Doorbells are found by
themselves — a doorbell event, or a camera with a lock or door-opener button on the same device,
[Fermax Blue]'s intercoms among them.

### System

Notifications to read and dismiss, **updates** to install (admins), **batteries** at or under
your threshold — the emptiest first, also those integrations file as diagnostics — System
Monitor's processor, memory and disk, **letting Zigbee devices join** (admins), and the
dashboard's own settings: your background,
**open on start** (see below), reload, and restarting Home Assistant (admins, on a second tap).

## Tiles and details

A **tap** does the obvious thing: switches a light or a plug, runs a scene, opens or closes a
cover, opens a thermostat or a player. A **long press** opens the device's details in a sheet
from the bottom:

- a light as Home Assistant's own dialog has it, and the wall dashboard: one tall column for
  brightness, colour (a wheel) or white, a switch between them under it, favourite colours, and
  a group's lamps each on its own row. A **Better Lighting** room adds why it is lit as it is —
  presence, night, by hand, the countdown, *back to adaptive* — and its scenes, one tap each;
- a cover's open / stop / close and position; a fan's speed; a lock; options and numbers; a
  vacuum's start, pause and dock; a sensor's last day as a graph; a thermostat, player, alarm or camera as its full card;
- **Favorite**, **Add to quick actions**, **Hide** (admins) — and **More details**,
  which opens Home Assistant's own dialog with history, settings and every attribute.

Dimmable lights carry their brightness as a bar to drag right on the tile; the value is sent
once, when you let go. A tile that is on wears a shine in its colour — a light in the colour it
is lit in.

**Anything that lets somebody in asks for a second tap**: unlocking, opening a garage door or a
gate, a door opener. (Switch it off in Customize if you prefer.)

Sheets close by dragging them down, tapping beside them, or with the phone's **back** gesture —
which also leaves a room.

## Making it yours

**For the whole house, in the editor.** Admins get a second panel, *Mobile editor*: pages and
their order in the bar, the home page's blocks, status badges and chips, the weather and the
outside sensors, the way to work, rooms and Better Lighting's scenes, what counts as an opening
(a balcony door's own sensor too), cameras, the home cinema, Music Assistant, appliances,
energy meters, the system's readings and Zigbee — beside a phone that shows every change before
it is saved. **Import from wall dashboard** carries over what Better Wall Dashboard already
knows.

**For yourself, on your phone.** Favorites and quick actions (the pencil on Home — where each
quick action can also be renamed — the star on a tile, or the + beside each), and the background
picture — from Home Assistant's media library, darker or blurred as you like — under
*System → Settings*. Dark or light is your Home Assistant profile's theme setting, changed there
and followed at once; the mountains come by night or by day to match.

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

## Appliances behind a smart plug

A dishwasher, washer or dryer that is not smart still tells a plug that measures its power a
great deal. Add it in the editor (*Appliances → From a smart plug*: a name, its kind, the plug's
power sensor) and the integration watches the plug:

- **Running or done.** A run starts above 10 W and is over once the power has stayed at
  standby for 12 minutes — a dishwasher's short pauses between its phases do not end it. When
  the program is recognised and at its end, it is done after two quiet minutes.
- **Which program, and when it will be finished.** Every finished run is kept, minute by
  minute; runs alike are one program. A run under way is laid over each program learned, and
  the closest tells the program, the phase (a dishwasher's pre-wash, cleaning, final rinse,
  drying), the time left and when it will be done — from its first minutes, to within a few.
  One like none learned says so, and is learned once it is over.
- **Named by you.** Programs come numbered; give each its name in the editor (*Normal 55 °C*),
  with its typical time and energy beside it to tell which is which — or forget one learned
  from a test run.
- **Sensors of its own**, on a device in the plug's room: its *status* (off, running,
  finished — with the program, phase, progress and time left as attributes) and the time it
  *finishes*, for a notification when the dishes are done.

Its runs are kept in `.storage/better_mobile_dashboard.plug_appliances`, not the recorder, which
forgets after ten days. Added for the first time, an appliance learns at once from the runs the
recorder still holds, and a run under way through a restart is picked up where it is.

## Updating

Update through HACS and reload the integration (or restart). A phone keeps the version it loaded
in its cache: on the System page, **Reload the dashboard** fetches the new one — it says
*A new version is ready* when there is one.

## Privacy

Nothing about your house is in this repository or the dashboard's code; the screenshots are of a
made-up house. Layouts are stored in your Home Assistant (`.storage/better_mobile_dashboard`) and
sent only to the user they belong to, over Home Assistant's own authenticated connection. The
runs an appliance behind a plug learned from stay in your Home Assistant too.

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
