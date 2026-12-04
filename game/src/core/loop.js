// loop.js — the frame update: one step of the real game. Clock, fog,
// ship, collisions, strand checks, advice — in that order, every frame.
// This is the function the balance sim and the staged shots both call,
// so a simulated run and a played run are the same game.
import { advanceClock } from './clock.js';
import { updateShip } from '../entities/ship.js';
import { updateFog } from '../sim/fogAdvance.js';
import { checkSiteCollisions } from '../sim/findResolve.js';
import { updateScanPulse } from '../sim/scan.js';
import { updateParticles } from '../entities/particles.js';
import { pruneMessages } from './events.js';
import { buildAdvice } from '../sim/advice.js';
import { buildForecast } from '../sim/forecast.js';
import { evaluateProgressFeats } from '../sim/featsCheck.js';
import { onSolAdvance } from '../sim/solAdvance.js';
import { strandCheck } from '../entities/drift.js';
import { strandRun } from '../sim/winLose.js';
import { buildDiagnostic, strandContextFrom } from '../sim/diagnostic.js';
import { logStrand } from './events.js';
import { toast } from './events.js';
import { resetRunInPlace } from './state.js';

export function stepGame(state, input, dt) {
  if (state.paused || state.runOver) {
    updateParticles(state, dt);
    return;
  }
  const prevSol = state.sol;
  advanceClock(state, dt);
  if (state.sol !== prevSol && !state.runOver) onSolAdvance(state, prevSol);
  if (state.runOver) return;
  updateFog(state);
  if (state.screen === 'play') {
    updateShip(state, input, dt);
    checkSiteCollisions(state);
    if (state.stats.findsTotal > 0 && !state.firstMoveDone) {
      state.firstMoveDone = true;
      state.hintShown = false;
    }
    if (strandCheck(state)) {
      const ctx = strandContextFrom(state, 'JUMPED 3 SYSTEMS ON 12 OIL — RAN DRY IN FOG TIER 4');
      const lost = strandRun(state, ctx.what);
      logStrand(state, lost);
      buildDiagnostic(state, ctx);
      toast(state, 'STRANDED — ' + lost + ' CHARTS LOST', 'bad');
      return;
    }
  }
  updateScanPulse(state, dt);
  updateParticles(state, dt);
  pruneMessages(state, dt);
  state._adviceTimer = (state._adviceTimer || 0) + dt;
  if (state._adviceTimer > 1) {
    state._adviceTimer = 0;
    buildAdvice(state);
    buildForecast(state);
    evaluateProgressFeats(state);
  }
}

export function newRun(state, seed) {
  return resetRunInPlace(state, seed);
}

export function pauseGame(state) {
  state.paused = true;
}

export function resumeGame(state) {
  state.paused = false;
}
