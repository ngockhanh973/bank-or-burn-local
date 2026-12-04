// names.js — rank names, grade letters and the Chartmaster ladder. The
// debrief grade is computed from real run numbers, never typed in.
export const RANKS = [
  { min: 1000, grade: 'S', title: 'CHARTMASTER', line: 'The Shoal is yours.' },
  { min: 750, grade: 'A', title: 'MASTER RUNNER', line: 'One more loop would have done it.' },
  { min: 500, grade: 'B', title: 'SEASONED RUNNER', line: 'Solid charts. The fog respects you.' },
  { min: 250, grade: 'C', title: 'GREEN RUNNER', line: 'You flew. You learned. Bank earlier next time.' },
  { min: 1, grade: 'D', title: 'LOST RUNNER', line: 'The fog kept most of it. Run again.' },
  { min: 0, grade: 'F', title: 'FOG CLAIM', line: 'Nothing banked. The Shoal forgets quickly.' },
];

export function rankFor(banked) {
  for (const r of RANKS) {
    if (banked >= r.min) return r;
  }
  return RANKS[RANKS.length - 1];
}

export function gradeFor(banked) {
  return rankFor(banked).grade;
}

export function titleFor(banked) {
  return rankFor(banked).title;
}

export const SOL_NAMES = [
  'FIRST LIGHT',
  'THE LONG CLIMB',
  'FOG TIER 3',
  'CHAIN x8',
  'THE OUTER LIGHT DIES',
  'THE LONG DARK',
];

export function solName(sol) {
  return SOL_NAMES[Math.max(0, Math.min(SOL_NAMES.length - 1, sol - 1))];
}

export const SHIP_TITLES = [
  'CHART-RUNNER',
  'FOG-RUNNER',
  'LANTERN-BEARER',
  'CHARTMASTER',
];

export function shipTitleFor(banked) {
  if (banked >= 1000) return SHIP_TITLES[3];
  if (banked >= 500) return SHIP_TITLES[2];
  if (banked >= 250) return SHIP_TITLES[1];
  return SHIP_TITLES[0];
}
