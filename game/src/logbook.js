// logbook.js — the discovery log the whole campaign is judged by.
export function addLog(state, text) {
  state.log.unshift(text);
  if (state.log.length > 6) state.log.length = 6;
}
export function logDiscovery(state, world, what, gain) {
  addLog(state, 'Found: ' + what + ' on ' + world.name.toLowerCase() + ' (' + gain + ')');
}
export function logCharted(state, world) {
  addLog(state, 'Charted: ' + world.name.toLowerCase() + ' — ' + world.charted + '% mapped, ' + world.yieldName.toLowerCase() + ' here');
}
export function logSale(state, what, creditsEarned) {
  addLog(state, 'Sold: ' + what + ' (+' + creditsEarned.toLocaleString('en-US') + ' cr)');
}
export function recentLog(state, count) { return state.log.slice(0, count); }
