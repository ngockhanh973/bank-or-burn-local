// background.js — the sky itself. Never a black void: a painted nebula
// gradient (indigo → teal → warm gold near the lantern star) fills the
// whole frame before anything else is drawn. This is the fix for the error
// that killed both SOLAR bases: "no sense of space at all".
import { PALETTE } from '../core/config.js';

export function drawBackground(ctx, state) {
  const w = 1280;
  const h = 720;
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#7A8ED0');
  g.addColorStop(0.42, '#6FA8CC');
  g.addColorStop(0.68, '#5CB8AC');
  g.addColorStop(0.88, '#A9838A');
  g.addColorStop(1, '#D09A68');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const warm = ctx.createRadialGradient(w * 0.78, h * 0.16, 10, w * 0.78, h * 0.16, 460);
  warm.addColorStop(0, 'rgba(255,214,120,0.8)');
  warm.addColorStop(0.5, 'rgba(230,160,80,0.4)');
  warm.addColorStop(1, 'rgba(230,160,80,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, w, h);
  const cool = ctx.createRadialGradient(w * 0.12, h * 0.85, 10, w * 0.12, h * 0.85, 380);
  cool.addColorStop(0, 'rgba(120,220,205,0.55)');
  cool.addColorStop(1, 'rgba(120,220,205,0)');
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, w, h);
  const wash = ctx.createRadialGradient(w * 0.5, h * 0.42, 60, w * 0.5, h * 0.42, 720);
  wash.addColorStop(0, 'rgba(255,242,205,0.38)');
  wash.addColorStop(0.6, 'rgba(255,242,205,0.16)');
  wash.addColorStop(1, 'rgba(255,242,205,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);
}

export function drawNebulaWash(ctx, state) {
  const t = state.time * 0.05;
  for (let i = 0; i < 5; i += 1) {
    const x = 200 + i * 230 + Math.sin(t + i * 2.1) * 24;
    const y = 120 + ((i * 137) % 480) + Math.cos(t * 0.8 + i) * 16;
    const r = 150 + i * 30;
    const g = ctx.createRadialGradient(x, y, 10, x, y, r);
    const col = i % 2 === 0 ? '150,140,255' : '110,220,205';
    g.addColorStop(0, 'rgba(' + col + ',0.42)');
    g.addColorStop(1, 'rgba(' + col + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}
