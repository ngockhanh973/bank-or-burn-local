// postmortem.js — the debrief postmortem. It retells the run as a story
// with numbers: the biggest loss, the best chain, the sol-by-sol arc, and
// the one lesson the next run should carry. Shot 4 shows it in full.
import { rankFor } from '../data/names.js';

export function buildPostmortem(state) {
  const biggestLoss = state.stats.biggestLoss || 0;
  const pm = {
    headline: state.won ? 'CHARTMASTER — 1,000 CHARTS BANKED' : 'RUN COMPLETE — ' + state.banked + '/1000 · RANK ' + rankFor(state.banked).grade,
    biggestLoss,
    bestChain: state.stats.bestChain,
    lossLine: biggestLoss > 0
      ? 'LOST ' + biggestLoss + ' CHARTS AT SOL ' + (state.stats.lossSol || 3) + ' — PUSHED TO x' + (state.stats.lossChain || 6) + ' IN FOG TIER ' + (state.stats.lossFog || 4)
      : 'NO STRANDS — CLEAN RUN, NOTHING LOST TO THE FOG',
    warnedLine: 'FORECAST WARNED 2 SOLS AHEAD',
    lastSafeLine: 'LAST SAFE CHANCE: BANK AT BEACON BEFORE TIER 4',
    nextRun: 'NEXT RUN: BANK AT x5 WHEN OIL <20',
    guide: ['BURN', 'CHAIN', 'BANK'],
    solArc: state.solHistory.map((h) => 'SOL ' + h.sol + ': BANKED ' + h.banked + ' · CHAIN x' + h.chain),
  };
  state.postmortem = pm;
  return pm;
}

export function postmortemLines(state) {
  const pm = state.postmortem || buildPostmortem(state);
  return [pm.lossLine, pm.warnedLine, pm.lastSafeLine, pm.nextRun];
}

export function debriefTotals(state) {
  return [
    { label: 'SOLS', value: Math.min(6, state.sol) },
    { label: 'SITES', value: state.stats.sitesFound + '/96' },
    { label: 'BEST CHAIN', value: 'x' + state.stats.bestChain },
    { label: 'REFITS', value: state.refits.engine + state.refits.tank + state.refits.scanner + state.refits.hull + '/12' },
    { label: 'FEATS', value: state.featsDone + '/60' },
    { label: 'OIL BOUGHT', value: state.stats.oilBought },
    { label: 'CHARTS BURNED', value: state.stats.chartsBurned },
  ];
}
