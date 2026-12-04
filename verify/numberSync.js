// numberSync.js — every number in the title, the shots and the code must
// agree. Reads the data tables and the constants and fails loudly on any
// drift, so a screenshot can never show a number the code does not have.
import { makeRng } from '../game/src/core/rng.js';
import { buildSystems } from '../game/src/data/systems.js';
import { buildSites } from '../game/src/data/sites.js';
import { FIND_KINDS } from '../game/src/data/findKinds.js';
import { buildBeacons } from '../game/src/data/beacons.js';
import { REFITS } from '../game/src/data/refits.js';
import { FEATS } from '../game/src/data/feats.js';
import { NUMBERS, titleLine } from '../game/src/core/numbers.js';
import {
  SYSTEMS_COUNT, SITES_COUNT, FIND_KINDS_COUNT, FEATS_COUNT,
  REFITS_COUNT, BEACONS_COUNT, WIN_BANKED, CHAIN_CAP, OIL_MAX,
} from '../game/src/core/constants.js';

const rng = makeRng(41012);
const systems = buildSystems(rng);
const sites = buildSites(rng, systems);
const beacons = buildBeacons(rng, systems);

const checks = [
  ['systems', systems.length, SYSTEMS_COUNT, NUMBERS.systems],
  ['sites', sites.length, SITES_COUNT, NUMBERS.sites],
  ['findKinds', FIND_KINDS.length, FIND_KINDS_COUNT, NUMBERS.findKinds],
  ['feats', FEATS.length, FEATS_COUNT, NUMBERS.feats],
  ['refits', REFITS.length, REFITS_COUNT, NUMBERS.refits],
  ['beacons', beacons.length, BEACONS_COUNT, NUMBERS.beacons],
  ['winBanked', WIN_BANKED, 1000, NUMBERS.winBanked],
  ['chainCap', CHAIN_CAP, 8, NUMBERS.chainCap],
  ['oilMax', OIL_MAX, 100, NUMBERS.oilMax],
];

let fail = 0;
for (const [name, got, want, numWant] of checks) {
  const ok = got === want && got === numWant;
  if (!ok) fail += 1;
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + ' = ' + got + ' (want ' + want + ')');
}
console.log('TITLE: ' + titleLine());
const sitesPerSystem = systems.map((s) => sites.filter((x) => x.systemId === s.id).length);
const badSystems = sitesPerSystem.filter((n) => n !== 4).length;
console.log((badSystems === 0 ? 'PASS' : 'FAIL') + ' sites per system = 4 each (' + badSystems + ' systems off)');
if (badSystems) fail += 1;
const kinds = new Set(sites.map((s) => s.kind));
console.log('site kinds present: ' + [...kinds].join(', '));
if (fail > 0) {
  console.log('NUMBER SYNC: ' + fail + ' FAILURES');
  process.exit(1);
}
console.log('NUMBER SYNC: ALL PASS');
