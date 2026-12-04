# BANK OR BURN — outline

**Thesis:** charts are points, jump fuel, and the bet at once. Finds
chain x2→x8; each jump burns 1–3 charts from the unbanked hold; dock
at a beacon to bank; strand in deep fog and the whole hold is lost.
Bank 1,000 before the Long Dark ends Sol 6. One strand at chain x6
loses ~258 charts — more than a loop's profit.

## The loop (one sol)

SCAN (Space) pings the lantern and lights the nearest glints →
THRUST (W) into a glint, collect a find, chain +1, hold grows →
the banner names the bet every second (NEXT +150 · STRAND −258) →
BANK at a beacon (F) when the chain is fat or the oil is thin →
REFIT (1–4, 60/150/300) and buy oil (O, 25 banked per 40 oil) →
PUSH ON or jump (click a route: burn 1/2/3 by distance) →
the fog front advances one tier per sol and eats the outer beacons.

## Systems that make the bet real

- **Chain** (`sim/chain.js` `resolveFind`): a find pays
  base × current chain × fog, then the chain rises (cap x8).
  Base 10/20/50/100 (Glint/Cache/Relic/Wonder), fog x1.0–x2.0.
- **Burn** (`sim/burn.js` `jumpCost`, `doJump`): 1/2/3 charts by
  jump distance, taken from the unbanked hold, never the bank.
- **Oil** (`sim/oil.js`): 100 max, thrust 1/s, fog drift pushes the
  ship off course in tiers 4–5; oil 0 + slow + fog ≥4 = strand.
- **Fog** (`sim/fog.js`, `sim/storm.js`): 5 tiers, front advances
  1 tier/sol; beacons doom on schedule (Tidedeep S4, Brinegate and
  Driftspire S5, Velvetfall and Sablelight S6).
- **Bank** (`sim/bank.js` `bankHold`): hold → banked, chain resets
  to x1; banked is never lost.
- **Forecast** (`sim/forecast.js`) + **advice** (`sim/advice.js`):
  the fog's next victim, the last safe chance, and the best move
  with its exact numbers, recomputed every second.
- **Diagnostic** (`sim/diagnostic.js`) + **postmortem**
  (`sim/postmortem.js`): a strand writes WHY YOU STRANDED — what
  broke, at what load, what the forecast warned, the fix — and the
  debrief carries it into the next run.
- **Feats** (`sim/featsCheck.js`, `data/feats.js`): 60 feats,
  +5 banked each, first-time only.
- **Routes** (`sim/routeCost.js` `buildRoutes`,
  `nextBeaconTarget`): three priced paths to the farthest living
  beacon — burn, oil, sols, fog, next find — all shown before you
  choose.

## Scale (verified by `verify/numberSync.js`)

24 systems · 96 sites (4/system) · 18 find kinds · 6 beacons ·
12 refits · 60 feats · 6 sols × 120 s · win target 1,000.
Balance sim (`verify/balanceSim.js`, 500 runs): net ~250 banked
per loop, 5.3 loops to win, win in ~218 s of 720 s.

## Art

No black void: indigo→teal→warm-gold nebula gradient, two parallax
star layers (200+), a ringed gas-giant limb across the top quarter,
a coral-edged fog wall as geometry, gold chain links trailing the
ship. Palette: lantern gold #F5B942, deep teal #0E3A3A, cream
#F2E8D5, coral threat #E4572E. Ship ~17% of the frame. Onboarding
is one line (ONE RULE) + one flashing arrow, no how-to screen.

## The four shots (`game/src/shots/`)

1. Thesis live — chain x6, hold 258, NEXT +150 · STRAND −258.
2. Decision — route planner, forecast, BANK NOW vs PUSH ON.
3. Fail — STRANDED AT CHAIN x6 — 258 CHARTS LOST + diagnostic.
4. Debrief — CHARTMASTER, 1,000 banked, totals, voyage, postmortem.
Each shot is one `drawFrame` call on a real state driven by the
autopilot (`sim/autopilot.js`, `shots/stageShot.js`).

## File map (123 files, `game/src/`)

- `main.js` — fixed-step loop, input routing, overlays.
- `boot.js` — canvas, params (`?shot=`, `?metrics=`), shot mode.
- `core/` — `constants.js` (single source of truth),
  `state.js` (`createRun`), `clock.js` (6 sols),
  `loop.js` (`stepGame`), `rng.js` (mulberry32),
  `events.js` (log/toasts/feats), `numbers.js` (title table),
  `balance.js`, `validate.js`, `save.js`, `math2d.js`,
  `format.js`.
- `data/` — `systems.js`, `sites.js`, `findKinds.js`,
  `beacons.js`, `refits.js`, `feats.js`, `flavors.js`,
  `worldLooks.js`, `names.js`, `economyTable.js`.
- `sim/` — chain, burn, oil, fog, storm, scan, dock, bank,
  refitApply, featsCheck, forecast, advice, diagnostic,
  postmortem, winLose, autopilot, routeCost, jumpResolve,
  oilBuy, fogAdvance, beaconDoom, chainForecast, findResolve,
  siteSpawn, solAdvance, runStats.
- `entities/` — ship, lantern, glints, worlds, beaconEnt,
  fogBanks, particles, drift.
- `render/` — background, nebula, nebulaClouds, starfield,
  planetLimb, gasGiant, lanternStar, worldSprites, fogRender,
  fogWallRender, shipRender, chainRender, plumeRender,
  beaconRender, scanRingRender, glintRender, hud, topBar,
  banner, logPanel, routeMap, routeCards, refitShop,
  decisionPanel, forecastPanel, adviceBar, debrief,
  strandScreen, strandFx, winFx, firstMove, callouts,
  vignette, gaugeRender, oilGauge, solDial, chainLinks,
  featList, discoveryLog, fogTierLegend, starChart, frame.
- `ui/` — screens, input, keys, mouse, buttons, panels,
  toasts, pauseScreen, titleCard, helpLine, cursor,
  keyboardHints.
- `audio/` — `audio.js` (WebAudio synth), `pingSfx.js`,
  `bankSfx.js`, `strandSfx.js`.
- `shots/` — `stageShot.js` (pilot + staging), `shot1.js` …
  `shot4.js`.
- `verify/` — `numberSync.js`, `balanceSim.js`,
  `shotCheck.js`.
- `main.ts` — entrypoint: copies `game/` + `screenshots/`,
  writes `dossier.json` via `vendor/makefun-game.ts`.
