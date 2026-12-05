// config.js — every tuning number for Starward Cartographer in one place.
export const VIEW = { width: 1280, height: 720 };
export const SHIP = {
  thrust: 150,          // px/s^2 at full burn, before engine modules
  turnRate: 2.6,        // rad/s when steering with A / D
  maxSpeed: 340,        // soft cap; drift above it decays slowly
  fuelPerSecond: 1.15,  // fuel burned while thrusting
  dockRadius: 118,      // px from a world centre where landing opens
  dockSpeed: 95,        // faster than this and landing is refused
};
export const ECONOMY = {
  startBudget: 12480,   // credits on the campaign ledger
  fuelPrice: 14,        // credits per fuel unit at a port
  repairPrice: 22,      // credits per hull point at a port
  rescueFee: 1800,      // what a failed expedition costs to tow home
  samplePrice: 260,     // credits per analysed sample sold
};
export const CAMPAIGN = {
  totalStars: 42,       // chart stars across all fourteen worlds
  startDay: 47,         // the ledger opens mid-campaign, not at zero
  contractTiers: 5,     // Survey, Sample, Rescue, Deep Chart, Last Lantern
};
export const COLORS = {
  ink: '#eaf4ff', dim: '#9fc3e8', faint: '#5f7fa6',
  amber: '#ffc857', coral: '#ff7a66', teal: '#3ee6c4',
  violet: '#b79cff', panel: 'rgba(8,20,40,0.88)', edge: 'rgba(126,184,240,0.45)',
};
export const KEYS_HELP = 'W thrust · A/D steer · E scan · L land · M chart · O outfitter · B builds · P pause';
