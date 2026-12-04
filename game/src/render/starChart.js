// starChart.js — the map screen (M): the star chart on the left (≥40% of
// the frame), the three priced route cards on the right, the forecast panel
// underneath, and the two big buttons: BANK NOW vs PUSH ON. This is shot 2.
import { PALETTE } from '../core/config.js';
import { drawStarChart } from './routeMap.js';
import { drawRouteCards } from './routeCards.js';
import { drawForecastPanel } from './forecastPanel.js';
import { drawTopBarCompact } from './topBar.js';
import { drawLongDarkGauge } from './gaugeRender.js';

export function drawMapScreen(ctx, state) {
  drawTopBarCompact(ctx, state, 'STAR CHART — PICK A ROUTE');
  drawStarChart(ctx, state, { x: 24, y: 112, w: 640, h: 460 });
  drawRouteCards(ctx, state, 688, 112);
  drawForecastPanel(ctx, state, 24, 584, 640, 56);
  drawLongDarkGauge(ctx, state, 24, 652, 640);
  drawMapDecisionButtons(ctx, state);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('24 SYSTEMS · 96 SITES · 6 BEACONS', 688, 692);
}

function drawMapDecisionButtons(ctx, state) {
  const y = 544;
  const h = 78;
  ctx.fillStyle = '#3E9B4F';
  roundRect(ctx, 688, y, 276, h, 12);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BANK NOW', 688 + 138, y + 34);
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.fillText('+' + state.holdWorth + ' SAFE', 688 + 138, y + 60);
  ctx.fillStyle = PALETTE.coral;
  roundRect(ctx, 980, y, 276, h, 12);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.fillText('PUSH ON', 980 + 138, y + 34);
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.fillText('CHAIN x' + Math.min(8, state.chain + 1), 980 + 138, y + 60);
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

export function drawMapLegend(ctx, x, y) {
  ctx.font = '14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  const items = [
    ['#7ED9D2', 'FOG T1–T2'],
    ['#C98A1B', 'FOG T3'],
    ['#E4572E', 'FOG T4–T5'],
    ['#F5B942', 'BEACON'],
    ['#FFF6DC', 'YOUR SHIP'],
  ];
  items.forEach((it, i) => {
    ctx.fillStyle = it[0];
    ctx.beginPath();
    ctx.arc(x, y + i * 22, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cream;
    ctx.fillText(it[1], x + 14, y + i * 22 + 5);
  });
}
