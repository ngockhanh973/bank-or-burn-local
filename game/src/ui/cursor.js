// cursor.js — the custom cursor: a gold ring with a crosshair that follows
// the mouse on the map screen, and a small gold dot elsewhere. The cursor
// is part of the fiction: it is the ship's targeting reticle.
import { PALETTE } from '../core/config.js';

export function drawCursor(ctx, state, mouse) {
  if (state.screen !== 'map' && state.screen !== 'shop') return;
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(mouse.x - 20, mouse.y);
  ctx.lineTo(mouse.x - 8, mouse.y);
  ctx.moveTo(mouse.x + 8, mouse.y);
  ctx.lineTo(mouse.x + 20, mouse.y);
  ctx.moveTo(mouse.x, mouse.y - 20);
  ctx.lineTo(mouse.x, mouse.y - 8);
  ctx.moveTo(mouse.x, mouse.y + 8);
  ctx.lineTo(mouse.x, mouse.y + 20);
  ctx.stroke();
}

export function cursorStyleFor(state) {
  return state.screen === 'map' ? 'crosshair' : 'default';
}
