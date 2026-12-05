// worlds.js — the fourteen worlds of the Lantern Reach and what each hides.
// x/y are chart coordinates; going further right pays more and risks more.
export const WORLDS = [
  { id: 'vespera', name: 'VESPERA', kind: 'Ocean port', x: 120, y: 330, r: 74, c1: '#37b6ff', c2: '#0b4f8a', ring: false, gravity: 0.7, hazard: 'Calm seas', yieldName: 'Tide pearls', port: true, charted: 100, stars: 3 },
  { id: 'korath', name: 'KORATH', kind: 'Desert', x: 250, y: 180, r: 52, c1: '#ffb35c', c2: '#8a4a12', ring: false, gravity: 0.9, hazard: 'Glass storms', yieldName: 'Sun amber', port: false, charted: 72, stars: 2 },
  { id: 'ilume', name: 'ILUME', kind: 'Ice world', x: 270, y: 470, r: 48, c1: '#cfeeff', c2: '#4a7fb8', ring: true, gravity: 0.6, hazard: 'Thin ice', yieldName: 'Blue methane', port: false, charted: 64, stars: 2 },
  { id: 'brinefall', name: 'BRINEFALL', kind: 'Storm ocean', x: 400, y: 300, r: 62, c1: '#2ee6a8', c2: '#0a5c4a', ring: false, gravity: 1.0, hazard: 'Ion storms', yieldName: 'Storm salts', port: true, charted: 58, stars: 3 },
  { id: 'cindervault', name: 'CINDERVAULT', kind: 'Volcanic', x: 430, y: 120, r: 46, c1: '#ff7a4d', c2: '#6e1608', ring: false, gravity: 1.2, hazard: 'Ash plumes', yieldName: 'Ember glass', port: false, charted: 41, stars: 3 },
  { id: 'thistledown', name: 'THISTLEDOWN', kind: 'Forest', x: 520, y: 470, r: 56, c1: '#7ee787', c2: '#14532d', ring: false, gravity: 0.8, hazard: 'Spore fog', yieldName: 'Glow resin', port: false, charted: 47, stars: 3 },
  { id: 'paleanchor', name: 'PALE ANCHOR', kind: 'Ruin moon', x: 580, y: 230, r: 42, c1: '#d8d2c4', c2: '#5c574a', ring: true, gravity: 0.5, hazard: 'Falling wrecks', yieldName: 'Old charts', port: false, charted: 35, stars: 3 },
  { id: 'saffron', name: 'SAFFRON DEEP', kind: 'Gas giant', x: 680, y: 390, r: 84, c1: '#ffd166', c2: '#9a5b12', ring: true, gravity: 1.5, hazard: 'Crush depth', yieldName: 'Helium-3', port: true, charted: 39, stars: 3 },
  { id: 'nacre', name: 'NACRE', kind: 'Crystal', x: 700, y: 140, r: 44, c1: '#f2b8ff', c2: '#6d2a8a', ring: false, gravity: 0.7, hazard: 'Shard fields', yieldName: 'Prism cores', port: false, charted: 28, stars: 3 },
  { id: 'hollowmere', name: 'HOLLOWMERE', kind: 'Swamp', x: 800, y: 500, r: 50, c1: '#a3d97e', c2: '#2d4a16', ring: false, gravity: 0.9, hazard: 'Acid mist', yieldName: 'Fever orchids', port: false, charted: 22, stars: 3 },
  { id: 'emberline', name: 'EMBERLINE', kind: 'Lava coast', x: 830, y: 260, r: 48, c1: '#ff9e57', c2: '#571f06', ring: false, gravity: 1.1, hazard: 'Tide of fire', yieldName: 'Magma opals', port: false, charted: 18, stars: 3 },
  { id: 'vantareef', name: 'VANTA REEF', kind: 'Dark reef', x: 920, y: 430, r: 46, c1: '#7c8cff', c2: '#141a4d', ring: true, gravity: 0.8, hazard: 'No light', yieldName: 'Night coral', port: false, charted: 12, stars: 3 },
  { id: 'choirrock', name: 'CHOIR ROCK', kind: 'Singing stone', x: 950, y: 150, r: 40, c1: '#ffe9a8', c2: '#7a5a14', ring: false, gravity: 0.6, hazard: 'Resonance', yieldName: 'Tone crystals', port: false, charted: 9, stars: 3 },
  { id: 'lastlantern', name: 'LAST LANTERN', kind: 'Far beacon', x: 1060, y: 300, r: 58, c1: '#fff3c4', c2: '#b8860b', ring: true, gravity: 1.0, hazard: 'The long dark', yieldName: 'Lantern heart', port: false, charted: 0, stars: 5 },
];
export function worldById(id) { return WORLDS.find((w) => w.id === id) || WORLDS[0]; }
export function nearestWorld(x, y) {
  let best = WORLDS[0]; let bestD = Infinity;
  for (const w of WORLDS) { const d = Math.hypot(w.x - x, w.y - y); if (d < bestD) { bestD = d; best = w; } }
  return { world: best, distance: bestD };
}
export function chartProgress() {
  const done = WORLDS.reduce((sum, w) => sum + w.charted, 0);
  return Math.round(done / WORLDS.length);
}
