// buttons.js — the two big decision buttons and the dock buttons: hit
// regions, labels and the actions they fire. Buttons are drawn by the
// renderers; this file owns their geometry so input and drawing agree.
import { pointInRect } from '../core/math2d.js';

export const BUTTONS = {
  bankNow: { x: 24, y: 606, w: 600, h: 78, label: 'BANK NOW' },
  pushOn: { x: 656, y: 606, w: 600, h: 78, label: 'PUSH ON' },
  castOff: { x: 1080, y: 640, w: 176, h: 56, label: 'CAST OFF [F]' },
  newRun: { x: 540, y: 620, w: 200, h: 56, label: 'NEW RUN [R]' },
};

export function buttonAt(x, y) {
  for (const [name, b] of Object.entries(BUTTONS)) {
    if (pointInRect(x, y, b.x, b.y, b.w, b.h)) return name;
  }
  return null;
}

export function buttonRect(name) {
  return BUTTONS[name] || null;
}

export function routeCardAt(x, y) {
  for (let i = 0; i < 3; i += 1) {
    const cy = 112 + i * 140;
    if (pointInRect(x, y, 688, cy, 568, 128)) return i;
  }
  return -1;
}
