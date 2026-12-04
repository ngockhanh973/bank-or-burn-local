// ship.js — the ship's flight model. Thrust accelerates along the nose,
// turn rate is fixed, brake damps velocity, and the ship always drifts a
// little: space has no friction, only fog. Speed is capped so the camera
// and the fog wall stay readable.
import { clamp, turnToward } from '../core/math2d.js';
import { drainThrustOil, drainBrakeOil, oilCapacity } from '../sim/oil.js';
import { thrustPower } from '../sim/refitApply.js';
import { applyFogDrift } from '../sim/fog.js';

const THRUST_ACCEL = 300;
const TURN_RATE = 3.4;
const MAX_SPEED = 380;
const DRAG = 0.12;

export function updateShip(state, input, dt) {
  const ship = state.ship;
  const prevX = ship.x;
  const prevY = ship.y;
  if (input.left) ship.angle -= TURN_RATE * dt;
  if (input.right) ship.angle += TURN_RATE * dt;
  ship.thrust = false;
  if (input.thrust && state.oil > 0) {
    const power = THRUST_ACCEL * thrustPower(state);
    ship.vx += Math.cos(ship.angle) * power * dt;
    ship.vy += Math.sin(ship.angle) * power * dt;
    drainThrustOil(state, dt);
    ship.thrust = true;
  }
  if (input.brake) {
    ship.vx *= Math.max(0, 1 - 2.2 * dt);
    ship.vy *= Math.max(0, 1 - 2.2 * dt);
    drainBrakeOil(state, dt);
    ship.brake = true;
  } else {
    ship.brake = false;
  }
  applyFogDrift(state, dt, state.fogTierAtShip);
  const speed = Math.sqrt(ship.vx * ship.vx + ship.vy * ship.vy);
  if (speed > MAX_SPEED) {
    ship.vx = (ship.vx / speed) * MAX_SPEED;
    ship.vy = (ship.vy / speed) * MAX_SPEED;
  }
  ship.vx *= Math.max(0, 1 - DRAG * dt);
  ship.vy *= Math.max(0, 1 - DRAG * dt);
  ship.x = clamp(ship.x + ship.vx * dt, 60, state.worldW - 60);
  ship.y = clamp(ship.y + ship.vy * dt, 60, state.worldH - 60);
  const moved = Math.sqrt((ship.x - prevX) ** 2 + (ship.y - prevY) ** 2);
  state.stats.distanceFlown += moved;
  updateCamera(state, dt);
}

export function updateCamera(state, dt) {
  const tx = state.ship.x - 640;
  const ty = state.ship.y - 360;
  const k = Math.min(1, dt * 4);
  state.camera.x += (tx - state.camera.x) * k;
  state.camera.y += (ty - state.camera.y) * k;
}

export function shipSpeed(state) {
  return Math.sqrt(state.ship.vx * state.ship.vx + state.ship.vy * state.ship.vy);
}

export function shipIsDrifting(state) {
  return state.oil <= 0 && shipSpeed(state) > 20;
}

export function setShipPose(state, x, y, angle) {
  state.ship.x = x;
  state.ship.y = y;
  state.ship.angle = angle;
  state.ship.vx = 0;
  state.ship.vy = 0;
  state.camera.x = x - 640;
  state.camera.y = y - 360;
}
