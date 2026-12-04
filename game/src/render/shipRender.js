// shipRender.js — the ship: LV "PALE LANTERN", a lantern-class runner
// drawn as a gold-hulled dart with a lit lantern mast, dark outline and
// warm shading. 15–20% of the frame in the play view: big enough to read at
// 300px, never a dot.
import { PALETTE } from '../core/config.js';
import { drawLanternGlow } from '../entities/lantern.js';

export function drawShip(ctx, state, showLabel) {
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const a = state.ship.angle;
  drawLanternGlow(ctx, state, sx, sy);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(a);
  ctx.scale(1.7, 1.7);
  paintShipHull(ctx);
  ctx.restore();
  if (showLabel === false) return;
  drawShipName(ctx, sx, sy);
}

// One shared hull, drawn in local space (nose +x, already scaled): a gold
// dart with swept fins, a framed cockpit canopy, a hull spine, and two
// glowing engine nozzles at the stern — a spaceship, not a pointer.
function paintShipHull(ctx) {
  ctx.fillStyle = PALETTE.gold;
  ctx.strokeStyle = '#1E2A28';
  ctx.lineWidth = 2;
  for (const side of [1, -1]) {
    ctx.beginPath();
    ctx.moveTo(-10, side * 20);
    ctx.lineTo(-58, side * 46);
    ctx.lineTo(-44, side * 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#1E2A28';
  ctx.beginPath();
  ctx.moveTo(75, 0);
  ctx.lineTo(-44, -35);
  ctx.lineTo(-26, 0);
  ctx.lineTo(-44, 35);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(66, 0);
  ctx.lineTo(-35, -26);
  ctx.lineTo(-20, 0);
  ctx.lineTo(-35, 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.goldPale;
  ctx.beginPath();
  ctx.moveTo(66, 0);
  ctx.lineTo(-13, -11);
  ctx.lineTo(-4, 0);
  ctx.lineTo(-13, 11);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,42,40,0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-36, 0);
  ctx.lineTo(56, 0);
  ctx.stroke();
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath();
  ctx.ellipse(16, 0, 16, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(16, 0, 16, 9, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(30,42,40,0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(10, -8);
  ctx.lineTo(10, 8);
  ctx.stroke();
  for (const side of [1, -1]) {
    ctx.fillStyle = '#1E2A28';
    ctx.fillRect(-50, side * 14 - 4, 12, 8);
    const glow = ctx.createRadialGradient(-54, side * 10, 1, -54, side * 10, 10);
    glow.addColorStop(0, 'rgba(255,246,220,0.95)');
    glow.addColorStop(0.5, 'rgba(228,87,46,0.85)');
    glow.addColorStop(1, 'rgba(228,87,46,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(-54, side * 10, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(66, 0);
  ctx.lineTo(-35, -26);
  ctx.lineTo(-20, 0);
  ctx.lineTo(-35, 26);
  ctx.closePath();
  ctx.stroke();
}

// The name rides beside the ship, never underneath it: below the ship is
// where the advice bar lives, and the old spot put the name half under
// that bar. Near the right edge it drops below instead, so it never clips.
function drawShipName(ctx, sx, sy) {
  const label = 'PALE LANTERN';
  ctx.font = 'bold 17px Trebuchet MS, sans-serif';
  const lw = ctx.measureText(label).width;
  let bx;
  let by;
  let align;
  if (sx < 880) {
    align = 'left';
    bx = sx + 150;
    by = sy + 6;
  } else {
    align = 'center';
    bx = sx;
    by = sy + 158;
  }
  const px = align === 'left' ? bx - 8 : bx - lw / 2 - 8;
  ctx.fillStyle = 'rgba(12,18,18,0.55)';
  roundRect(ctx, px, by - 21, lw + 16, 28, 7);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.textAlign = align;
  ctx.fillText(label, bx, by);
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

export function drawShipHero(ctx, x, y, scale) {
  const g = ctx.createRadialGradient(x, y, 10, x, y, 190 * scale);
  g.addColorStop(0, 'rgba(245,185,66,0.55)');
  g.addColorStop(0.5, 'rgba(245,185,66,0.16)');
  g.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, 190 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.35);
  ctx.scale(scale, scale);
  paintShipHull(ctx);
  ctx.restore();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 17px Trebuchet MS, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('PALE LANTERN', x - 95 * scale, y + 6);
  ctx.textAlign = 'left';
}

export function shipScreenPos(state) {
  return { x: state.ship.x - state.camera.x, y: state.ship.y - state.camera.y };
}

export function shipFrameFraction() {
  return 0.16;
}
