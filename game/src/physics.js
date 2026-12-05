// physics.js — thrust, drift and gravity wells you can feel.
import { SHIP, VIEW } from './config.js';
import { WORLDS } from './worlds.js';
export function stepShip(state, input, dt) {
  const ship = state.ship;
  if (input.left) ship.angle -= SHIP.turnRate * dt;
  if (input.right) ship.angle += SHIP.turnRate * dt;
  ship.thrusting = Boolean(input.thrust && state.fuel > 0);
  if (ship.thrusting) {
    ship.vx += Math.cos(ship.angle) * state.stats.thrust * dt;
    ship.vy += Math.sin(ship.angle) * state.stats.thrust * dt;
    state.fuel = Math.max(0, state.fuel - SHIP.fuelPerSecond * state.stats.fuelFactor * dt * 4);
  }
  if (input.brake) { ship.vx *= 1 - 1.6 * dt; ship.vy *= 1 - 1.6 * dt; }
  for (const w of WORLDS) {
    const dx = w.x - ship.x; const dy = w.y - ship.y;
    const d2 = dx * dx + dy * dy;
    if (d2 < 260 * 260 && d2 > 900) {
      const pull = (w.gravity * 5200) / d2;
      ship.vx += (dx / Math.sqrt(d2)) * pull * dt * 10;
      ship.vy += (dy / Math.sqrt(d2)) * pull * dt * 10;
    }
  }
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > SHIP.maxSpeed) { ship.vx *= SHIP.maxSpeed / speed; ship.vy *= SHIP.maxSpeed / speed; }
  ship.x += ship.vx * dt; ship.y += ship.vy * dt;
  ship.x = Math.max(30, Math.min(VIEW.width - 30, ship.x));
  ship.y = Math.max(96, Math.min(VIEW.height - 110, ship.y));
  return speed;
}
export function shipSpeed(state) { return Math.round(Math.hypot(state.ship.vx, state.ship.vy)); }
export function canLand(state, world) {
  const d = Math.hypot(world.x - state.ship.x, world.y - state.ship.y);
  return d < SHIP.dockRadius + world.r && shipSpeed(state) < SHIP.dockSpeed;
}
