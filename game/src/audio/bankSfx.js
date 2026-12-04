// bankSfx.js — the bank chime: three rising notes, the sound of charts
// becoming safe. Bigger banks play louder and longer — the player hears
// the size of the bank.
import { beep } from './audio.js';

export function bankSound(amount) {
  const notes = [523, 659, 784];
  notes.forEach((n, i) => {
    setTimeout(() => beep(n, 0.22, 'sine', 0.11), i * 90);
  });
  if (amount >= 400) setTimeout(() => beep(1046, 0.4, 'sine', 0.12), 300);
}

export function buySound() {
  beep(440, 0.1, 'square', 0.06);
  setTimeout(() => beep(660, 0.14, 'square', 0.06), 70);
}

export function winSound() {
  const notes = [523, 659, 784, 1046, 1318];
  notes.forEach((n, i) => {
    setTimeout(() => beep(n, 0.35, 'triangle', 0.12), i * 130);
  });
}
