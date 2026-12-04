// config.js — palette, typography and layout constants for the whole game.
// One poster palette (25 rules #5): lantern gold hot, deep teal fog cold,
// cream panels, coral threat. No black void anywhere: the sky is always a
// painted nebula gradient, never a flat #000 fill.
export const PALETTE = {
  gold: '#F5B942',
  goldDeep: '#C98A1B',
  goldPale: '#FAD98A',
  teal: '#0E3A3A',
  tealMid: '#155E5A',
  tealLight: '#2E8B85',
  cream: '#F2E8D5',
  creamDim: '#D8C9A8',
  coral: '#E4572E',
  coralDeep: '#B23A17',
  ink: '#1E2A28',
  inkSoft: '#33403C',
  green: '#7ED957',
  greenDeep: '#3E9B4F',
  violet: '#6C5CE7',
  nebulaA: '#1B2A6B',
  nebulaB: '#0E3A3A',
  nebulaC: '#3A2A5E',
  nebulaWarm: '#8A5A2B',
};

export const FONTS = {
  display: '"Trebuchet MS", "Segoe UI", Verdana, sans-serif',
  body: '"Trebuchet MS", "Segoe UI", Verdana, sans-serif',
  mono: '"Consolas", "Lucida Console", monospace',
};

export const LAYOUT = {
  topBarH: 92,
  bottomBarH: 118,
  panelRadius: 14,
  panelPad: 16,
  headlineMinPx300: 13,
};

export const SHIP = {
  name: 'LV "PALE LANTERN"',
  callsign: 'PALE LANTERN',
  className: 'Lantern-class chart-runner',
};

export const TITLE = {
  short: 'BANK OR BURN',
  full: 'BANK OR BURN — burn charts to fly, chain finds x8, bank 1,000 or lose it all: 24 systems · 96 sites · 60 feats',
  oneRule: 'BURN CHARTS TO FLY · CHAIN FINDS TO MULTIPLY · BANK OR LOSE IT ALL',
};

export function hexA(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
}

export function shade(hex, f) {
  const r = Math.round(parseInt(hex.slice(1, 3), 16) * f);
  const g = Math.round(parseInt(hex.slice(3, 5), 16) * f);
  const b = Math.round(parseInt(hex.slice(5, 7), 16) * f);
  const c = (v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0');
  return '#' + c(r) + c(g) + c(b);
}
