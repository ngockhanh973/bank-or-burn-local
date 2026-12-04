// pingSfx.js — the scan ping sound: a soft rising blip, higher when the
// ping lights more glints. The ping answers with sound as well as light.
import { beep } from './audio.js';

export function pingSound(litCount) {
  beep(660 + litCount * 60, 0.18, 'sine', 0.10);
  setTimeout(() => beep(880 + litCount * 60, 0.12, 'sine', 0.07), 90);
}

export function findSound(chain) {
  const base = 520 + chain * 40;
  beep(base, 0.12, 'triangle', 0.12);
  setTimeout(() => beep(base * 1.5, 0.16, 'triangle', 0.10), 80);
}

export function thrustSound() {
  beep(140, 0.08, 'sawtooth', 0.03);
}
