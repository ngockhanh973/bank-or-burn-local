// save.js — best-run persistence in localStorage. Only the best banked
// total, best chain and feats count are kept; nothing gameplay-critical
// reads the save, so a fresh browser plays exactly the same game.
const KEY = 'bank-or-burn-best-v1';

export function loadBest() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { banked: 0, bestChain: 1, feats: 0, runs: 0, wins: 0 };
    const parsed = JSON.parse(raw);
    return {
      banked: parsed.banked || 0,
      bestChain: parsed.bestChain || 1,
      feats: parsed.feats || 0,
      runs: parsed.runs || 0,
      wins: parsed.wins || 0,
    };
  } catch (e) {
    return { banked: 0, bestChain: 1, feats: 0, runs: 0, wins: 0 };
  }
}

export function recordRun(state) {
  const best = loadBest();
  const next = {
    banked: Math.max(best.banked, state.banked),
    bestChain: Math.max(best.bestChain, state.stats.bestChain),
    feats: Math.max(best.feats, state.featsDone),
    runs: best.runs + 1,
    wins: best.wins + (state.won ? 1 : 0),
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch (e) {
    /* storage unavailable: the run still counts on screen */
  }
  return { best, next, isNewBest: state.banked > best.banked };
}

export function clearBest() {
  try {
    window.localStorage.removeItem(KEY);
  } catch (e) {
    /* ignore */
  }
}

export function bestLabel(best) {
  if (best.banked <= 0) return 'NO RUNS BANKED YET';
  return 'BEST ' + best.banked + ' BANKED · CHAIN x' + best.bestChain + ' · ' + best.wins + ' WINS';
}
