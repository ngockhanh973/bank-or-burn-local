// boot.js — boot: canvas, state, input and the first forecast. The page
// hands boot a canvas; boot hands the loop a ready game. Shot mode (?shot=)
// stages a frozen frame instead of a live run.
import { createRun } from './core/state.js';
import { createInput, attachInput } from './ui/input.js';
import { createMouse, attachMouse } from './ui/mouse.js';
import { buildForecast } from './sim/forecast.js';
import { buildAdvice } from './sim/advice.js';
import { stageShot } from './shots/stageShot.js';
import { resetNebulaCache } from './render/nebula.js';
import { resetStarCache } from './render/starfield.js';
import { resetFogCache } from './render/fogRender.js';

export function boot(canvas, params) {
  const seed = params.get('seed') ? parseInt(params.get('seed'), 10) : 41012;
  resetNebulaCache();
  resetStarCache();
  resetFogCache();
  let state;
  let shotMode = false;
  let shotNumber = 0;
  if (params.get('shot')) {
    shotNumber = parseInt(params.get('shot'), 10) || 1;
    state = stageShot(shotNumber, seed);
    shotMode = true;
  } else {
    state = createRun(seed);
  }
  buildForecast(state);
  buildAdvice(state);
  const input = createInput();
  const mouse = createMouse();
  attachInput(input, window);
  attachMouse(mouse, canvas);
  const ctx = canvas.getContext('2d');
  return { state, input, mouse, ctx, canvas, shotMode, shotNumber, seed };
}

export function parseParams() {
  return new URLSearchParams(window.location.search);
}
