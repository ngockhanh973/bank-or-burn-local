// hud.js — the play HUD: six big numbers and nothing else. Chain, hold
// worth, banked, oil, sol and the Long Dark clock. Thin by design (25 rules
// #10): the scene owns the frame, the HUD only whispers the stakes.
import { PALETTE } from '../core/config.js';
import { calloutForShot, liveCallout } from '../data/flavors.js';
import { longDarkLabel } from '../core/clock.js';

export function drawHud(ctx, state) {
  drawTopBar(ctx, state);
  drawBottomPanels(ctx, state);
}

export function drawTopBar(ctx, state) {
  const tg = ctx.createLinearGradient(0, 0, 0, 92);
  tg.addColorStop(0, 'rgba(100,148,164,0.88)');
  tg.addColorStop(1, 'rgba(66,110,134,0.88)');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 0, 1280, 92);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 30px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('CHAIN x' + state.chain + '  ·  HOLD ' + state.holdFinds.length + '/10  ·  WORTH ' + state.holdWorth, 24, 38);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.fillText(
    'BANKED ' + state.banked + '/' + state.winTarget + '  ·  OIL ' + Math.floor(state.oil) + '/' + state.oilMax +
    '  ·  SOL ' + Math.min(6, state.sol) + '/6  ·  ' + longDarkLabel(state),
    24, 74,
  );
  // Shot frames keep only the six numbers the design allows (chain, hold,
  // worth, banked, oil, sol, clock): FEATS and the fog-tier tag are live-HUD
  // extras that read as clutter at 300px.
  if (!state.shotNumber) {
    ctx.fillStyle = PALETTE.coral;
    ctx.font = 'bold 20px Trebuchet MS, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('FEATS ' + state.featsDone + '/60', 1256, 38);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '16px Trebuchet MS, sans-serif';
    ctx.fillText('FOG T' + state.fogTierAtShip, 1256, 74);
  }
  ctx.textAlign = 'left';
}

export function drawBottomPanels(ctx, state) {
  const bg = ctx.createLinearGradient(0, 602, 0, 720);
  bg.addColorStop(0, 'rgba(104,152,136,0.84)');
  bg.addColorStop(1, 'rgba(70,116,104,0.84)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 602, 1280, 118);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 30px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  const next = nextFindText(state);
  ctx.fillText(next, 24, 640);
  const callout = state.shotNumber ? calloutForShot(state.shotNumber) : liveCallout(state);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'italic 19px Trebuchet MS, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(callout.slice(0, 68), 1256, 672);
  ctx.textAlign = 'left';
}

function nextFindText(state) {
  if (state.chain >= 6) return 'CHAIN x' + state.chain + ' — NEXT +' + nextValue(state) + ' · STRAND −' + state.holdWorth;
  return 'CHAIN x' + state.chain + ' — NEXT +' + nextValue(state) + ' · BANK AT A BEACON';
}

function nextValue(state) {
  const base = 20;
  const fog = [1, 1.25, 1.5, 1.75, 2][state.fogTierAtShip - 1];
  return Math.round(base * state.chain * fog);
}
