// panels.js — shared panel drawing: cream panels for decisions, dark
// panels for HUD, coral panels for danger. One rounded-rect helper, one
// title style, one body style — every panel in the game looks related.
import { PALETTE } from '../core/config.js';

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function creamPanel(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(242,232,213,0.96)';
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.stroke();
  if (title) {
    ctx.fillStyle = '#1E2A28';
    ctx.font = 'bold 24px Trebuchet MS, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, x + 20, y + 36);
  }
}

export function darkPanel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(12,18,18,0.72)';
  roundRectPath(ctx, x, y, w, h, 12);
  ctx.fill();
}

export function dangerPanel(ctx, x, y, w, h, title) {
  ctx.fillStyle = 'rgba(178,58,23,0.92)';
  roundRectPath(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, x + 20, y + 36);
}
