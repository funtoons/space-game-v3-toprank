// screens.js — screen names and the rich mid-campaign states for screenshots.
export const SCREEN_NAMES = {
  space: 'IN FLIGHT', map: 'STAR CHART', outfit: 'OUTFITTER', surface: 'SURFACE',
};
export function applyShotPreset(state, shot) {
  if (!shot) return state;
  state.paused = true;
  state.time = 12.5;
  if (shot === 'cover' || shot === 'space') {
    state.screen = 'space';
    state.ship = { x: 218, y: 478, vx: 0, vy: 0, angle: -0.52, thrusting: true };
  } else if (shot === 'outfit') {
    state.screen = 'outfit'; state.selectedModule = 2;
  } else if (shot === 'map') {
    state.screen = 'map';
  } else if (shot === 'surface') {
    state.screen = 'surface';
    state.rover.x = 470; state.oxygen = 94;
  }
  return state;
}
export function shotFromUrl() {
  try { return new URLSearchParams(window.location.search).get('shot'); }
  catch (err) { return null; }
}
