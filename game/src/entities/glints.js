// glints.js — the glints: pulsing green points of chart-light that mark
// unfound sites. A glint pulses, brightens when the scan ping passes over
// it, and bursts gold when collected. Green means "fly here" — the first
// thing a new player learns.
import { PALETTE } from '../core/config.js';

export function glintPulse(state, site) {
  return 0.7 + 0.3 * Math.sin(state.time * 3 + site.id * 1.7);
}

export function glintColorFor(kind) {
  if (kind === 'WONDER') return '#F5B942';
  if (kind === 'RELIC') return '#C98AF5';
  if (kind === 'CACHE') return '#7ED957';
  return '#7ED957';
}

export function glintRadiusFor(kind) {
  if (kind === 'WONDER') return 16;
  if (kind === 'RELIC') return 13;
  if (kind === 'CACHE') return 11;
  return 9;
}

export function drawGlint(ctx, state, site, sx, sy) {
  if (site.found) return;
  const pulse = glintPulse(state, site);
  const color = glintColorFor(site.kind);
  const r = glintRadiusFor(site.kind) * (0.85 + 0.3 * pulse);
  const lit = state.scanGlints.includes(site.id);
  const g = ctx.createRadialGradient(sx, sy, 1, sx, sy, r * 2.4);
  g.addColorStop(0, color);
  g.addColorStop(0.35, color + '55');
  g.addColorStop(1, color + '00');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(sx, sy, r * 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(sx, sy, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  if (lit) {
    ctx.strokeStyle = PALETTE.cream;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sx, sy, r + 8 + pulse * 4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function nearestGlint(state) {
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
  return best;
}
