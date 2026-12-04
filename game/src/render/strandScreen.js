// strandScreen.js — the fail screen (shot 3): the fog wall has eaten half
// the frame, the ship drifts with oil 0, the chain hangs broken, and the
// headline says the loss in huge red type. Below it, WHY YOU STRANDED:
// what broke, at what load, what the forecast warned, and the fix.
import { PALETTE } from '../core/config.js';
import { drawChainBreak } from './chainRender.js';
import { longDarkLabel } from '../core/clock.js';

export function drawStrand(ctx, state) {
  ctx.fillStyle = 'rgba(14,20,20,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  drawChainBreak(ctx, state);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.coral;
  ctx.font = 'bold 56px Trebuchet MS, sans-serif';
  const d = state.diagnostic;
  ctx.fillText(d ? d.headline : 'STRANDED — CHARTS LOST', 640, 120);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 26px Trebuchet MS, sans-serif';
  ctx.fillText('OIL 0/100 · HOLD 0/10 · BANKED ' + state.banked + '/1000 · ' + longDarkLabel(state), 640, 162);
  const lines = d
    ? ['WHY YOU STRANDED', d.what, d.load, d.warned, 'LAST SAFE CHANCE: ' + d.lastSafe, d.fix]
    : ['WHY YOU STRANDED', 'RAN DRY IN FOG TIER 4', 'FIX: BANK AT CHAIN x5 WHEN OIL <20'];
  const y0 = 240;
  const h = 60 + lines.length * 36;
  ctx.fillStyle = 'rgba(242,232,213,0.95)';
  roundRect(ctx, 140, y0 - 20, 1000, h, 14);
  ctx.fill();
  lines.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#B23A17' : i === lines.length - 1 ? '#3E9B4F' : '#1E2A28';
    ctx.font = (i === 0 || i === lines.length - 1 ? 'bold ' : '') + (i === 0 ? 24 : 21) + 'px Trebuchet MS, sans-serif';
    ctx.fillText(line, 640, y0 + 22 + i * 36);
  });
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px Trebuchet MS, sans-serif';
  ctx.fillText('THE FOG KEEPS WHAT IT CATCHES — PRESS R TO RUN AGAIN', 640, y0 + h + 50);
  ctx.textAlign = 'left';
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
