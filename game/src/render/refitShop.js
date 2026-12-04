// refitShop.js — the refit shop panel shown while docked: 4 lines x 3
// tiers with prices 60/150/300, owned tiers ticked, the next tier priced
// and greyed when unaffordable. Buying is keys 1–3 per line on the dock
// screen; the panel also shows the oil shop and the forecast.
import { PALETTE } from '../core/config.js';
import { REFIT_LINES, nextRefitForLine } from '../data/refits.js';
import { oilShopOffer } from '../sim/oilBuy.js';

export function drawRefitShop(ctx, state) {
  const x = 640;
  const y = 120;
  const w = 600;
  const h = 470;
  ctx.fillStyle = 'rgba(242,232,213,0.96)';
  roundRect(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.fillStyle = '#1E2A28';
  ctx.font = 'bold 28px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('REFIT BAY — ' + (state.dockedBeacon ? state.dockedBeacon.name : 'BEACON'), x + 20, y + 40);
  ctx.font = '18px Trebuchet MS, sans-serif';
  ctx.fillText('BANKED ' + state.banked + ' · press 1–4 to buy next tier', x + 20, y + 66);
  REFIT_LINES.forEach((line, li) => {
    const ly = y + 96 + li * 84;
    const owned = state.refits[line.line.toLowerCase()];
    const next = nextRefitForLine(state, line.line);
    ctx.fillStyle = '#1E2A28';
    ctx.font = 'bold 22px Trebuchet MS, sans-serif';
    ctx.fillText(line.line + '  ' + tierPips(owned), x + 20, ly);
    ctx.font = '15px Trebuchet MS, sans-serif';
    ctx.fillStyle = '#33403C';
    ctx.fillText(line.desc, x + 20, ly + 20);
    ctx.font = 'bold 18px Trebuchet MS, sans-serif';
    if (next) {
      const afford = state.banked >= next.price;
      ctx.fillStyle = afford ? '#B23A17' : '#8A8578';
      ctx.fillText('T' + next.tier + ' ' + next.effect + ' — ' + next.price + ' [' + (li + 1) + ']', x + 20, ly + 44);
    } else {
      ctx.fillStyle = '#3E9B4F';
      ctx.fillText('MAXED — T3 INSTALLED', x + 20, ly + 44);
    }
  });
  const offer = oilShopOffer(state);
  ctx.fillStyle = '#1E2A28';
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.fillText('OIL: ' + offer.label, x + 20, y + 440);
}

function tierPips(owned) {
  let s = '';
  for (let i = 0; i < 3; i += 1) s += i < owned ? '●' : '○';
  return s;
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
