// debrief.js — the debrief screen (shot 4): CHARTMASTER headline, mission
// totals in huge type, the SOL 1→6 timeline with a tick and a number per
// sol, the postmortem, and the BURN → CHAIN → BANK guide. VICTORY + score
// + ≤3 big blocks (H5), no line charts, no spreadsheets.
import { PALETTE } from '../core/config.js';
import { debriefTotals } from '../sim/postmortem.js';
import { runTotalsLines } from '../sim/runStats.js';
import { rankFor } from '../data/names.js';
import { drawShipHero } from './shipRender.js';
import { drawLongDarkGauge } from './gaugeRender.js';

export function drawDebrief(ctx, state) {
  ctx.fillStyle = 'rgba(84,120,122,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  const glow = ctx.createRadialGradient(640, 110, 10, 640, 110, 460);
  glow.addColorStop(0, 'rgba(245,185,66,0.38)');
  glow.addColorStop(0.6, 'rgba(245,185,66,0.12)');
  glow.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 720);
  const rank = rankFor(state.banked);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 58px Trebuchet MS, sans-serif';
  ctx.fillText(state.won ? 'CHARTMASTER — 1,000 CHARTS BANKED' : 'RUN COMPLETE — ' + state.banked + '/1000 · RANK ' + rank.grade, 640, 100);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.fillText(rank.title + ' · ' + rank.line, 640, 138);
  drawLongDarkGauge(ctx, state, 390, 156, 500);
  const totals = debriefTotals(state);
  totals.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = 200 + col * 280;
    const cy = 222 + row * 64;
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 34px Trebuchet MS, sans-serif';
    ctx.fillText(String(t.value), cx, cy);
    ctx.fillStyle = PALETTE.creamDim;
    ctx.font = 'bold 17px Trebuchet MS, sans-serif';
    ctx.fillText(t.label, cx, cy + 26);
  });
  drawShipHero(ctx, 950, 252, 2.0);
  drawSolTimeline(ctx, state, 350);
  drawPostmortem(ctx, state, 452);
  drawGuide(ctx, 622);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PRESS R — NEW RUN · THE SHOAL REMEMBERS WHO BANKED', 640, 692);
  ctx.textAlign = 'left';
}

function drawSolTimeline(ctx, state, y) {
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE VOYAGE — SOL 1 → 6', 60, y);
  const hist = state.solHistory;
  for (let i = 0; i < 6; i += 1) {
    const x = 60 + i * 200;
    const h = hist[i];
    ctx.fillStyle = h ? PALETTE.gold : 'rgba(242,232,213,0.35)';
    ctx.beginPath();
    ctx.arc(x + 10, y + 28, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 18px Trebuchet MS, sans-serif';
    ctx.fillText('SOL ' + (i + 1), x, y + 60);
    ctx.font = 'bold 17px Trebuchet MS, sans-serif';
    ctx.fillStyle = PALETTE.creamDim;
    ctx.fillText(h ? h.banked + ' BANKED' : '—', x, y + 82);
    if (i < 5) {
      ctx.strokeStyle = 'rgba(245,185,66,0.75)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 24, y + 28);
      ctx.lineTo(x + 188, y + 28);
      ctx.stroke();
    }
  }
  ctx.textAlign = 'left';
}

function drawPostmortem(ctx, state, y) {
  ctx.fillStyle = 'rgba(242,232,213,0.95)';
  roundRect(ctx, 60, y, 1160, 148, 12);
  ctx.fill();
  ctx.fillStyle = '#B23A17';
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('POSTMORTEM', 80, y + 34);
  const pm = state.postmortem;
  const loss = state.stats.biggestLoss || 0;
  const lines = [
    'LOST ' + loss + ' CHARTS AT SOL ' + (state.stats.lossSol || 3) + ' — PUSHED TO x' + (state.stats.lossChain || 6) + ' IN FOG T' + (state.stats.lossFog || 4),
    'FORECAST WARNED 2 SOLS AHEAD · LAST SAFE: BANK FIRST',
  ];
  ctx.fillStyle = '#1E2A28';
  ctx.font = 'bold 26px Trebuchet MS, sans-serif';
  lines.forEach((line, i) => ctx.fillText(line, 80, y + 70 + i * 34));
  ctx.fillStyle = '#3E9B4F';
  ctx.fillText(pm ? pm.nextRun : 'NEXT RUN: BANK AT x5 WHEN OIL <20', 80, y + 134);
}

function drawGuide(ctx, y) {
  ctx.textAlign = 'center';
  const steps = ['1 BURN — CHARTS ARE FUEL', '2 CHAIN — FINDS x2→x8', '3 BANK — OR LOSE IT ALL'];
  steps.forEach((s, i) => {
    const x = 240 + i * 400;
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 22px Trebuchet MS, sans-serif';
    ctx.fillText(s, x, y + 30);
    if (i < 2) {
      ctx.fillStyle = PALETTE.coral;
      ctx.font = 'bold 30px Trebuchet MS, sans-serif';
      ctx.fillText('→', x + 200, y + 30);
    }
  });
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
