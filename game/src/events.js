// events.js — hazards that change the next move, never random punishment.
import { makeRng, pickFrom } from './rng.js';
import { addLog } from './logbook.js';
const EVENTS = [
  { name: 'Ion storm', hull: -12, fuel: -6, text: 'Ion storm — hull −12, fuel −6. Sail or shelter.' },
  { name: 'Derelict cache', hull: 0, fuel: 14, text: 'Derelict cache — salvaged +14 fuel.' },
  { name: 'Comet tail', hull: -6, fuel: 0, text: 'Comet tail grit — hull −6. Slow down near ice.' },
  { name: 'Chart fragment', hull: 0, fuel: 0, text: 'Chart fragment recovered — a far route is safer.' },
];
export function rollEvent(state, world) {
  const rng = makeRng(state.day * 7919 + world.name.length * 131);
  if (rng() > 0.42) return null;
  const event = pickFrom(rng, EVENTS);
  state.hull = Math.max(0, state.hull + event.hull);
  state.fuel = Math.max(0, Math.min(state.maxFuel, state.fuel + event.fuel));
  addLog(state, event.text);
  return event;
}
export function hazardWarning(world) {
  return 'Hazard: ' + world.hazard + ' — gravity ' + world.gravity.toFixed(1) + 'g';
}
