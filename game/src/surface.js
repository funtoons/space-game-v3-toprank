// surface.js — landing sites and the rover that works them.
import { makeRng, rngRange, seedFromName } from './rng.js';
export function surfaceSites(world) {
  const rng = makeRng(seedFromName(world.name));
  const kinds = [world.yieldName, 'Ancient marker', 'Sample bed', 'Crew beacon', 'Crystal vent'];
  return kinds.map((kind, i) => ({
    kind, x: 150 + i * 235 + rngRange(rng, -30, 30),
    y: 498 + rngRange(rng, -16, 20), value: 2 + Math.floor(rng() * 4),
    done: i < 2,
  }));
}
export function stepRover(state, input, dt) {
  const rover = state.rover;
  if (input.left) rover.vx -= 260 * dt;
  if (input.right) rover.vx += 260 * dt;
  rover.vx *= 1 - 2.4 * dt;
  rover.x = Math.max(70, Math.min(1210, rover.x + rover.vx * dt));
  state.oxygen = Math.max(0, state.oxygen - dt * 0.55);
  return rover.x;
}
export function collectAtSite(state, sites) {
  const site = sites.find((s) => !s.done && Math.abs(s.x - state.rover.x) < 46);
  if (!site) return null;
  const room = state.cargoSpace - state.samples;
  const taken = Math.min(room, site.value);
  if (taken <= 0) return { site, taken: 0, full: true };
  site.done = true;
  state.samples += taken;
  return { site, taken, full: false };
}
