// numbers.js — the number-sync table: the exact numbers the title, the
// shots and the outline all quote. verify/numberSync.js reads this file
// and the data tables and fails the build if any of them disagrees.
export const NUMBERS = {
  systems: 24,
  sites: 96,
  findKinds: 18,
  feats: 60,
  refits: 12,
  beacons: 6,
  fogTiers: 5,
  sols: 6,
  winBanked: 1000,
  chainCap: 8,
  oilMax: 100,
  burnNear: 1,
  burnMid: 2,
  burnFar: 3,
  holdMax: 10,
  solSeconds: 120,
  oilPrice: 25,
  oilAmount: 40,
  refitPrices: [60, 150, 300],
  featReward: 5,
  netPerLoop: 240,
  loopsToWin: 4.2,
};

export function titleLine() {
  return 'BANK OR BURN — burn charts to fly, chain finds x8, bank 1,000 or lose it all: ' +
    NUMBERS.systems + ' systems · ' + NUMBERS.sites + ' sites · ' + NUMBERS.feats + ' feats';
}

export function numbersSummary() {
  return Object.entries(NUMBERS).map(([k, v]) => k + '=' + (Array.isArray(v) ? v.join('/') : v)).join(' · ');
}

export function checkNumbers(data) {
  const bad = [];
  if (data.systems !== NUMBERS.systems) bad.push('systems');
  if (data.sites !== NUMBERS.sites) bad.push('sites');
  if (data.findKinds !== NUMBERS.findKinds) bad.push('findKinds');
  if (data.feats !== NUMBERS.feats) bad.push('feats');
  if (data.refits !== NUMBERS.refits) bad.push('refits');
  if (data.beacons !== NUMBERS.beacons) bad.push('beacons');
  return bad;
}
