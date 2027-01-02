// FATHOM — service worker.
//
// The job is narrow: make the game open with no signal, and make it feel like
// something you own rather than a page you visit. It caches the shell, serves
// it offline, and lets everything else in gracefully.
//
// THE LAW THIS FILE OBEYS: EVERY ASSET IS OPTIONAL. Install must never fail
// because a file is missing — a half-cached game that still runs beats a
// perfect one that refuses to install. Shell files are added individually and
// a rejection is swallowed; the music is never an install blocker and arrives
// only if the player actually plays a track.
//
// UPDATE POLICY: the HTML is NETWORK-FIRST, because Sean deploys by pushing to
// GitHub Pages and a stale cache would silently pin players to an old build.
// Fonts, the icon and the music are CACHE-FIRST — they are immutable, they are
// the slow bytes, and re-fetching them on a phone is the thing worth avoiding.

const VERSION = 'fathom-v61';  // bumped: The lid card no longer promises a crate from the deep buys more than a shallow one (it does not); it says the dearest finds lie there, which the item table keeps (C21); before: A Standing Order at 1800 m in a hull rated past the first wall says what the tunnels ask: air to come back on, ping first, the hull's number in view (C20); before: The dock line and the Port ledger say how deep the next boat is rated, so the goal is a place (C19); before: The hold's tip (lost with the boat, goes ashore at the dock) now comes with a captain's first crates from any source, not only a salvaged wreck (C18); before: Trade on a phone on its side keeps the creed to one line under 320 px tall, so more goods show (C17); before: the dockhands' line says how many crates the next boat is off, so a banked haul points at a goal (C16); before: a message too long for the log's box shows a teal glow on its foot while there is more to read (C13); before: the chart's Undo, Clear, Go, Fit, Close and the Options buttons are 44 px tall upright and on a desktop (C11); before: the siege bell names who is at the door, and says when a work was fitted for it (C10); before: Fortify says which besieger each work suits, and a work holds one more against its own foe (C9, C8 slice 2); before: the edge of the hexes you can sail to is drawn brighter and a hair thicker, 3.7:1 against the water, not 2.1 (D12.11); before: a station's Fortify has an "Other work" button, so the captain picks which work to fit (C8 slice 1); before: Trade on a phone on its side keeps its goods in view: the header shrinks so the scroller is 179 px at 869x285, not 48 (D12.9); before: the Hold's and Trade's buttons (Use, Jettison, Buy) are 44 px tall, the touch floor (D12.8); before: the Hold and Trade close on a tap outside the card and on Escape (D12.7); before: the Hold shows what it just said inside its own panel, so a refused kit is no longer written under the screen (D12.6); before: the "An address" Standing Order names the claim price and what you hold (C7); before: a Standing Order tells a captain with goods in the hold that the peoples of the deep will buy them (C6); before: the harbour ledger counts crates banked against the next boat's price (C5); before: a Standing Order at 600 m names the deeper boat the yard sells, so the rating is a goal (C4); before: the sea map keeps a third of a short upright phone with MORE open (C2); before: the Standing Order's Understood button stays on screen on a short phone (C1); before: from 60 to 120 m a torpedo reaches a ship on the surface, and each hull answers as she is built: a merchant runs and calls for help, a destroyer hunts you with her charges (A16)
const SHELL = [
  './',
  'fathom-chart.html',
  'manifest.json',
  'assets/fonts.css',
  'assets/icon-512.png',
  'assets/fonts/CormorantGaramond-400-normal-latin.woff2',
  'assets/fonts/CormorantGaramond-500-normal-latin.woff2',
  'assets/fonts/CormorantGaramond-400-italic-latin.woff2',
  'assets/fonts/JetBrainsMono-300-normal-latin.woff2',
  'assets/fonts/JetBrainsMono-400-normal-latin.woff2',
  'assets/fonts/JetBrainsMono-500-normal-latin.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // One at a time, each failure swallowed. cache.addAll() is all-or-nothing:
    // a single 404 would abort the whole install and leave the game with no
    // offline copy at all, which is exactly the fragility we are avoiding.
    await Promise.all(SHELL.map((url) => cache.add(url).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // never touch anything off-site

  const isDoc = req.mode === 'navigate' || url.pathname.endsWith('.html');

  if (isDoc) {
    // Network first: a pushed build must reach the player. Cache is the
    // fallback for no signal, and the cache is refreshed on every success.
    e.respondWith((async () => {
      try {
        // `cache: 'reload'` BYPASSES THE HTTP CACHE and refills it.
        //
        // Without it "network-first" was a lie: GitHub Pages serves the HTML
        // with Cache-Control max-age=600, so this fetch was answered from the
        // browser's own ten-minute cache and a pushed build could take ten
        // minutes to reach a player who was actively reloading to get it. The
        // whole point of network-first is that a deploy lands immediately.
        const fresh = await fetch(req, { cache: 'reload' });
        // The put gets its own guard: if caching fails (quota, private mode) we
        // still hand back the FRESH build. Letting a cache error fall through to
        // the catch below would serve a stale game over a working network,
        // which is the exact failure this whole file exists to prevent.
        // ONLY CACHE A REAL BUILD. `fetch` RESOLVES for 404 and 500, and
        // cache.put accepts them — so one transient GitHub Pages 404, or one
        // captive-portal wifi login page, used to overwrite the cached game
        // with the error page and destroy the offline copy entirely. The asset
        // branch below has always had this guard; the document branch, which
        // is the one that matters, did not.
        if (fresh && fresh.ok && fresh.type === 'basic') {
          try {
            const cache = await caches.open(VERSION);
            await cache.put(req, fresh.clone());
          } catch (cacheErr) { /* not fatal — the player still gets the new build */ }
        }
        return fresh;
      } catch (err) {
        const hit = await caches.match(req);
        return hit || caches.match('fathom-chart.html');
      }
    })());
    return;
  }

  // Everything else — fonts, icon, music — cache first, then network, and
  // store what comes back. A miss returns the network error untouched, so a
  // missing track behaves exactly as it does with no service worker at all:
  // the audio element errors, the track is marked dead, the game plays on.
  // RANGE REQUESTS ARE LEFT ALONE ENTIRELY. An <audio> element asks for byte
  // ranges, the server answers 206, and cache.put() THROWS on a 206 — which,
  // unguarded, rejects the whole respondWith and takes the music down with it.
  // Passing these straight through costs nothing: the tracks are 200 KB, they
  // are not the offline-critical bytes, and the shell is what has to survive.
  if (req.headers.has('range')) return;

  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    const fresh = await fetch(req);
    // Only complete, basic 200s are cacheable. Anything else is returned
    // untouched, and a put that fails anyway must never break the response —
    // a missing track has to behave exactly as it does with no worker at all:
    // the audio element errors, the track is marked dead, the game plays on.
    if (fresh && fresh.status === 200 && fresh.type === 'basic') {
      try {
        const cache = await caches.open(VERSION);
        await cache.put(req, fresh.clone());
      } catch (err) { /* quota, opaque, partial — none of it is fatal */ }
    }
    return fresh;
  })());
});
