// autopilot.js — the staged-shot pilot. It plays the real rules forward:
// thrust toward the nearest glint, scan when lost, bank when the advice
// says bank. The kit's own shots.js does the same thing — a frame the
// autopilot reached by playing is a frame the game really produces.
import { nearestUnfoundSite } from '../data/sites.js';
import { doScan } from './scan.js';
import { beaconInRange, dockAt } from './dock.js';
import { adviceAction } from './advice.js';
import { turnToward, angleTo } from '../core/math2d.js';

export function autopilotStep(state, dt) {
  const ship = state.ship;
  const target = nearestUnfoundSite(state, ship.x, ship.y, 5000);
  if (!target) return;
  const want = angleTo(ship.x, ship.y, target.x, target.y);
  ship.angle = turnToward(ship.angle, want, 3.2 * dt);
  const d = Math.sqrt((target.x - ship.x) ** 2 + (target.y - ship.y) ** 2);
  ship.thrust = d > 60 && state.oil > 0;
  if (state.scanGlints.length === 0 && state.stats.scanPings < 3) doScan(state);
  const beacon = beaconInRange(state);
  if (beacon && adviceAction(state) === 'BANK') dockAt(state, beacon);
}

export function autopilotPlaySeconds(state, seconds, stepFn) {
  const step = 1 / 60;
  let t = 0;
  while (t < seconds && !state.runOver) {
    autopilotStep(state, step);
    stepFn(state, step);
    t += step;
  }
  return t;
}

export function autopilotToChain(state, wantChain, stepFn, maxSeconds) {
  const step = 1 / 60;
  let t = 0;
  while (t < (maxSeconds || 240) && state.chain < wantChain && !state.runOver) {
    autopilotStep(state, step);
    stepFn(state, step);
    t += step;
  }
  return { seconds: t, chain: state.chain };
}

export function autopilotToBanked(state, wantBanked, stepFn, maxSeconds) {
  const step = 1 / 60;
  let t = 0;
  while (t < (maxSeconds || 600) && state.banked < wantBanked && !state.runOver) {
    autopilotStep(state, step);
    stepFn(state, step);
    t += step;
  }
  return { seconds: t, banked: state.banked };
}
