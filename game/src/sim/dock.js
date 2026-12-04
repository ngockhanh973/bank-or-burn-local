// dock.js — docking at a beacon (F). Docking banks the whole hold at once,
// resets the chain, opens the refit shop and the forecast. Casting off
// returns to flight with a fresh chain x1 and an empty hold.
import { DOCK_RADIUS } from '../core/constants.js';
import { bankHold } from './bank.js';
import { grantFeat } from './featsCheck.js';

export function beaconInRange(state) {
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = Math.sqrt((b.x - state.ship.x) ** 2 + (b.y - state.ship.y) ** 2);
    if (d < DOCK_RADIUS) return b;
  }
  return null;
}

export function dockAt(state, beacon) {
  state.dockedBeacon = beacon;
  beacon.visited = true;
  state.screen = 'shop';
  state.ship.vx = 0;
  state.ship.vy = 0;
  const banked = bankHold(state, beacon);
  grantFeat(state, 'firstDock');
  const seen = new Set(state.beacons.filter((b) => b.visited).map((b) => b.id));
  if (seen.size >= 5) grantFeat(state, 'beacons5');
  if (seen.size >= 6) grantFeat(state, 'beacons6');
  if (beacon.home && state.sol >= 3) grantFeat(state, 'homeAgain');
  return { beacon, banked };
}

export function castOff(state) {
  state.dockedBeacon = null;
  state.screen = 'play';
}

export function canDock(state) {
  return beaconInRange(state) !== null;
}

export function dockPrompt(state) {
  const b = beaconInRange(state);
  if (!b) return '';
  return 'PRESS F — DOCK AT ' + b.name + ' · BANK ' + state.holdWorth;
}
