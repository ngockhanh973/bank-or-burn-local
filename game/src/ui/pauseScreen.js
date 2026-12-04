// pauseScreen.js — the pause overlay: the game frozen mid-flight, the
// controls listed, the run's numbers so far. P resumes; R starts over.
// Pausing stops the Long Dark clock — the only screen that does.
import { PALETTE } from '../core/config.js';
import { KEY_LEGEND } from './keys.js';

export function drawPause(ctx, state) {
  ctx.fillStyle = 'rgba(10,16,16,0.82)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 56px Trebuchet MS, sans-serif';
  ctx.fillText('PAUSED', 640, 150);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.fillText('BANKED ' + state.banked + '/' + state.winTarget + ' · CHAIN x' + state.chain + ' · HOLD ' + state.holdWorth + ' · SOL ' + Math.min(6, state.sol) + '/6', 640, 200);
  ctx.font = '20px Trebuchet MS, sans-serif';
  KEY_LEGEND.forEach((k, i) => {
    ctx.fillText(k.key + ' — ' + k.action, 640, 250 + i * 32);
  });
  ctx.fillStyle = PALETTE.goldPale;
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.fillText('P — RESUME · R — NEW RUN', 640, 250 + KEY_LEGEND.length * 32 + 20);
  ctx.textAlign = 'left';
}
