// routeLine.js — the plotted route: a bold dashed gold line from the ship's
// nose to the next glint, then a fainter dashed arc onward to the nearest
// beacon. The ship is visibly ON a route, not a free-floating arrow: nose,
// course, next find, and the beacon home are one drawn line. Shot frames
// only (state.shotNumber) — live play keeps the green scan bearing.
import { PALETTE } from '../core/config.js';
import { nearestUnfoundSite } from '../data/sites.js';

export function drawRouteLine(ctx, state) {
  if (!state.shotNumber || state.screen !== 'play') return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const target = routeTarget(state);
  if (!target) return;
  const tx = target.x - state.camera.x;
  const ty = target.y - state.camera.y;
  const a = state.ship.angle;
  const nx = sx + Math.cos(a) * 120;
  const ny = sy + Math.sin(a) * 120;
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 10]);
  ctx.beginPath();
  ctx.moveTo(nx, ny);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.setLineDash([]);
  const ang = Math.atan2(ty - ny, tx - nx);
  for (let i = 1; i <= 2; i += 1) {
    const t = i / 3;
    drawChevron(ctx, nx + (tx - nx) * t, ny + (ty - ny) * t, ang);
  }
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(tx, ty, 14, 0, Math.PI * 2);
  ctx.stroke();
  const beacon = nearestBeacon(state);
  if (!beacon) return;
  const bx = beacon.x - state.camera.x;
  const by = beacon.y - state.camera.y;
  const mx = (tx + bx) / 2;
  const my = Math.max((ty + by) / 2 + 150, 560);
  ctx.strokeStyle = 'rgba(245,185,66,0.65)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([6, 9]);
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.quadraticCurveTo(mx, my, bx, by);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawChevron(ctx, x, y, ang) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-6, -8);
  ctx.lineTo(6, 0);
  ctx.lineTo(-6, 8);
  ctx.stroke();
  ctx.restore();
}

function routeTarget(state) {
  if (state.scanGlints && state.scanGlints.length > 0) {
    const found = state.sites.find((s) => s.id === state.scanGlints[0]);
    if (found) return found;
  }
  return nearestUnfoundSite(state, state.ship.x, state.ship.y, 6000);
}

function nearestBeacon(state) {
  let best = null;
  let bestD = Infinity;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = (b.x - state.ship.x) ** 2 + (b.y - state.ship.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  return best;
}
