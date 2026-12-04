// beaconRender.js — painting beacons: a lamp tower with a rotating beam,
// a warm glow, a name plate and a doom countdown when the fog is close.
// A doomed beacon is painted dark with a coral X so the loss is visible
// before the forecast ever says it.
import { PALETTE } from '../core/config.js';
import { drawBeaconGlow } from '../entities/lantern.js';
import { beaconStatusText, beaconStatusColor, beaconBeamAngle } from '../entities/beaconEnt.js';

export function drawBeacon(ctx, state, beacon, showLabels) {
  const sx = beacon.x - state.camera.x;
  const sy = beacon.y - state.camera.y;
  if (sx < -260 || sx > 1540 || sy < -260 || sy > 980) return;
  if (!beacon.doomed) drawBeaconGlow(ctx, sx, sy, beacon.home ? 220 : 170, state.time, beacon.lampPhase);
  const beam = beaconBeamAngle(state, beacon);
  if (!beacon.doomed) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = PALETTE.goldPale;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.arc(sx, sy, 260, beam - 0.12, beam + 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = beacon.doomed ? '#3A2A24' : '#2A2118';
  ctx.strokeStyle = beacon.doomed ? PALETTE.coral : PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx - 8, sy + 26);
  ctx.lineTo(sx - 4, sy - 18);
  ctx.lineTo(sx + 4, sy - 18);
  ctx.lineTo(sx + 8, sy + 26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = beacon.doomed ? PALETTE.coral : '#FFF6DC';
  ctx.beginPath();
  ctx.arc(sx, sy - 26, 9, 0, Math.PI * 2);
  ctx.fill();
  if (beacon.doomed) {
    ctx.strokeStyle = PALETTE.coral;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx - 14, sy - 40);
    ctx.lineTo(sx + 14, sy - 12);
    ctx.moveTo(sx + 14, sy - 40);
    ctx.lineTo(sx - 14, sy - 12);
    ctx.stroke();
  }
  if (showLabels === false) return;
  ctx.font = 'bold 16px Trebuchet MS, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = beaconStatusColor(state, beacon);
  const labelX = Math.max(70, Math.min(sx, 1110));
  ctx.fillText(beacon.name, labelX, sy + 52);
  if (state.shotNumber) return;
  ctx.font = '12px Trebuchet MS, sans-serif';
  ctx.fillStyle = 'rgba(242,232,213,0.75)';
  ctx.fillText(beaconStatusText(state, beacon), labelX, sy + 70);
}

export function drawBeacons(ctx, state, showLabels) {
  for (const b of state.beacons) drawBeacon(ctx, state, b, showLabels);
}
