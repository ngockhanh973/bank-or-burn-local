// diagnostic.js — WHY YOU STRANDED. Every strand writes a diagnosis with
// four parts: WHAT broke, AT WHAT LOAD, what the forecast warned and WHEN,
// and the FIX for next run. A fail the player cannot learn from is a fail
// the game wasted.
import { forecastWarnedSols } from './forecast.js';

export function buildDiagnostic(state, context) {
  const warned = forecastWarnedSols(state);
  const diag = {
    what: context.what || 'RAN DRY IN FOG TIER ' + state.fogTierAtShip,
    load: 'CHAIN x' + context.chain + ' · ' + context.lost + ' CHARTS · OIL ' + context.oil + '/100 · FOG TIER ' + context.fogTier,
    warned: 'FORECAST WARNED ' + warned + ' SOLS AHEAD',
    lastSafe: context.lastSafe || 'BANK AT ' + (context.beacon || 'THE NEAREST BEACON') + ' BEFORE TIER ' + context.fogTier,
    fix: 'FIX: BANK AT CHAIN x5 WHEN OIL <20',
    headline: 'STRANDED AT CHAIN x' + context.chain + ' — ' + context.lost + ' CHARTS LOST',
  };
  state.diagnostic = diag;
  return diag;
}

export function diagnosticLines(state) {
  const d = state.diagnostic;
  if (!d) return [];
  return [d.what, d.load, d.warned, 'LAST SAFE CHANCE: ' + d.lastSafe, d.fix];
}

export function strandContextFrom(state, reason) {
  return {
    what: reason,
    chain: state.chain,
    lost: state.holdWorth,
    oil: Math.floor(state.oil),
    fogTier: state.fogTierAtShip,
    beacon: nearestBeaconName(state),
  };
}

function nearestBeaconName(state) {
  let best = null;
  let bestD = Infinity;
  for (const b of state.beacons) {
    if (b.doomed) continue;
    const d = (b.x - state.ship.x) ** 2 + (b.y - state.ship.y) ** 2;
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  return best ? best.name : 'SALTSPIRE';
}
