// helpLine.js — the help line at the bottom of the play view: the keys
// that matter right now, in context. Near a beacon it says F DOCK; in open
// space it says SPACE SCAN; docked it says 1–4 REFIT. Context beats a
// manual.
import { PALETTE } from '../core/config.js';
import { beaconInRange } from '../sim/dock.js';

export function helpLineFor(state) {
  if (state.screen === 'shop') return '1–4 BUY REFIT · O BUY OIL · F CAST OFF · M STAR CHART';
  if (state.screen === 'map') return 'CLICK A ROUTE TO JUMP · CLICK A SYSTEM TO PLOT · M CLOSE MAP';
  if (state.screen === 'strand') return 'R NEW RUN · D DEBRIEF';
  if (state.screen === 'debrief') return 'R NEW RUN';
  if (beaconInRange(state)) return 'F DOCK AT BEACON — BANK ' + state.holdWorth + ' · M STAR CHART';
  return 'W THRUST · A/D TURN · SPACE SCAN · M MAP · F DOCK NEAR A BEACON';
}

export function drawHelpLine(ctx, state) {
  ctx.fillStyle = 'rgba(242,232,213,0.85)';
  ctx.font = '20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(helpLineFor(state), 640, 712);
  ctx.textAlign = 'left';
}
