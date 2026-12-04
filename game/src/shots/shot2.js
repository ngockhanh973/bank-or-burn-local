// shot2.js — the decision: the star chart with all 24 systems and their
// fog colours, three priced routes to the next beacon, the forecast, the
// Long Dark gauge, and BANK NOW vs PUSH ON. Same run as shot 1, one screen
// later — the moment after the thesis, the choice it forces.
import { stageShot1 } from './shot1.js';
import { buildRoutes, nextBeaconTarget } from '../sim/routeCost.js';
import { finishStaging } from './stageShot.js';

export function stageShot2(state) {
  stageShot1(state);
  state.screen = 'map';
  buildRoutes(state, nextBeaconTarget(state));
  state.selectedRoute = 1;
  state.shotNumber = 2;
  state.time = 12.0;
  return finishStaging(state);
}
