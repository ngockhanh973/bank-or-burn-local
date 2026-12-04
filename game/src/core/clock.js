// clock.js — the storm clock. One run is 6 sols, 1 sol = 120 real seconds,
// ~12 minutes a run. The Long Dark countdown is the one clock on every shot:
// it never pauses except on the pause screen, and it drives the fog front.
import { SOLS_PER_RUN, SOL_SECONDS, FOG_FRONT_START_AU, FOG_FRONT_AU_PER_SOL } from './constants.js';
import { fmtClock } from './format.js';

export function advanceClock(state, dt) {
  if (state.runOver || state.paused) return;
  state.totalElapsed += dt;
  state.solElapsed += dt;
  state.time += dt;
  if (state.solElapsed >= SOL_SECONDS) {
    state.solElapsed -= SOL_SECONDS;
    advanceSol(state);
  }
  state.fogFrontAU = Math.max(
    0.4,
    FOG_FRONT_START_AU - (state.sol - 1) * FOG_FRONT_AU_PER_SOL - (state.solElapsed / SOL_SECONDS) * FOG_FRONT_AU_PER_SOL,
  );
}

export function advanceSol(state) {
  state.solHistory.push({
    sol: state.sol,
    banked: state.banked,
    chain: state.chain,
    sites: state.stats.sitesFound,
    fogTier: state.fogFrontTier,
  });
  state.sol += 1;
  state.fogFrontTier = Math.min(5, state.sol);
  if (state.sol > SOLS_PER_RUN) {
    endRunLongDark(state);
  }
}

export function endRunLongDark(state) {
  state.runOver = true;
  state.lost = state.banked < state.winTarget;
  state.won = state.banked >= state.winTarget;
  state.endReason = 'THE LONG DARK';
  state.screen = 'debrief';
  state.strand = null;
  if (state.holdWorth > 0) {
    state.postmortem = state.postmortem || {};
    state.postmortem.unbankedLost = state.holdWorth;
    state.holdFinds = [];
    state.holdWorth = 0;
    state.chain = 1;
  }
}

export function longDarkSecondsLeft(state) {
  return Math.max(0, SOLS_PER_RUN * SOL_SECONDS - state.totalElapsed);
}

export function longDarkLabel(state) {
  return 'LONG DARK IN ' + fmtClock(longDarkSecondsLeft(state));
}

export function solLabel(state) {
  return 'SOL ' + Math.min(state.sol, SOLS_PER_RUN) + '/' + SOLS_PER_RUN;
}

export function fogFrontLabel(state) {
  return 'FOG FRONT ' + state.fogFrontAU.toFixed(1) + ' AU — CLOSING';
}

export function isLastSol(state) {
  return state.sol >= SOLS_PER_RUN;
}
