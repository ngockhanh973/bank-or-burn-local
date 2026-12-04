// siteSpawn.js — keeping the field alive. Found sites stay found, but
// unvisited systems grow fresh glints as the run goes on, so a long run
// never runs out of things to chase. Spawns are seeded and capped.
import { SITES_COUNT } from '../core/constants.js';

export function respawnGlints(state) {
  const unfound = state.sites.filter((s) => !s.found);
  if (unfound.length > 24) return 0;
  let added = 0;
  for (const sys of state.systems) {
    if (added >= 4) break;
    const mine = state.sites.filter((s) => s.systemId === sys.id);
    if (mine.every((s) => s.found)) {
      const pick = mine[Math.floor(state.rng.next() * mine.length)];
      pick.found = false;
      pick.glint = true;
      added += 1;
    }
  }
  return added;
}

export function glintsVisible(state) {
  return state.sites.filter((s) => !s.found).length;
}

export function sitesRemaining(state) {
  return SITES_COUNT - state.stats.sitesFound;
}
