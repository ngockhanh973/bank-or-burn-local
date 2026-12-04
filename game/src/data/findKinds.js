// findKinds.js — the 18 find kinds in 4 value tiers. A find's worth is
// base x chain x fog, so the same kind pays very differently at chain x8 in
// fog tier 5 — that spread is the whole gamble.
import { FIND_BASE, FIND_KINDS_COUNT } from '../core/constants.js';

export const FIND_KINDS = [
  { id: 'GLINT_DUST', tier: 'GLINT', base: FIND_BASE.GLINT, name: 'Dust Glint', blurb: 'A flicker of chart-light in the dust.' },
  { id: 'GLINT_SHARD', tier: 'GLINT', base: FIND_BASE.GLINT, name: 'Shard Glint', blurb: 'Glass from a wreck, still catching light.' },
  { id: 'GLINT_BUOY', tier: 'GLINT', base: FIND_BASE.GLINT, name: 'Buoy Glint', blurb: 'A dead beacon’s last blink.' },
  { id: 'GLINT_TIDE', tier: 'GLINT', base: FIND_BASE.GLINT, name: 'Tide Glint', blurb: 'Salt water holding a star’s reflection.' },
  { id: 'GLINT_EMBER', tier: 'GLINT', base: FIND_BASE.GLINT, name: 'Ember Glint', blurb: 'One coal that never went out.' },
  { id: 'CACHE_SUPPLY', tier: 'CACHE', base: FIND_BASE.CACHE, name: 'Supply Cache', blurb: 'Sealed crates from a runner who never came back.' },
  { id: 'CACHE_CHART', tier: 'CACHE', base: FIND_BASE.CACHE, name: 'Chart Cache', blurb: 'A half-finished atlas, worth finishing.' },
  { id: 'CACHE_RELIC', tier: 'CACHE', base: FIND_BASE.CACHE, name: 'Relic Cache', blurb: 'Old instruments, wrapped in oilcloth.' },
  { id: 'CACHE_FUEL', tier: 'CACHE', base: FIND_BASE.CACHE, name: 'Fuel Cache', blurb: 'Lantern oil, still good after all these years.' },
  { id: 'CACHE_SIGNAL', tier: 'CACHE', base: FIND_BASE.CACHE, name: 'Signal Cache', blurb: 'A recorder full of other runners’ warnings.' },
  { id: 'RELIC_HELM', tier: 'RELIC', base: FIND_BASE.RELIC, name: 'Star Helm', blurb: 'A helm that steered by starlight alone.' },
  { id: 'RELIC_BELL', tier: 'RELIC', base: FIND_BASE.RELIC, name: 'Fog Bell', blurb: 'Rings once when the fog front moves.' },
  { id: 'RELIC_ATLAS', tier: 'RELIC', base: FIND_BASE.RELIC, name: 'First Atlas', blurb: 'The first charts ever drawn of the Shoal.' },
  { id: 'RELIC_LANTERN', tier: 'RELIC', base: FIND_BASE.RELIC, name: 'Great Lantern', blurb: 'A lantern that burned for a hundred sols.' },
  { id: 'RELIC_COMPASS', tier: 'RELIC', base: FIND_BASE.RELIC, name: 'Shoal Compass', blurb: 'Points at the richest fog, never at home.' },
  { id: 'WONDER_EYE', tier: 'WONDER', base: FIND_BASE.WONDER, name: 'The Patient Eye', blurb: 'A storm that has watched one spot for nine hundred years.' },
  { id: 'WONDER_STAR', tier: 'WONDER', base: FIND_BASE.WONDER, name: 'Hollow Star', blurb: 'A dead star, still warm to the charts.' },
  { id: 'WONDER_CHOIR', tier: 'WONDER', base: FIND_BASE.WONDER, name: 'Ashen Choir', blurb: 'Wind singing in four-part harmony.' },
];

export function findKindById(id) {
  return FIND_KINDS.find((k) => k.id === id) || FIND_KINDS[0];
}

export function kindForSiteKind(siteKind) {
  const pool = FIND_KINDS.filter((k) => k.tier === siteKind);
  return pool;
}

export function kindBase(kindId) {
  return findKindById(kindId).base;
}

export function kindTier(kindId) {
  return findKindById(kindId).tier;
}

export function allFindKinds() {
  return FIND_KINDS.slice();
}

export function countFindKinds() {
  return FIND_KINDS.length;
}

if (FIND_KINDS.length !== FIND_KINDS_COUNT) throw new Error('find kinds drift');
