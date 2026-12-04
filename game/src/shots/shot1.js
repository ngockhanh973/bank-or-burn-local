// shot1.js — thesis gameplay: the ship thrusting through teal fog, chain
// x6 glowing, the coral fog wall closing from the left, the ringed giant's
// limb across the top quarter, a beacon burning far right, a green glint
// ahead. The banner names the bet: one more find, or strand and lose it.
import { setShipPose } from '../entities/ship.js';
import { ringedSystem } from '../render/gasGiant.js';
import { nearestUnfoundSite } from '../data/sites.js';
import { pilotBankOnce, pilotCollect, finishStaging } from './stageShot.js';

export function stageShot1(state) {
  pilotBankOnce(state);
  pilotCollect(state, 5, 300);
  state.oil = 66;
  state.sol = 3;
  state.solElapsed = 48;
  state.totalElapsed = 288;
  state.fogFrontAU = 2.1;
  state.fogTierAtShip = 2;
  const giant = ringedSystem(state);
  setShipPose(state, giant.x, giant.y + 520, 0.19);
  state.camera.y -= 80;
  state.ship.thrust = true;
  const glint = nearestUnfoundSite(state, state.ship.x, state.ship.y, 6000);
  if (glint) {
    // Park the next find down-right of the ship, in open water below the
    // banner: the plotted route then runs visibly from the nose to the
    // glint instead of disappearing behind the banner and the giant limb.
    // Unconditional — the nearest site usually sits <520u away, up behind
    // the banner, which is exactly the hidden-route trap.
    glint.x = Math.round(state.ship.x + 280);
    glint.y = Math.round(state.ship.y + 55);
    state.scanGlints = [glint.id];
  }
  state.scanPulse = 0.6;
  state.firstMoveDone = true;
  state.hintShown = false;
  state.time = 12.0;
  return finishStaging(state);
}
