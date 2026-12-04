// nebulaClouds.js — the drifting nebula cloud layer drawn behind the star
// chart on the map screen: the same painted clouds as the play view, so
// the map never reads as a flat menu. Menus are still space in this game.
import { nebulaClouds } from './nebula.js';

export function drawMapNebula(ctx, state) {
  const clouds = nebulaClouds(state.seed);
  for (const c of clouds) {
    const sx = ((c.x * 0.3 + state.time * c.drift * 0.2) % 1280 + 1280) % 1280;
    const sy = ((c.y * 0.3) % 720 + 720) % 720;
    const g = ctx.createRadialGradient(sx, sy, 10, sx, sy, c.r * 0.6);
    g.addColorStop(0, 'rgba(' + c.col + ',' + (c.a * 0.7) + ')');
    g.addColorStop(1, 'rgba(' + c.col + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sx, sy, c.r * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawMapBackground(ctx) {
  const g = ctx.createLinearGradient(0, 0, 1280, 720);
  g.addColorStop(0, '#1B2A6B');
  g.addColorStop(0.6, '#0E3A3A');
  g.addColorStop(1, '#3A2A3A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}
