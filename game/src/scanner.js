// scanner.js — a scan that answers: sites, hazards and chart progress.
import { worldById } from './worlds.js';
import { logCharted, logDiscovery } from './logbook.js';
const SITE_KINDS = ['vents', 'ruin arches', 'crystal beds', 'wreck beacon', 'ice geysers', 'orchid grove'];
export function scanWorld(state, worldId) {
  const world = worldById(worldId);
  state.scanPulse = 1;
  const found = state.stats.scanSites;
  const gain = Math.min(100 - world.charted, 6 + found * 5);
  world.charted += gain;
  if (!state.discovered.includes(world.id)) state.discovered.push(world.id);
  const kind = SITE_KINDS[Math.abs(world.name.length + found) % SITE_KINDS.length];
  logDiscovery(state, world, kind, '+' + gain + '% charted');
  if (world.charted >= 100) logCharted(state, world);
  return { found, gain, kind, world };
}
export function scanSummary(result) {
  return 'Scan: ' + result.found + ' sites on ' + result.world.name +
    ' — charted ' + result.world.charted + '%, hazard: ' + result.world.hazard;
}
