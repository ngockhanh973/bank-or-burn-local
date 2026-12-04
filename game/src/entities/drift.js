// drift.js — drift: what happens when the ship has no oil. The ship keeps
// its velocity, fog drift grows, and the only way out is to coast into a
// beacon's dock radius or strand. Drift is also the feel of the game at
// speed: even with oil, the ship never stops dead.
import { applyFogDrift } from '../sim/fog.js';
import { beaconInRange } from '../sim/dock.js';

export function updateDrift(state, dt) {
  const ship = state.ship;
  applyFogDrift(state, dt, state.fogTierAtShip);
  ship.x += ship.vx * dt;
  ship.y += ship.vy * dt;
  ship.x = Math.max(60, Math.min(state.worldW - 60, ship.x));
  ship.y = Math.max(60, Math.min(state.worldH - 60, ship.y));
}

export function driftSpeed(state) {
  return Math.sqrt(state.ship.vx * state.ship.vx + state.ship.vy * state.ship.vy);
}

export function canCoastToBeacon(state) {
  const b = beaconInRange(state);
  return b !== null;
}

export function driftWarning(state) {
  if (state.oil > 0) return '';
  const b = beaconInRange(state);
  if (b) return 'DRIFTING — COAST INTO ' + b.name + ' TO DOCK';
  return 'DRIFTING — NO OIL · NO THRUST · THE FOG DECIDES';
}

export function strandCheck(state) {
  if (state.oil > 0) return false;
  if (state.holdWorth === 0) return false;
  return driftSpeed(state) < 12 && state.fogTierAtShip >= 4;
}
