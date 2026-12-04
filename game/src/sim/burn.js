// burn.js — burn charts to fly. A jump to a near system burns 1 chart,
// mid burns 2, far burns 3, taken from the unbanked hold. No charts in the
// hold, no jump: thrust slowly or bank first. Burning your own points to
// chase a bigger chain is the game's central bet.
import { BURN_COSTS, burnCostForDistance } from '../core/constants.js';
import { logBurn } from '../core/events.js';
import { grantFeat } from './featsCheck.js';

export function jumpDistanceKind(fromX, fromY, toX, toY) {
  const d = Math.sqrt((toX - fromX) * (toX - fromX) + (toY - fromY) * (toY - fromY));
  if (d < 1200) return 'near';
  if (d < 2400) return 'mid';
  return 'far';
}

export function jumpCost(fromX, fromY, toX, toY) {
  return burnCostForDistance(jumpDistanceKind(fromX, fromY, toX, toY));
}

export function canJump(state, toX, toY) {
  const cost = jumpCost(state.ship.x, state.ship.y, toX, toY);
  return state.holdWorth >= cost;
}

export function doJump(state, target) {
  const cost = jumpCost(state.ship.x, state.ship.y, target.x, target.y);
  if (state.holdWorth < cost) return { ok: false, cost, reason: 'NOT ENOUGH CHARTS IN HOLD' };
  burnFromHold(state, cost);
  state.ship.x = target.x;
  state.ship.y = target.y;
  state.ship.vx = 0;
  state.ship.vy = 0;
  state.stats.jumps += 1;
  state.stats.chartsBurned += cost;
  logBurn(state, cost, target.name || 'a far system');
  grantFeat(state, 'firstBurn');
  if (cost === 3) grantFeat(state, 'farBurn');
  if (state.stats.jumps >= 10) grantFeat(state, 'jumps10');
  if (state.stats.chartsBurned >= 25) grantFeat(state, 'burn25');
  if (state.stats.chartsBurned >= 50) grantFeat(state, 'burn50');
  return { ok: true, cost };
}

export function burnFromHold(state, amount) {
  let left = amount;
  while (left > 0 && state.holdFinds.length > 0) {
    const last = state.holdFinds[state.holdFinds.length - 1];
    if (last.value <= left) {
      left -= last.value;
      state.holdWorth -= last.value;
      state.holdFinds.pop();
    } else {
      last.value -= left;
      state.holdWorth -= left;
      left = 0;
    }
  }
  if (state.holdFinds.length === 0) state.holdWorth = 0;
}

export function burnCosts() {
  return BURN_COSTS.slice();
}

export function routeBurnLabel(kind) {
  return 'BURN ' + burnCostForDistance(kind) + (burnCostForDistance(kind) === 1 ? ' CHART' : ' CHARTS');
}
