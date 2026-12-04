// validate.js — cheap runtime guards + the number-sync assertions the
// verify scripts reuse. A data table that drifts from constants.js fails
// loudly here instead of shipping a wrong number into a screenshot.
import {
  BEACONS_COUNT, FEATS_COUNT, FIND_KINDS_COUNT, REFITS_COUNT,
  SITES_COUNT, SYSTEMS_COUNT,
} from './constants.js';

export function assertCounts(data) {
  const problems = [];
  if (data.systems.length !== SYSTEMS_COUNT) problems.push('systems ' + data.systems.length + ' != ' + SYSTEMS_COUNT);
  if (data.sites.length !== SITES_COUNT) problems.push('sites ' + data.sites.length + ' != ' + SITES_COUNT);
  if (data.findKinds.length !== FIND_KINDS_COUNT) problems.push('findKinds ' + data.findKinds.length + ' != ' + FIND_KINDS_COUNT);
  if (data.feats.length !== FEATS_COUNT) problems.push('feats ' + data.feats.length + ' != ' + FEATS_COUNT);
  if (data.refits.length !== REFITS_COUNT) problems.push('refits ' + data.refits.length + ' != ' + REFITS_COUNT);
  if (data.beacons.length !== BEACONS_COUNT) problems.push('beacons ' + data.beacons.length + ' != ' + BEACONS_COUNT);
  return problems;
}

export function validateState(state) {
  const problems = [];
  if (state.oil < 0 || state.oil > state.oilMax + 0.01) problems.push('oil out of range: ' + state.oil);
  if (state.chain < 1 || state.chain > 8) problems.push('chain out of range: ' + state.chain);
  if (state.holdFinds.length > state.holdMaxFinds) problems.push('hold over cap');
  if (state.banked < 0) problems.push('banked negative');
  if (state.sol < 1 || state.sol > 7) problems.push('sol out of range: ' + state.sol);
  const worth = state.holdFinds.reduce((a, f) => a + f.value, 0);
  if (worth !== state.holdWorth) problems.push('holdWorth ' + state.holdWorth + ' != sum ' + worth);
  return problems;
}

export function assertNoNaN(state) {
  const bad = [];
  const check = (label, v) => {
    if (typeof v === 'number' && Number.isNaN(v)) bad.push(label);
  };
  check('ship.x', state.ship.x);
  check('ship.y', state.ship.y);
  check('ship.vx', state.ship.vx);
  check('ship.vy', state.ship.vy);
  check('oil', state.oil);
  check('holdWorth', state.holdWorth);
  check('banked', state.banked);
  return bad;
}
