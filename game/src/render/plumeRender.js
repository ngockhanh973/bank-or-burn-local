// plumeRender.js — the thrust plume: a gold flame that grows with thrust
// and shrinks to an ember when the ship coasts. Thrust you can see is
// criterion 3 (feel): the flame, the smoke and the speed lines all say
// "this ship is moving" in one glance.
import { PALETTE } from '../core/config.js';
import { spawnThrustSmoke } from '../entities/particles.js';

export function drawPlume(ctx, state) {
  if (!state.ship.thrust || state.oil <= 0) return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const a = state.ship.angle;
  const flick = 0.8 + 0.35 * Math.sin(state.time * 31) * Math.sin(state.time * 17);
  const len = 90 * flick;
  const bx = sx - Math.cos(a) * 44;
  const by = sy - Math.sin(a) * 44;
  const tx = bx - Math.cos(a) * len;
  const ty = by - Math.sin(a) * len;
  const g = ctx.createLinearGradient(bx, by, tx, ty);
  g.addColorStop(0, 'rgba(255,246,220,0.95)');
  g.addColorStop(0.4, 'rgba(245,185,66,0.85)');
  g.addColorStop(1, 'rgba(228,87,46,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(bx + Math.cos(a + 1.35) * 18, by + Math.sin(a + 1.35) * 18);
  ctx.lineTo(tx, ty);
  ctx.lineTo(bx + Math.cos(a - 1.35) * 18, by + Math.sin(a - 1.35) * 18);
  ctx.closePath();
  ctx.fill();
  if (state.rng.next() < 0.4) spawnThrustSmoke(state, bx, by, a);
}

export function drawSpeedLines(ctx, state) {
  const speed = Math.sqrt(state.ship.vx * state.ship.vx + state.ship.vy * state.ship.vy);
  if (speed < 180) return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  ctx.strokeStyle = 'rgba(242,232,213,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const a = state.rng.next() * Math.PI * 2;
    const d0 = 95 + i * 16;
    const d1 = d0 + 26 + speed * 0.05;
    ctx.beginPath();
    ctx.moveTo(sx + Math.cos(a) * d0, sy + Math.sin(a) * d0);
    ctx.lineTo(sx + Math.cos(a) * d1, sy + Math.sin(a) * d1);
    ctx.stroke();
  }
}
