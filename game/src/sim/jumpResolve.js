// jumpResolve.js — resolving a plotted jump: pick the lane, pay the burn,
// move the ship, and leave a burn trail behind. A jump that cannot be paid
// for is refused with the reason on screen, never silently ignored.
import { doJump, jumpCost, jumpDistanceKind } from './burn.js';
import { addLog } from '../core/events.js';

export function resolveJumpClick(state, worldX, worldY) {
  const target = { x: worldX, y: worldY, name: 'PLOTTED POINT' };
  const sys = nearestSystemAt(state, worldX, worldY);
  if (sys) {
    target.x = sys.x;
    target.y = sys.y;
    target.name = sys.name;
  }
  const kind = jumpDistanceKind(state.ship.x, state.ship.y, target.x, target.y);
  const cost = jumpCost(state.ship.x, state.ship.y, target.x, target.y);
  if (state.holdWorth < cost) {
    addLog(state, 'CANNOT JUMP — NEED ' + cost + ' CHARTS IN HOLD, HAVE ' + state.holdWorth, 0);
    return { ok: false, cost, kind, reason: 'NEED ' + cost + ' CHARTS IN HOLD' };
  }
  const res = doJump(state, target);
  if (res.ok) {
    state.particles.push({ kind: 'burnTrail', x: state.ship.x, y: state.ship.y, t: 0, ttl: 1.2 });
  }
  return { ok: res.ok, cost, kind, target };
}

export function nearestSystemAt(state, x, y) {
  let best = null;
  let bestD = 320 * 320;
  for (const s of state.systems) {
    const d = (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

export function jumpTargetLabel(state, x, y) {
  const sys = nearestSystemAt(state, x, y);
  const cost = jumpCost(state.ship.x, state.ship.y, x, y);
  const name = sys ? sys.name : 'OPEN SPACE';
  return name + ' · BURN ' + cost + (cost === 1 ? ' CHART' : ' CHARTS');
}
