// modules.js — ship modules: six slots, three levels, real trade-offs.
export const MODULES = [
  { slot: 'ENGINE', name: 'Ion Lantern', icon: '▲', effect: '+38 thrust / level', costs: [0, 1600, 3400], stat: 'thrust' },
  { slot: 'HULL', name: 'Plated Keel', icon: '⬢', effect: '+30 hull / level', costs: [0, 1400, 3000], stat: 'hull' },
  { slot: 'SCANNER', name: 'Deep Scanner', icon: '◎', effect: '+1 site found / scan', costs: [0, 1800, 3800], stat: 'scan' },
  { slot: 'CARGO', name: 'Cold Cargo', icon: '▦', effect: '+6 sample space / level', costs: [0, 900, 2100], stat: 'cargo' },
  { slot: 'LAB', name: 'Field Lab', icon: '✚', effect: '+90 cr per sample / level', costs: [0, 1500, 3200], stat: 'lab' },
  { slot: 'SAIL', name: 'Solar Sail', icon: '✦', effect: '−18% fuel burn / level', costs: [0, 1200, 2600], stat: 'sail' },
];
export function moduleLevelCost(module, level) { return module.costs[level] || 0; }
export function buildCost(levels) {
  return MODULES.reduce((sum, m, i) => sum + m.costs.slice(0, levels[i]).reduce((a, b) => a + b, 0), 0);
}
export function derivedStats(levels) {
  return {
    thrust: 150 + levels[0] * 38,
    maxHull: 100 + levels[1] * 30,
    scanSites: 1 + levels[2],
    cargoSpace: 8 + levels[3] * 6,
    sampleBonus: levels[4] * 90,
    fuelFactor: 1 - levels[5] * 0.18,
  };
}
export const SAVED_BUILDS = [
  { name: 'SURVEYOR Mk III', levels: [2, 1, 3, 2, 2, 1], note: 'Balanced charting' },
  { name: 'STORM RUNNER', levels: [3, 3, 1, 1, 0, 2], note: 'Fast + tough' },
  { name: 'DEEP CARTOGRAPHER', levels: [1, 2, 3, 3, 3, 3], note: 'Far + rich' },
];
