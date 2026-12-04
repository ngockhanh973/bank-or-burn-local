// fogAdvance.js — per-frame fog bookkeeping: which tier the ship is in,
// how far the front is, and whether the front has reached the ship. The
// front reaching the ship in deep fog is what strands runners.
import { fogTierAt } from './chain.js';
import { fogFrontAU } from './storm.js';

export function updateFog(state) {
  state.fogTierAtShip = fogTierAt(state, state.ship.x, state.ship.y);
  state.fogFrontAU = fogFrontAU(state);
}

export function fogFrontReachedShip(state) {
  return state.fogTierAtShip >= 5 && state.fogFrontAU <= 1.0;
}

export function fogPressure(state) {
  return (state.fogTierAtShip - 1) / 4;
}

export function fogAdvanceLabel(state) {
  return 'FOG T' + state.fogTierAtShip + ' · FRONT ' + state.fogFrontAU.toFixed(1) + ' AU';
}

export function solsUntilFrontReaches(state, beacon) {
  if (beacon.home) return 6;
  return Math.max(0, beacon.doomSol - state.sol);
}
