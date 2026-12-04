// glintRender.js — drawing the field of glints: every unfound site in
// view gets its pulsing green point, Wonder glints gold, Relic glints
// violet. The field is the map of "places worth reaching" from criterion 1.
import { drawGlint } from '../entities/glints.js';

export function drawGlints(ctx, state) {
  for (const site of state.sites) {
    if (site.found) continue;
    const sx = site.x - state.camera.x;
    const sy = site.y - state.camera.y;
    if (sx < -40 || sx > 1320 || sy < -40 || sy > 760) continue;
    drawGlint(ctx, state, site, sx, sy);
  }
}

export function drawGlintCount(ctx, state) {
  const n = state.sites.filter((s) => !s.found).length;
  ctx.fillStyle = 'rgba(20,20,20,0.6)';
  ctx.fillRect(1120, 100, 140, 30);
  ctx.fillStyle = '#7ED957';
  ctx.font = 'bold 14px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(n + ' GLINTS LEFT', 1130, 120);
}
