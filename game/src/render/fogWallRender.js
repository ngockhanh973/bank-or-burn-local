// fogWallRender.js — the threat as geometry. The fog wall is a huge coral-
// edged wall of cloud sweeping in from the left edge of the frame, with a
// label giving its distance. The player SEES the danger coming; it is never
// just a number on a gauge.
import { PALETTE } from '../core/config.js';

export function drawFogWall(ctx, state) {
  const progress = 1 - state.fogFrontAU / 6.4;
  const wallX = -300 + progress * 880 + Math.sin(state.time * 0.5) * 12;
  if (wallX < -300) return;
  const g = ctx.createLinearGradient(wallX - 260, 0, wallX + 60, 0);
  g.addColorStop(0, 'rgba(140,215,200,0)');
  g.addColorStop(0.45, 'rgba(110,200,185,0.55)');
  g.addColorStop(0.8, 'rgba(70,165,150,0.9)');
  g.addColorStop(0.96, 'rgba(240,120,70,0.95)');
  g.addColorStop(1, 'rgba(228,87,46,1)');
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
  const wallTint = ctx.createLinearGradient(0, 0, 0, 720);
  wallTint.addColorStop(0, 'rgba(255,228,160,0.26)');
  wallTint.addColorStop(0.45, 'rgba(255,228,160,0.02)');
  wallTint.addColorStop(1, 'rgba(24,70,70,0.20)');
  ctx.fillStyle = wallTint;
  ctx.beginPath();
  ctx.moveTo(-40, -20);
  ctx.lineTo(wallX + 60, -20);
  for (let y = 0; y <= 720; y += 60) {
    ctx.lineTo(wallX + 40 + Math.sin(y * 0.02 + state.time * 0.7) * 26, y);
  }
  ctx.lineTo(-40, 740);
  ctx.closePath();
  ctx.fill();
  for (let y = 20; y <= 720; y += 90) {
    const px = wallX + 40 + Math.sin(y * 0.02 + state.time * 0.7) * 26;
    ctx.fillStyle = 'rgba(228,87,46,0.55)';
    ctx.beginPath();
    ctx.arc(px - 14, y, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(110,200,185,0.7)';
    ctx.beginPath();
    ctx.arc(px - 52, y + 18, 34, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(228,87,46,0.35)';
  ctx.lineWidth = 22;
  ctx.beginPath();
  for (let y = 0; y <= 720; y += 24) {
    const x = wallX + 40 + Math.sin(y * 0.02 + state.time * 0.7) * 26;
    if (y === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = '#FF7A45';
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (let y = 0; y <= 720; y += 24) {
    const x = wallX + 40 + Math.sin(y * 0.02 + state.time * 0.7) * 26;
    if (y === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const labelX = Math.max(24, wallX - 320);
  if (state.screen !== 'strand') {
    ctx.fillStyle = 'rgba(52,96,100,0.9)';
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
  return -300 + progress * 880;
}
