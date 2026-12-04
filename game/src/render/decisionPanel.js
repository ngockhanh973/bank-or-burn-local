// decisionPanel.js — the docked decision screen (the shop screen): the
// refit bay on the right, the forecast and the feats on the left, and the
// two huge buttons at the bottom — BANK NOW (+412 SAFE) vs PUSH ON
// (CHAIN x7). One screen, one dilemma, two numbers.
import { PALETTE } from '../core/config.js';
import { drawRefitShop } from './refitShop.js';
import { drawForecastPanel } from './forecastPanel.js';
import { drawFeatList } from './featList.js';
import { drawTopBarCompact } from './topBar.js';
import { bankNowLabel, pushOnLabel } from '../sim/advice.js';
import { twoFindForecast } from '../sim/chainForecast.js';
import { oilShopLabel } from '../sim/oilBuy.js';

export function drawShopScreen(ctx, state) {
  const beacon = state.dockedBeacon;
  drawTopBarCompact(ctx, state, 'DOCKED — ' + (beacon ? beacon.name : 'BEACON'));
  drawRefitShop(ctx, state);
  drawFeatList(ctx, state, 24, 120, 600, 0);
  drawForecastPanel(ctx, state, 24, 380, 600, 66);
  const fc = twoFindForecast(state);
  ctx.fillStyle = 'rgba(12,18,18,0.78)';
  roundRect(ctx, 24, 460, 600, 130, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 19px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('CHAIN FORECAST', 40, 490);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '18px Trebuchet MS, sans-serif';
  ctx.fillText(fc.line, 40, 520);
  ctx.fillText(oilShopLabel(state) + '  ·  PRESS O TO BUY OIL', 40, 550);
  ctx.fillText('PRESS F — CAST OFF · M — STAR CHART', 40, 576);
  drawDecisionButtons(ctx, state);
}

function drawDecisionButtons(ctx, state) {
  const y = 606;
  const w = 600;
  const h = 78;
  ctx.fillStyle = '#3E9B4F';
  roundRect(ctx, 24, y, w, h, 12);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 30px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(bankNowLabel(state), 24 + w / 2, y + 50);
  ctx.fillStyle = PALETTE.coral;
  roundRect(ctx, 656, y, w, h, 12);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(pushOnLabel(state), 656 + w / 2, y + 50);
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
