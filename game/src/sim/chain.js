// chain.js — the chain multiplier. Each find raises the chain by 1 (cap
// x8) and the next find pays base x chain x fog. Docking banks the hold and
// resets the chain to x1. Stranding breaks it and the hold is lost.
import { CHAIN_CAP, findValue } from '../core/constants.js';
import { logFind } from '../core/events.js';
import { findKindById, kindForSiteKind } from '../data/findKinds.js';
import { grantFeat } from './featsCheck.js';

export function chainValue(state) {
  return Math.max(1, Math.min(CHAIN_CAP, state.chain));
}

export function resolveFind(state, site, rng) {
  const kinds = kindForSiteKind(site.kind);
  const kind = kinds[Math.floor(rng.next() * kinds.length)];
  const fogTier = fogTierAt(state, site.x, site.y);
  const value = findValue(kind.base, state.chain, fogTier);
  const find = {
    siteId: site.id,
    siteName: site.name,
    kindId: kind.id,
    kindName: kind.name,
    tier: kind.tier,
    base: kind.base,
    chain: state.chain,
    fogTier,
    value,
  };
  site.found = true;
  state.holdFinds.push(find);
  state.holdWorth += value;
  state.stats.findsTotal += 1;
  state.stats.sitesFound += 1;
  const sys = state.systems[site.systemId];
  if (sys) {
    sys.foundCount += 1;
    sys.visited = true;
  }
  logFind(state, site.name, value, state.chain, fogTier);
  state.chain = Math.min(CHAIN_CAP, state.chain + 1);
  state.stats.bestChain = Math.max(state.stats.bestChain, state.chain);
  grantFeat(state, 'firstFind');
  if (kind.tier === 'RELIC') grantFeat(state, 'firstRelic');
  if (kind.tier === 'WONDER') grantFeat(state, 'firstWonder');
  if (fogTier >= 3) grantFeat(state, 'fog3');
  if (fogTier >= 4) grantFeat(state, 'fog4');
  if (fogTier >= 5) grantFeat(state, 'fog5');
  if (state.chain >= 2) grantFeat(state, 'chain2');
  if (state.chain >= 4) grantFeat(state, 'chain4');
  if (state.chain >= 6) grantFeat(state, 'chain6');
  if (state.chain >= 8) grantFeat(state, 'chain8');
  if (state.holdFinds.length >= 10) grantFeat(state, 'holdFull');
  if (state.holdWorth >= 400) grantFeat(state, 'worth400');
  if (state.holdWorth >= 600) grantFeat(state, 'worth600');
  return find;
}

export function nextFindPreview(state, base, fogTier) {
  return findValue(base, state.chain, fogTier);
}

export function strandValue(state) {
  return state.holdWorth;
}

export function resetChain(state) {
  state.chain = 1;
}

export function breakChain(state) {
  const lost = state.holdWorth;
  state.holdFinds = [];
  state.holdWorth = 0;
  state.chain = 1;
  return lost;
}

export function fogTierAt(state, x, y) {
  const sys = nearestSystemTo(state, x, y);
  if (!sys) return 1;
  let tier = sys.tier;
  if (state.fogFrontTier > tier && distanceToFront(state, x, y) < 500) tier = state.fogFrontTier;
  return Math.max(1, Math.min(5, tier));
}

function nearestSystemTo(state, x, y) {
  let best = null;
  let bestD = Infinity;
  for (const s of state.systems) {
    const d = (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

function distanceToFront(state, x, y) {
  return Math.max(0, state.fogFrontAU * 400 - x * 0.2);
}

export function chainLinks(state) {
  return Math.max(0, state.chain - 1);
}
