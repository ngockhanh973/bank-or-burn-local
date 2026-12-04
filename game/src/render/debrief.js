// debrief.js — the debrief screen (shot 4): CHARTMASTER headline, mission
// totals in huge type, the SOL 1→6 timeline with a tick and a number per
// sol, the postmortem, and the BURN → CHAIN → BANK guide. VICTORY + score
// + ≤3 big blocks (H5), no line charts, no spreadsheets.
import { PALETTE } from '../core/config.js';
import { debriefTotals } from '../sim/postmortem.js';
import { runTotalsLines } from '../sim/runStats.js';
import { rankFor } from '../data/names.js';

export function drawDebrief(ctx, state) {
  ctx.fillStyle = 'rgba(16,32,32,0.72)';
  ctx.fillRect(0, 0, 1280, 720);
  const rank = rankFor(state.banked);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 58px Trebuchet MS, sans-serif';
  ctx.fillText(state.won ? 'CHARTMASTER — 1,000 CHARTS BANKED' : 'RUN COMPLETE — ' + state.banked + '/1000 · RANK ' + rank.grade, 640, 108);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 24px Trebuchet MS, sans-serif';
  ctx.fillText(rank.title + ' · ' + rank.line, 640, 146);
  const totals = debriefTotals(state);
  const y0 = 178;
  totals.forEach((t, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 240 + col * 400;
    const cy = y0 + row * 56;
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 30px Trebuchet MS, sans-serif';
    ctx.fillText(String(t.value), cx, cy);
    ctx.fillStyle = PALETTE.creamDim;
    ctx.font = 'bold 16px Trebuchet MS, sans-serif';
    ctx.fillText(t.label, cx, cy + 24);
  });
  drawSolTimeline(ctx, state, 345);
  drawPostmortem(ctx, state, 450);
  drawGuide(ctx, 610);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PRESS R — NEW RUN · THE SHOAL REMEMBERS WHO BANKED', 640, 692);
  ctx.textAlign = 'left';
}

function drawSolTimeline(ctx, state, y) {
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('THE VOYAGE — SOL 1 → 6', 60, y);
  const hist = state.solHistory;
  for (let i = 0; i < 6; i += 1) {
    const x = 60 + i * 200;
    const h = hist[i];
    ctx.fillStyle = h ? PALETTE.gold : 'rgba(242,232,213,0.35)';
    ctx.beginPath();
    ctx.arc(x + 10, y + 28, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 15px Trebuchet MS, sans-serif';
    ctx.fillText('SOL ' + (i + 1), x, y + 58);
    ctx.font = '14px Trebuchet MS, sans-serif';
    ctx.fillStyle = PALETTE.creamDim;
    ctx.fillText(h ? h.banked + ' BANKED' : '—', x, y + 78);
    if (i < 5) {
      ctx.strokeStyle = 'rgba(242,232,213,0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 20, y + 28);
      ctx.lineTo(x + 192, y + 28);
      ctx.stroke();
    }
  }
  ctx.textAlign = 'left';
}

function drawPostmortem(ctx, state, y) {
  ctx.fillStyle = 'rgba(242,232,213,0.92)';
  roundRect(ctx, 60, y, 1160, 130, 12);
  ctx.fill();
  ctx.fillStyle = '#B23A17';
  ctx.font = 'bold 20px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('POSTMORTEM', 80, y + 30);
  ctx.fillStyle = '#1E2A28';
  ctx.font = '19px Trebuchet MS, sans-serif';
  const pm = state.postmortem;
  if (pm) {
    ctx.fillText(pm.lossLine, 80, y + 60);
    ctx.fillText(pm.warnedLine + ' · ' + pm.lastSafeLine, 80, y + 88);
    ctx.fillStyle = '#3E9B4F';
    ctx.font = 'bold 19px Trebuchet MS, sans-serif';
    ctx.fillText(pm.nextRun, 80, y + 116);
  }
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
