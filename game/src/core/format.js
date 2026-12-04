// format.js — every number the player reads goes through here, so HUD,
// banners, logs and debrief always spell the same value the same way.
export function fmtInt(n) {
  return Math.round(n).toLocaleString('en-US');
}

export function fmtCharts(n) {
  return fmtInt(n) + ' CHARTS';
}

export function fmtClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}

export function fmtSolClock(state) {
  const left = state.solTotalSeconds - state.solElapsed;
  return 'SOL ' + state.sol + '/' + state.solTotal + ' · ' + fmtClock(left);
}

export function fmtChain(chain) {
  return 'x' + Math.max(1, chain);
}

export function fmtFogTier(tier) {
  return 'T' + tier;
}

export function fmtSigned(n) {
  return (n >= 0 ? '+' : '−') + fmtInt(Math.abs(n));
}

export function fmtBurn(n) {
  return 'BURN ' + n + (n === 1 ? ' CHART' : ' CHARTS');
}

export function fmtOil(oil, max) {
  return 'OIL ' + Math.floor(oil) + '/' + max;
}

export function fmtHold(holdFinds, worth) {
  return 'HOLD ' + holdFinds.length + '/10 · WORTH ' + fmtInt(worth);
}

export function fmtBanked(banked, target) {
  return 'BANKED ' + fmtInt(banked) + '/' + fmtInt(target);
}

export function fmtPercent(part, whole) {
  if (whole <= 0) return '0%';
  return Math.round((part / whole) * 100) + '%';
}

export function plural(n, one, many) {
  return n === 1 ? one : many;
}

export function titleCase(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
