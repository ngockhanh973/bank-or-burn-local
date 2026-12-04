// particles.js — short-lived particles: gold find bursts, thrust smoke,
// burn-trail embers, strand debris (chain links falling). Particles are
// visual only; they never change a number.
export function spawnFindBurst(state, x, y, value) {
  for (let i = 0; i < 18; i += 1) {
    const a = state.rng.next() * Math.PI * 2;
    const sp = 40 + state.rng.next() * 120;
    state.particles.push({
      kind: 'spark', x, y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      t: 0, ttl: 0.7 + state.rng.next() * 0.4,
      size: 2 + state.rng.next() * 3, color: '#F5B942',
    });
  }
}

export function spawnThrustSmoke(state, x, y, angle) {
  state.particles.push({
    kind: 'smoke', x, y,
    vx: -Math.cos(angle) * 60 + (state.rng.next() - 0.5) * 30,
    vy: -Math.sin(angle) * 60 + (state.rng.next() - 0.5) * 30,
    t: 0, ttl: 0.5, size: 5 + state.rng.next() * 4, color: '#FAD98A',
  });
}

export function spawnStrandDebris(state, x, y) {
  for (let i = 0; i < 12; i += 1) {
    const a = state.rng.next() * Math.PI * 2;
    state.particles.push({
      kind: 'link', x, y,
      vx: Math.cos(a) * 90, vy: Math.sin(a) * 90 - 40,
      t: 0, ttl: 1.4, size: 6, color: '#E4572E', rot: state.rng.next() * Math.PI,
    });
  }
}

export function updateParticles(state, dt) {
  for (const p of state.particles) {
    p.t += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 1 - 1.4 * dt;
    p.vy *= 1 - 1.4 * dt;
  }
  state.particles = state.particles.filter((p) => p.t < p.ttl);
}

export function particleAlpha(p) {
  return Math.max(0, 1 - p.t / p.ttl);
}
