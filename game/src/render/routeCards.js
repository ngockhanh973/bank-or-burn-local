// routeCards.js — the three route cards: ROUTE A NEAR LANE, ROUTE B MID
// DRIFT, ROUTE C FAR BURN. Each card is one big pick with its burn, oil,
// sols, fog tier and next-find value, and the far card is marked RISK in
// coral. Pick 1 of 3, with numbers — the decision shot's whole point.
import { PALETTE } from '../core/config.js';
import { routeSummary } from '../sim/routeCost.js';

export function drawRouteCards(ctx, state, x, y) {
  const colors = ['#7ED957', '#F5B942', '#E4572E'];
  state.routes.forEach((r, i) => {
    const cy = y + i * 140;
    const w = 568;
    const h = 128;
    ctx.fillStyle = i === state.selectedRoute ? 'rgba(242,232,213,0.97)' : 'rgba(242,232,213,0.88)';
    roundRect(ctx, x, cy, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = colors[i];
    ctx.lineWidth = 4;
    roundRect(ctx, x, cy, w, h, 12);
    ctx.stroke();
    ctx.fillStyle = '#1E2A28';
    ctx.font = 'bold 26px Trebuchet MS, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('ROUTE ' + r.id + ' — ' + r.name, x + 18, cy + 36);
    ctx.fillStyle = colors[i] === '#E4572E' ? '#B23A17' : '#33403C';
    ctx.font = 'bold 20px Trebuchet MS, sans-serif';
    ctx.fillText(r.risk + ' · FOG T' + r.fogTier, x + 18, cy + 64);
    ctx.fillStyle = '#1E2A28';
    ctx.font = '20px Trebuchet MS, sans-serif';
    ctx.fillText(routeSummary(r), x + 18, cy + 96);
    ctx.fillStyle = colors[i];
    ctx.font = 'bold 22px Trebuchet MS, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('NEXT ~+' + r.nextFind, x + w - 18, cy + 36);
    ctx.textAlign = 'left';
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
