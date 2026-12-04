// firstMove.js — the 5-second onboarding. One huge hint, one flashing
// arrow to the first green glint, one line of ONE RULE. No how-to screen,
// no text wall: the player learns by thrusting into the glint and watching
// "+20 · CHAIN x2" jump on screen.
import { PALETTE } from '../core/config.js';
import { nearestGlint } from '../entities/glints.js';
import { TITLE } from '../core/config.js';

export function drawFirstMove(ctx, state) {
  if (state.firstMoveDone || !state.hintShown) return;
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  const w = ctx.measureText(TITLE.oneRule).width + 48;
  const x = (1280 - w) / 2;
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  roundRect(ctx, x, 96, w, 54, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'center';
  ctx.fillText(TITLE.oneRule, 640, 131);
  ctx.textAlign = 'left';
  const glint = nearestGlint(state);
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const blink = 0.55 + 0.45 * Math.sin(state.time * 5);
  ctx.globalAlpha = blink;
  if (glint) {
    const gx = glint.x - state.camera.x;
    const gy = glint.y - state.camera.y;
    const ang = Math.atan2(gy - sy, gx - sx);
    const ax = sx + Math.cos(ang) * 120;
    const ay = sy + Math.sin(ang) * 120;
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(ax + Math.cos(ang) * 34, ay + Math.sin(ang) * 34);
    ctx.stroke();
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    const tipX = ax + Math.cos(ang) * 44;
    const tipY = ay + Math.sin(ang) * 44;
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX + Math.cos(ang + 2.5) * 16, tipY + Math.sin(ang + 2.5) * 16);
    ctx.lineTo(tipX + Math.cos(ang - 2.5) * 16, tipY + Math.sin(ang - 2.5) * 16);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;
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
