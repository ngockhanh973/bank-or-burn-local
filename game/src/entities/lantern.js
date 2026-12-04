// lantern.js — the ship's lantern: a warm pool of light that travels with
// the ship and is the game's second light source after the lantern star.
// The lantern is why the ship reads in fog: everything near it is gold,
// everything far from it is teal dark.
import { PALETTE } from '../core/config.js';

export function lanternGlowRadius(state) {
  return 220 + state.refits.scanner * 30;
}

export function lanternFlicker(state) {
  return 0.92 + 0.08 * Math.sin(state.time * 2.3) * Math.sin(state.time * 1.7);
}

export function lanternColor() {
  return PALETTE.gold;
}

export function drawLanternGlow(ctx, state, screenX, screenY) {
  const r = lanternGlowRadius(state) * lanternFlicker(state);
  const g = ctx.createRadialGradient(screenX, screenY, 10, screenX, screenY, r);
  g.addColorStop(0, 'rgba(245,185,66,0.55)');
  g.addColorStop(0.4, 'rgba(245,185,66,0.18)');
  g.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(screenX, screenY, r, 0, Math.PI * 2);
  ctx.fill();
}

export function beaconGlowRadius(beacon) {
  return beacon.home ? 220 : 170;
}

export function drawBeaconGlow(ctx, bx, by, radius, time, phase) {
  const pulse = 0.85 + 0.15 * Math.sin(time * 1.8 + phase);
  const g = ctx.createRadialGradient(bx, by, 8, bx, by, radius * pulse);
  g.addColorStop(0, 'rgba(250,217,138,0.6)');
  g.addColorStop(0.5, 'rgba(245,185,66,0.16)');
  g.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(bx, by, radius * pulse, 0, Math.PI * 2);
  ctx.fill();
}
