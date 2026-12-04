// economyTable.js — the economy the balance sim checks. One loop: 3 systems
// out (burn 3), 4 finds (bases 10/15/20/25 x chain x2/x3/x4/x5 = 270 gross),
// 2 back (burn 2), bank 265, buy 40 oil for 25 banked. Net ~240/loop.
// Win 1,000 in ~4.2 loops inside 6 sols (~5 loops max). One strand at
// chain x6 costs ~300 charts, about 1.2 loops — painful, not fatal.
import { FIND_BASE } from '../core/constants.js';

export const ECONOMY = {
  loopFindBases: [10, 15, 20, 25],
  loopChains: [2, 3, 4, 5],
  loopBurnOut: 3,
  loopBurnBack: 2,
  loopOilSeconds: 60,
  oilBuyBanked: 25,
  oilBuyAmount: 40,
  netPerLoop: 240,
  loopsToWin: 4.2,
  maxLoopsPerRun: 5,
  strandCostAtX6: 300,
  refitT3InLoops: 1.25,
};

export function sampleLoopGross() {
  let gross = 0;
  for (let i = 0; i < ECONOMY.loopFindBases.length; i += 1) {
    gross += ECONOMY.loopFindBases[i] * ECONOMY.loopChains[i];
  }
  return gross;
}

export function sampleLoopNet() {
  const gross = sampleLoopGross();
  const burned = ECONOMY.loopBurnOut + ECONOMY.loopBurnBack;
  const banked = gross - burned;
  const oilCost = ECONOMY.oilBuyBanked;
  return banked - oilCost;
}

export function loopsToWin(netPerLoop) {
  return 1000 / netPerLoop;
}

export function strandCost(chain, avgFindValue) {
  return Math.round(chain * avgFindValue * 1.2);
}

export function refitCostInLoops(price, netPerLoop) {
  return price / netPerLoop;
}

export function economyCheck() {
  return {
    gross: sampleLoopGross(),
    net: sampleLoopNet(),
    loops: loopsToWin(sampleLoopNet()),
    refitT3Loops: refitCostInLoops(300, sampleLoopNet()),
  };
}

export function findTierName(base) {
  if (base >= FIND_BASE.WONDER) return 'WONDER';
  if (base >= FIND_BASE.RELIC) return 'RELIC';
  if (base >= FIND_BASE.CACHE) return 'CACHE';
  return 'GLINT';
}
