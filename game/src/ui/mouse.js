// mouse.js — mouse input: click to plot a jump course on the map screen,
// click the BANK NOW / PUSH ON buttons on the dock screen, click a route
// card to select it. Clicks are reported in canvas pixels; the handlers
// translate them into world coordinates.
import { pointInRect } from '../core/math2d.js';

export function createMouse() {
  return { x: 0, y: 0, clicked: false, clickX: 0, clickY: 0 };
}

export function attachMouse(mouse, canvas) {
  const move = (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * 1280;
    mouse.y = ((e.clientY - r.top) / r.height) * 720;
  };
  const down = (e) => {
    move(e);
    mouse.clicked = true;
    mouse.clickX = mouse.x;
    mouse.clickY = mouse.y;
  };
  canvas.addEventListener('mousemove', move);
  canvas.addEventListener('mousedown', down);
  return () => {
    canvas.removeEventListener('mousemove', move);
    canvas.removeEventListener('mousedown', down);
  };
}

export function consumeClick(mouse) {
  if (!mouse.clicked) return null;
  mouse.clicked = false;
  return { x: mouse.clickX, y: mouse.clickY };
}

export function clickIn(mouse, x, y, w, h) {
  return pointInRect(mouse.clickX, mouse.clickY, x, y, w, h);
}

export function canvasToWorld(state, cx, cy) {
  return { x: cx + state.camera.x, y: cy + state.camera.y };
}
