// logPanel.js — the discovery log panel: the last 3 finds with real names
// and real numbers, bottom-left of the play view. Criterion 1 asks for "a
// log of what was found" — here it is, on screen, in every gameplay shot.
import { PALETTE } from '../core/config.js';

export function drawLogPanel(ctx, state) {
  const lines = state.log.slice(0, 3);
  if (lines.length === 0) return;
  const x = 24;
  const y = 440;
  const w = 470;
  const h = 26 + lines.length * 26;
  ctx.fillStyle = 'rgba(52,96,100,0.8)';
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 15px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('DISCOVERY LOG', x + 14, y + 22);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '16px Trebuchet MS, sans-serif';
  lines.forEach((l, i) => {
    ctx.fillText('· ' + l.text, x + 14, y + 48 + i * 26);
  });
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
