// chainRender.js — the chain as geometry. The chain multiplier is a huge
// gold number above the ship AND a trail of gold links behind it: one link
// per chain level. The mechanic is visible in the scene, not only in a
// panel (Q5, G5).
import { PALETTE } from '../core/config.js';

export function drawChainTrail(ctx, state) {
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const links = Math.max(0, state.chain - 1);
  for (let i = 1; i <= links; i += 1) {
    const back = 132 + i * 34;
    const lx = sx - Math.cos(state.ship.angle) * back + Math.sin(state.time * 2 + i) * 3;
    const ly = sy - Math.sin(state.ship.angle) * back + Math.cos(state.time * 1.6 + i) * 3;
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 11, 6, state.ship.angle + i * 0.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.goldDeep;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 11, 6, state.ship.angle + i * 0.5, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function drawChainBadge(ctx, state) {
  if (state.totalElapsed <= 6 && !state.firstMoveDone) return;
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  const pulse = 1 + 0.06 * Math.sin(state.time * 3);
  ctx.save();
  ctx.translate(sx, sy - 180);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = 'rgba(52,96,100,0.8)';
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 30px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('x' + state.chain, 0, 2);
  ctx.restore();
  ctx.textBaseline = 'alphabetic';
}

export function drawChainBreak(ctx, state) {
  const sx = state.ship.x - state.camera.x;
  const sy = state.ship.y - state.camera.y;
  for (let i = 0; i < 4; i += 1) {
    const a = state.time * 1.5 + i * 1.4;
    const lx = sx - Math.cos(state.ship.angle) * (70 + i * 30) + Math.cos(a) * 8;
    const ly = sy - Math.sin(state.ship.angle) * (70 + i * 30) + Math.sin(a) * 14;
    ctx.strokeStyle = PALETTE.coral;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 9, 5, a, 0, Math.PI * 2);
    ctx.stroke();
  }
}
