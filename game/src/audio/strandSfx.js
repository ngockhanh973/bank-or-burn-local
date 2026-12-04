// strandSfx.js — the strand sting: a low falling tone, the sound of the
// chain breaking. One sound, unmistakable, never used for anything else.
import { sweep, beep } from './audio.js';

export function strandSound() {
  sweep(320, 70, 0.9, 'sawtooth');
  setTimeout(() => beep(55, 0.5, 'sine', 0.14), 200);
}

export function fogHorn() {
  sweep(180, 120, 1.4, 'sine');
}

export function doomSound() {
  beep(98, 0.8, 'triangle', 0.12);
  setTimeout(() => beep(92, 0.8, 'triangle', 0.10), 400);
}
