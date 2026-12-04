// gaugeRender.js — the Long Dark gauge: a horizontal bar that fills with
// coral as the run's time runs out, with the exact time left printed on
// it. A gauge that rises (E3) beats a bare countdown: the player feels the
// dark coming, they do not just read it.
import { PALETTE } from '../core/config.js';
import { longDarkSecondsLeft } from '../core/clock.js';

export function drawLongDarkGauge(ctx, state, x, y, w) {
  const total = 6 * 120;
  const left = longDarkSecondsLeft(state);
  const used = 1 - left / total;
  ctx.fillStyle = 'rgba(52,96,100,0.8)';
  roundRect(ctx, x, y, w, 26, 8);
  ctx.fill();
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, PALETTE.gold);
  g.addColorStop(0.7, '#E4883A');
  g.addColorStop(1, PALETTE.coral);
  ctx.fillStyle = g;
  const bw = Math.max(4, (w - 4) * used);
  roundRect(ctx, x + 2, y + 2, bw, 22, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 15px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.strokeStyle = 'rgba(20,24,24,0.85)';
  ctx.lineWidth = 4;
  ctx.strokeText('LONG DARK ' + fmtLeft(left) + ' · SOL ' + Math.min(6, state.sol) + '/6', x + 8, y + 18);
  ctx.fillText('LONG DARK ' + fmtLeft(left) + ' · SOL ' + Math.min(6, state.sol) + '/6', x + 8, y + 18);
  ctx.textAlign = 'left';
}

function fmtLeft(s) {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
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
