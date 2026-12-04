// fogWallRender.js — the threat as geometry. The fog wall is a huge coral-
// edged wall of cloud sweeping in from the left edge of the frame, with a
// label giving its distance. The player SEES the danger coming; it is never
// just a number on a gauge.
import { PALETTE } from '../core/config.js';

export function drawFogWall(ctx, state) {
  const progress = 1 - state.fogFrontAU / 6.4;
  const wallX = -300 + progress * 760 + Math.sin(state.time * 0.5) * 12;
  if (wallX < -300) return;
  const g = ctx.createLinearGradient(wallX - 260, 0, wallX + 60, 0);
  g.addColorStop(0, 'rgba(14,58,58,0)');
  g.addColorStop(0.55, 'rgba(14,58,58,0.55)');
  g.addColorStop(0.92, 'rgba(21,94,90,0.92)');
  g.addColorStop(1, 'rgba(228,87,46,0.95)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-40, -20);
  ctx.lineTo(wallX + 60, -20);
  for (let y = 0; y <= 720; y += 60) {
    ctx.lineTo(wallX + 40 + Math.sin(y * 0.02 + state.time * 0.7) * 26, y);
  }
  ctx.lineTo(-40, 740);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 5;
  ctx.beginPath();
  for (let y = 0; y <= 720; y += 24) {
    const x = wallX + 40 + Math.sin(y * 0.02 + state.time * 0.7) * 26;
    if (y === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const labelX = Math.max(24, wallX + 70);
  ctx.fillStyle = 'rgba(20,20,20,0.72)';
  roundRect(ctx, labelX, 150, 330, 56, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.coral;
  ctx.font = 'bold 22px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FOG FRONT ' + state.fogFrontAU.toFixed(1) + ' AU', labelX + 14, 178);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 15px Trebuchet MS, sans-serif';
  ctx.fillText('CLOSING — 1 TIER / SOL', labelX + 14, 198);
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fogWallScreenX(state) {
  const progress = 1 - state.fogFrontAU / 6.4;
  return -300 + progress * 760;
}
