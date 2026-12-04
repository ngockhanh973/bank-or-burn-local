// beacons.js — the 6 beacons, the only safe places in the Shoal. Docking
// banks the hold, refuels oil and opens the refit shop. The fog front eats
// the outer beacons as the sols pass, so the way home keeps shrinking.
import { BEACONS_COUNT } from '../core/constants.js';

const BEACON_DEFS = [
  { name: 'SALTSPIRE', home: true, doomSol: 99, blurb: 'Home beacon. The last light.' },
  { name: 'VELVETFALL', home: false, doomSol: 6, blurb: 'Soft light, soft fog.' },
  { name: 'BRINEGATE', home: false, doomSol: 5, blurb: 'The gate to the deep systems.' },
  { name: 'DRIFTSPIRE', home: false, doomSol: 5, blurb: 'A spire that leans away from the dark.' },
  { name: 'TIDEDEEP', home: false, doomSol: 4, blurb: 'Deep water, deeper charts.' },
  { name: 'SABLELIGHT', home: false, doomSol: 6, blurb: 'Black sand, bright lamp.' },
];

export function buildBeacons(rng, systems) {
  const beacons = BEACON_DEFS.map((def, i) => {
    const sys = systems.find((s) => s.name === def.name) || systems[(i * 4 + 1) % systems.length];
    const a = rng.range(0, Math.PI * 2);
    const r = rng.range(180, 260);
    return {
      id: i,
      name: def.name,
      home: def.home,
      doomSol: def.doomSol,
      blurb: def.blurb,
      systemId: sys.id,
      x: Math.round(sys.x + Math.cos(a) * r),
      y: Math.round(sys.y + Math.sin(a) * r),
      doomed: false,
      visited: false,
      lampPhase: rng.range(0, Math.PI * 2),
    };
  });
  if (beacons.length !== BEACONS_COUNT) throw new Error('beacons count drift');
  return beacons;
}

export function homeBeacon(state) {
  return state.beacons[0];
}

export function nearestBeacon(state, x, y) {
  let best = null;
  let bestD = Infinity;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = (b.x - x) * (b.x - x) + (b.y - y) * (b.y - y);
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  return best;
}

export function aliveBeacons(state) {
  return state.beacons.filter((b) => !b.doomed);
}

export function doomedBeacons(state) {
  return state.beacons.filter((b) => b.doomed);
}

export function beaconByName(state, name) {
  return state.beacons.find((b) => b.name === name) || null;
}
