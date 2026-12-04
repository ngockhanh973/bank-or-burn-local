// fogRender.js — the fog banks: three layers of soft teal ellipses that
// drift across the world and thicken with the fog tier. The ship flies
// through them; the fog wall (fogWallRender.js) is the hard edge.
import { buildFogBanks, fogBankColor, fogBankAlpha } from '../entities/fogBanks.js';

let BANKS = null;

export function drawFogBanks(ctx, state) {
  if (!BANKS) BANKS = buildFogBanks(state.seed);
  for (const bank of BANKS) {
    const off = (state.time * bank.speed) % state.worldW;
    for (const p of bank.puffs) {
      let sx = p.x - state.camera.x + off * 0.15 - 270;
      const sy = p.y - state.camera.y;
      sx = ((sx % state.worldW) + state.worldW) % state.worldW;
      if (sx > 1280 + p.rx || sy < -p.ry || sy > 720 + p.ry) continue;
      const a = fogBankAlpha(bank.layer, state.fogTierAtShip);
      ctx.fillStyle = fogBankColor(bank.layer) + a + ')';
      ctx.beginPath();
      ctx.ellipse(sx % 1280, sy, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function resetFogCache() {
  BANKS = null;
}

export function fogVeilAlpha(state) {
  return 0.05 + (state.fogTierAtShip - 1) * 0.045;
}

export function drawFogVeil(ctx, state) {
  ctx.fillStyle = 'rgba(14,58,58,' + fogVeilAlpha(state) + ')';
  ctx.fillRect(0, 0, 1280, 720);
}
