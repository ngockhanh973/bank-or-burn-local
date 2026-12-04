// planetLimb.js — the ringed gas giant limb that fills ~25% of the top of
// shot 1. A planet is not a circle on a black field: it is a huge curved
// limb entering from the top edge, banded, shaded, with a ring crossing it
// and the lantern star glinting off its edge.
import { PALETTE } from '../core/config.js';

export function drawGasGiantLimb(ctx, cx, cy, r, time) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const bands = ['#E8B878', '#A86A2E', '#F0D09A', '#8A5A22', '#D89A55', '#C98A4B'];
  const bandH = (r * 2) / bands.length;
  for (let i = 0; i < bands.length; i += 1) {
    ctx.fillStyle = bands[i];
    ctx.fillRect(cx - r, cy - r + i * bandH, r * 2, bandH + 1);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(cx - r, cy - r + i * bandH, r * 2, 3);
  }
  const shade = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  shade.addColorStop(0, 'rgba(245,185,66,0.35)');
  shade.addColorStop(0.45, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(10,20,30,0.32)');
  ctx.fillStyle = shade;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = PALETTE.goldPale;
  ctx.lineWidth = 5;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.55, r * 1.55, r * 0.32, -0.22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(250,217,138,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(cx, cy + r * 0.55, r * 1.7, r * 0.36, -0.22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(245,185,66,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
}

export function drawWorldBody(ctx, x, y, r, look, time, seed) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = look.base;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  const bands = look.bands;
  const bandH = (r * 2) / bands.length;
  for (let i = 0; i < bands.length; i += 1) {
    ctx.fillStyle = bands[i];
    ctx.globalAlpha = 0.75;
    ctx.fillRect(x - r, y - r + i * bandH, r * 2, bandH * 0.6);
  }
  ctx.globalAlpha = 1;
  const shade = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  shade.addColorStop(0, 'rgba(245,185,66,0.30)');
  shade.addColorStop(0.5, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(8,18,28,0.6)');
  ctx.fillStyle = shade;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = 'rgba(242,232,213,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawLimbShadow(ctx, x, y, r) {
  ctx.fillStyle = 'rgba(8,18,28,0.35)';
  ctx.beginPath();
  ctx.ellipse(x + r * 0.3, y + r * 0.5, r * 0.9, r * 0.4, 0.4, 0, Math.PI * 2);
  ctx.fill();
}
