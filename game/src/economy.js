// economy.js — budget, fuel, repairs and sample sales at ports.
import { ECONOMY } from './config.js';
import { logSale } from './logbook.js';
export function spend(state, amount, what) {
  if (state.budget < amount) return false;
  state.budget -= amount;
  return true;
}
export function earn(state, amount) { state.budget += amount; }
export function refuelAtPort(state) {
  const missing = state.maxFuel - state.fuel;
  const cost = Math.min(state.budget, Math.round(missing * ECONOMY.fuelPrice));
  const bought = Math.floor(cost / ECONOMY.fuelPrice);
  state.fuel += bought; state.budget -= bought * ECONOMY.fuelPrice;
  return { bought, cost: bought * ECONOMY.fuelPrice };
}
export function repairAtPort(state) {
  const missing = state.maxHull - state.hull;
  const cost = Math.min(state.budget, Math.round(missing * ECONOMY.repairPrice));
  const fixed = Math.floor(cost / ECONOMY.repairPrice);
  state.hull += fixed; state.budget -= fixed * ECONOMY.repairPrice;
  return { fixed, cost: fixed * ECONOMY.repairPrice };
}
export function sellSamples(state) {
  const price = ECONOMY.samplePrice + state.stats.sampleBonus;
  const total = state.samples * price;
  if (state.samples > 0) logSale(state, state.samples + ' samples', total);
  state.budget += total;
  const sold = state.samples; state.samples = 0;
  return { sold, total, price };
}
export function budgetWarning(state) {
  if (state.budget < ECONOMY.rescueFee) return 'BUDGET LOW — one failure ends the campaign';
  if (state.fuel < 20) return 'FUEL LOW — refuel at a port world';
  return '';
}
