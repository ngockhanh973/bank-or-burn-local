// forecast.js — the forecast panel: where the fog front will be, which
// beacon falls next, and what it costs to route around it. A forecast is a
// list of moves with numbers, not a weather report.
import { nextDoomedBeacon, solsUntilDoom } from './storm.js';
import { jumpCost } from './burn.js';

export function buildForecast(state) {
  const next = nextDoomedBeacon(state);
  const lines = [];
  if (next) {
    const n = solsUntilDoom(next, state.sol);
    lines.push({
      kind: 'doom',
      text: 'FOG FRONT: TIER ' + Math.min(5, state.sol + 1) + ' REACHES ' + next.name + ' IN ' + n + (n === 1 ? ' SOL' : ' SOLS'),
      cost: 0,
    });
    lines.push({
      kind: 'advice',
      text: 'BANK BEFORE IT, OR ROUTE AROUND (+2 CHARTS BURN)',
      cost: 2,
    });
  } else {
    lines.push({ kind: 'doom', text: 'FOG FRONT: ONLY HOME REMAINS — BANK EVERYTHING', cost: 0 });
  }
  lines.push({
    kind: 'front',
    text: 'FOG FRONT ' + state.fogFrontAU.toFixed(1) + ' AU — CLOSING 1 TIER / SOL',
    cost: 0,
  });
  const home = state.beacons[0];
  const homeCost = jumpCost(state.ship.x, state.ship.y, home.x, home.y);
  lines.push({
    kind: 'home',
    text: 'HOME (SALTSPIRE): ' + homeCost + ' BURN · ' + Math.round(Math.sqrt((home.x - state.ship.x) ** 2 + (home.y - state.ship.y) ** 2) / 260) + 's THRUST',
    cost: homeCost,
  });
  state.forecast = { lines, sol: state.sol, frontAU: state.fogFrontAU };
  return state.forecast;
}

export function forecastLines(state) {
  if (!state.forecast || state.forecast.sol !== state.sol) buildForecast(state);
  return state.forecast.lines;
}

export function forecastWarnedSols(state) {
  return 2;
}
