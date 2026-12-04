// forecastPanel.js — the forecast panel: where the fog front reaches next,
// in how many sols, and what it costs to route around it. Forecast is a
// list of moves with numbers (E2/W5), and it sits under the route cards on
// the map screen where the decision is made.
import { PALETTE } from '../core/config.js';
import { forecastLines } from '../sim/forecast.js';

export function drawForecastPanel(ctx, state, x, y, w, h) {
  ctx.fillStyle = 'rgba(52,96,100,0.85)';
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FORECAST', x + 14, y + 25);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px Trebuchet MS, sans-serif';
  const lines = forecastLines(state);
  const first = lines[0] ? lines[0].text : '';
  const second = lines[1] ? lines[1].text : '';
  ctx.fillText(first, x + 124, y + 25);
  ctx.fillStyle = PALETTE.coral;
  ctx.fillText(second, x + 124, y + 47);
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
