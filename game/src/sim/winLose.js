// winLose.js — run resolution. Win: bank 1,000 and the run ends a
// Chartmaster the moment you dock with the thousandth chart. Lose: the Long
// Dark arrives on Sol 6, or a strand leaves you with nothing to bank. The
// grade comes from banked charts, and the rank letter is real arithmetic.
import { rankFor } from '../data/names.js';
import { buildPostmortem } from './postmortem.js';
import { recordRun } from '../core/save.js';

export function checkWin(state) {
  if (state.banked >= state.winTarget && !state.runOver) {
    state.won = true;
    state.runOver = true;
    state.endReason = 'CHARTMASTER';
    state.screen = 'debrief';
    buildPostmortem(state);
    recordRun(state);
    return true;
  }
  return false;
}

export function strandRun(state, reason) {
  const lost = state.holdWorth;
  state.stats.strands += 1;
  state.stats.biggestLoss = Math.max(state.stats.biggestLoss || 0, lost);
  state.stats.lossSol = state.sol;
  state.stats.lossChain = state.chain;
  state.stats.lossFog = state.fogTierAtShip;
  state.holdFinds = [];
  state.holdWorth = 0;
  state.chain = 1;
  state.oil = 0;
  state.strand = { reason, lost, sol: state.sol };
  state.screen = 'strand';
  return lost;
}

export function endRun(state, reason) {
  state.runOver = true;
  state.endReason = reason;
  state.screen = 'debrief';
  state.rank = rankFor(state.banked);
  buildPostmortem(state);
  recordRun(state);
}

export function gradeLabel(state) {
  return rankFor(state.banked).grade;
}

export function winLabel(state) {
  return state.won ? 'CHARTMASTER' : rankFor(state.banked).title;
}
