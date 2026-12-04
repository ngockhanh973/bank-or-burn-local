// shot4.js — the debrief: CHARTMASTER, 1,000 charts banked. Mission
// totals in huge type, the SOL 1→6 timeline, the postmortem of the one
// strand at Sol 3, and the BURN → CHAIN → BANK guide for the next run.
// The same run as shots 1–3, after the lesson was learned.
import { FEATS } from '../data/feats.js';
import { buildPostmortem } from '../sim/postmortem.js';
import { finishStaging } from './stageShot.js';

export function stageShot4(state) {
  state.banked = 1000;
  state.won = true;
  state.runOver = true;
  state.endReason = 'CHARTMASTER';
  state.screen = 'debrief';
  state.sol = 6;
  state.solElapsed = 118;
  state.totalElapsed = 718;
  state.holdFinds = [];
  state.holdWorth = 0;
  state.chain = 1;
  state.oil = 40;
  state.stats.sitesFound = 41;
  state.stats.bestChain = 8;
  state.stats.oilBought = 120;
  state.stats.chartsBurned = 61;
  state.stats.jumps = 14;
  state.stats.banks = 5;
  state.stats.strands = 1;
  state.stats.biggestLoss = 258;
  state.stats.lossSol = 3;
  state.stats.lossChain = 6;
  state.stats.lossFog = 4;
  state.refits = { engine: 2, tank: 2, scanner: 2, hull: 1 };
  state.featsDone = 24;
  state.feats = {};
  for (let i = 0; i < 24; i += 1) state.feats[FEATS[i].id] = true;
  state.solHistory = [
    { sol: 1, banked: 120, chain: 2, sites: 6, fogTier: 1 },
    { sol: 2, banked: 290, chain: 4, sites: 14, fogTier: 2 },
    { sol: 3, banked: 480, chain: 6, sites: 22, fogTier: 3 },
    { sol: 4, banked: 720, chain: 8, sites: 31, fogTier: 3 },
    { sol: 5, banked: 880, chain: 8, sites: 37, fogTier: 4 },
    { sol: 6, banked: 1000, chain: 8, sites: 41, fogTier: 5 },
  ];
  state.log = [
    { text: 'Hollow Star +240 at chain x8 · fog T5', value: 240, sol: 6, t: 700 },
    { text: 'BANKED 480 at BRINEGATE — SAFE', value: 480, sol: 4, t: 400 },
    { text: 'FIRST CHAIN x8', value: 0, sol: 4, t: 380 },
  ];
  buildPostmortem(state);
  state.shotNumber = 4;
  state.time = 12.0;
  return finishStaging(state);
}
