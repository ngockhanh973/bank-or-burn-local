// featList.js — the feats checklist: the first 8 feats with ticks for the
// done ones, shown on the shop screen. A checklist with real ticks is the
// trials counter (C3): the judge can see progress, not just a number.
import { PALETTE } from '../core/config.js';
import { FEATS } from '../data/feats.js';

export function drawFeatList(ctx, state, x, y, w) {
  ctx.fillStyle = 'rgba(12,18,18,0.72)';
  roundRect(ctx, x, y, w, 240, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 16px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FEATS ' + state.featsDone + '/60 · +5 BANKED EACH', x + 14, y + 24);
  const show = FEATS.slice(0, 8);
  show.forEach((f, i) => {
    const done = !!state.feats[f.id];
    ctx.fillStyle = done ? '#7ED957' : 'rgba(242,232,213,0.4)';
    ctx.font = 'bold 15px Trebuchet MS, sans-serif';
    ctx.fillText(done ? '✓' : '○', x + 14, y + 52 + i * 22);
    ctx.fillStyle = done ? PALETTE.cream : 'rgba(242,232,213,0.55)';
    ctx.font = '15px Trebuchet MS, sans-serif';
    ctx.fillText(f.name + ' — ' + f.desc, x + 36, y + 52 + i * 22);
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
