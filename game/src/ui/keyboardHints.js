// keyboardHints.js — the key hints drawn next to the ship in the first
// seconds: W above the nose, SPACE below. They fade once the first find
// lands. Hints that point at the thing they control beat a legend panel.
import { PALETTE } from '../core/config.js';

export function drawKeyHints(ctx, state) {
  if (state.firstMoveDone || state.totalElapsed > 20) return;
  if (state.totalElapsed <= 6 && !state.firstMoveDone) return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const blink = 0.6 + 0.4 * Math.sin(state.time * 4);
  ctx.globalAlpha = blink;
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 18px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('[W] THRUST', sx, sy - 130);
  ctx.fillText('[SPACE] SCAN', sx, sy + 112);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
}
