// refitApply.js — buying and applying refits. Each line has 3 tiers;
// buying tier N+1 requires tier N. The price comes out of banked charts,
// so every refit is progress traded for power.
import { nextRefitForLine, refitsOwned } from '../data/refits.js';
import { grantFeat } from './featsCheck.js';
import { oilCapacity } from './oil.js';

export function buyRefit(state, line) {
  const next = nextRefitForLine(state, line);
  if (!next) return { ok: false, reason: line + ' IS MAXED' };
  if (state.banked < next.price) return { ok: false, reason: 'NEED ' + next.price + ' BANKED' };
  state.banked -= next.price;
  const key = line.toLowerCase();
  state.refits[key] += 1;
  state.stats.refitsBought += 1;
  if (key === 'tank') state.oilMax = oilCapacity(state);
  grantFeat(state, 'firstRefit');
  if (state.refits[key] >= 3) grantFeat(state, 'fullLine');
  if (refitsOwned(state) >= 6) grantFeat(state, 'refits6');
  if (refitsOwned(state) >= 12) grantFeat(state, 'refits12');
  return { ok: true, refit: next };
}

export function thrustPower(state) {
  return 1 + 0.15 * state.refits.engine;
}

export function scanBonus(state) {
  return 1 + 0.25 * state.refits.scanner;
}

export function driftReduction(state) {
  return 1 - 0.2 * state.refits.hull;
}

export function refitSummary(state) {
  return 'ENGINE T' + state.refits.engine + ' · TANK T' + state.refits.tank +
    ' · SCANNER T' + state.refits.scanner + ' · HULL T' + state.refits.hull;
}

export function refitsBoughtCount(state) {
  return refitsOwned(state);
}
