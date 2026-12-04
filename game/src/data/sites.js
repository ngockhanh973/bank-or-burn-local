// sites.js — the 96 survey sites, 4 per system. Each site is a real find
// waiting in the world: a kind (Glint / Cache / Relic / Wonder), a name and
// a position near its system. Found sites stay found for the run.
import { SITES_COUNT, SYSTEMS_COUNT } from '../core/constants.js';

const KIND_PATTERN = [
  ['GLINT', 'GLINT', 'CACHE', 'GLINT'],
  ['GLINT', 'CACHE', 'GLINT', 'GLINT'],
  ['GLINT', 'GLINT', 'RELIC', 'GLINT'],
  ['CACHE', 'GLINT', 'GLINT', 'GLINT'],
  ['GLINT', 'RELIC', 'GLINT', 'CACHE'],
  ['GLINT', 'GLINT', 'GLINT', 'CACHE'],
];

const SITE_NOUNS = [
  'Shard Field', 'Old Wreck', 'Signal Buoy', 'Ice Vault', 'Ember Vent', 'Tide Pool',
  'Broken Mast', 'Chart Stone', 'Lantern Post', 'Salt Flat', 'Storm Eye', 'Quiet Well',
  'Drift Net', 'Hollow Bell', 'Glass Reef', 'Ash Garden', 'Star Map', 'Cold Forge',
  'Wake Marker', 'Deep Bell', 'Rusted Helm', 'Pale Orchard', 'Fog Bell', 'Iron Choir',
];

export function buildSites(rng, systems) {
  const sites = [];
  let noun = 0;
  for (let s = 0; s < SYSTEMS_COUNT; s += 1) {
    const sys = systems[s];
    const pattern = KIND_PATTERN[s % KIND_PATTERN.length];
    for (let k = 0; k < 4; k += 1) {
      const a = rng.range(0, Math.PI * 2);
      const r = rng.range(sys.radius + 60, sys.radius + 210);
      sites.push({
        id: sites.length,
        systemId: s,
        systemName: sys.name,
        kind: pattern[k],
        name: sys.name + ' — ' + SITE_NOUNS[noun % SITE_NOUNS.length],
        x: Math.round(sys.x + Math.cos(a) * r),
        y: Math.round(sys.y + Math.sin(a) * r),
        found: false,
        glint: true,
      });
      noun += 1;
    }
  }
  if (sites.length !== SITES_COUNT) throw new Error('sites count drift: ' + sites.length);
  return sites;
}

export function sitesOfSystem(state, systemId) {
  return state.sites.filter((s) => s.systemId === systemId);
}

export function unfoundSites(state) {
  return state.sites.filter((s) => !s.found);
}

export function nearestUnfoundSite(state, x, y, maxDist) {
  let best = null;
  let bestD = maxDist * maxDist;
  for (const s of state.sites) {
    if (s.found) continue;
    const d = (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

export function sitesFoundCount(state) {
  return state.sites.filter((s) => s.found).length;
}
