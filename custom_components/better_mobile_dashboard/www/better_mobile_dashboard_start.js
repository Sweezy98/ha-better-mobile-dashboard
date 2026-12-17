// Better Mobile Dashboard: open on start, on this device only.
//
// Plain JavaScript, shipped as is and loaded into every page Home Assistant
// serves (frontend.add_extra_js_url). It does one thing: when this device has
// asked to start on the mobile dashboard (the switch on the dashboard's System
// page, kept in this browser's or app's own storage), and Home Assistant was
// opened at its root -- the app starting, a bookmark of the server -- the
// first page shown is the mobile dashboard instead of the start page.
//
// Home Assistant's own start page is per user (or for everyone), so it cannot
// tell a phone from the same person's laptop browser. Its per-browser setting
// still exists, but only counts while neither of those is set.
//
// A deep link, or a reload of any other page, is left alone: only the page
// the app was opened on is looked at.
(() => {
  const KEY = "better-mobile-dashboard:start-here";
  const PANEL = "/better-mobile-dashboard";
  let wanted = false;
  try {
    wanted = window.localStorage.getItem(KEY) === "1";
  } catch {
    // Storage blocked: nothing was asked for.
  }
  if (!wanted || window.__betterMobileDashboardStarted) return;
  window.__betterMobileDashboardStarted = true;

  const entry = performance.getEntriesByType("navigation")[0];
  const opened = new URL(entry ? entry.name : window.location.href);
  if (opened.pathname !== "/") return;

  const ours = () => window.location.pathname === PANEL || window.location.pathname.startsWith(`${PANEL}/`);

  // Usually this runs before Home Assistant has read the address at all: it
  // then simply opens our panel.
  if (window.location.pathname === "/") {
    window.history.replaceState(window.history.state, "", PANEL + window.location.search);
  }

  // If Home Assistant got there first and routed to its own start page, move
  // once more -- as its own navigation does -- unless the user has already
  // touched something, which is theirs to decide.
  let touched = false;
  window.addEventListener("pointerdown", () => (touched = true), { capture: true, once: true });
  let tries = 0;
  let settled = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (touched || tries > 40) return window.clearInterval(timer);
    if (ours()) {
      settled += 1;
      if (settled >= 4) window.clearInterval(timer);
      return;
    }
    settled = 0;
    window.history.replaceState(window.history.state, "", PANEL);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: true } }));
  }, 250);
})();
