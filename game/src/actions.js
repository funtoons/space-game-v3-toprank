// actions.js — what each key and click does to the campaign.
import { worldById } from './worlds.js';
import { scanWorld, scanSummary } from './scanner.js';
import { refuelAtPort, repairAtPort, sellSamples, spend } from './economy.js';
import { advanceContract, failExpedition } from './missions.js';
import { collectAtSite, surfaceSites } from './surface.js';
import { MODULES, moduleLevelCost, derivedStats } from './modules.js';
import { applyBuild, showMessage } from './state.js';
import { saveCampaign } from './storage.js';
import { rollEvent } from './events.js';
import { scanSound, landSound, failSound, unlockAudio } from './audio.js';

export function handleAction(state, action) {
  unlockAudio();
  if (action === 'pause') { state.paused = !state.paused; showMessage(state, state.paused ? 'Paused — P to resume' : 'Flying'); }
  else if (action === 'map') state.screen = state.screen === 'map' ? 'space' : 'map';
  else if (action === 'outfit' || action === 'builds') state.screen = state.screen === 'outfit' ? 'space' : 'outfit';
  else if (action === 'space') state.screen = 'space';
  else if (action.startsWith('build')) {
    const build = state.builds[Number(action.slice(5))];
    if (build) { applyBuild(state, build); showMessage(state, 'Build loaded: ' + build.name); }
  } else if (action === 'scan') doScan(state);
  else if (action === 'land') doLandOrLift(state);
  else if (action === 'refuel') doPortServices(state);
  saveCampaign(state);
}
function doScan(state) {
  if (state.screen === 'surface') { doCollect(state); return; }
  const result = scanWorld(state, state.focusWorldId);
  scanSound();
  showMessage(state, scanSummary(result));
  if (state.focusWorldId === state.contract.target) advanceContract(state, 1, 'Scanned ' + result.world.name);
  const event = rollEvent(state, result.world);
  if (event && state.hull <= 20) { failExpedition(state, event.name, 4); failSound(); }
}
function doLandOrLift(state) {
  if (state.screen === 'surface') {
    state.screen = 'space'; state.oxygen = 100;
    showMessage(state, 'Lifted off — samples aboard: ' + state.samples);
    return;
  }
  const world = worldById(state.focusWorldId);
  const distance = Math.hypot(state.ship.x - 428, state.ship.y - 356);
  const speed = Math.hypot(state.ship.vx, state.ship.vy);
  if (distance < 300 && speed < 170) {
    state.screen = 'surface'; state.landedWorldId = world.id;
    landSound();
    showMessage(state, 'Landed on ' + world.name + ' — drive to a flag, press E');
    if (world.id === state.contract.target) advanceContract(state, 1, 'Landed at ' + world.name);
  } else {
    showMessage(state, 'Too far or too fast to land — brake with S near ' + world.name);
  }
}
function doCollect(state) {
  const world = worldById(state.landedWorldId);
  const result = collectAtSite(state, surfaceSites(world));
  if (!result) { showMessage(state, 'No site here — drive to a flag'); return; }
  if (result.full) { showMessage(state, 'Cargo full — sell samples at a port'); return; }
  showMessage(state, 'Collected +' + result.taken + ' ' + result.site.kind.toLowerCase());
  if (world.id === state.contract.target) advanceContract(state, 1, 'Recovered at ' + world.name);
}
function doPortServices(state) {
  const world = worldById(state.focusWorldId);
  if (!world.port) { showMessage(state, world.name + ' has no port — try Vespera or Brinefall'); return; }
  const sold = sellSamples(state);
  const fuel = refuelAtPort(state);
  const fixed = repairAtPort(state);
  showMessage(state, 'Port: sold ' + sold.sold + ' (+' + sold.total + ' cr), fuel +' + fuel.bought + ', hull +' + fixed.fixed);
}
export function upgradeModule(state, index) {
  const module = MODULES[index];
  state.selectedModule = index;
  if (state.levels[index] >= 3) { showMessage(state, module.name + ' is already level 3'); return false; }
  const cost = moduleLevelCost(module, state.levels[index]);
  if (!spend(state, cost, module.name)) { showMessage(state, 'Not enough budget for ' + module.name); return false; }
  state.levels[index] += 1;
  state.stats = derivedStats(state.levels);
  state.maxHull = state.stats.maxHull; state.cargoSpace = state.stats.cargoSpace;
  state.buildName = 'CUSTOM BUILD';
  showMessage(state, module.name + ' upgraded to level ' + state.levels[index]);
  saveCampaign(state);
  return true;
}
export function setCourse(state, world) {
  state.focusWorldId = world.id;
  state.screen = 'space';
  state.ship.angle = -0.5;
  showMessage(state, 'Course set: ' + world.name + ' — ' + world.hazard.toLowerCase() + ' ahead');
}
