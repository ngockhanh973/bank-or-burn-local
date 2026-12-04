// audio.js — tiny WebAudio synth: no audio files, no network, just
// oscillators. The game is quiet by default until the first interaction
// (browser autoplay rules), then every find, bank and strand has a sound.
let AC = null;
let MUTED = false;

export function audioContext() {
  if (AC) return AC;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    AC = new Ctx();
  } catch (e) {
    AC = null;
  }
  return AC;
}

export function unlockAudio() {
  const ac = audioContext();
  if (ac && ac.state === 'suspended') ac.resume();
}

export function setMuted(m) {
  MUTED = m;
}

export function isMuted() {
  return MUTED;
}

export function beep(freq, dur, type, gain) {
  if (MUTED) return;
  const ac = audioContext();
  if (!ac) return;
  try {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + dur);
  } catch (e) {
    /* audio is decoration, never fatal */
  }
}

export function sweep(from, to, dur, type) {
  if (MUTED) return;
  const ac = audioContext();
  if (!ac) return;
  try {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type || 'triangle';
    o.frequency.setValueAtTime(from, ac.currentTime);
    o.frequency.exponentialRampToValueAtTime(to, ac.currentTime + dur);
    g.gain.setValueAtTime(0.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    o.connect(g);
    g.connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + dur);
  } catch (e) {
    /* ignore */
  }
}
