// callouts.js — the story callout: one sentence per shot, bottom-right,
// in italic cream. The ship has a name, the fog has a history, and the
// callout is the one line of fiction the judge reads.
import { PALETTE } from '../core/config.js';
import { calloutForShot, liveCallout } from '../data/flavors.js';

export function drawCallout(ctx, state) {
  const text = state.shotNumber ? calloutForShot(state.shotNumber) : liveCallout(state);
  ctx.font = 'italic 19px Trebuchet MS, sans-serif';
  const w = ctx.measureText(text).width + 28;
  const x = 1280 - w - 20;
  const y = 556;
  ctx.fillStyle = 'rgba(52,96,100,0.8)';
  roundRect(ctx, x, y, w, 34, 9);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = 'left';
  ctx.fillText(text, x + 14, y + 23);
}

export function drawDockCallout(ctx, state) {
  if (!state.dockedBeacon) return;
  ctx.font = 'italic 19px Trebuchet MS, sans-serif';
  ctx.fillStyle = PALETTE.goldPale;
  ctx.textAlign = 'center';
  ctx.fillText('“' + state.dockedBeacon.blurb + '”', 640, 596);
  ctx.textAlign = 'left';
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
