// systems.js — the 24 systems of the Fog-Shoal Nebula. Each system has its
// own name, world look, fog tier and one line of flavour, so no two places
// on the star chart read as the same dot. Positions are seeded, so the map
// is identical every run of the same seed.
import { SYSTEMS_COUNT, WORLD_W, WORLD_H } from '../core/constants.js';

const SYSTEM_DEFS = [
  { name: 'MERROW', look: 'ocean', tier: 1, flavor: 'A sea that never learned to be still.' },
  { name: 'EMBERFALL', look: 'lava', tier: 2, flavor: 'Crust 61% molten — the ground glows back.' },
  { name: 'HOLLOW MOON', look: 'dead', tier: 1, flavor: '41 craters, each one a held breath.' },
  { name: 'GOLDEN DRIFT', look: 'ringed', tier: 2, flavor: 'Rings wide enough to lose a fleet in.' },
  { name: 'TIDEGLASS', look: 'ocean', tier: 3, flavor: 'Waves frozen mid-break, lit from inside.' },
  { name: 'THE PATIENT EYE', look: 'storm', tier: 4, flavor: 'A storm that has watched one spot for nine hundred years.' },
  { name: 'SABLELIGHT', look: 'ice', tier: 3, flavor: 'Crystals sing when the fog thins.' },
  { name: 'BRINEGATE', look: 'ocean', tier: 2, flavor: 'Salt arches over a drowned road.' },
  { name: 'CINDERWICK', look: 'lava', tier: 3, flavor: 'Embers drift upward like slow snow.' },
  { name: 'VELVETFALL', look: 'nebula', tier: 1, flavor: 'The fog here falls like velvet.' },
  { name: 'DRIFTSPIRE', look: 'ice', tier: 4, flavor: 'Spires of frozen light, leaning into the wind.' },
  { name: 'TIDEDEEP', look: 'ocean', tier: 4, flavor: 'Something below keeps the tide on time.' },
  { name: 'SALTSPIRE', look: 'dead', tier: 1, flavor: 'White towers where a sea used to be.' },
  { name: 'HOLLOW STAR', look: 'dead', tier: 5, flavor: 'A dead star, still warm to the charts.' },
  { name: 'KEPLER’S REST', look: 'ringed', tier: 3, flavor: 'The rings hum one low note.' },
  { name: 'MURKWAKE', look: 'nebula', tier: 5, flavor: 'The fog is thickest where the charts are richest.' },
  { name: 'LANTERN WAKE', look: 'nebula', tier: 2, flavor: 'Old lantern-light, still burning in the mist.' },
  { name: 'FROSTBITE', look: 'ice', tier: 4, flavor: 'Cold that bites through hull paint.' },
  { name: 'ASHEN CHOIR', look: 'storm', tier: 5, flavor: 'The wind here sings in four-part harmony.' },
  { name: 'PALE HARBOUR', look: 'dead', tier: 2, flavor: 'Every runner stops here once. Most leave.' },
  { name: 'GLOAMREACH', look: 'ringed', tier: 4, flavor: 'Dusk that never quite arrives.' },
  { name: 'SUNDERED VEIL', look: 'storm', tier: 5, flavor: 'The veil tore here first. It never healed.' },
  { name: 'QUIET ANCHOR', look: 'ice', tier: 1, flavor: 'The calmest water in the Shoal.' },
  { name: 'FIRST LIGHT', look: 'nebula', tier: 1, flavor: 'Where the lantern star was first lit.' },
];

export function buildSystems(rng) {
  const placed = [];
  const systems = SYSTEM_DEFS.map((def, i) => {
    let x = 0;
    let y = 0;
    let tries = 0;
    do {
      x = rng.range(220, WORLD_W - 220);
      y = rng.range(200, WORLD_H - 200);
      tries += 1;
    } while (tries < 60 && placed.some((p) => (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y) < 520 * 520));
    placed.push({ x, y });
    return {
      id: i,
      name: def.name,
      look: def.look,
      tier: def.tier,
      flavor: def.flavor,
      x: Math.round(x),
      y: Math.round(y),
      radius: def.look === 'ringed' ? 74 : def.look === 'storm' ? 66 : 54,
      visited: false,
      foundCount: 0,
    };
  });
  if (systems.length !== SYSTEMS_COUNT) throw new Error('systems count drift');
  return systems;
}

export function systemById(state, id) {
  return state.systems[id];
}

export function nearestSystem(state, x, y) {
  let best = null;
  let bestD = Infinity;
  for (const s of state.systems) {
    const d = (s.x - x) * (s.x - x) + (s.y - y) * (s.y - y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

export function systemsInFogTier(state, tier) {
  return state.systems.filter((s) => s.tier === tier);
}

export function visitedSystems(state) {
  return state.systems.filter((s) => s.visited);
}
