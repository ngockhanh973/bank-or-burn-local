// advice.js — the live advice line: one sentence with numbers, recomputed
// every second. It always names the best move right now: bank the hold, or
// push for one more find, with the exact gain and the exact loss at stake.
import { findValue } from '../core/constants.js';

export function buildAdvice(state) {
  const nextValue = findValue(20, state.chain, state.fogTierAtShip);
  const oil = Math.floor(state.oil);
  let text = '';
  let action = 'PUSH';
  if (state.holdWorth === 0) {
    text = 'SCAN (SPACE) — FIRST FIND PAYS +' + findValue(10, 1, state.fogTierAtShip) + ' · CHAIN x2';
    action = 'SCAN';
  } else if (oil < 20) {
    text = 'BEST NOW: BANK AT CHAIN x' + state.chain + ' — +' + state.holdWorth + ' SAFE · OIL ' + oil + ' WON’T REACH THE NEXT FIND';
    action = 'BANK';
  } else if (state.chain >= 6) {
    text = 'BEST NOW: BANK AT CHAIN x' + state.chain + ' — +' + state.holdWorth + ' SAFE · NEXT FIND ONLY +' + nextValue;
    action = 'BANK';
  } else if (state.chain >= 5 && state.fogTierAtShip >= 4) {
    text = 'BEST NOW: BANK AT CHAIN x' + state.chain + ' — +' + state.holdWorth + ' SAFE · FOG T' + state.fogTierAtShip + ' DRIFT IS RISING';
    action = 'BANK';
  } else {
    text = 'PUSH ON: NEXT FIND +' + nextValue + ' AT CHAIN x' + (state.chain + 1) + ' · STRAND −' + state.holdWorth;
    action = 'PUSH';
  }
  state.advice = { text, action, nextValue, atRisk: state.holdWorth };
  return state.advice;
}

export function adviceText(state) {
  if (!state.advice) buildAdvice(state);
  return state.advice.text;
}

export function adviceAction(state) {
  if (!state.advice) buildAdvice(state);
  return state.advice.action;
}

export function bankNowLabel(state) {
  return 'BANK NOW (+' + state.holdWorth + ' SAFE)';
}

export function pushOnLabel(state) {
  return 'PUSH ON (CHAIN x' + Math.min(8, state.chain + 1) + ')';
}
