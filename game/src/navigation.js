// navigation.js — routes are decisions: distance costs fuel and days.
import { worldById } from './worlds.js';
export function routeBetween(fromId, toId) {
  const a = worldById(fromId); const b = worldById(toId);
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  return {
    from: a, to: b, distance: Math.round(distance),
    fuel: Math.max(4, Math.round(distance / 16)),
    days: Math.max(1, Math.round(distance / 210)),
    risk: distance > 520 ? 'HIGH' : distance > 300 ? 'MED' : 'LOW',
  };
}
export function routeFromShip(state, toId) {
  const b = worldById(toId);
  const distance = Math.hypot(b.x - state.ship.x, b.y - state.ship.y);
  return {
    to: b, distance: Math.round(distance),
    fuel: Math.max(3, Math.round(distance / 15 * state.stats.fuelFactor)),
    days: Math.max(1, Math.round(distance / 220)),
    risk: distance > 520 ? 'HIGH' : distance > 300 ? 'MED' : 'LOW',
  };
}
export function canAffordRoute(state, route) { return state.fuel >= route.fuel; }
export function bearingTo(state, world) {
  return Math.atan2(world.y - state.ship.y, world.x - state.ship.x);
}
