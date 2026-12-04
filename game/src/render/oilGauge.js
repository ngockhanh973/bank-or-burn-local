// oilGauge.js — the oil gauge: a vertical tank on the right edge of the
// play view that drains as the ship thrusts and flashes coral under 20.
// Oil is the resource that strands you, so its gauge is always visible.
import { PALETTE } from '../core/config.js';

export function drawOilGauge(ctx, state) {
  const x = 1198;
  const y = 120;
  const w = 22;
  const h = 300;
  const frac = state.oil / state.oilMax;
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  roundRect(ctx, x - 6, y - 30, w + 12, h + 56, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(242,232,213,0.9)';
  ctx.lineWidth = 2;
  roundRect(ctx, x - 6, y - 30, w + 12, h + 56, 8);
  ctx.stroke();
  ctx.fillStyle = 'rgba(242,232,213,0.2)';
  ctx.fillRect(x, y, w, h);
  const fillH = h * frac;
  ctx.fillStyle = frac < 0.2 ? PALETTE.coral : frac < 0.45 ? PALETTE.gold : '#7ED9D2';
  ctx.fillRect(x, y + h - fillH, w, fillH);
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OIL', x + w / 2, y - 12);
  ctx.fillText(Math.floor(state.oil), x + w / 2, y + h + 18);
  ctx.textAlign = 'left';
  if (frac < 0.2) {
    ctx.fillStyle = PALETTE.coral;
    ctx.font = 'bold 15px Trebuchet MS, sans-serif';
    ctx.fillText('LOW!', x - 44, y + h + 40);
  }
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
