// oil.js — thrust burns oil, 1 per second (less with Engine refits).
// Oil 0 means drift only: no thrust, no brake, the fog decides where you
// go. Oil is bought at beacons: 25 banked charts buys 40 oil.
import { OIL_BUY_AMOUNT, OIL_PRICE_BANKED, THRUST_OIL_PER_SEC } from '../core/constants.js';
import { grantFeat } from './featsCheck.js';

export function thrustOilRate(state) {
  const eff = 1 - 0.15 * state.refits.engine;
  return THRUST_OIL_PER_SEC * Math.max(0.5, eff);
}

export function drainThrustOil(state, dt) {
  if (state.oil <= 0) return false;
  state.oil = Math.max(0, state.oil - thrustOilRate(state) * dt);
  return state.oil > 0;
}

export function drainBrakeOil(state, dt) {
  if (state.oil <= 0) return;
  state.oil = Math.max(0, state.oil - 0.4 * dt);
}

export function oilCapacity(state) {
  return 100 + 20 * state.refits.tank;
}

export function buyOil(state) {
  if (state.banked < OIL_PRICE_BANKED) return { ok: false, reason: 'NEED 25 BANKED' };
  if (state.oil >= oilCapacity(state)) return { ok: false, reason: 'TANK FULL' };
  state.banked -= OIL_PRICE_BANKED;
  state.oil = Math.min(oilCapacity(state), state.oil + OIL_BUY_AMOUNT);
  state.stats.oilBought += OIL_BUY_AMOUNT;
  if (state.stats.oilBought >= 120) grantFeat(state, 'oil120');
  return { ok: true, oil: state.oil };
}

export function oilFraction(state) {
  return state.oil / oilCapacity(state);
}

export function isOilCritical(state) {
  return state.oil < 20;
}

export function isOilEmpty(state) {
  return state.oil <= 0;
}

export function oilToNearestBeaconSeconds(state) {
  const b = nearestBeaconDist(state);
  return Math.ceil(b / 260);
}

function nearestBeaconDist(state) {
  let best = Infinity;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = Math.sqrt((b.x - state.ship.x) ** 2 + (b.y - state.ship.y) ** 2);
    if (d < best) best = d;
  }
  return best;
}
