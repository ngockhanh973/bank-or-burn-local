// lanternStar.js — the home lantern star: a bright gold star with a halo
// and four diffraction spikes, fixed in world space near the home beacon.
// It is the warm light the whole palette answers to, and the reason the
// sky is gold at the top instead of black.
import { PALETTE } from '../core/config.js';

export function drawLanternStar(ctx, state) {
  const home = state.beacons[0];
  const sx = home.x - state.camera.x + 420;
  const sy = home.y - state.camera.y - 320;
  if (sx < -300 || sx > 1580 || sy < -300 || sy > 1020) return;
  const pulse = 0.9 + 0.1 * Math.sin(state.time * 1.2);
  const g = ctx.createRadialGradient(sx, sy, 4, sx, sy, 260 * pulse);
  g.addColorStop(0, 'rgba(255,240,200,0.95)');
  g.addColorStop(0.18, 'rgba(245,185,66,0.55)');
  g.addColorStop(0.55, 'rgba(245,185,66,0.14)');
  g.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(sx, sy, 260 * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(250,217,138,0.9)';
  ctx.lineWidth = 3;
  const spike = 46 * pulse;
  ctx.beginPath();
  ctx.moveTo(sx - spike, sy);
  ctx.lineTo(sx + spike, sy);
  ctx.moveTo(sx, sy - spike);
  ctx.lineTo(sx, sy + spike);
  ctx.stroke();
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath();
  ctx.arc(sx, sy, 10, 0, Math.PI * 2);
  ctx.fill();
}

export function lanternStarLabel() {
  return 'THE LANTERN STAR';
}
