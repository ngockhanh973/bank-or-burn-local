// chainLinks.js — the chain-link counter: a row of gold links on the HUD,
// one per chain level, that fills as the chain grows. It is the C5 READ
// counter for this game: the chain is the read, and the links count it.
import { PALETTE } from '../core/config.js';

export function drawChainLinks(ctx, state, x, y) {
  for (let i = 0; i < 8; i += 1) {
    const lx = x + i * 24;
    ctx.strokeStyle = i < state.chain ? PALETTE.gold : 'rgba(242,232,213,0.25)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(lx, y, 9, 5, i * 0.4, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE READ — CHAIN x' + state.chain + ' OF x8', x, y + 26);
}

export function chainLinksFilled(state) {
  return state.chain;
}

export function chainLinksTotal() {
  return 8;
}
