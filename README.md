# BANK OR BURN

**Burn charts to fly, chain finds x8, bank 1,000 or lose it all.**

A complete space exploration game in four screenshots, built hand-written
in pure Canvas 2D (ES modules, no build step, no network) for the
make.fun bounty `best-space-exploration-game-20261204-1200`.

## The bet

Charts are three things at once: your points, your jump fuel, and the
bet. Every find you collect raises the chain multiplier (x2 → x8) and
adds to the unbanked hold in your ship. Every jump burns 1–3 charts
out of that hold. Dock at a beacon and the hold becomes banked charts —
banked charts can never be lost. Run out of oil in deep fog and you
strand: the chain breaks and the whole unbanked hold is gone.

Win by banking **1,000 charts** before the Long Dark ends the run at
the end of Sol 6. One strand at chain x6 loses ~258 charts — more
than a whole loop's profit.

## The numbers (all real, all in the code)

- **24 systems** (7 looks, fog tiers 1–5, multipliers x1.0–x2.0) ·
  **96 sites** (4 per system) · **18 find kinds** (Glint 10, Cache 20,
  Relic 50, Wonder 100, times chain, times fog) · **6 beacons** ·
  **12 refits** (4 lines x 3 tiers, 60/150/300) · **60 feats** (+5 banked each)
- Oil 100, thrust drains 1/s; a loop nets ~250 banked charts
  (500-run balance sim: win rate 0.974 for disciplined play,
  5.3 loops to win, win in ~218 s of a 720 s run)
- The storm clock: 6 sols x 120 s; the fog front advances one tier
  per sol and eats the outer beacons (Tidedeep dooms Sol 4,
  Brinegate/Driftspire Sol 5, Velvetfall/Sablelight Sol 6)

## Controls

- **W** thrust · **A/D** turn · **S** brake · **Space** scan (lantern ping)
- **F** dock at a beacon / cast off · **M** star chart (route planner)
- **1–4** buy refit (docked) · **O** buy oil (docked, 25 banked per 40 oil)
- **P** pause · **R** new run · click a route card to jump, click a
  system to plot

## The four shots

1. **Thesis, live** — chain x6, hold 258, one more find +150, strand −258,
   the coral fog wall closing at 2.1 AU under a ringed giant's limb.
2. **The decision** — star chart with three priced routes to Tidedeep
   (burn 1/2/3, fog T2/T3/T5, next find +150/+180/+240), forecast,
   BANK NOW (+258 safe) vs PUSH ON (chain x7).
3. **The fail** — STRANDED AT CHAIN x6 — 258 CHARTS LOST, with WHY YOU
   STRANDED: what broke, what the forecast warned, and the fix.
4. **The debrief** — CHARTMASTER, 1,000 charts banked, mission totals,
   the Sol 1→6 voyage, postmortem, and the BURN → CHAIN → BANK guide.

Every number on every shot is the live state's own number. Shots are
staged by driving the real game (`?shot=1|2|3|4&seed=41012`) — the
same `drawFrame` a player sees, frozen on a real state.

## Run it

```sh
cd game && python3 -m http.server 8321
# open http://127.0.0.1:8321/ — play live
# open http://127.0.0.1:8321/?shot=1&seed=41012 — shot 1
# open http://127.0.0.1:8321/?shot=1&seed=41012&metrics=1 — with pixel metrics
```

## Verify it

```sh
node verify/numberSync.js   # every count in the title is real in the code
node verify/balanceSim.js 500   # 500-run economy sim (see above)
node verify/shotCheck.js    # pixel metrics + headline gates per shot
```

## Layout

```
game/index.html            1280x720 canvas, loads src/main.js
game/src/main.js           fixed-step loop, input, overlays
game/src/core/             constants, state, clock, loop, rng, events, numbers
game/src/data/             systems, sites, find kinds, beacons, refits, feats
game/src/sim/              chain, burn, oil, fog, scan, dock, bank, forecast,
                           advice, diagnostic, postmortem, autopilot, routes
game/src/entities/         ship, lantern, glints, worlds, fog banks, particles
game/src/render/           background, nebula, starfield, giant limb, fog wall,
                           ship, chain, HUD, banner, log, map, shop, debrief
game/src/ui/               screens, input, keys, mouse, buttons, toasts, help
game/src/audio/            WebAudio synth (no files)
game/src/shots/            stageShot1-4 — drive the real game, freeze a frame
verify/                    numberSync.js, balanceSim.js, shotCheck.js
main.ts                    make.fun entrypoint (copies game/ + screenshots/,
                           writes dossier.json via vendor/makefun-game.ts)
screenshots/               the four submitted shots (JPEG, each <= 256 KiB)
```

123 game files, 6,681 lines, all hand-written in recorded sessions from
the approved design (`best-space-exploration-game-20261204-1200-design-v2.md`).
v2 (this commit): brightened art (shotCheck ALL PASS: mean 143–161, flat ≤10.4%,
deep shadow ~0%), hero ship enlarged to ~15% of frame with the oil gauge and
THE READ counter moved clear of the right edge, fog wall rebuilt as a coral-edged
wall with real screen area, debrief rebuilt as a visual (hero ship + 4 totals +
SOL 1→6 voyage) with the LONG DARK clock, and SOL 3 banked fixed to 225 in every
shot (was 480 in shot 4's timeline).
