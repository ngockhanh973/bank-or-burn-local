// main.js — the entry point. A fixed-step loop (1/60s) steps the real game
// and draws one frame; in shot mode the state is frozen and only drawn.
// Keyboard edges (scan, dock, map, pause, restart, refits, oil) are
// consumed here and routed to the sim; mouse clicks plot jumps, pick routes
// and press the BANK NOW / PUSH ON buttons.
import { boot, parseParams } from './boot.js';
import { stepGame } from './core/loop.js';
import { drawFrame } from './render/frame.js';
import { drainQueue } from './ui/input.js';
import { consumeClick, canvasToWorld } from './ui/mouse.js';
import { buttonAt, routeCardAt } from './ui/buttons.js';
import { doScan } from './sim/scan.js';
import { beaconInRange, dockAt, castOff } from './sim/dock.js';
import { toggleMap } from './ui/screens.js';
import { buyRefit } from './sim/refitApply.js';
import { buyOilAtBeacon } from './sim/oilBuy.js';
import { buildRoutes, nextBeaconTarget } from './sim/routeCost.js';
import { resolveJumpClick } from './sim/jumpResolve.js';
import { checkWin } from './sim/winLose.js';
import { buildPostmortem } from './sim/postmortem.js';
import { endRun } from './sim/winLose.js';
import { createRun } from './core/state.js';
import { unlockAudio } from './audio/audio.js';
import { pingSound, findSound } from './audio/pingSfx.js';
import { bankSound } from './audio/bankSfx.js';
import { strandSound } from './audio/strandSfx.js';
import { showDebrief } from './ui/screens.js';
import { drawToasts } from './ui/toasts.js';
import { drawTitleCard } from './ui/titleCard.js';
import { drawHelpLine } from './ui/helpLine.js';
import { drawKeyHints } from './ui/keyboardHints.js';
import { drawOilGauge } from './render/oilGauge.js';
import { drawSolDial } from './render/solDial.js';
import { drawChainLinks } from './render/chainLinks.js';
import { drawAdviceBar } from './render/adviceBar.js';
import { drawWinFx } from './render/winFx.js';
import { drawStrandFx } from './render/strandFx.js';
import { drawCursor } from './ui/cursor.js';

const canvas = document.getElementById('game');
const params = parseParams();
const game = boot(canvas, params);
const { state, input, mouse, ctx } = game;
let last = performance.now();
let acc = 0;
const STEP = 1 / 60;

function handleActions() {
  const actions = drainQueue(input);
  for (const a of actions) {
    unlockAudio();
    if (a === 'scan' && state.screen === 'play') {
      const found = doScan(state);
      pingSound(found.length);
    } else if (a === 'dock') {
      if (state.screen === 'play') {
        const b = beaconInRange(state);
        if (b) {
          dockAt(state, b);
          bankSound(state.banked);
        }
      } else if (state.screen === 'shop') {
        castOff(state);
      }
    } else if (a === 'map') {
      if (state.screen === 'play' || state.screen === 'map') {
        toggleMap(state);
        if (state.screen === 'map') buildRoutes(state, nextBeaconTarget(state));
      }
    } else if (a === 'pause') {
      state.paused = !state.paused;
    } else if (a === 'restart') {
      const fresh = createRun((Math.random() * 1e9) | 0);
      Object.keys(fresh).forEach((k) => { state[k] = fresh[k]; });
    } else if (a === 'buyOil' && state.screen === 'shop') {
      buyOilAtBeacon(state);
    } else if (a === 'refit1' || a === 'refit2' || a === 'refit3' || a === 'refit4') {
      if (state.screen === 'shop') {
        const lines = ['ENGINE', 'TANK', 'SCANNER', 'HULL'];
        buyRefit(state, lines[parseInt(a.slice(-1), 10) - 1]);
      }
    }
  }
  const click = consumeClick(mouse);
  if (click) handleClick(click);
}

function handleClick(click) {
  if (state.screen === 'map') {
    const card = routeCardAt(click.x, click.y);
    if (card >= 0) {
      state.selectedRoute = card;
      return;
    }
    const w = canvasToWorld(state, click.x, click.y);
    const res = resolveJumpClick(state, w.x, w.y);
    if (res.ok) state.screen = 'play';
    return;
  }
  if (state.screen === 'shop') {
    const b = buttonAt(click.x, click.y);
    if (b === 'bankNow') {
      castOff(state);
    } else if (b === 'pushOn') {
      castOff(state);
    } else if (b === 'castOff') {
      castOff(state);
    }
    return;
  }
  if (state.screen === 'play') {
    const w = canvasToWorld(state, click.x, click.y);
    resolveJumpClick(state, w.x, w.y);
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!game.shotMode) {
    handleActions();
    acc += dt;
    while (acc >= STEP) {
      stepGame(state, input, STEP);
      acc -= STEP;
    }
    checkWin(state);
    state.time += dt;
  }
  drawFrame(ctx, state);
  if (state.screen === 'play' || state.screen === 'shop') {
    // Shot frames keep only the six top-bar numbers: the oil tank, the sol
    // dial and the chain-link row all duplicate numbers the top bar already
    // carries, and at 300px they read as extra small numbers. Live play
    // keeps all three.
    if (!game.shotMode) {
      drawOilGauge(ctx, state);
      drawSolDial(ctx, state, 24, 104);
      drawChainLinks(ctx, state, 990, 130);
    }
    drawAdviceBar(ctx, state);
    drawToasts(ctx, state);
    drawTitleCard(ctx, state);
    drawKeyHints(ctx, state);
  }
  if (state.screen !== 'debrief') drawHelpLine(ctx, state);
  drawWinFx(ctx, state);
  drawStrandFx(ctx, state);
  drawCursor(ctx, state, mouse);
  if (game.shotMode && !window.__SHOT_READY__) {
    window.__SHOT_READY__ = true;
    if (params.get('metrics')) writeMetrics();
  }
  requestAnimationFrame(frame);
}

function writeMetrics() {
  const data = ctx.getImageData(0, 0, 1280, 720).data;
  let sum = 0;
  let deep = 0;
  const counts = new Map();
  const n = 1280 * 720;
  const samples = n / 4;
  for (let i = 0; i < n; i += 4) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sum += lum;
    if (lum < 38) deep += 1;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  let top = 0;
  for (const v of counts.values()) if (v > top) top = v;
  const metrics = {
    shot: game.shotNumber,
    meanBrightness: +(sum / samples).toFixed(1),
    deepShadowPct: +((deep / samples) * 100).toFixed(2),
    topColorPct: +((top / samples) * 100).toFixed(2),
    banked: state.banked,
    chain: state.chain,
    holdWorth: state.holdWorth,
    oil: Math.floor(state.oil),
    sol: state.sol,
    screen: state.screen,
  };
  const pre = document.getElementById('metrics');
  if (pre) pre.textContent = JSON.stringify(metrics);
  document.title = 'METRICS ' + JSON.stringify(metrics);
  window.__METRICS__ = metrics;
}

requestAnimationFrame(frame);
window.__BANKORBURN__ = { state, game };
