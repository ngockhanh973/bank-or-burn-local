// worldLooks.js — how each world type is painted. No two worlds are the
// same flat circle: a ringed giant has bands and a ring, a lava world has
// glowing cracks, an ocean world has wave strokes, an ice orb has crystal
// facets, a dead moon has countable craters, a storm world has a spiral eye.
import { PALETTE } from '../core/config.js';

export const WORLD_LOOKS = {
  ringed: {
    base: '#C98A4B', bands: ['#E8B878', '#A86A2E', '#F0D09A', '#8A5A22'],
    ring: PALETTE.goldPale, glow: PALETTE.gold, label: 'RINGED GIANT',
  },
  lava: {
    base: '#3A1A12', bands: ['#E4572E', '#F5B942', '#B23A17', '#7A2A10'],
    ring: null, glow: '#E4572E', label: 'LAVA WORLD',
  },
  ocean: {
    base: '#145E6B', bands: ['#2E8B85', '#7ED9D2', '#0E3A3A', '#4FB3A9'],
    ring: null, glow: '#2E8B85', label: 'OCEAN WORLD',
  },
  ice: {
    base: '#BFD9E8', bands: ['#E8F4FA', '#8FB8D4', '#D8ECF5', '#6C9AB8'],
    ring: null, glow: '#D8ECF5', label: 'ICE ORB',
  },
  dead: {
    base: '#8A8578', bands: ['#6E695E', '#A8A294', '#5E594F', '#B8B2A2'],
    ring: null, glow: '#D8C9A8', label: 'DEAD MOON',
  },
  storm: {
    base: '#4A3A6B', bands: ['#6C5CE7', '#8A7AE8', '#3A2A5E', '#A89AE8'],
    ring: null, glow: '#8A7AE8', label: 'STORM WORLD',
  },
  nebula: {
    base: '#2A2A5E', bands: ['#6C5CE7', '#2E8B85', '#F5B942', '#4A3A6B'],
    ring: null, glow: '#6C5CE7', label: 'NEBULA KNOT',
  },
};

export function lookFor(type) {
  return WORLD_LOOKS[type] || WORLD_LOOKS.dead;
}

export function worldLabel(type) {
  return lookFor(type).label;
}

export function worldPalette(type) {
  const look = lookFor(type);
  return { base: look.base, bands: look.bands, glow: look.glow };
}

export function craterCountFor(system) {
  return 7 + (system.id % 9);
}

export function bandCountFor(system) {
  return 3 + (system.id % 3);
}
