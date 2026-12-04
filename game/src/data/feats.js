// feats.js — the 60 feats. Each feat pays +25 banked charts the first time
// it completes. Feats are the checklist the debrief ticks off, and the HUD
// counter (16/60) is real: it counts feats whose flag is set in the run.
export const FEATS = [
  { id: 'F01', name: 'FIRST LIGHT', desc: 'Make your first find.', check: 'firstFind' },
  { id: 'F02', name: 'FIRST BANK', desc: 'Bank charts at a beacon.', check: 'firstBank' },
  { id: 'F03', name: 'FIRST BURN', desc: 'Burn a chart to jump.', check: 'firstBurn' },
  { id: 'F04', name: 'FIRST SCAN', desc: 'Ping the lantern scanner.', check: 'firstScan' },
  { id: 'F05', name: 'FIRST DOCK', desc: 'Dock at any beacon.', check: 'firstDock' },
  { id: 'F06', name: 'CHAIN x2', desc: 'Reach chain x2.', check: 'chain2' },
  { id: 'F07', name: 'CHAIN x3', desc: 'Reach chain x3.', check: 'chain3' },
  { id: 'F08', name: 'CHAIN x4', desc: 'Reach chain x4.', check: 'chain4' },
  { id: 'F09', name: 'CHAIN x5', desc: 'Reach chain x5.', check: 'chain5' },
  { id: 'F10', name: 'CHAIN x6', desc: 'Reach chain x6.', check: 'chain6' },
  { id: 'F11', name: 'CHAIN x7', desc: 'Reach chain x7.', check: 'chain7' },
  { id: 'F12', name: 'FIRST CHAIN x8', desc: 'Reach the chain cap, x8.', check: 'chain8' },
  { id: 'F13', name: 'BANK 100', desc: 'Bank 100 charts in one run.', check: 'bank100' },
  { id: 'F14', name: 'BANK 250', desc: 'Bank 250 charts in one run.', check: 'bank250' },
  { id: 'F15', name: 'BANK 500 IN ONE DOCK', desc: 'Bank 500+ charts in a single dock.', check: 'bank500dock' },
  { id: 'F16', name: 'BANK 500', desc: 'Bank 500 charts in one run.', check: 'bank500' },
  { id: 'F17', name: 'BANK 750', desc: 'Bank 750 charts in one run.', check: 'bank750' },
  { id: 'F18', name: 'CHARTMASTER', desc: 'Bank 1,000 charts and win the run.', check: 'chartmaster' },
  { id: 'F19', name: 'TEN SITES', desc: 'Find 10 sites in one run.', check: 'sites10' },
  { id: 'F20', name: 'TWENTY SITES', desc: 'Find 20 sites in one run.', check: 'sites20' },
  { id: 'F21', name: 'FORTY SITES', desc: 'Find 40 sites in one run.', check: 'sites40' },
  { id: 'F22', name: 'SIXTY SITES', desc: 'Find 60 sites in one run.', check: 'sites60' },
  { id: 'F23', name: 'FIRST RELIC', desc: 'Find a Relic (50 base).', check: 'firstRelic' },
  { id: 'F24', name: 'FIRST WONDER', desc: 'Find a Wonder (100 base).', check: 'firstWonder' },
  { id: 'F25', name: 'FOG TIER 3', desc: 'Make a find in fog tier 3.', check: 'fog3' },
  { id: 'F26', name: 'FOG TIER 4', desc: 'Make a find in fog tier 4.', check: 'fog4' },
  { id: 'F27', name: 'SURVIVE FOG TIER 5', desc: 'Make a find in fog tier 5.', check: 'fog5' },
  { id: 'F28', name: 'FAR BURN', desc: 'Jump a far lane (burn 3).', check: 'farBurn' },
  { id: 'F29', name: 'TEN JUMPS', desc: 'Jump 10 times in one run.', check: 'jumps10' },
  { id: 'F30', name: 'BURN 25', desc: 'Burn 25 charts in one run.', check: 'burn25' },
  { id: 'F31', name: 'BURN 50', desc: 'Burn 50 charts in one run.', check: 'burn50' },
  { id: 'F32', name: 'FIRST REFIT', desc: 'Buy your first refit.', check: 'firstRefit' },
  { id: 'F33', name: 'FULL LINE', desc: 'Max out one refit line (tier 3).', check: 'fullLine' },
  { id: 'F34', name: 'SIX REFITS', desc: 'Own 6 refit tiers in one run.', check: 'refits6' },
  { id: 'F35', name: 'ALL TWELVE', desc: 'Own all 12 refit tiers.', check: 'refits12' },
  { id: 'F36', name: 'OIL BARON', desc: 'Buy 120 oil in one run.', check: 'oil120' },
  { id: 'F37', name: 'DRY TANK', desc: 'Hit oil 0 and survive to a beacon.', check: 'dryTank' },
  { id: 'F38', name: 'FIVE BEACONS', desc: 'Dock at 5 different beacons.', check: 'beacons5' },
  { id: 'F39', name: 'ALL SIX BEACONS', desc: 'Dock at all 6 beacons.', check: 'beacons6' },
  { id: 'F40', name: 'HOME AGAIN', desc: 'Return to Saltsprie after Sol 3.', check: 'homeAgain' },
  { id: 'F41', name: 'SOL 2 BANK', desc: 'Bank before Sol 2 ends.', check: 'sol2bank' },
  { id: 'F42', name: 'SOL 4 CHAIN', desc: 'Reach chain x8 before Sol 5.', check: 'sol4chain' },
  { id: 'F43', name: 'LAST SOL GAMBLE', desc: 'Find in fog tier 5 on Sol 6.', check: 'lastSol' },
  { id: 'F44', name: 'NO STRAND', desc: 'Finish a run with zero strands.', check: 'noStrand' },
  { id: 'F45', name: 'COMEBACK', desc: 'Strand once, then still bank 500+.', check: 'comeback' },
  { id: 'F46', name: 'HOLD FULL', desc: 'Fill the hold: 10 finds unbanked.', check: 'holdFull' },
  { id: 'F47', name: 'WORTH 400', desc: 'Hold 400+ charts unbanked at once.', check: 'worth400' },
  { id: 'F48', name: 'WORTH 600', desc: 'Hold 600+ charts unbanked at once.', check: 'worth600' },
  { id: 'F49', name: 'THREE SYSTEMS', desc: 'Visit 3 systems in one sol.', check: 'systems3sol' },
  { id: 'F50', name: 'EIGHT SYSTEMS', desc: 'Visit 8 systems in one run.', check: 'systems8' },
  { id: 'F51', name: 'TWENTY SYSTEMS', desc: 'Visit 20 systems in one run.', check: 'systems20' },
  { id: 'F52', name: 'SCANNER PRO', desc: 'Ping the scanner 20 times.', check: 'scans20' },
  { id: 'F53', name: 'LONG HAUL', desc: 'Fly 50,000 units in one run.', check: 'haul50k' },
  { id: 'F54', name: 'SPEED RUNNER', desc: 'Bank 500 before Sol 3 ends.', check: 'speed500' },
  { id: 'F55', name: 'FRUGAL', desc: 'Bank 500 while burning under 10 charts.', check: 'frugal' },
  { id: 'F56', name: 'DOUBLE FIND', desc: 'Two finds within 10 seconds.', check: 'doubleFind' },
  { id: 'F57', name: 'TRIPLE FIND', desc: 'Three finds within 20 seconds.', check: 'tripleFind' },
  { id: 'F58', name: 'PERFECT LOOP', desc: 'Bank 240+ in a single loop, no strand.', check: 'perfectLoop' },
  { id: 'F59', name: 'FOG DANCER', desc: 'Chain x5 entirely inside fog tier 4+.', check: 'fogDancer' },
  { id: 'F60', name: 'LEGEND OF THE SHOAL', desc: 'Win the run with chain x8 as your best.', check: 'legend' },
];

export function featById(id) {
  return FEATS.find((f) => f.id === id) || null;
}

export function featByCheck(check) {
  return FEATS.find((f) => f.check === check) || null;
}

export function featsDoneList(state) {
  return FEATS.filter((f) => state.feats[f.id]);
}

export function featsRemaining(state) {
  return FEATS.filter((f) => !state.feats[f.id]);
}

if (FEATS.length !== 60) throw new Error('feats count drift: ' + FEATS.length);
