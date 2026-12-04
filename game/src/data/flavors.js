// flavors.js — one-line story callouts, one per shot and a rotating set
// for live play. The ship has a name, the fog has a history, and every shot
// tells one sentence of it (25 rules #8–#9).
export const SHOT_CALLOUTS = {
  shot1: 'The fog took the last runner at chain x7. — Don’t be the next.',
  shot2: 'Every route is a bet. The fog collects on all of them.',
  shot3: 'The fog keeps what it catches. It caught you at chain x6.',
  shot4: 'The Shoal remembers the runners who bank. Be one of them.',
};

export const LIVE_CALLOUTS = [
  'The fog took the last runner at chain x7.',
  'Old charts say the deep fog pays double. Old charts lie sometimes.',
  'Saltsprie’s lamp has burned for a hundred sols.',
  'A runner who banks at x5 lives to run again.',
  'The Long Dark does not hurry. It does not need to.',
  'Every chart you burn was a chart you found.',
  'The Patient Eye has watched one spot for nine hundred years.',
  'Fog tier 5 pays double. It also takes double.',
  'Bank early, bank often — the fog only takes the unbanked.',
  'The last runner’s log ends mid-sentence. Bank yours first.',
];

export const DOCK_LINES = [
  'Docked. The lamp is warm. The fog is not.',
  'Safe — for now. The front keeps coming.',
  'Bank it before the fog banks it for you.',
];

export const STRAND_LINES = [
  'Oil 0. The fog does not wait for a tow.',
  'You flew too far on too little. The Shoal keeps the change.',
  'The chain broke. The charts stayed in the fog.',
];

export function calloutForShot(n) {
  return SHOT_CALLOUTS['shot' + n] || LIVE_CALLOUTS[0];
}

export function liveCallout(state) {
  const i = Math.floor(state.totalElapsed / 45) % LIVE_CALLOUTS.length;
  return LIVE_CALLOUTS[i];
}

export function dockLine(state) {
  return DOCK_LINES[state.stats.banks % DOCK_LINES.length];
}

export function strandLine(state) {
  return STRAND_LINES[state.stats.strands % STRAND_LINES.length];
}
