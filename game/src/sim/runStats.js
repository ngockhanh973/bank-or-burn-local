// runStats.js — run totals for the debrief. Every number on shot 4 comes
// from here: sols, sites, best chain, refits, feats, oil bought, charts
// burned, jumps, strands. No debrief number is typed in by hand.
import { debriefTotals } from './postmortem.js';

export function runTotals(state) {
  return {
    sols: Math.min(6, state.sol),
    sites: state.stats.sitesFound,
    sitesTotal: 96,
    bestChain: state.stats.bestChain,
    refits: state.refits.engine + state.refits.tank + state.refits.scanner + state.refits.hull,
    refitsTotal: 12,
    feats: state.featsDone,
    featsTotal: 60,
    oilBought: state.stats.oilBought,
    chartsBurned: state.stats.chartsBurned,
    jumps: state.stats.jumps,
    banks: state.stats.banks,
    strands: state.stats.strands,
    banked: state.banked,
    featsBanked: state.stats.featsBanked,
  };
}

export function runTotalsLines(state) {
  const t = runTotals(state);
  return [
    'SOLS ' + t.sols + ' · SITES ' + t.sites + '/96 · BEST CHAIN x' + t.bestChain,
    'REFITS ' + t.refits + '/12 · FEATS ' + t.feats + '/60 · OIL BOUGHT ' + t.oilBought,
    'CHARTS BURNED ' + t.chartsBurned + ' · JUMPS ' + t.jumps + ' · BANKS ' + t.banks,
  ];
}

export function debriefRows(state) {
  return debriefTotals(state);
}

export function netPerLoop(state) {
  if (state.stats.banks === 0) return 0;
  return Math.round(state.banked / Math.max(1, state.stats.banks));
}
