// solAdvance.js — what happens when a sol ticks over: the storm advances,
// beacons may fall, fresh glints spawn, the forecast rebuilds, and the
// advice recomputes. Sol 6 ending is the Long Dark and the run is over.
import { checkBeaconDoom } from './beaconDoom.js';
import { buildForecast } from './forecast.js';
import { buildAdvice } from './advice.js';
import { respawnGlints } from './siteSpawn.js';
import { advanceStorm } from './storm.js';
import { addLog } from '../core/events.js';

export function onSolAdvance(state, prevSol) {
  const lost = checkBeaconDoom(state, prevSol);
  advanceStorm(state);
  respawnGlints(state);
  buildForecast(state);
  buildAdvice(state);
  addLog(state, 'SOL ' + state.sol + ' — FOG FRONT TIER ' + state.fogFrontTier, 0);
  return { lost };
}

export function solProgress(state) {
  return state.solElapsed / state.solTotalSeconds;
}

export function isNewSol(state, prevSol) {
  return state.sol !== prevSol;
}
