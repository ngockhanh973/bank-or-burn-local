// worlds.js — world entities on the chart: each system is a painted body
// with a radius, a look and a name label. The renderer asks here for the
// draw parameters; the data (names, looks, tiers) lives in data/systems.js.
import { lookFor, craterCountFor, bandCountFor } from '../data/worldLooks.js';

export function worldDrawParams(system) {
  const look = lookFor(system.look);
  return {
    x: system.x,
    y: system.y,
    r: system.radius,
    look,
    bands: bandCountFor(system),
    craters: craterCountFor(system),
    tier: system.tier,
    name: system.name,
    flavor: system.flavor,
  };
}

export function worldScreenPos(state, system) {
  return { x: system.x - state.camera.x, y: system.y - state.camera.y };
}

export function worldIsOnScreen(state, system, margin) {
  const p = worldScreenPos(state, system);
  const m = margin || 200;
  return p.x > -m && p.x < 1280 + m && p.y > -m && p.y < 720 + m;
}

export function worldsOnScreen(state) {
  return state.systems.filter((s) => worldIsOnScreen(state, s, 220));
}

export function worldLabelFor(system) {
  return system.name + ' · FOG T' + system.tier;
}
