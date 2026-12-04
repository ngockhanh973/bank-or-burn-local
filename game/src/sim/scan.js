// scan.js — the lantern ping (Space). A pulse lights the 1–3 nearest
// unfound sites and draws a bearing line to the next glint. Scan radius
// grows with Scanner refits; fog tier shrinks what the ping can reach.
import { SCAN_RADIUS_BASE } from '../core/constants.js';
import { nearestUnfoundSite } from '../data/sites.js';
import { grantFeat } from './featsCheck.js';

export function scanRadius(state) {
  const bonus = 1 + 0.25 * state.refits.scanner;
  const fogPenalty = 1 - (state.fogTierAtShip - 1) * 0.07;
  return SCAN_RADIUS_BASE * bonus * Math.max(0.6, fogPenalty);
}

export function doScan(state) {
  state.scanPulse = 1;
  state.stats.scanPings += 1;
  grantFeat(state, 'firstScan');
  if (state.stats.scanPings >= 20) grantFeat(state, 'scans20');
  const radius = scanRadius(state);
  const found = [];
  const pool = state.sites.filter((s) => !s.found);
  pool.sort((a, b) => {
    const da = (a.x - state.ship.x) ** 2 + (a.y - state.ship.y) ** 2;
    const db = (b.x - state.ship.x) ** 2 + (b.y - state.ship.y) ** 2;
    return da - db;
  });
  for (const s of pool.slice(0, 3)) {
    const d = Math.sqrt((s.x - state.ship.x) ** 2 + (s.y - state.ship.y) ** 2);
    if (d <= radius * 1.6) found.push(s);
  }
  state.scanGlints = found.map((s) => s.id);
  return found;
}

export function scanBearing(state) {
  const next = nearestUnfoundSite(state, state.ship.x, state.ship.y, 4000);
  if (!next) return null;
  return {
    site: next,
    angle: Math.atan2(next.y - state.ship.y, next.x - state.ship.x),
    dist: Math.sqrt((next.x - state.ship.x) ** 2 + (next.y - state.ship.y) ** 2),
  };
}

export function updateScanPulse(state, dt) {
  if (state.scanPulse > 0) state.scanPulse = Math.max(0, state.scanPulse - dt * 0.9);
}

export function glintsLit(state) {
  return state.scanGlints.length;
}
