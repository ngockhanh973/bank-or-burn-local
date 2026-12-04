// fogBanks.js — the three drifting fog banks between the ship and the
// stars. Each bank is a seeded ellipse field that drifts slowly across the
// world; the ship flies through them, and the fog wall is a separate, harder
// edge (see render/fogWallRender.js).
import { makeRng } from '../core/rng.js';
import { WORLD_W, WORLD_H } from '../core/constants.js';

export function buildFogBanks(seed) {
  const rng = makeRng(seed ^ 0xF09);
  const banks = [];
  for (let layer = 0; layer < 3; layer += 1) {
    const puffs = [];
    for (let i = 0; i < 26; i += 1) {
      puffs.push({
        x: rng.range(0, WORLD_W),
        y: rng.range(0, WORLD_H),
        rx: rng.range(120, 320),
        ry: rng.range(50, 130),
        a: rng.range(0.05, 0.16),
      });
    }
    banks.push({ layer, speed: 6 + layer * 5, puffs });
  }
  return banks;
}

export function bankDriftOffset(bank, time) {
  return (time * bank.speed) % WORLD_W;
}

export function fogBankColor(layer) {
  return ['rgba(110,200,190,', 'rgba(80,175,165,', 'rgba(60,150,145,'][layer];
}

export function fogBankAlpha(layer, tier) {
  return 0.22 + layer * 0.06 + (tier - 1) * 0.03;
}
