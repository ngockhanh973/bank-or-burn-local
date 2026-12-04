// worldSprites.js — painting each world by its look. Ringed giants get
// bands and a ring; lava worlds get glowing cracks; ocean worlds get wave
// strokes; ice orbs get crystal facets; dead moons get countable craters;
// storm worlds get a spiral eye. Every world also gets its name label.
import { drawWorldBody } from './planetLimb.js';
import { lookFor, craterCountFor } from '../data/worldLooks.js';
import { PALETTE } from '../core/config.js';

export function drawWorld(ctx, state, system, showLabels) {
  const sx = system.x - state.camera.x;
  const sy = system.y - state.camera.y;
  const r = system.radius;
  if (sx < -r * 2 || sx > 1280 + r * 2 || sy < -r * 2 || sy > 720 + r * 2) return;
  const look = lookFor(system.look);
  drawWorldBody(ctx, sx, sy, r, look, state.time, system.id);
  if (system.look === 'ringed') drawRing(ctx, sx, sy, r);
  if (system.look === 'lava') drawLavaCracks(ctx, sx, sy, r, state.time, system.id);
  if (system.look === 'ocean') drawWaves(ctx, sx, sy, r, state.time, system.id);
  if (system.look === 'ice') drawCrystals(ctx, sx, sy, r, system.id);
  if (system.look === 'dead') drawCraters(ctx, sx, sy, r, system.id);
  if (system.look === 'storm') drawStormEye(ctx, sx, sy, r, state.time);
  if (showLabels === false) return;
  if (system.visited || system.foundCount > 0) {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 15px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(system.name, sx, sy - r - 14);
  } else {
    ctx.fillStyle = 'rgba(242,232,213,0.85)';
    ctx.font = 'bold 15px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(system.name, sx, sy - r - 14);
  }
  if (state.shotNumber) return;
  ctx.font = '12px Trebuchet MS, sans-serif';
  ctx.fillStyle = 'rgba(242,232,213,0.6)';
  ctx.fillText('FOG T' + system.tier + ' · ' + system.foundCount + '/4 FOUND', sx, sy - r + 2);
}

function drawRing(ctx, sx, sy, r) {
  ctx.strokeStyle = PALETTE.goldPale;
  ctx.lineWidth = 4;
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.ellipse(sx, sy, r * 1.6, r * 0.28, -0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawLavaCracks(ctx, sx, sy, r, time, id) {
  ctx.strokeStyle = '#F5B942';
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.7 + 0.3 * Math.sin(time * 2 + id);
  for (let i = 0; i < 4; i += 1) {
    const a = (i / 4) * Math.PI * 2 + id;
    ctx.beginPath();
    ctx.moveTo(sx + Math.cos(a) * r * 0.2, sy + Math.sin(a) * r * 0.2);
    ctx.lineTo(sx + Math.cos(a + 0.5) * r * 0.7, sy + Math.sin(a + 0.5) * r * 0.7);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function drawWaves(ctx, sx, sy, r, time, id) {
  ctx.strokeStyle = 'rgba(126,217,210,0.8)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    const yy = sy - r * 0.4 + i * r * 0.4;
    ctx.beginPath();
    for (let x = -r * 0.8; x <= r * 0.8; x += 8) {
      const y = yy + Math.sin(x * 0.08 + time * 2 + id + i) * 4;
      if (x === -r * 0.8) ctx.moveTo(sx + x, y);
      else ctx.lineTo(sx + x, y);
    }
    ctx.stroke();
  }
}

function drawCrystals(ctx, sx, sy, r, id) {
  ctx.fillStyle = 'rgba(232,244,250,0.9)';
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * Math.PI * 2 + id * 0.7;
    const x = sx + Math.cos(a) * r * 0.45;
    const y = sy + Math.sin(a) * r * 0.45;
    ctx.beginPath();
    ctx.moveTo(x, y - 9);
    ctx.lineTo(x + 6, y + 5);
    ctx.lineTo(x - 6, y + 5);
    ctx.closePath();
    ctx.fill();
  }
}

function drawCraters(ctx, sx, sy, r, id) {
  const n = craterCountFor({ id });
  ctx.fillStyle = 'rgba(40,36,28,0.55)';
  for (let i = 0; i < n; i += 1) {
    const a = ((i * 2.4 + id) % (Math.PI * 2));
    const d = r * (0.2 + ((i * 37) % 60) / 100);
    const cr = 3 + ((i * 13) % 7);
    ctx.beginPath();
    ctx.arc(sx + Math.cos(a) * d, sy + Math.sin(a) * d, cr, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStormEye(ctx, sx, sy, r, time) {
  ctx.strokeStyle = 'rgba(250,217,138,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 4.4; a += 0.15) {
    const rr = (a / (Math.PI * 4.4)) * r * 0.7;
    const x = sx + Math.cos(a + time * 0.4) * rr;
    const y = sy + Math.sin(a + time * 0.4) * rr;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
