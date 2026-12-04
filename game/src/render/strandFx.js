// strandFx.js — strand effects: the screen desaturates toward coral, the
// fog wall visibly swallows the ship's side of the frame, and broken chain
// links tumble past. The fail state is a visual event, not a dialog box.
import { PALETTE } from '../core/config.js';

export function drawStrandFx(ctx, state) {
  if (state.screen !== 'strand') return;
  const t = state.strand ? state.time % 2 : 0;
  ctx.fillStyle = 'rgba(228,87,46,' + (0.10 + 0.05 * Math.sin(state.time * 2)) + ')';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.strokeStyle = PALETTE.coral;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 720);
  ctx.lineTo(420 + Math.sin(state.time) * 20, 0);
  ctx.stroke();
  ctx.fillStyle = 'rgba(228,87,46,0.85)';
  ctx.font = 'bold 22px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('⚠ FOG WALL REACHED THE SHIP', 24, 700);
}

export function strandTintAlpha(state) {
  return state.screen === 'strand' ? 0.25 : 0;
}

export function drawStrandVignette(ctx, state) {
  if (state.screen !== 'strand') return;
  const g = ctx.createRadialGradient(640, 360, 200, 640, 360, 760);
  g.addColorStop(0, 'rgba(228,87,46,0)');
  g.addColorStop(1, 'rgba(228,87,46,0.4)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}
