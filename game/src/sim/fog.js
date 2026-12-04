// fog.js — the five fog tiers. Deeper fog pays more (x1.0 to x2.0), drifts
// the ship harder and shortens sight. Fog is never just a number: tier sets
// the colour, the thickness and the drift the player feels on the stick.
import { FOG_MULT, FOG_NAMES } from '../core/constants.js';

export function fogName(tier) {
  return FOG_NAMES[Math.max(0, Math.min(4, tier - 1))];
}

export function fogColor(tier) {
  const colors = ['#2E8B85', '#2E8B85', '#155E5A', '#0E3A3A', '#081F1F'];
  return colors[Math.max(0, Math.min(4, tier - 1))];
}

export function fogAlpha(tier) {
  return [0.10, 0.16, 0.24, 0.34, 0.46][Math.max(0, Math.min(4, tier - 1))];
}

export function fogDriftStrength(state, tier) {
  const hull = 1 - 0.2 * state.refits.hull;
  return (tier - 1) * 14 * Math.max(0.4, hull);
}

export function fogSightRange(state, tier) {
  const base = 520 - tier * 55;
  const scan = 1 + 0.25 * state.refits.scanner;
  return Math.max(180, base * scan);
}

export function fogMultiplierFor(tier) {
  return FOG_MULT[Math.max(0, Math.min(4, tier - 1))];
}

export function fogTierLabel(tier) {
  return 'FOG T' + tier + ' · ' + fogName(tier) + ' · x' + fogMultiplierFor(tier).toFixed(2);
}

export function applyFogDrift(state, dt, tier) {
  const strength = fogDriftStrength(state, tier);
  const t = state.time * 0.35;
  state.ship.vx += Math.cos(t) * strength * dt;
  state.ship.vy += Math.sin(t * 1.3) * strength * dt;
}

export function fogTierAtShip(state) {
  return state.fogTierAtShip;
}
