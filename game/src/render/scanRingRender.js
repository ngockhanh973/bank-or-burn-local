// scanRingRender.js — the lantern ping as a visible ring: it expands from
// the ship, fades, and lights the glints it passes. A scan that answers is
// criterion 3: the player sees the ping go out and the world answer back.
import { PALETTE } from '../core/config.js';
import { scanRadius } from '../sim/scan.js';

export function drawScanRing(ctx, state) {
  if (state.scanPulse <= 0) return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const maxR = scanRadius(state);
  const r = maxR * (1 - state.scanPulse);
  const alpha = state.scanPulse * 0.8;
  ctx.strokeStyle = 'rgba(126,217,87,' + alpha + ')';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(sx, sy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(126,217,87,' + alpha * 0.4 + ')';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(sx, sy, r * 0.85, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawScanBearing(ctx, state, showLabels) {
  const bearing = scanBearingLine(state);
  if (!bearing) return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const tx = bearing.site.x - state.camera.x;
  const ty = bearing.site.y - state.camera.y;
  ctx.strokeStyle = 'rgba(126,217,87,0.55)';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.setLineDash([]);
  // Shot frames draw the gold plotted route instead (routeLine.js); the
  // tiny green label is unreadable at 300px and only adds clutter there.
  if (showLabels === false || state.shotNumber) return;
  ctx.fillStyle = PALETTE.green;
  ctx.font = 'bold 13px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  const label = 'NEXT GLINT ' + Math.round(bearing.dist) + 'u';
  const lw = ctx.measureText(label).width + 14;
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  ctx.fillRect(tx + 10, ty - 28, lw, 20);
  ctx.fillStyle = PALETTE.green;
  ctx.fillText(label, tx + 17, ty - 13);
}

function scanBearingLine(state) {
  let best = null;
  let bestD = Infinity;
  for (const s of state.sites) {
    if (s.found) continue;
    const d = (s.x - state.ship.x) ** 2 + (s.y - state.ship.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  if (!best) return null;
  return { site: best, dist: Math.sqrt(bestD) };
}
