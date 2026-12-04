// balanceSim.js — economy verification (design §5f). Simulates 500 runs
// with a fixed reasonable policy (collect 5 finds, bank, repeat; bank early
// when oil < 30 or chain >= 6) and reports mean net/loop, loops to win,
// win rate and strand rate. Targets: net ~240/loop, win ~4.2 loops,
// win rate 30–65%.
import { createRun } from '../game/src/core/state.js';
import { stepGame } from '../game/src/core/loop.js';
import { nearestUnfoundSite } from '../game/src/data/sites.js';
import { nearestBeacon } from '../game/src/shots/stageShot.js';
import { dockAt, beaconInRange } from '../game/src/sim/dock.js';
import { checkWin } from '../game/src/sim/winLose.js';
import { buyOil } from '../game/src/sim/oil.js';
import { doJump } from '../game/src/sim/burn.js';
import { ECONOMY } from '../game/src/data/economyTable.js';

const STEP = 1 / 60;

function steerToward(state, tx, ty, dt) {
  const want = Math.atan2(ty - state.ship.y, tx - state.ship.x);
  let d = want - state.ship.angle;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  state.ship.angle += Math.max(-0.06, Math.min(0.06, d));
  const dist = Math.sqrt((tx - state.ship.x) ** 2 + (ty - state.ship.y) ** 2);
  return { thrust: dist > 30, dist };
}

function simOneRun(seed) {
  const state = createRun(seed);
  let t = 0;
  let loops = 0;
  let winTime = null;
  while (!state.runOver && t < 760) {
    if (state.screen === 'play') {
      const needBank = state.chain >= 5 || state.holdFinds.length >= 4 || state.oil < 30;
      if (needBank) {
        const b = nearestBeacon(state);
        if (b) {
          const mv = steerToward(state, b.x, b.y, STEP);
          stepGame(state, { thrust: mv.thrust && state.oil > 0, left: false, right: false, brake: false }, STEP);
          const inRange = beaconInRange(state);
          if (inRange && (state.holdFinds.length > 0 || (state.oil < 30 && state.banked >= 25))) {
            const beforeBank = state.banked;
            dockAt(state, inRange);
            if (state.banked > beforeBank) loops += 1;
            if (state.oil < 70) buyOil(state);
            if (checkWin(state) && winTime === null) winTime = t;
            if (!state.runOver) {
              state.screen = 'play';
              state.dockedBeacon = null;
            }
          }
          t += STEP;
          continue;
        }
      }
      const target = nearestUnfoundSite(state, state.ship.x, state.ship.y, 6000);
      if (!target) break;
      const targetDist = Math.sqrt((target.x - state.ship.x) ** 2 + (target.y - state.ship.y) ** 2);
      if (targetDist > 1800 && state.holdWorth >= 2) {
        const sys = state.systems[target.systemId];
        doJump(state, { x: sys.x, y: sys.y, name: sys.name });
      }
      const mv = steerToward(state, target.x, target.y, STEP);
      stepGame(state, { thrust: mv.thrust && state.oil > 0, left: false, right: false, brake: false }, STEP);
      t += STEP;
    } else {
      stepGame(state, { thrust: false, left: false, right: false, brake: false }, STEP);
      t += STEP;
    }
  }
  return {
    banked: state.banked,
    won: state.won,
    winTime,
    loops,
    strands: state.stats.strands,
    sites: state.stats.sitesFound,
    bestChain: state.stats.bestChain,
    burned: state.stats.chartsBurned,
    endReason: state.endReason,
  };
}

export function runSim(runs, seedBase) {
  const results = [];
  for (let i = 0; i < runs; i += 1) results.push(simOneRun((seedBase || 1000) + i * 7919));
  const wins = results.filter((r) => r.won).length;
  const strands = results.reduce((a, r) => a + r.strands, 0);
  const bankedRuns = results.filter((r) => r.loops > 0);
  const meanNet = bankedRuns.length
    ? bankedRuns.reduce((a, r) => a + r.banked / Math.max(1, r.loops), 0) / bankedRuns.length
    : 0;
  const meanLoops = wins > 0
    ? results.filter((r) => r.won).reduce((a, r) => a + r.loops, 0) / wins
    : 0;
  return {
    runs,
    wins,
    winRate: wins / runs,
    strandRate: strands / runs,
    meanNet: Math.round(meanNet),
    meanLoops: +meanLoops.toFixed(2),
    meanBanked: Math.round(results.reduce((a, r) => a + r.banked, 0) / runs),
    meanSites: +(results.reduce((a, r) => a + r.sites, 0) / runs).toFixed(1),
    meanBurned: Math.round(results.reduce((a, r) => a + r.burned, 0) / runs),
    meanWinTimeSec: wins > 0 ? Math.round(results.filter((r) => r.won).reduce((a, r) => a + (r.winTime || 0), 0) / wins) : null,
    economyTable: ECONOMY,
  };
}

const runs = parseInt(process.argv[2] || '500', 10);
const t0 = Date.now();
const out = runSim(runs, 1000);
out.ms = Date.now() - t0;
console.log(JSON.stringify(out, null, 2));
console.log('TARGETS: net ~240/loop (±20%), win ~4.2 loops (±25%), win rate 0.30–0.65');
console.log('netOk=' + (out.meanNet >= 192 && out.meanNet <= 288) +
  ' loopsOk=' + (out.meanLoops >= 3.15 && out.meanLoops <= 5.25) +
  ' winOk=' + (out.winRate >= 0.3 && out.winRate <= 0.65));
