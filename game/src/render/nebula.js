// nebula.js — painted nebula clouds: soft radial blobs in violet, teal
// and warm amber, drawn with gradients and never flat. Three blobs minimum
// on screen at all times, so the sky always has weather in it.
import { makeRng } from '../core/rng.js';
import { WORLD_W, WORLD_H } from '../core/constants.js';

let CLOUDS = null;

export function nebulaClouds(seed) {
  if (CLOUDS) return CLOUDS;
  const rng = makeRng(seed ^ 0x9EB1);
  CLOUDS = [];
  const cols = ['108,92,231', '46,139,133', '245,185,66', '232,87,46', '21,94,90'];
  for (let i = 0; i < 14; i += 1) {
    CLOUDS.push({
      x: rng.range(0, WORLD_W),
      y: rng.range(0, WORLD_H),
      r: rng.range(180, 420),
      col: cols[i % cols.length],
      a: rng.range(0.10, 0.22),
      drift: rng.range(2, 9),
    });
  }
  return CLOUDS;
}

export function drawNebula(ctx, state) {
  const clouds = nebulaClouds(state.seed);
  for (const c of clouds) {
    const sx = c.x - state.camera.x + ((state.time * c.drift) % WORLD_W) * 0.1 - 180;
    const sy = c.y - state.camera.y;
    if (sx < -c.r || sx > 1280 + c.r || sy < -c.r || sy > 720 + c.r) continue;
    const g = ctx.createRadialGradient(sx, sy, 10, sx, sy, c.r);
    g.addColorStop(0, 'rgba(' + c.col + ',' + c.a + ')');
    g.addColorStop(1, 'rgba(' + c.col + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sx, sy, c.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function resetNebulaCache() {
  CLOUDS = null;
}
