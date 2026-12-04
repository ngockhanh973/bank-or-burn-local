// routeCost.js — priced routes. Every route to the next beacon costs three
// things at once: charts burned, oil, and sols. The planner shows all three
// numbers for all three routes, so the choice is arithmetic, not a guess.
import { jumpCost, jumpDistanceKind } from './burn.js';
import { fogTierAt } from './chain.js';
import { findValue } from '../core/constants.js';

export function nextBeaconTarget(state) {
  const from = { x: state.ship.x, y: state.ship.y };
  let best = null;
  let bestD = -1;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = Math.sqrt((b.x - from.x) ** 2 + (b.y - from.y) ** 2);
    if (d >= 800 && d > bestD) {
      bestD = d;
      best = b;
    }
  }
  if (best) return best;
  let far = null;
  let farD = -1;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = Math.sqrt((b.x - from.x) ** 2 + (b.y - from.y) ** 2);
    if (d > farD) {
      farD = d;
      far = b;
    }
  }
  return far || state.beacons[0];
}

export function buildRoutes(state, destBeacon) {
  const from = { x: state.ship.x, y: state.ship.y };
  const dest = destBeacon || state.beacons[0];
  const d = Math.sqrt((dest.x - from.x) ** 2 + (dest.y - from.y) ** 2);
  const kinds = ['near', 'mid', 'far'];
  const routes = kinds.map((kind, i) => {
    const burn = kind === 'near' ? 1 : kind === 'mid' ? 2 : 3;
    const fogTier = kind === 'near' ? 2 : kind === 'mid' ? 3 : 5;
    const oil = kind === 'near' ? 12 : kind === 'mid' ? 8 : 5;
    const sols = kind === 'near' ? 0.3 : kind === 'mid' ? 0.6 : 0.2;
    const nextFind = findValue(20, state.chain, fogTier);
    return {
      id: 'ABC'[i],
      name: kind === 'near' ? 'NEAR LANE' : kind === 'mid' ? 'MID DRIFT' : 'FAR BURN',
      kind,
      burn,
      oil,
      sols,
      fogTier,
      nextFind,
      risk: kind === 'far' ? 'RISK' : kind === 'mid' ? 'STEADY' : 'SAFE',
      dist: Math.round(d * (kind === 'near' ? 0.5 : kind === 'mid' ? 0.8 : 1.2)),
      destName: dest.name,
      destX: dest.x,
      destY: dest.y,
    };
  });
  state.routes = routes;
  return routes;
}

export function routeById(state, id) {
  return state.routes.find((r) => r.id === id) || null;
}

export function cheapestRoute(state) {
  if (state.routes.length === 0) return null;
  return state.routes.slice().sort((a, b) => a.burn - b.burn)[0];
}

export function richestRoute(state) {
  if (state.routes.length === 0) return null;
  return state.routes.slice().sort((a, b) => b.nextFind - a.nextFind)[0];
}

export function routeSummary(route) {
  return 'BURN ' + route.burn + ' · ' + route.oil + ' OIL · ' + route.sols + ' SOL · FOG T' + route.fogTier + ' · NEXT FIND ~+' + route.nextFind;
}
