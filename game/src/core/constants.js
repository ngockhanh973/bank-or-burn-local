// constants.js — the single source of truth for every number in BANK OR BURN.
// Every HUD number, every title number and every balance figure comes from here,
// so the numbers in the screenshots, the title and the code can never drift apart.
// verify/numberSync.js asserts the data tables match these counts exactly.
export const VIEW_W = 1280;
export const VIEW_H = 720;

export const SYSTEMS_COUNT = 24;
export const SITES_COUNT = 96;
export const FIND_KINDS_COUNT = 18;
export const FEATS_COUNT = 60;
export const REFITS_COUNT = 12;
export const BEACONS_COUNT = 6;
export const FOG_TIERS = 5;
export const SOLS_PER_RUN = 6;
export const SOL_SECONDS = 120;

export const WIN_BANKED = 1000;
export const CHAIN_CAP = 8;
export const HOLD_MAX_FINDS = 10;
export const OIL_MAX = 100;
export const THRUST_OIL_PER_SEC = 1;
export const BRAKE_OIL_PER_SEC = 0.4;

export const BURN_NEAR = 1;
export const BURN_MID = 2;
export const BURN_FAR = 3;
export const BURN_COSTS = [BURN_NEAR, BURN_MID, BURN_FAR];

export const FOG_MULT = [1.0, 1.25, 1.5, 1.75, 2.0];
export const FOG_NAMES = ['DRIFT', 'HAZE', 'MURK', 'GLOOM', 'ABYSS'];

export const OIL_PRICE_BANKED = 25;
export const OIL_BUY_AMOUNT = 40;
export const REFIT_PRICES = [60, 150, 300];
export const FEAT_REWARD_BANKED = 5;

export const FIND_BASE = { GLINT: 10, CACHE: 20, RELIC: 50, WONDER: 100 };
export const WORLD_W = 6000;
export const WORLD_H = 4000;
export const SHIP_RADIUS = 26;
export const DOCK_RADIUS = 130;
export const SCAN_RADIUS_BASE = 420;

export const FOG_FRONT_START_AU = 6.4;
export const FOG_FRONT_AU_PER_SOL = 1.1;
export const STRAND_OIL_WARNING = 20;
export const BANK_ADVICE_CHAIN = 5;

export function fogMultiplier(tier) {
  return FOG_MULT[Math.max(0, Math.min(FOG_TIERS - 1, tier - 1))];
}

export function chainMultiplier(chain) {
  return Math.max(1, Math.min(CHAIN_CAP, chain));
}

export function findValue(base, chain, fogTier) {
  return Math.round(base * chainMultiplier(chain) * fogMultiplier(fogTier));
}

export function burnCostForDistance(kind) {
  if (kind === 'near') return BURN_NEAR;
  if (kind === 'mid') return BURN_MID;
  return BURN_FAR;
}

export function solRemainingSeconds(state) {
  const left = SOLS_PER_RUN * SOL_SECONDS - state.totalElapsed;
  return Math.max(0, left);
}

export function longDarkLabel(state) {
  const s = solRemainingSeconds(state);
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return 'LONG DARK IN ' + String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}
