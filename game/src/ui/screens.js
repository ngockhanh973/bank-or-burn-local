// screens.js — the screen state machine: play, map, shop, strand,
// debrief, pause. One screen at a time, transitions only through these
// functions so the renderer and the input never disagree about where the
// player is.
export const SCREENS = ['play', 'map', 'shop', 'strand', 'debrief'];

export function goScreen(state, screen) {
  if (!SCREENS.includes(screen)) return false;
  state.screen = screen;
  return true;
}

export function toggleMap(state) {
  if (state.screen === 'map') state.screen = 'play';
  else if (state.screen === 'play') state.screen = 'map';
  return state.screen;
}

export function openShop(state) {
  state.screen = 'shop';
}

export function closeShop(state) {
  state.screen = 'play';
}

export function showStrand(state) {
  state.screen = 'strand';
}

export function showDebrief(state) {
  state.screen = 'debrief';
}

export function currentScreen(state) {
  return state.screen;
}

export function isPlayScreen(state) {
  return state.screen === 'play';
}
