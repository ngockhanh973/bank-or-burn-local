// banner.js — the decision banner: one huge line in the middle of the
// frame naming the dilemma with both numbers. Shot 1's banner is the
// whole game in one sentence: "CHAIN x6 — ONE MORE FIND +170 · STRAND −412".
import { PALETTE } from '../core/config.js';

export function drawDecisionBanner(ctx, state) {
  if (state.totalElapsed <= 6 && !state.firstMoveDone) return;
  const next = nextFindValue(state);
  const line1 = 'CHAIN x' + state.chain + ' — NEXT +' + next + ' · STRAND −' + state.holdWorth;
  drawBannerBox(ctx, line1, 300, PALETTE.gold);
}

export function drawBannerBox(ctx, text, y, color) {
  ctx.font = 'bold 56px Trebuchet MS, sans-serif';
  const w = ctx.measureText(text).width + 56;
  const x = (1280 - w) / 2;
  const bg = ctx.createLinearGradient(x, y, x, y + 78);
  bg.addColorStop(0, 'rgba(108,144,132,0.9)');
  bg.addColorStop(1, 'rgba(58,98,90,0.9)');
  ctx.fillStyle = bg;
  roundRect(ctx, x, y, w, 78, 12);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, 78, 12);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, 640, y + 56);
  ctx.textAlign = 'left';
}

export function drawHeadline(ctx, text, y, color, size) {
  ctx.font = 'bold ' + (size || 54) + 'px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(12,18,18,0.55)';
  ctx.fillText(text, 642, y + 3);
  ctx.fillStyle = color || PALETTE.gold;
  ctx.fillText(text, 640, y);
  ctx.textAlign = 'left';
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function nextFindValue(state) {
  const fog = [1, 1.25, 1.5, 1.75, 2][state.fogTierAtShip - 1];
  return Math.round(20 * state.chain * fog);
}
