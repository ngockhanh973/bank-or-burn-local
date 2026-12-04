// routeMap.js — the star chart (M): all 24 systems with their fog-tier
// colours, the 6 beacons, the ship, and the three priced routes to the
// next beacon. The chart owns ≥40% of the frame on the map screen (H4).
import { PALETTE } from '../core/config.js';

export function drawStarChart(ctx, state, rect) {
  const { x, y, w, h } = rect;
  ctx.fillStyle = 'rgba(96,140,150,0.5)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  const sx = (wx) => x + (wx / state.worldW) * w;
  const sy = (wy) => y + (wy / state.worldH) * h;
  const dotBoxes = [];
  const labelBoxes = [];
  const beaconSystemIds = new Set(state.beacons.map((b) => b.systemId));
  const labelJobs = [];
  for (const s of state.systems) {
    const px = sx(s.x);
    const py = sy(s.y);
    ctx.fillStyle = fogTierColor(s.tier);
    ctx.beginPath();
    ctx.arc(px, py, s.look === 'ringed' ? 11 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(242,232,213,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(px, py, 11, 0, Math.PI * 2);
    ctx.stroke();
    dotBoxes.push({ x0: px - 13, y0: py - 13, x1: px + 13, y1: py + 13 });
    if (s.foundCount > 0 && !beaconSystemIds.has(s.id)) {
      labelJobs.push({ text: s.name, px, py, color: PALETTE.gold, font: 'bold 11px Trebuchet MS, sans-serif' });
    }
  }
  for (const b of state.beacons) {
    const px = sx(b.x);
    const py = sy(b.y);
    ctx.fillStyle = b.doomed ? PALETTE.coral : PALETTE.gold;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    dotBoxes.push({ x0: px - 9, y0: py - 9, x1: px + 9, y1: py + 9 });
    const isDest = state.routes.length > 0 && state.routes[0].destName === b.name;
    if (!isDest) labelJobs.push({ text: b.name, px, py, color: PALETTE.cream, font: 'bold 12px Trebuchet MS, sans-serif' });
  }
  const shipX = sx(state.ship.x);
  const shipY = sy(state.ship.y);
  ctx.fillStyle = '#FFF6DC';
  ctx.beginPath();
  ctx.arc(shipX, shipY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(shipX + 16, shipY);
  ctx.lineTo(shipX - 10, shipY - 10);
  ctx.lineTo(shipX - 5, shipY);
  ctx.lineTo(shipX - 10, shipY + 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(shipX, shipY, 19, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  if (shipX > rect.x + rect.w - 190) {
    ctx.textAlign = 'right';
    ctx.fillText('PALE LANTERN — YOU', shipX - 24, shipY + 5);
  } else {
    ctx.textAlign = 'left';
    ctx.fillText('PALE LANTERN — YOU', shipX + 24, shipY + 5);
  }
  ctx.textAlign = 'left';
  dotBoxes.push({ x0: shipX - 13, y0: shipY - 13, x1: shipX + 13, y1: shipY + 13 });
  drawRouteLines(ctx, state, sx, sy, rect, labelBoxes);
  for (const job of labelJobs) {
    ctx.fillStyle = job.color;
    ctx.font = job.font;
    placeLabel(ctx, job.text, job.px, job.py, rect, dotBoxes, labelBoxes);
  }
}

function placeLabel(ctx, text, px, py, rect, dotBoxes, labelBoxes) {
  const w = ctx.measureText(text).width;
  const h = 14;
  const candidates = [
    [px + 16, py + 4, 'left'],
    [px - 16 - w, py + 4, 'left'],
    [px + 16, py - 12, 'left'],
    [px - 16 - w, py - 12, 'left'],
  ];
  for (const [lx, ly, align] of candidates) {
    const box = { x0: lx - 2, y0: ly - h + 2, x1: lx + w + 2, y1: ly + 4 };
    if (box.x0 < rect.x + 2 || box.x1 > rect.x + rect.w - 2) continue;
    if (box.y0 < rect.y + 2 || box.y1 > rect.y + rect.h - 2) continue;
    let clash = false;
    for (const p of dotBoxes.concat(labelBoxes)) {
      if (box.x0 < p.x1 && box.x1 > p.x0 && box.y0 < p.y1 && box.y1 > p.y0) {
        clash = true;
        break;
      }
    }
    if (clash) continue;
    ctx.textAlign = align;
    ctx.fillText(text, lx, ly);
    labelBoxes.push(box);
    return true;
  }
  return false;
}

function drawRouteLines(ctx, state, sx, sy, rect, labelBoxes) {
  const colors = ['#7ED957', '#F5B942', '#E4572E'];
  const x0 = sx(state.ship.x);
  const y0 = sy(state.ship.y);
  const r0 = state.routes[0] || null;
  const dest = r0 && r0.destX !== undefined ? { x: r0.destX, y: r0.destY, name: r0.destName } : state.beacons[0];
  const x2 = sx(dest.x);
  const y2 = sy(dest.y);
  const dx = x2 - x0;
  const dy = y2 - y0;
  const len = Math.max(1, Math.sqrt(dx * dx + dy * dy));
  const nx = -dy / len;
  const ny = dx / len;
  state.routes.forEach((r, i) => {
    const off = (i - 1) * 110;
    const mx = (x0 + x2) / 2 + nx * off;
    const my = (y0 + y2) / 2 + ny * off;
    ctx.strokeStyle = colors[i];
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const t = 0.35 + i * 0.15;
    const lx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x2;
    const ly = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y2;
    ctx.fillStyle = colors[i];
    ctx.font = 'bold 16px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    const label = 'ROUTE ' + r.id;
    const lw = ctx.measureText(label).width;
    const box = { x0: lx - lw / 2 - 2, y0: ly - 24, x1: lx + lw / 2 + 2, y1: ly - 4 };
    let clash = false;
    for (const p of labelBoxes) {
      if (box.x0 < p.x1 && box.x1 > p.x0 && box.y0 < p.y1 && box.y1 > p.y0) {
        clash = true;
        break;
      }
    }
    if (!clash && box.x0 >= rect.x + 2 && box.x1 <= rect.x + rect.w - 2 && box.y0 >= rect.y + 2 && box.y1 <= rect.y + rect.h - 2) {
      ctx.fillText(label, lx, ly - 10);
      labelBoxes.push(box);
    }
  });
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(x2, y2, 13, 0, Math.PI * 2);
  ctx.stroke();
  const destLabel = 'TO ' + dest.name;
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  const dw = ctx.measureText(destLabel).width + 16;
  let dx0 = Math.min(Math.max(x2 - dw / 2, rect.x + 4), rect.x + rect.w - dw - 4);
  const dy0 = Math.max(y2 - 40, rect.y + 4);
  ctx.fillStyle = 'rgba(52,96,100,0.9)';
  ctx.fillRect(dx0, dy0, dw, 22);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(dx0, dy0, dw, 22);
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'center';
  ctx.fillText(destLabel, dx0 + dw / 2, dy0 + 15);
  ctx.textAlign = 'left';
  labelBoxes.push({ x0: dx0, y0: dy0, x1: dx0 + dw, y1: dy0 + 22 });
}

function fogTierColor(tier) {
  return ['#7ED9D2', '#2E8B85', '#C98A1B', '#E4572E', '#8A1A1A'][tier - 1];
}
