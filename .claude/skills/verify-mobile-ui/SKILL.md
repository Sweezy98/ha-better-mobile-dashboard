---
name: verify-mobile-ui
description: Use after any visible change to Better Mobile Dashboard's frontend — a page, tile, card, sheet, chip or the bottom bar — to look at it at a phone's size and measure it, against the mock house, before saying it works.
---

# Look at it on a phone, and measure it

A screenshot that looks fine has hidden every layout bug this family of
dashboards ever had (CLAUDE.md, section 10: "verify by measurement, not by eye").
Do both.

## 1. Start the mock

```bash
cd frontend && npm run dev   # then http://localhost:5173/?mock  (&lang=de for German)
```

`src/dev/mock.ts` is a made-up house: two floors, lights, thermostats, covers, a
playing speaker, an open window, an alarm, a doorbell with a camera and an opener,
updates, a low battery. Its services change its states, so taps can be checked.
Add to it when a feature needs something it does not have — never point automation
at the user's own Home Assistant.

## 2. Drive it at 390×844, DPR 2, touch

Playwright with the system Chrome:

```python
browser = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
page = await browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
await page.goto("http://localhost:5173/?mock")
```

Everything is inside the panel's shadow root:

```js
const r = document.querySelector('better-mobile-dashboard-panel').shadowRoot;
[...r.querySelectorAll('nav button')].find(b => b.textContent.includes('Rooms')).click();   // a page
r.querySelector('header button[aria-label=Edit]').click();                                    // edit mode
tile.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true, button: 0 })); // then wait 600 ms: a long press
```

## 3. Measure, then look

Print numbers from the page before trusting a picture:

- nothing wider than the screen: `r.querySelector('main').scrollWidth <= 390`
- nothing hidden under the bar: the last block's bottom vs. the nav's top after
  scrolling to the end
- text that must fit does: `el.scrollWidth <= el.clientWidth` for names in tiles
- one boot chunk loaded, no console errors

Then screenshot the page, scrolled top and bottom, and each sheet the change
touches. Check 360 px wide too (`viewport={"width": 360, "height": 780}`), and
German (`&lang=de`), whose words are longer.

## 4. The production bundle

After `npm run build`, load `custom_components/better_mobile_dashboard/frontend/better_mobile_dashboard.js?v=test`
from a static server into a page, create `<better-mobile-dashboard-panel>`, give it
a minimal `hass` (states, registries, a `connection.subscribeMessage` that answers
`better_mobile_dashboard/subscribe`), replace the element with a second one, and
confirm it still renders and only one `assets/boot-*.js` was fetched.
