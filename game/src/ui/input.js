// input.js — keyboard + mouse state. Keys are tracked by code (W/A/D/S,
// Space, F, M, P, R, 1–4, O, Esc). The game reads this object every frame;
// keydown edges (scan, dock, map, pause) are consumed once by main.js.
export function createInput() {
  return {
    thrust: false,
    left: false,
    right: false,
    brake: false,
    mouse: { x: 0, y: 0, down: false, clicked: false, clickX: 0, clickY: 0 },
    queue: [],
  };
}

export function keyToAction(code) {
  switch (code) {
    case 'KeyW':
    case 'ArrowUp':
      return 'thrust';
    case 'KeyA':
    case 'ArrowLeft':
      return 'left';
    case 'KeyD':
    case 'ArrowRight':
      return 'right';
    case 'KeyS':
    case 'ArrowDown':
      return 'brake';
    case 'Space':
      return 'scan';
    case 'KeyF':
      return 'dock';
    case 'KeyM':
      return 'map';
    case 'KeyP':
    case 'Escape':
      return 'pause';
    case 'KeyR':
      return 'restart';
    case 'KeyO':
      return 'buyOil';
    case 'Digit1':
      return 'refit1';
    case 'Digit2':
      return 'refit2';
    case 'Digit3':
      return 'refit3';
    case 'Digit4':
      return 'refit4';
    default:
      return null;
  }
}

export function attachInput(input, element) {
  const down = (e) => {
    const action = keyToAction(e.code);
    if (!action) return;
    if (['thrust', 'left', 'right', 'brake'].includes(action)) {
      input[action] = true;
      e.preventDefault();
      return;
    }
    input.queue.push(action);
    if (action === 'scan') e.preventDefault();
  };
  const up = (e) => {
    const action = keyToAction(e.code);
    if (['thrust', 'left', 'right', 'brake'].includes(action)) input[action] = false;
  };
  element.addEventListener('keydown', down);
  element.addEventListener('keyup', up);
  element.addEventListener('blur', () => {
    input.thrust = false;
    input.left = false;
    input.right = false;
    input.brake = false;
  });
  return () => {
    element.removeEventListener('keydown', down);
    element.removeEventListener('keyup', up);
  };
}

export function drainQueue(input) {
  const q = input.queue.slice();
  input.queue.length = 0;
  return q;
}
