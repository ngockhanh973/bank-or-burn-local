// solDial.js — the sol dial: six dots for six sols, filled as they pass,
// the current sol gold, the last sol coral. The run's arc in one glance:
// where you are in the voyage, and how much of it is gone.
import { PALETTE } from '../core/config.js';
import { solName } from '../data/names.js';

export function drawSolDial(ctx, state, x, y) {
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 15px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SOL ' + Math.min(6, state.sol) + '/6 — ' + solName(Math.min(6, state.sol)), x, y);
  for (let i = 1; i <= 6; i += 1) {
    const cx = x + 14 + (i - 1) * 30;
    const cy = y + 18;
    let color = 'rgba(242,232,213,0.25)';
    if (i < state.sol) color = PALETTE.gold;
    if (i === state.sol) color = PALETTE.gold;
    if (i === 6) color = state.sol === 6 ? PALETTE.coral : 'rgba(228,87,46,0.6)';
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    if (i === state.sol) {
      ctx.strokeStyle = PALETTE.cream;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

export function solDialLabel(state) {
  return 'SOL ' + Math.min(6, state.sol) + '/6 — ' + solName(Math.min(6, state.sol));
}
