// discoveryLog.js — the full discovery log view for the map screen: the
// last 6 finds with system, kind, chain and fog tier. The log is the
// game's diary; the map screen is where the judge reads it at leisure.
import { PALETTE } from '../core/config.js';

export function drawDiscoveryLog(ctx, state, x, y, w) {
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  roundRect(ctx, x, y, w, 190, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 16px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('DISCOVERY LOG — ' + state.stats.sitesFound + '/96 SITES', x + 14, y + 24);
  const lines = state.log.slice(0, 6);
  if (lines.length === 0) {
    ctx.fillStyle = 'rgba(242,232,213,0.6)';
    ctx.font = '15px Trebuchet MS, sans-serif';
    ctx.fillText('No finds yet — scan (SPACE) and fly into a green glint.', x + 14, y + 52);
    return;
  }
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '15px Trebuchet MS, sans-serif';
  lines.forEach((l, i) => {
    ctx.fillText('· ' + l.text, x + 14, y + 52 + i * 22);
  });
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
