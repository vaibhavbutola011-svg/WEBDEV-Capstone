<div align="center">

# NOIR ATELIER

**The everyday, made exceptional.**

A full-stack commerce store — React 19, Express 5, MongoDB — built as a working
demonstration of what a careful storefront looks like when the motion, the data
and the money path are all treated as one product.

[![build status](https://github.com/TUSHANT-CSE/noir-atelier/actions/workflows/ci.yml/badge.svg)](https://github.com/TUSHANT-CSE/noir-atelier/actions/workflows/ci.yml)

[Live demo](#live-demo) · [Screens](#screens) · [Architecture](#architecture) · [Engineering notes](#six-problems-worth-a-look) · [Running it](#running-it) · [Testing](#testing)

![Laptop, obsidian](docs/gallery/laptop-hero-obsidian.jpg)

</div>

---

Payments in this repository are **simulated**. No card is charged, no card
number is collected, and the brand, the catalogue and every price are fiction.
What is real is the engineering around them: sessions, stock, orders, refunds
of stock, idempotent checkout, throttling, and a storefront that has been
measured rather than eyeballed.

## Live demo

| | |
|---|---|
| Storefront | [noir-atelier-seven.vercel.app](https://noir-atelier-seven.vercel.app) — Vercel, catalogue in a MongoDB Atlas M0 replica set |
| Sign-in for the demo desk | `customer@noiratelier.test` / `NoirAtelierDemo!2026` |
| Administrator | `curator@noiratelier.test` — the hosted desk's password is not published here |
| Payments | Demo only — the checkout asks you to choose *success* or *declined* |

Both accounts come from `server/seed.mjs` and carry the `@noiratelier.test`
suffix because the storefront has been renamed twice; the older `@aurevia.test`
addresses in the commit history are the same two people under last season's
name. The shopper password is public on purpose — it is meant to be typed by a
stranger. The administrator one is not, and `node scripts/rotate-admin.mjs`
sets it on any database: the new value is read from the environment so it never
lands in a shell history, a log or a README. Change it before pointing anyone
real at a deployment.

## Screens

The store has one interface and two rooms. Pull the cord at the right edge of
the hero — or click it — and the chrome turns from obsidian to pearl ivory. The
photograph keeps its night lighting either way; that is deliberate, and it is
why the switch is a cord rather than a toggle.

Every frame below is reproducible: `node scripts/shoot-gallery.mjs` wheels the
store through the scenes on all three surfaces in both rooms, and
`node scripts/prepare-gallery.mjs` copies a named list into `docs/gallery/`.
The list is a list, not a glob, so nothing lands here without being chosen — and
no shot consumes catalogue stock, because the run goes against the same database
the demo is served from.

**The film.** Ninety-six seconds, narrated, shot against the live deployment on
all three surfaces and in both rooms — the cord pull is one continuous take, not
an edit. [noir-atelier-demo.mp4](https://github.com/TUSHANT-CSE/noir-atelier/releases/download/v1.0.0/noir-atelier-demo.mp4),
attached to [the v1.0.0 release](https://github.com/TUSHANT-CSE/noir-atelier/releases/tag/v1.0.0).

### Laptop — 1440 × 900

| Obsidian | Pearl |
|---|---|
| ![hero](docs/gallery/laptop-hero-obsidian.jpg) | ![hero](docs/gallery/laptop-hero-pearl.jpg) |
| The scroll-driven room: the camera moves with the wheel, the light follows the browser clock. | The same frame with the lights on. |
| ![reveal](docs/gallery/laptop-room-reveal.jpg) | ![clocks](docs/gallery/laptop-world-clock.jpg) |
| Part way through the stage, where the object is lit before it is named. | The footer, holding four cities and their offsets from yours. |
| ![shop](docs/gallery/laptop-shop-obsidian.jpg) | ![shop](docs/gallery/laptop-shop-pearl.jpg) |
| The catalogue: search, sort, category chips, a budget ceiling you drag. | |
| ![product](docs/gallery/laptop-product-obsidian.jpg) | ![product](docs/gallery/laptop-product-pearl.jpg) |
| A product page: finish swatches, a drag rail, a pairing wall that reserves its own height. | |

| | |
|---|---|
| ![finishes](docs/gallery/laptop-finishes.jpg) | Every finish is a real variant with its own photograph, price and stock. |
| ![rail](docs/gallery/laptop-drag-rail.jpg) | The horizontal rail is pointer-driven with inertia and a snap, not a carousel library. |
| ![journal](docs/gallery/laptop-journal.jpg) | `/journal` — an editorial lookbook routed and rendered like any other page. |
| ![lab dark](docs/gallery/laptop-lab-obsidian.jpg) ![lab pearl](docs/gallery/laptop-lab-pearl.jpg) | `/lab` — eight instruments that each change one store behaviour. |
| ![guide](docs/gallery/laptop-guide.jpg) | Noor, the in-store guide, answers from the live catalogue rather than a script. |
| ![palette](docs/gallery/laptop-command-palette.jpg) | ⌘K / Ctrl+K opens a command palette over the whole collection. |
| ![island](docs/gallery/laptop-island.jpg) | The notification island sits in the header's notch, out of the way of the tools. |
| ![bag](docs/gallery/laptop-bag-tray.jpg) | The bag tray, with a guest cart that survives closing the tab. |
| ![account](docs/gallery/laptop-account.jpg) | The account desk: orders, addresses, wishlist, session controls. |

### Phone — 390 × 844 (real device viewport, 2× density)

| Obsidian | Pearl |
|---|---|
| ![hero](docs/gallery/phone-hero-obsidian.jpg) | ![hero](docs/gallery/phone-hero-pearl.jpg) |
| ![shop](docs/gallery/phone-shop-obsidian.jpg) | ![shop](docs/gallery/phone-shop-pearl.jpg) |
| ![product](docs/gallery/phone-product-obsidian.jpg) | ![product](docs/gallery/phone-product-pearl.jpg) |

| | |
|---|---|
| ![reveal](docs/gallery/phone-room-reveal.jpg) | Mid-reveal: the sticky stage has carried the camera into the room, and the wordmark is still dissolving. |
| ![clocks](docs/gallery/phone-world-clock.jpg) | The footer at phone scale, with the dock folded to the routes that exist here. |
| ![cord](docs/gallery/phone-cord-before.jpg) ![mid](docs/gallery/phone-cord-mid.jpg) ![after](docs/gallery/phone-cord-after.jpg) |
| *The pull, three frames: hand on the detent, past it, and the room lit with the island saying so.* |
| ![dock](docs/gallery/phone-drag-rail.jpg) | The dock folds for its dials and the indicator withdraws when a route has no entry. |
| ![island](docs/gallery/phone-island.jpg) | A live island message solves for a gap, shifts, and settles clear of every word and control beneath it. |
| ![lab](docs/gallery/phone-lab-obsidian.jpg) ![lab](docs/gallery/phone-lab-pearl.jpg) | The instruments at thumb scale. |
| ![bag](docs/gallery/phone-bag-tray.jpg) | Guest checkout, start to receipt, without signing in. |

### Tablet — 834 × 1112

| Obsidian | Pearl |
|---|---|
| ![hero](docs/gallery/tablet-hero-obsidian.jpg) | ![hero](docs/gallery/tablet-hero-pearl.jpg) |
| ![product](docs/gallery/tablet-product-obsidian.jpg) | ![product](docs/gallery/tablet-product-pearl.jpg) |
| ![lab](docs/gallery/tablet-lab-obsidian.jpg) | ![lab](docs/gallery/tablet-lab-pearl.jpg) |

## Architecture

```
 client/                     server/
 ├─ src/App.jsx     routes   ├─ app.mjs        express app, guards, /api surface
 ├─ src/Scenes.jsx  hero     ├─ commerce.mjs   cart, checkout, stock, refunds
 ├─ src/Craft.jsx   motion   ├─ database.mjs   replica set, session key, connect
 ├─ src/Toggles.jsx lab      ├─ models.mjs     8 collections
 ├─ src/Footer.jsx  clocks   ├─ meta.mjs       per-route head, OG, JSON-LD
 └─ dist/           build    ├─ seed.mjs       catalogue + demo accounts
                             └─ index.mjs      the machine that runs the whole store
 api/index.mjs  ← one serverless function for Vercel: the app without the static assets
```

One Express app serves both halves in production: the JSON API under `/api`, and
the built React shell for every other path, with the `<head>` rewritten per route
so a shared product link carries its own title, description and image. On Vercel
the hashed bundles come off the CDN and only the shell rewrite stays in the
function — the same code, `serveAssets: false`.

**Routes** `/` · `/shop` · `/product/:id` · `/journal` · `/lab` · `/about` ·
`/checkout` · `/orders` · `/orders/:id` · `/login` · `/register` · `/wishlist` ·
`/account` · `/admin` · 404

**API** — 38 endpoints: `auth` 7 · `admin/*` 10 · `addresses` 4 · `cart` 4 ·
`wishlist` 3 · `orders` 3 · `products` 2 · `categories` 1 · `checkout` 1 ·
`track/:code` 1 · `private-list` 1 · `health` 1. Prices are integer paise end to
end; rupees are a formatting choice made at the last moment, so no float ever
touches money.

**Data** — `User`, `Guest`, `Category`, `Product`, `Address`, `Order`,
`PrivateList`, `Setting`. Orders snapshot their address and item prices, so an
old receipt still reads correctly after the catalogue moves on.

## Six problems worth a look

**1 · A guest can buy, and their bag follows them inside.**
A visitor gets a signed guest cookie; the cart lives on a `Guest` document. On
sign-in, `mergeGuestCart` runs inside a replica-set transaction: the guest bag is
carried across, that guest's earlier orders are re-attached to the account, and
the guest document is deleted. `checkoutVersion` is incremented with
`findOneAndUpdate` so two tabs clicking pay at once cannot both spend the bag.
Replaying the same `idempotencyKey` returns the order that already exists — the
unique `(ownerScope, idempotencyKey)` index catches the race across processes
too. Stock moves with a conditional `$inc` guarded by `stock: { $gte: quantity }`;
if it does not modify exactly one document, the whole transaction fails and the
cart is left intact. A declined demo payment fails before anything is written.

**2 · The wall of "you may also like" reserves its own height.**
It used to arrive two seconds late and push everything below it down — 263px on a
laptop, 42px on a phone even with a reservation, because the first placeholder
had quietly dropped a "Quick view" row. The acceptance suite now measures layout,
not paint. On the last run the wall held its reserved 610.4px for 197 frames, the
frame that swaps placeholders for cards changed the rail by **0px**, and across
the 705 frames after that swap the footer below it did not move at all — 3878px
→ 3878px. The frame counts wander a little between runs; the zeros are the point.

**3 · A sliding indicator that knows when to disappear.**
The dock's gold plate is positioned from the entry that matches the current
route. `/lab` and `/register` have no entry, so the plate used to park itself
across the last two items and past the pill's edge. `useIndicator` now withdraws
the plate by removing the `has-rail` class, and the check asserts the class, not
just the opacity — because folding hides the plate by CSS, and an opacity test
would pass for the wrong reason. The positive control is the home page, where
folding is impossible.

**4 · The notification island moves out of the way.**
On a phone the island is a fixed plate over somebody's words. A placement solver
judges two boxes, solves for an interval that clears both, snaps during the
reveal, and writes the result to `--island-shift` — gated to viewports ≤620px.
The suite fires a real message by signing in at 390px, samples the settled plate
for as long as it is on screen, and fails if any line of text or any control
ends up underneath it. On the last run the island came to rest at y 431..475
after a shift of −107.2px, with nothing under it covered.

**5 · A footer that keeps four cities and survives a backgrounded tab.**
The world-time dials are driven from one clock reading and a formatter, not four
intervals, so a throttled tab that misses frames cannot drift. The check compares
the dials against `Intl` at the same instant, and re-checks after a simulated
tab switch.

**6 · Every assertion has a witness.**
A negative test is worth nothing unless something positive proves the probe is
alive. This caught a real defect in the test suite itself: a layout check was
measuring `.site-footer`, which is dead CSS from a previous footer, so it reported
"0px" while measuring nothing. The marker is now `.meridian-footer`, the suite
asserts that the witness exists in more than twenty frames, and the number is
quoted above.

## Design system

| Token | Hex | Used for |
|---|---|---|
| Obsidian | `#0B0C0D` | page, night room |
| Titanium | `#151719` | panels, cards |
| Champagne | `#C8AA72` | the single accent |
| Liquid gold | `#E3C893` | lit metal, the cord |
| Pearl ivory | `#F0EBDF` | lights-on page, display type |
| Smoky silver | `#A3A5A2` | secondary text |
| Deep jade | `#192D28` | finish variant |
| Antique bronze | `#826B46` | finish variant |

Type is a built subset: six faces, 101 KB, every file woff2, with the display
face still resolving to Cormorant in the headings — the subset is generated by
`npm run fonts:build` and verified by `npm run fonts:check`, which fails the
build if a glyph the store actually renders is missing.

Motion is spring-based and interruptible, driven by one frame task rather than
per-element timers, and it stops when asked: `prefers-reduced-motion` removes the
Ken Burns travel, the reveals and the rail inertia without removing any content
or any state. The hero's light follows the browser clock through morning, day,
evening and night bands, painted as a plain layer — no blend modes, which the
suite asserts, because blend modes are how a soft light becomes a grey rectangle
on a cheap GPU.

## Running it

Requires Node 22.12+ and, for the acceptance suite, Chrome or Playwright's
bundled Chromium.

```bash
npm ci
npm run dev          # the store on http://127.0.0.1:5178, its API on 4319
npm run build        # client/dist
npm start            # the whole store from one process
npm test             # 46 unit and integration tests
npm run test:browser # 55 browser checks, ~7 minutes
```

The local server starts its own single-node MongoDB replica set on a persistent
database under `.data/`, so orders, carts and edits survive a restart. It refuses
to run in production mode without configuration, on purpose:

| Variable | Notes |
|---|---|
| `MONGODB_URI` | Required in production. Must be a replica set (Atlas M0 qualifies) — transactions need one. |
| `JWT_SECRET` | Required in production, minimum 32 characters. `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `APP_ORIGIN` | Required in production and must be `https://` — it is the CSRF allow-list. |
| `PORT` / `LISTEN_HOST` | `4319` / `127.0.0.1`. `LISTEN_HOST=0.0.0.0` is how you view the store on a phone. |

Production never seeds itself. To fill a fresh hosted database, once:

```bash
node --env-file=.env scripts/seed-remote.mjs
```

`seedDemo` is one-shot behind a `demo-seeded` marker, so it cannot clobber
edits an administrator has already made.

### Deploying

`vercel.json`, `api/index.mjs` and `.vercelignore` are in the repository. Deploy: create an Atlas
M0 cluster, allowlist `0.0.0.0/0` for ephemeral serverless IPs, run
`scripts/seed-remote.mjs` once against it, then import the repository into
Vercel with `MONGODB_URI`, `JWT_SECRET` and `APP_ORIGIN` set as environment
secrets. Nothing else is needed — the build command, the output directory and
the rewrites are already described.

Two things are worth knowing before the first build. The CLI does not read
`.gitignore`, so an upload from a working machine takes the embedded database and
the screenshot output with it unless `.vercelignore` says otherwise. And `npm ci`
reaches for two binaries no serverless function will ever run: a mongod, because
the hosted store connects to Atlas instead of provisioning one, and Chromium,
because the browser suite belongs to CI rather than to a build.
`MONGOMS_DISABLE_POSTINSTALL=1` and `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` are the
honest answer; npm's own refusal to run install scripts it has not been asked to
trust arrives at the same place.

## Testing

Two suites, both green on the current build: **55 browser checks** and
**46 unit tests**.

`.github/workflows/ci.yml` runs both on every push, as two jobs: `verify`
installs from the lockfile, runs the unit suite and builds the client; `browser`
downloads Chromium and runs the acceptance suite against its own throwaway
replica set, uploading `tests/artifacts/` if it fails so a red X arrives with
the frames that caused it.

The browser suite boots its own throwaway database and its own port, so it never
touches the store you are developing against. It covers the money path (guest
checkout, decline, idempotent replay, stock guard, refund on cancel), the
session path (register, sign in, forgotten password end to end at 390px, session
invalidation), the catalogue (search, sort, budget ceiling, finishes, wishlist),
and the interface at 1440, 1024, 834, 768, 390 and 320 — including horizontal
overflow, keyboard focus, the skip link, live-region announcements, contrast of
the island against whatever is behind it, and reduced motion. Screenshots and
JSON results land in `tests/artifacts/`.

The unit suite covers validation, the API contract, the metadata head,
persistence across a full MongoDB process restart, and the rule that production
requires configured secrets and never auto-seeds demo accounts.

```bash
npm test 2>&1 | tail -8
npm run test:browser 2>&1 | grep -E "^PASS|checks passed"
```

## Performance and accessibility

- Route-level code splitting: the journal, the lab, the account desk and the
  admin console are separate chunks; the storefront never pays for them.
- First paint over the wire: 79.5 KB of React, 67.3 KB of application code,
  34.1 KB of CSS, 101 KB of subset fonts — all woff2, all cached for a year
  against their content hashes.
- Product imagery is lazy-loaded and decoded asynchronously; the hero scene swaps to a
  portrait photograph below 820px instead of scaling a landscape one down.
- Long tasks are avoided by doing motion in one frame task with transforms, and
  by keeping the per-frame paint surface small (three paint costs were cut after
  profiling a reported frame spike, which turned out to be a measurement
  artefact — recorded here because the honest answer sometimes is "that was me").
- Keyboard: every control reachable, visible focus, ⌘K palette, skip link.
  Screen readers: live regions for cart, island and guide; labels that name the
  action, including the shortcut in the search label.
- `prefers-reduced-motion` is respected throughout; the print stylesheet strips the
  chrome and prints the order itself.

## Security posture

No secret is ever sent to the client, and there is none in this repository —
`.env` is ignored and `.env.example` carries names only.

- `helmet` with a CSP that allows images from this origin and `data:` only.
- Session and guest cookies: `httpOnly`, `sameSite=lax`, `secure` in production.
- JWT HS256, 7-day expiry, issuer and audience pinned, carrying a
  `sessionVersion` that is raised on sign-out and on a password reset — so a
  stolen token dies with the session.
- Passwords: bcrypt cost 12. An unknown account is compared against a fixed
  dummy hash so the response time does not say whether the address exists.
- Writes from a foreign origin, or any request the browser marks
  `Sec-Fetch-Site: cross-site`, are refused before they reach a handler.
- Rate limits on sign-in, registration, password reset, order tracking and the
  private-list join, with standard `RateLimit` headers.
- Input is validated by type, length and pattern on the server before it reaches
  Mongoose; every serializer is explicit about the fields it returns.
- Tracking codes are stored as hashes, never in the clear, and reset codes are
  short-lived (fifteen minutes, six attempts).
- Payments are `demo` by contract: the API rejects any other method, and no card
  field exists anywhere in the schema.

## Credits and licence

- Code: **MIT** — see [LICENSE](LICENSE).
- Product photography: Unsplash Licence; the hero, category scenes and every
  finish photograph were made for this project so that no third-party brand mark
  appears on a product. Provenance for each file is in
  [client/public/image-sources.json](client/public/image-sources.json).
- Screenshots in `docs/gallery/` are captures of this software and are not
  covered by the Unsplash Licence above.
- The brand, catalogue, prices and copy are fiction. Nothing here is an
  endorsement.

## Known limitations

- Payments are simulated by design; there is no gateway, webhook or refund
  provider to integrate with.
- There is no mail transport. Outside production the password-reset code is
  returned to the caller for testing; in production it is not, and a `mailer`
  must be passed to `createApp` for the email to exist.
- The store is a single-region deployment sized for an Atlas M0 cluster; the
  transactional checkout needs a replica set, so a standalone MongoDB will not
  run it.
- Stock in the demonstration database is consumed by the acceptance suite's own
  orders — `node scripts/restore-stock.mjs --restore` reads the seeded level out
  of `server/seed.mjs` and writes it back, against the database the store is
  already running rather than starting a second one.
- Search is an escaped regex match over name, subtitle and description — good enough for
  twelve objects, not a search engine, and no vector index.
