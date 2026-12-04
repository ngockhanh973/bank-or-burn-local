// shipRender.js — the ship: LV "PALE LANTERN", a lantern-class runner
// drawn as a gold-hulled dart with a lit lantern mast, dark outline and
// warm shading. 15–20% of the frame in the play view: big enough to read at
// 300px, never a dot.
import { PALETTE } from '../core/config.js';
import { drawLanternGlow } from '../entities/lantern.js';

export function drawShip(ctx, state) {
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const a = state.ship.angle;
  drawLanternGlow(ctx, state, sx, sy);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(a);
  ctx.scale(1.7, 1.7);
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
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath();
  ctx.arc(13, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(66, 0);
  ctx.lineTo(-35, -26);
  ctx.lineTo(-20, 0);
  ctx.lineTo(-35, 26);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 17px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PALE LANTERN', sx, sy + 158);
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
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath();
  ctx.arc(13, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(66, 0);
  ctx.lineTo(-35, -26);
  ctx.lineTo(-20, 0);
  ctx.lineTo(-35, 26);
  ctx.closePath();
  ctx.stroke();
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
