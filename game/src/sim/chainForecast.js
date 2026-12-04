// chainForecast.js — what the chain could become. Two finds from now the
// chain is x8 and the hold is worth +340; one strand and it is all gone.
// The planner shows both numbers side by side, before the player commits.
import { findValue, CHAIN_CAP } from '../core/constants.js';

export function chainForecast(state, findsAhead) {
  const chain = Math.min(CHAIN_CAP, state.chain + findsAhead);
  const gain = findValue(20, chain, state.fogTierAtShip) + findValue(20, Math.min(CHAIN_CAP, chain + 1), state.fogTierAtShip);
  return {
    findsAhead,
    chainAfter: chain,
    gainIfFound: gain,
    lossIfStrand: state.holdWorth,
    line: 'IF YOU FIND ' + findsAhead + ' MORE: CHAIN x' + chain + ', +' + gain + ' — IF YOU STRAND: −' + state.holdWorth,
  };
}

export function twoFindForecast(state) {
  return chainForecast(state, 2);
}

export function oneFindForecast(state) {
  return chainForecast(state, 1);
}

export function chainCeilingLine(state) {
  if (state.chain >= CHAIN_CAP) return 'CHAIN CAPPED AT x8 — BANK IT';
  return 'CHAIN x' + state.chain + ' → x' + Math.min(CHAIN_CAP, state.chain + 1) + ' ON NEXT FIND';
}
