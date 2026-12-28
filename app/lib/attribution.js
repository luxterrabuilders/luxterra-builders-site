// app/lib/attribution.js
//
// First-touch attribution, captured on every page.
//
// The old version of this lived inside LeadForm, which meant it only ever ran
// on /contact and /quote - the two pages that render a form. Someone who
// arrived from ChatGPT on /adu-builder-san-antonio and then clicked through to
// the form had already lost their source by the time anything recorded it, and
// the internal referrer ("luxterrabuilders.com") got written down as the
// source instead. That is exactly how the 27 Dec ADU lead came in looking like
// it came from our own website.
//
// Three things make it work now:
//   1. It runs on every page, via <AttributionCapture /> in the layout.
//   2. It persists in localStorage, so a new tab or a return visit a week
//      later still reports the original source. sessionStorage is the
//      fallback, then nothing - all three are wrapped, because Safari in
//      private mode throws on both.
//   3. A referrer from our own hostname is discarded rather than recorded.
//
// Nothing stored here is personal data: no name, email, phone or free text.

const ATTR_KEY = "lx_attr";

// How long a first touch stays credited. 90 days is the usual window for a
// considered purchase, and a custom home is about as considered as it gets.
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

function safeStore(kind) {
  try {
    const store = window[kind];
    const probe = "__lx";
    store.setItem(probe, "1");
    store.removeItem(probe);
    return store;
  } catch {
    return null;
  }
}

function stores() {
  if (typeof window === "undefined") return [];
  return [safeStore("localStorage"), safeStore("sessionStorage")].filter(Boolean);
}

function readStored() {
  for (const store of stores()) {
    try {
      const saved = JSON.parse(store.getItem(ATTR_KEY) || "null");
      // Records written by the previous version have no savedAt. Treating
      // them as expired is deliberate: they may hold an internal referrer.
      if (saved && saved.savedAt && Date.now() - saved.savedAt < MAX_AGE_MS) {
        return saved;
      }
    } catch {}
  }
  return null;
}

function writeStored(attr) {
  for (const store of stores()) {
    try {
      store.setItem(ATTR_KEY, JSON.stringify(attr));
    } catch {}
  }
}

// Captures the current visit's source if we don't already have one. Safe to
// call on every page load and every navigation; it only writes on a genuine
// first touch, or when the visitor arrives on a new campaign link.
export function captureAttribution() {
  if (typeof window === "undefined") return {};

  const query = new URLSearchParams(window.location.search);
  const utmSource = query.get("utm_source") || "";
  const gclid = query.get("gclid") || "";

  // A stored first touch wins. The exception is a visitor arriving on a
  // tagged link right now - that is a newer and more specific source than
  // whatever we recorded weeks ago, so it replaces it.
  const saved = readStored();
  if (saved && !utmSource && !gclid) return saved;

  // Our own site is not a source. This is what happens when someone opens the
  // quote page in a new tab, and discarding it is the difference between
  // "Direct or unknown" (honest) and "luxterrabuilders.com" (wrong).
  let referrer = document.referrer || "";
  try {
    if (referrer && new URL(referrer).hostname === window.location.hostname) {
      referrer = "";
    }
  } catch {
    referrer = "";
  }

  const attr = {
    savedAt: Date.now(),
    // Path only. The campaign fields below already carry the tracking
    // parameters, and keeping the raw query out of the lead record means
    // nothing a visitor typed into a URL can ride along into the email.
    landingPage: window.location.pathname,
    referrer,
    utmSource,
    utmMedium: query.get("utm_medium") || "",
    utmCampaign: query.get("utm_campaign") || "",
    utmTerm: query.get("utm_term") || "",
    gclid,
  };

  writeStored(attr);
  return attr;
}

// What the form reads at submit time. Falls back to capturing, so the form
// still works if the layout component somehow hasn't run.
export function readAttribution() {
  if (typeof window === "undefined") return {};
  return readStored() || captureAttribution();
}
