// state.js — one campaign state object every system reads and mutates.
import { ECONOMY, CAMPAIGN } from './config.js';
import { SAVED_BUILDS, derivedStats } from './modules.js';
import { contractAt } from './contracts.js';

export function createCampaign() {
  const levels = [2, 1, 3, 2, 2, 1];
  const stats = derivedStats(levels);
  return {
    screen: 'space', paused: false, time: 0, day: CAMPAIGN.startDay,
    budget: ECONOMY.startBudget, stars: 18, totalStars: CAMPAIGN.totalStars,
    fuel: 86, maxFuel: 120, hull: 118, maxHull: stats.maxHull, oxygen: 94,
    samples: 7, cargoSpace: stats.cargoSpace, levels, stats,
    buildName: 'SURVEYOR Mk III', builds: SAVED_BUILDS.map((b) => ({ ...b, levels: [...b.levels] })),
    contractIndex: 2, contract: contractAt(2), contractProgress: 2, contractDaysLeft: 4,
    ship: { x: 330, y: 420, vx: 26, vy: -14, angle: -0.5, thrusting: false },
    rover: { x: 240, y: 560, vx: 0, vy: 0 },
    focusWorldId: 'brinefall', landedWorldId: 'brinefall', selectedModule: 2,
    scanPulse: 0, discovered: ['vespera', 'korath', 'ilume', 'brinefall', 'thistledown', 'saffron'],
    failure: {
      title: 'LAST FAILURE · ION STORM',
      detail: '−6 samples · hull −18 · tow 1,800 cr',
      lesson: 'Lesson: sail Lv2 or wait out the storm.',
    },
    log: [
      'Found: storm-salt vents on Brinefall (+5 samples)',
      'Charted: Pale Anchor ruin moon — crew beacon heard',
      'Sold: 4 tide pearls at Vespera (+1,040 cr)',
    ],
    message: 'Contract III: rescue the Pale Anchor crew — 4 days left.',
    messageTimer: 6,
  };
}
export function applyBuild(state, build) {
  state.levels = [...build.levels];
  state.buildName = build.name;
  state.stats = derivedStats(state.levels);
  state.maxHull = state.stats.maxHull;
  state.cargoSpace = state.stats.cargoSpace;
  state.hull = Math.min(state.hull, state.maxHull);
}
export function setScreen(state, screen) { state.screen = screen; }
export function showMessage(state, text) { state.message = text; state.messageTimer = 6; }
