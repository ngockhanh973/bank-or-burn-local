// featsCheck.js — feat evaluation. A feat fires once per run, the first
// time its condition is true, and pays +25 banked charts immediately. The
// check functions here are the only place feat logic lives; feats.js only
// holds the names and descriptions.
import { FEAT_REWARD_BANKED } from '../core/constants.js';
import { featByCheck } from '../data/feats.js';
import { logFeat } from '../core/events.js';

export function grantFeat(state, check) {
  const feat = featByCheck(check);
  if (!feat) return null;
  if (state.feats[feat.id]) return null;
  state.feats[feat.id] = true;
  state.featsDone += 1;
  state.banked += FEAT_REWARD_BANKED;
  state.stats.featsBanked += FEAT_REWARD_BANKED;
  logFeat(state, feat.name);
  return feat;
}

export function grantFeatById(state, id) {
  if (state.feats[id]) return null;
  state.feats[id] = true;
  state.featsDone += 1;
  state.banked += FEAT_REWARD_BANKED;
  state.stats.featsBanked += FEAT_REWARD_BANKED;
  return id;
}

export function evaluateProgressFeats(state) {
  if (state.stats.sitesFound >= 10) grantFeat(state, 'sites10');
  if (state.stats.sitesFound >= 20) grantFeat(state, 'sites20');
  if (state.stats.sitesFound >= 40) grantFeat(state, 'sites40');
  if (state.stats.sitesFound >= 60) grantFeat(state, 'sites60');
  const visited = new Set(state.sites.filter((s) => s.found).map((s) => s.systemId));
  if (visited.size >= 8) grantFeat(state, 'systems8');
  if (visited.size >= 20) grantFeat(state, 'systems20');
  if (state.stats.distanceFlown >= 50000) grantFeat(state, 'haul50k');
  if (state.chain >= 3) grantFeat(state, 'chain3');
  if (state.chain >= 5) grantFeat(state, 'chain5');
  if (state.chain >= 7) grantFeat(state, 'chain7');
}

export function featsCount(state) {
  return state.featsDone;
}

export function featsLabel(state) {
  return 'FEATS ' + state.featsDone + '/60';
}
