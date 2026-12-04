// winFx.js — win effects: gold confetti falling over the debrief, the
// lantern star flaring, and the CHARTMASTER headline glowing. Winning
// should feel like sunrise after six sols of fog.
import { PALETTE } from '../core/config.js';

export function drawWinFx(ctx, state) {
  if (!state.won) return;
  for (let i = 0; i < 40; i += 1) {
    const x = (i * 137 + state.time * 30) % 1280;
    const y = (i * 89 + state.time * 90) % 360;
    ctx.globalAlpha = 0.45 + 0.45 * Math.sin(state.time * 3 + i);
    ctx.fillStyle = i % 3 === 0 ? PALETTE.gold : i % 3 === 1 ? PALETTE.cream : '#7ED957';
    ctx.beginPath();
    ctx.arc(x, y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const g = ctx.createRadialGradient(640, 90, 10, 640, 90, 320);
  g.addColorStop(0, 'rgba(245,185,66,0.4)');
  g.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = g;
  ctx.fillRect(320, 0, 640, 300);
}

export function winGlowAlpha(state) {
  return state.won ? 0.5 + 0.3 * Math.sin(state.time * 2) : 0;
}
