// storm.js — the Long Dark. The fog front advances one tier per sol toward
// the home beacon, and outer beacons are swallowed on their doom sol. When
// a beacon dies it is gone for the rest of the run: no dock, no bank, no oil.
import { FOG_FRONT_AU_PER_SOL, FOG_FRONT_START_AU } from '../core/constants.js';

export function fogFrontAU(state) {
  return Math.max(0.4, FOG_FRONT_START_AU - (state.sol - 1) * FOG_FRONT_AU_PER_SOL);
}

export function fogFrontTier(state) {
  return Math.min(5, state.sol);
}

export function advanceStorm(state) {
  state.fogFrontTier = fogFrontTier(state);
  for (const b of state.beacons) {
    if (!b.doomed && !b.home && state.sol >= b.doomSol) {
      b.doomed = true;
      if (state.dockedBeacon && state.dockedBeacon.id === b.id) {
        state.dockedBeacon = null;
        state.screen = 'play';
      }
    }
  }
}

export function beaconDoomLabel(beacon) {
  if (beacon.home) return 'NEVER — HOME';
  return 'DOOMED SOL ' + beacon.doomSol;
}

export function solsUntilDoom(beacon, sol) {
  if (beacon.home) return 99;
  return Math.max(0, beacon.doomSol - sol);
}

export function nextDoomedBeacon(state) {
  const alive = state.beacons.filter((b) => !b.doomed && !b.home);
  if (alive.length === 0) return null;
  alive.sort((a, b) => a.doomSol - b.doomSol);
  return alive[0];
}

export function stormWarning(state) {
  const next = nextDoomedBeacon(state);
  if (!next) return 'ALL OUTER BEACONS LOST — HOME IS ALL THAT REMAINS';
  const n = solsUntilDoom(next, state.sol);
  return next.name + ' FALLS IN ' + n + (n === 1 ? ' SOL' : ' SOLS') + ' — BANK THERE FIRST';
}
