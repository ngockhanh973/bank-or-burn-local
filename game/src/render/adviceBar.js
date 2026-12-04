// adviceBar.js — the live advice bar at the bottom of the play view: one
// line, always current, always with numbers. It is the game's voice telling
// the player the best move right now — bank the hold, or push for one more.
import { PALETTE } from '../core/config.js';
import { adviceText } from '../sim/advice.js';

export function drawAdviceBar(ctx, state) {
  const isFirstMove = !state.firstMoveDone;
  const text = isFirstMove ? 'PRESS W TO THRUST → FLY INTO THE GREEN GLINT' : adviceText(state);
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  const w = ctx.measureText(text).width + 32;
  const x = (1280 - w) / 2;
  const y = 556;
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  roundRect(ctx, x, y, w, 36, 9);
  ctx.fill();
  ctx.fillStyle = isFirstMove ? PALETTE.green : PALETTE.goldPale;
  ctx.textAlign = 'center';
  ctx.fillText(text, 640, y + 25);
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
