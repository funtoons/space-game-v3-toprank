// main.js — boot, the frame loop, and routing clicks to the right screen.
import { createCampaign } from './state.js';
import { createInput } from './input.js';
import { stepShip } from './physics.js';
import { stepRover } from './surface.js';
import { handleAction, upgradeModule, setCourse } from './actions.js';
import { drawSpaceScreen } from './render-space.js';
import { drawMapScreen, worldAtChartPoint } from './render-map.js';
import { drawOutfitterScreen, moduleAtPoint } from './render-outfitter.js';
import { drawSurfaceScreen } from './render-surface.js';
import { applyShotPreset, shotFromUrl } from './screens.js';
import { loadCampaign } from './storage.js';
import { tickContractDay } from './missions.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createCampaign();
const shot = shotFromUrl();
if (!shot) loadCampaign(state);
applyShotPreset(state, shot);

const input = createInput(canvas,
  (action) => handleAction(state, action),
  (x, y) => {
    if (state.screen === 'map') {
      const world = worldAtChartPoint(x, y);
      if (world) setCourse(state, world);
    } else if (state.screen === 'outfit') {
      const index = moduleAtPoint(x, y);
      if (index >= 0) upgradeModule(state, index);
    } else if (state.screen === 'space') {
      state.ship.angle = Math.atan2(y - state.ship.y, x - state.ship.x);
    }
  });

let last = performance.now();
let dayClock = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!state.paused) {
    state.time += dt;
    if (state.messageTimer > 0) state.messageTimer -= dt;
    if (state.scanPulse > 0) state.scanPulse = Math.max(0, state.scanPulse - dt * 0.8);
    if (state.screen === 'space') stepShip(state, input, dt);
    if (state.screen === 'surface') stepRover(state, input, dt);
    dayClock += dt;
    if (dayClock > 45) { dayClock = 0; tickContractDay(state); }
  }
  if (state.screen === 'map') drawMapScreen(ctx, state);
  else if (state.screen === 'outfit') drawOutfitterScreen(ctx, state);
  else if (state.screen === 'surface') drawSurfaceScreen(ctx, state);
  else drawSpaceScreen(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
