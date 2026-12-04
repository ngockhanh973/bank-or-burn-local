// bank.js — banking. The hold becomes banked charts, the chain resets to
// x1, and the run's banked total is the only score that matters. Banked
// charts can never be lost — not to fog, not to stranding, not to the Long
// Dark. That is the whole game: get them banked before something takes them.
import { logBank } from '../core/events.js';
import { grantFeat } from './featsCheck.js';

export function bankHold(state, beacon) {
  const amount = state.holdWorth;
  if (amount > 0) {
    state.banked += amount;
    state.stats.banks += 1;
    logBank(state, amount, beacon ? beacon.name : 'BEACON');
    if (amount >= 500) grantFeat(state, 'bank500dock');
  }
  state.holdFinds = [];
  state.holdWorth = 0;
  state.chain = 1;
  grantFeat(state, 'firstBank');
  if (state.banked >= 100) grantFeat(state, 'bank100');
  if (state.banked >= 250) grantFeat(state, 'bank250');
  if (state.banked >= 500) grantFeat(state, 'bank500');
  if (state.banked >= 750) grantFeat(state, 'bank750');
  if (state.banked >= 1000) grantFeat(state, 'chartmaster');
  if (state.sol <= 2 && state.banked > 0) grantFeat(state, 'sol2bank');
  if (state.banked >= 500 && state.sol <= 2) grantFeat(state, 'speed500');
  return amount;
}

export function bankedTotal(state) {
  return state.banked;
}

export function bankedToWin(state) {
  return Math.max(0, state.winTarget - state.banked);
}

export function isWin(state) {
  return state.banked >= state.winTarget;
}

export function holdValueAtRisk(state) {
  return state.holdWorth;
}
