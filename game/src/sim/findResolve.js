// findResolve.js — collecting a find when the ship flies into a glint.
// The site is marked found, the chain resolves, a burst of gold particles
// marks the spot, and the discovery log records the real name and number.
import { resolveFind } from './chain.js';
import { evaluateProgressFeats } from './featsCheck.js';
import { toast } from '../core/events.js';

export function collectSite(state, site) {
  if (site.found) return null;
  if (state.holdFinds.length >= state.holdMaxFinds) return null;
  const find = resolveFind(state, site, state.rng);
  state.particles.push({ kind: 'findBurst', x: site.x, y: site.y, t: 0, ttl: 0.9, value: find.value });
  toast(state, 'FOUND +' + find.value + ' · CHAIN x' + Math.min(8, state.chain), 'find');
  evaluateProgressFeats(state);
  return find;
}

export function checkSiteCollisions(state) {
  const ship = state.ship;
  const found = [];
  for (const site of state.sites) {
    if (site.found) continue;
    const d = Math.sqrt((site.x - ship.x) ** 2 + (site.y - ship.y) ** 2);
    if (d < 34) found.push(collectSite(state, site));
  }
  return found.filter(Boolean);
}

export function glintValuePreview(state, site) {
  const base = site.kind === 'WONDER' ? 100 : site.kind === 'RELIC' ? 50 : site.kind === 'CACHE' ? 20 : 10;
  return base;
}
