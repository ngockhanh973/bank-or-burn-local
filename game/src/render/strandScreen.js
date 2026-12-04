// strandScreen.js — the fail screen (shot 3): the fog wall has eaten half
// the frame, the ship drifts with oil 0, the chain hangs broken, and the
// headline says the loss in huge red type. Below it, WHY YOU STRANDED:
// what broke, at what load, what the forecast warned, and the fix.
import { PALETTE } from '../core/config.js';
import { drawChainBreak } from './chainRender.js';
import { longDarkLabel } from '../core/clock.js';

export function drawStrand(ctx, state) {
  ctx.fillStyle = 'rgba(60,100,100,0.32)';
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
  const whatParts = d ? d.what.split(' — ') : ['RAN DRY IN FOG TIER 4'];
  const lostBit = d ? d.load.split(' · ')[1] : '';
  const lines = d
    ? ['WHY YOU STRANDED', whatParts[0], (whatParts[1] || '') + ' · ' + lostBit + ' LOST', d.warned, 'LAST SAFE: BANK AT ' + (d.lastSafe.split('BANK AT ')[1] || 'BEACON'), d.fix]
    : ['WHY YOU STRANDED', 'RAN DRY IN FOG TIER 4', 'FIX: BANK AT CHAIN x5 WHEN OIL <20'];
  const y0 = 228;
  const h = 56 + lines.length * 40;
  const pg = ctx.createLinearGradient(0, y0 - 20, 0, y0 - 20 + h);
  pg.addColorStop(0, 'rgba(250,242,220,0.97)');
  pg.addColorStop(0.5, 'rgba(242,232,213,0.96)');
  pg.addColorStop(1, 'rgba(226,204,160,0.96)');
  ctx.fillStyle = pg;
  roundRect(ctx, 260, y0 - 20, 760, h, 14);
  ctx.fill();
  lines.forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#B23A17' : i === lines.length - 1 ? '#3E9B4F' : '#1E2A28';
    ctx.font = (i === 0 || i === lines.length - 1 ? 'bold ' : '') + (i === 0 ? 27 : 27) + 'px Trebuchet MS, sans-serif';
    ctx.fillText(line, 640, y0 + 22 + i * 40);
  });
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px Trebuchet MS, sans-serif';
  ctx.fillText('THE FOG KEEPS WHAT IT CATCHES — PRESS R TO RUN AGAIN', 640, y0 + h + 46);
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
