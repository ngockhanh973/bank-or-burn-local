// beaconEnt.js — beacon entities: a lamp tower with a rotating beam, a
// name plate and a doom marker when the fog front is close. A doomed beacon
// is drawn dark with a coral X: the player can see the loss coming.
import { PALETTE } from '../core/config.js';
import { solsUntilDoom } from '../sim/storm.js';

export function beaconDrawParams(state, beacon) {
  return {
    x: beacon.x,
    y: beacon.y,
    name: beacon.name,
    home: beacon.home,
    doomed: beacon.doomed,
    solsLeft: solsUntilDoom(beacon, state.sol),
    phase: beacon.lampPhase,
    blurb: beacon.blurb,
  };
}

export function beaconScreenPos(state, beacon) {
  return { x: beacon.x - state.camera.x, y: beacon.y - state.camera.y };
}

export function beaconBeamAngle(state, beacon) {
  return state.time * 0.7 + beacon.lampPhase;
}

export function beaconStatusText(state, beacon) {
  if (beacon.doomed) return 'LOST TO THE FOG';
  if (beacon.home) return 'HOME — SAFE';
  const n = solsUntilDoom(beacon, state.sol);
  if (n <= 1) return 'FALLS IN 1 SOL — BANK NOW';
  return 'FALLS IN ' + n + ' SOLS';
}

export function beaconStatusColor(state, beacon) {
  if (beacon.doomed) return PALETTE.coral;
  if (beacon.home) return PALETTE.gold;
  return solsUntilDoom(beacon, state.sol) <= 1 ? PALETTE.coral : PALETTE.cream;
}
