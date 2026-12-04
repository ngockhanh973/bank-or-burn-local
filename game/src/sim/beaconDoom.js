// beaconDoom.js — beacon loss. When a sol ticks over, every outer beacon
// whose doom sol has arrived goes dark: its lamp dies, its dock closes, and
// the routes through it are gone. The forecast always names the next one.
import { advanceStorm, nextDoomedBeacon } from './storm.js';
import { addLog } from '../core/events.js';

export function checkBeaconDoom(state, prevSol) {
  if (state.sol === prevSol) return [];
  const lost = [];
  for (const b of state.beacons) {
    if (!b.doomed && !b.home && state.sol >= b.doomSol && prevSol < b.doomSol) {
      b.doomed = true;
      lost.push(b);
      addLog(state, 'BEACON LOST: ' + b.name + ' SWALLOWED BY THE FOG', 0);
    }
  }
  advanceStorm(state);
  return lost;
}

export function doomedThisSol(state) {
  return state.beacons.filter((b) => b.doomed && b.doomSol === state.sol);
}

export function beaconsLeft(state) {
  return state.beacons.filter((b) => !b.doomed).length;
}

export function nextDoomLine(state) {
  const next = nextDoomedBeacon(state);
  if (!next) return 'NO OUTER BEACONS LEFT';
  return next.name + ' FALLS SOL ' + next.doomSol;
}
