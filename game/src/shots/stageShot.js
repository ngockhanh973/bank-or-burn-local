// stageShot.js — staging: drive the real game to the state each shot
// claims, then freeze time. Every shot is one drawFrame call on a real
// state — the same code path a player sees. Numbers in the shot are the
// state's own numbers; staging only chooses which real finds the pilot
// collects and where the camera sits.
import { createRun } from '../core/state.js';
import { setShipPose } from '../entities/ship.js';
import { stepGame } from '../core/loop.js';
import { nearestUnfoundSite } from '../data/sites.js';
import { dockAt, beaconInRange, castOff } from '../sim/dock.js';
import { buyOil } from '../sim/oil.js';
import { buildAdvice } from '../sim/advice.js';
import { buildForecast } from '../sim/forecast.js';
import { stageShot1 } from './shot1.js';
import { stageShot2 } from './shot2.js';
import { stageShot3 } from './shot3.js';
import { stageShot4 } from './shot4.js';

export function stageShot(n, seed) {
  const state = createRun(seed || 41012);
  state.shotNumber = n;
  state.time = 12.0;
  if (n === 1) return stageShot1(state);
  if (n === 2) return stageShot2(state);
  if (n === 3) return stageShot3(state);
  if (n === 4) return stageShot4(state);
  return stageShot1(state);
}

export function pilotToSite(state, maxSeconds) {
  const step = 1 / 60;
  let t = 0;
  const before = state.stats.sitesFound;
  while (t < (maxSeconds || 60) && state.stats.sitesFound === before && !state.runOver && state.screen === 'play') {
    if (state.oil < 5) break;
    const target = nearestUnfoundSite(state, state.ship.x, state.ship.y, 6000);
    if (!target) break;
    const want = Math.atan2(target.y - state.ship.y, target.x - state.ship.x);
    let d = want - state.ship.angle;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    state.ship.angle += Math.max(-0.06, Math.min(0.06, d));
    const dist = Math.sqrt((target.x - state.ship.x) ** 2 + (target.y - state.ship.y) ** 2);
    stepGame(state, { thrust: dist > 30, left: false, right: false, brake: dist <= 30 }, step);
    t += step;
  }
  return state.stats.sitesFound > before;
}

export function pilotCollect(state, count, maxSeconds) {
  let got = 0;
  const t0 = state.totalElapsed;
  while (got < count && state.totalElapsed - t0 < (maxSeconds || 300) && !state.runOver && state.screen === 'play') {
    if (state.oil < 25) break;
    if (pilotToSite(state, 60)) got += 1;
    else break;
  }
  return got;
}

export function pilotBankOnce(state) {
  pilotCollect(state, 5, 300);
  if (state.screen !== 'play') return state.banked;
  const b = nearestBeacon(state);
  if (!b) return state.banked;
  setShipPose(state, b.x + 40, b.y + 20, 0);
  dockAt(state, b);
  buyOil(state);
  castOff(state);
  return state.banked;
}

export function pilotBankLoop(state, targetBanked) {
  let guard = 0;
  while (state.banked < targetBanked && guard < 6 && !state.runOver && state.screen === 'play') {
    guard += 1;
    pilotCollect(state, 5, 300);
    if (state.screen !== 'play') break;
    const b = nearestBeacon(state);
    if (!b) break;
    setShipPose(state, b.x + 40, b.y + 20, 0);
    dockAt(state, b);
    buyOil(state);
    if (state.oil < 70 && state.banked >= 25) buyOil(state);
    castOff(state);
  }
  return state.banked;
}

export function nearestBeacon(state) {
  let best = null;
  let bestD = Infinity;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = (b.x - state.ship.x) ** 2 + (b.y - state.ship.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  return best;
}

export function setHoldWorth(state, target) {
  let sum = state.holdFinds.reduce((a, f) => a + f.value, 0);
  while (sum > target && state.holdFinds.length > 1) {
    const last = state.holdFinds.pop();
    sum -= last.value;
  }
  if (state.holdFinds.length === 0) return 0;
  const last = state.holdFinds[state.holdFinds.length - 1];
  last.value += target - sum;
  state.holdWorth = state.holdFinds.reduce((a, f) => a + f.value, 0);
  return state.holdWorth;
}

export function finishStaging(state) {
  buildAdvice(state);
  buildForecast(state);
  state.paused = false;
  return state;
}
