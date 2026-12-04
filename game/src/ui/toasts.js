// toasts.js — toast messages: short lines that appear over the scene when
// something happens (FOUND +85, BANKED 412, STRANDED) and fade in 4
// seconds. Toasts never stack more than 4 and never cover the banner.
import { PALETTE } from '../core/config.js';

export function drawToasts(ctx, state) {
  state.messages.forEach((m, i) => {
    const alpha = Math.min(1, m.ttl / 1.2);
    const y = 170 + i * 34;
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 20px Trebuchet MS, sans-serif';
    const w = ctx.measureText(m.text).width + 28;
    const x = 640 - w / 2;
    ctx.fillStyle = m.kind === 'bad' ? 'rgba(178,58,23,0.9)' : m.kind === 'find' ? 'rgba(62,155,79,0.9)' : 'rgba(12,18,18,0.8)';
    roundRect(ctx, x, y, w, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText(m.text, 640, y + 22);
    ctx.textAlign = 'left';
  });
  ctx.globalAlpha = 1;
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
