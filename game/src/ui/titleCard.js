// titleCard.js — the title card drawn over the first seconds of a run:
// BANK OR BURN, the one rule, the win target. It is part of the play
// screen, never a separate title screen — shot 1 is gameplay, not a menu.
import { PALETTE } from '../core/config.js';
import { TITLE } from '../core/config.js';

export function drawTitleCard(ctx, state) {
  if (state.totalElapsed > 6 || state.firstMoveDone) return;
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(12,18,18,0.55)';
  ctx.fillRect(340, 180, 600, 130);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 52px Trebuchet MS, sans-serif';
  ctx.fillText(TITLE.short, 640, 232);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px Trebuchet MS, sans-serif';
  ctx.fillText('BANK 1,000 CHARTS BEFORE THE LONG DARK', 640, 266);
  ctx.font = '16px Trebuchet MS, sans-serif';
  ctx.fillStyle = PALETTE.creamDim;
  ctx.fillText('24 SYSTEMS · 96 SITES · 60 FEATS', 640, 292);
  ctx.textAlign = 'left';
}
