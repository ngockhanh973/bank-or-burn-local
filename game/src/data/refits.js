// refits.js — the 12 refits: 4 lines x 3 tiers. Prices 60 / 150 / 300
// banked charts. A tier-3 refit costs 1.25 loops of progress, so buying one
// is a real decision, never a freebie.
import { REFIT_PRICES, REFITS_COUNT } from '../core/constants.js';

export const REFIT_LINES = [
  {
    line: 'ENGINE',
    icon: 'THRUST',
    desc: 'Thrust efficiency — more speed per drop of oil.',
    tiers: [
      { tier: 1, price: REFIT_PRICES[0], effect: '+15% thrust', value: 0.15 },
      { tier: 2, price: REFIT_PRICES[1], effect: '+30% thrust', value: 0.30 },
      { tier: 3, price: REFIT_PRICES[2], effect: '+50% thrust', value: 0.50 },
    ],
  },
  {
    line: 'TANK',
    icon: 'OIL',
    desc: 'Bigger oil tank — fly further between beacons.',
    tiers: [
      { tier: 1, price: REFIT_PRICES[0], effect: '+20 oil', value: 20 },
      { tier: 2, price: REFIT_PRICES[1], effect: '+40 oil', value: 40 },
      { tier: 3, price: REFIT_PRICES[2], effect: '+60 oil', value: 60 },
    ],
  },
  {
    line: 'SCANNER',
    icon: 'SCAN',
    desc: 'Wider lantern ping — see glints from further away.',
    tiers: [
      { tier: 1, price: REFIT_PRICES[0], effect: '+25% scan radius', value: 0.25 },
      { tier: 2, price: REFIT_PRICES[1], effect: '+50% scan radius', value: 0.50 },
      { tier: 3, price: REFIT_PRICES[2], effect: '+100% scan radius', value: 1.0 },
    ],
  },
  {
    line: 'HULL',
    icon: 'HULL',
    desc: 'Fog-slick hull — the fog drifts you less.',
    tiers: [
      { tier: 1, price: REFIT_PRICES[0], effect: '−20% fog drift', value: 0.20 },
      { tier: 2, price: REFIT_PRICES[1], effect: '−40% fog drift', value: 0.40 },
      { tier: 3, price: REFIT_PRICES[2], effect: '−60% fog drift', value: 0.60 },
    ],
  },
];

export const REFITS = [];
for (const line of REFIT_LINES) {
  for (const t of line.tiers) {
    REFITS.push({
      id: line.line + '_T' + t.tier,
      line: line.line,
      icon: line.icon,
      tier: t.tier,
      price: t.price,
      effect: t.effect,
      value: t.value,
      desc: line.desc,
    });
  }
}

export function refitById(id) {
  return REFITS.find((r) => r.id === id) || null;
}

export function nextRefitForLine(state, line) {
  const owned = state.refits[line.toLowerCase()];
  if (owned >= 3) return null;
  return REFITS.find((r) => r.line === line && r.tier === owned + 1) || null;
}

export function refitsOwned(state) {
  return state.refits.engine + state.refits.tank + state.refits.scanner + state.refits.hull;
}

export function refitLines() {
  return REFIT_LINES;
}

if (REFITS.length !== REFITS_COUNT) throw new Error('refits count drift');
