// balance.js — balance constants shared by the game and the sim: the
// target net per loop, the win horizon, the strand pain. The sim tunes
// these; the game never hard-codes a second copy of them.
import { ECONOMY } from '../data/economyTable.js';

export const BALANCE = {
  targetNetPerLoop: 240,
  targetLoopsToWin: 4.2,
  targetWinRate: 0.45,
  maxStrandPain: 350,
  minStrandPain: 200,
  fogTier5Multiplier: 2.0,
  oilSecondsPerLoop: 60,
};

export function balanceTargets() {
  return {
    netPerLoop: ECONOMY.netPerLoop,
    loopsToWin: ECONOMY.loopsToWin,
    strandCost: ECONOMY.strandCostAtX6,
  };
}

export function withinBand(value, target, band) {
  return value >= target * (1 - band) && value <= target * (1 + band);
}

export function balanceReport(sim) {
  return {
    netPerLoop: sim.meanNet,
    loopsToWin: sim.meanLoops,
    winRate: sim.winRate,
    strandRate: sim.strandRate,
    netOk: withinBand(sim.meanNet, BALANCE.targetNetPerLoop, 0.2),
    loopsOk: withinBand(sim.meanLoops, BALANCE.targetLoopsToWin, 0.25),
    winOk: sim.winRate >= 0.3 && sim.winRate <= 0.65,
  };
}
