// events.js — the discovery log and the toast line. The log is the game's
// memory: every find writes one line with its real name and real number, and
// the shots show the last 3 lines. Nothing in the log is ever invented.
export function addLog(state, text, value) {
  state.log.unshift({ text, value: value || 0, sol: state.sol, t: state.totalElapsed });
  if (state.log.length > 40) state.log.length = 40;
}

export function lastLogLines(state, n) {
  return state.log.slice(0, n);
}

export function logFind(state, siteName, value, chain, fogTier) {
  addLog(state, siteName + ' +' + value + ' at chain x' + chain + ' · fog T' + fogTier, value);
}

export function logBank(state, amount, beaconName) {
  addLog(state, 'BANKED ' + amount + ' at ' + beaconName + ' — SAFE', amount);
}

export function logBurn(state, amount, destName) {
  addLog(state, 'BURNED ' + amount + ' charts to jump to ' + destName, -amount);
}

export function logFeat(state, featName) {
  addLog(state, 'FEAT: ' + featName + ' +5 BANKED', 5);
}

export function logStrand(state, lost) {
  addLog(state, 'STRANDED — ' + lost + ' charts lost to the fog', -lost);
}

export function toast(state, text, kind) {
  state.messages.unshift({ text, kind: kind || 'info', t: state.time, ttl: 4 });
  if (state.messages.length > 4) state.messages.length = 4;
}

export function pruneMessages(state, dt) {
  for (const m of state.messages) m.ttl -= dt;
  state.messages = state.messages.filter((m) => m.ttl > 0);
}

export function logSummary(state) {
  return state.log.slice(0, 3).map((l) => l.text);
}
