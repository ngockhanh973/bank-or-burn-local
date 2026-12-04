// shot3.js — the fail: oil 0, drifting, chain x6 broken, the fog wall
// halfway across the frame. STRANDED AT CHAIN x6 — the real hold lost, and
// below it WHY YOU STRANDED: what broke, at what load, what the forecast
// warned, and the fix. The same run as shots 1–2, after the wrong call.
import { stageShot1 } from './shot1.js';
import { setShipPose } from '../entities/ship.js';
import { strandRun } from '../sim/winLose.js';
import { buildDiagnostic, strandContextFrom } from '../sim/diagnostic.js';
import { logStrand } from '../core/events.js';
import { finishStaging } from './stageShot.js';

export function stageShot3(state) {
  stageShot1(state);
  state.sol = 6;
  state.solElapsed = 79;
  state.totalElapsed = 679;
  state.oil = 0;
  state.fogTierAtShip = 4;
  state.fogFrontAU = 0.6;
  state.ship.vx = 0;
  state.ship.vy = 0;
  const home = state.beacons[0];
  setShipPose(state, home.x + 420, home.y - 120, 0.8);
  state.camera.x -= 510;
  const ctx = {
    what: 'JUMPED 3 SYSTEMS ON 12 OIL — RAN DRY IN FOG TIER 4',
    chain: state.chain,
    lost: state.holdWorth,
    oil: 0,
    fogTier: 4,
    beacon: 'BRINEGATE',
  };
  const lost = strandRun(state, ctx.what);
  logStrand(state, lost);
  buildDiagnostic(state, ctx);
  state.shotNumber = 3;
  state.time = 12.0;
  return finishStaging(state);
}
