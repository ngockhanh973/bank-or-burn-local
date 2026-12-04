// frame.js — the frame dispatcher. One function draws the whole game:
// background, nebula, stars, lantern star, worlds, fog banks, beacons,
// glints, fog wall, ship, chain, plume, scan ring, particles — then the
// screen's own UI (HUD, map, shop, strand, debrief). Every submitted shot
// is one call of this function on a real state.
import { drawBackground, drawNebulaWash } from './background.js';
import { drawNebula } from './nebula.js';
import { drawStarfield } from './starfield.js';
import { drawLanternStar } from './lanternStar.js';
import { drawGasGiant } from './gasGiant.js';
import { drawWorld } from './worldSprites.js';
import { drawFogBanks, drawFogVeil } from './fogRender.js';
import { drawFogWall } from './fogWallRender.js';
import { drawBeacons } from './beaconRender.js';
import { drawGlints } from './glintRender.js';
import { drawShip } from './shipRender.js';
import { drawChainTrail, drawChainBadge } from './chainRender.js';
import { drawPlume, drawSpeedLines } from './plumeRender.js';
import { drawScanRing, drawScanBearing } from './scanRingRender.js';
import { drawRouteLine } from './routeLine.js';
import { drawHud } from './hud.js';
import { drawDecisionBanner } from './banner.js';
import { drawLogPanel } from './logPanel.js';
import { drawFirstMove } from './firstMove.js';
import { drawVignette } from './vignette.js';
import { drawMapScreen } from './starChart.js';
import { drawShopScreen } from './decisionPanel.js';
import { drawStrand } from './strandScreen.js';
import { drawDebrief } from './debrief.js';
import { drawPause } from '../ui/pauseScreen.js';
import { particleAlpha } from '../entities/particles.js';

export function drawFrame(ctx, state) {
  drawBackground(ctx, state);
  drawNebulaWash(ctx, state);
  drawNebula(ctx, state);
  drawStarfield(ctx, state);
  if (state.screen === 'map') {
    drawMapScreen(ctx, state);
    drawVignette(ctx);
    return;
  }
  if (state.screen === 'shop') {
    drawWorldScene(ctx, state);
    drawShopScreen(ctx, state);
    drawVignette(ctx);
    return;
  }
  if (state.screen === 'strand') {
    drawWorldScene(ctx, state);
    drawStrand(ctx, state);
    drawVignette(ctx);
    return;
  }
  if (state.screen === 'debrief') {
    drawWorldScene(ctx, state, { labels: false });
    drawDebrief(ctx, state);
    drawVignette(ctx);
    return;
  }
  drawWorldScene(ctx, state);
  drawHud(ctx, state);
  drawDecisionBanner(ctx, state);
  drawLogPanel(ctx, state);
  drawFirstMove(ctx, state);
  if (state.paused) drawPause(ctx, state);
  drawVignette(ctx);
}

export function drawWorldScene(ctx, state, opts) {
  const showLabels = !opts || opts.labels !== false;
  drawLanternStar(ctx, state);
  drawGasGiant(ctx, state);
  for (const s of state.systems) drawWorld(ctx, state, s, showLabels);
  drawFogBanks(ctx, state);
  drawBeacons(ctx, state, showLabels);
  drawGlints(ctx, state);
  drawScanRing(ctx, state);
  drawScanBearing(ctx, state, showLabels);
  drawRouteLine(ctx, state);
  drawFogWall(ctx, state);
  drawPlume(ctx, state);
  drawChainTrail(ctx, state);
  drawShip(ctx, state, showLabels);
  if (showLabels) drawChainBadge(ctx, state);
  drawSpeedLines(ctx, state);
  drawParticles(ctx, state);
  drawFogVeil(ctx, state);
}

function drawParticles(ctx, state) {
  for (const p of state.particles) {
    const sx = p.x - state.camera.x;
    const sy = p.y - state.camera.y;
    ctx.globalAlpha = particleAlpha(p);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(sx, sy, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
