// state.js — builds a fresh run. The state object is the one thing every
// system reads and writes; nothing else holds gameplay truth. All numbers
// start from constants.js so a staged shot and a live run agree exactly.
import {
  BEACONS_COUNT, CHAIN_CAP, HOLD_MAX_FINDS, OIL_MAX, SOLS_PER_RUN,
  SOL_SECONDS, WIN_BANKED, WORLD_W, WORLD_H,
} from './constants.js';
import { makeRng } from './rng.js';
import { buildBeacons } from '../data/beacons.js';
import { buildSystems } from '../data/systems.js';
import { buildSites } from '../data/sites.js';

export function createRun(seed) {
  const rng = makeRng(seed);
  const systems = buildSystems(rng);
  const sites = buildSites(rng, systems);
  const beacons = buildBeacons(rng, systems);
  const home = beacons[0];
  return {
    seed,
    rng,
    mode: 'play',
    screen: 'play',
    paused: false,
    sol: 1,
    solTotal: SOLS_PER_RUN,
    solElapsed: 0,
    solTotalSeconds: SOL_SECONDS,
    totalElapsed: 0,
    ship: {
      x: home.x + 150, y: home.y + 40,
      vx: 0, vy: 0, angle: -0.4,
      thrust: false, brake: false, drift: 0,
    },
    camera: { x: home.x + 150, y: home.y + 40 },
    oil: OIL_MAX,
    oilMax: OIL_MAX,
    chain: 1,
    chainCap: CHAIN_CAP,
    holdFinds: [],
    holdMaxFinds: HOLD_MAX_FINDS,
    holdWorth: 0,
    banked: 0,
    winTarget: WIN_BANKED,
    systems,
    sites,
    beacons,
    fogTierAtShip: 1,
    fogFrontAU: 6.4,
    fogFrontTier: 1,
    log: [],
    feats: {},
    featsDone: 0,
    refits: { engine: 0, tank: 0, scanner: 0, hull: 0 },
    stats: {
      sitesFound: 0, findsTotal: 0, bestChain: 1,
      oilBought: 0, chartsBurned: 0, jumps: 0,
      banks: 0, strands: 0, refitsBought: 0,
      featsBanked: 0, scanPings: 0, distanceFlown: 0,
    },
    routes: [],
    selectedRoute: 0,
    dockedBeacon: null,
    scanPulse: 0,
    scanGlints: [],
    forecast: null,
    advice: null,
    diagnostic: null,
    postmortem: null,
    strand: null,
    won: false,
    lost: false,
    rank: null,
    runOver: false,
    endReason: '',
    solHistory: [],
    messages: [],
    particles: [],
    time: 0,
    worldW: WORLD_W,
    worldH: WORLD_H,
    firstMoveDone: false,
    hintShown: true,
  };
}

export function holdFindCount(state) {
  return state.holdFinds.length;
}

export function isHoldFull(state) {
  return state.holdFinds.length >= state.holdMaxFinds;
}

export function bankedProgress(state) {
  return state.banked / state.winTarget;
}

export function currentSol(state) {
  return state.sol;
}

export function runIsOver(state) {
  return state.runOver;
}

export function resetRunInPlace(state, seed) {
  const fresh = createRun(seed);
  const keys = Object.keys(fresh);
  for (const k of keys) state[k] = fresh[k];
  return state;
}
