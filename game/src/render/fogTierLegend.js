// fogTierLegend.js — the fog tier legend: five swatches, T1–T5, with the
// find multiplier and the drift note for each. It sits on the map screen
// so the player can read what each colour on the chart means.
import { PALETTE } from '../core/config.js';
import { FOG_NAMES, FOG_MULT } from '../core/constants.js';

export function drawFogTierLegend(ctx, x, y) {
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  roundRect(ctx, x, y, 260, 150, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 15px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FOG TIERS', x + 12, y + 22);
  for (let t = 1; t <= 5; t += 1) {
    const ly = y + 30 + (t - 1) * 22;
    ctx.fillStyle = fogTierSwatch(t);
    ctx.beginPath();
    ctx.arc(x + 20, ly, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '14px Trebuchet MS, sans-serif';
    ctx.fillText('T' + t + ' ' + FOG_NAMES[t - 1] + ' · x' + FOG_MULT[t - 1].toFixed(2), x + 34, ly + 5);
  }
}

export function fogTierSwatch(tier) {
  return ['#7ED9D2', '#2E8B85', '#C98A1B', '#E4572E', '#8A1A1A'][tier - 1];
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
