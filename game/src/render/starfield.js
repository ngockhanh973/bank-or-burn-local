// starfield.js — two parallax star layers, 200+ stars, seeded so the sky
// is identical every run of a seed. Far stars drift at 0.3x camera, near
// stars at 0.6x: the parallax is what makes the frame feel deep instead of
// flat. A few stars are gold, most are cream-white.
import { makeRng } from '../core/rng.js';
import { WORLD_W, WORLD_H } from '../core/constants.js';

let STARS = null;

export function starLayers(seed) {
  if (STARS) return STARS;
  const rng = makeRng(seed ^ 0x5A17);
  const far = [];
  const near = [];
  for (let i = 0; i < 150; i += 1) {
    far.push({
      x: rng.range(0, WORLD_W), y: rng.range(0, WORLD_H),
      r: rng.range(0.6, 1.6), tw: rng.range(0, Math.PI * 2),
      gold: rng.next() < 0.14,
    });
  }
  for (let i = 0; i < 90; i += 1) {
    near.push({
      x: rng.range(0, WORLD_W), y: rng.range(0, WORLD_H),
      r: rng.range(1.4, 2.8), tw: rng.range(0, Math.PI * 2),
      gold: rng.next() < 0.2,
    });
  }
  STARS = { far, near };
  return STARS;
}

export function drawStarfield(ctx, state) {
  const layers = starLayers(state.seed);
  drawLayer(ctx, state, layers.far, 0.3, 0.55);
  drawLayer(ctx, state, layers.near, 0.6, 0.9);
}

function drawLayer(ctx, state, stars, parallax, baseAlpha) {
  for (const s of stars) {
    const sx = (s.x - state.camera.x * parallax) % WORLD_W;
    const sy = (s.y - state.camera.y * parallax) % WORLD_H;
    const px = sx < 0 ? sx + WORLD_W : sx;
    const py = sy < 0 ? sy + WORLD_H : sy;
    if (px > 1280 || py > 720) continue;
    const tw = 0.7 + 0.3 * Math.sin(state.time * 1.5 + s.tw);
    ctx.globalAlpha = baseAlpha * tw;
    ctx.fillStyle = s.gold ? '#FAD98A' : '#F2E8D5';
    ctx.beginPath();
    ctx.arc(px % 1280, py % 720, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function starCount() {
  return 240;
}

export function resetStarCache() {
  STARS = null;
}
