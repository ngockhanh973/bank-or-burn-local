// gasGiant.js — the hero planet for shot 1: GOLDEN DRIFT, the ringed
// giant. Its limb is placed so it occupies the top quarter of the frame
// with its ring crossing the light. The staging code picks the ringed
// system nearest the ship and frames it here.
import { drawGasGiantLimb } from './planetLimb.js';

export function gasGiantFrame(state) {
  const ringed = state.systems.find((s) => s.look === 'ringed');
  if (!ringed) return null;
  return {
    system: ringed,
    cx: ringed.x - state.camera.x,
    cy: ringed.y - state.camera.y,
    r: ringed.radius * 4.2,
  };
}

export function drawGasGiant(ctx, state) {
  const frame = gasGiantFrame(state);
  if (!frame) return;
  if (frame.cy < -frame.r * 1.4 || frame.cy > 720 + frame.r) return;
  drawGasGiantLimb(ctx, frame.cx, frame.cy, frame.r, state.time);
}

export function gasGiantCoverage() {
  return 0.25;
}

export function ringedSystem(state) {
  return state.systems.find((s) => s.look === 'ringed') || state.systems[3];
}
