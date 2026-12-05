// missions.js — contract progress, completion pay and failure reports.
import { contractAt, contractPayout } from './contracts.js';
import { ECONOMY } from './config.js';
import { addLog } from './logbook.js';
export function advanceContract(state, amount, what) {
  state.contractProgress += amount;
  addLog(state, what + ' — contract ' + state.contractProgress + '/' + state.contract.needCount);
  if (state.contractProgress >= state.contract.needCount) return completeContract(state);
  return null;
}
export function completeContract(state) {
  const pay = contractPayout(state.contract, state.contract.days - state.contractDaysLeft);
  state.budget += pay;
  state.stars += state.contract.stars;
  addLog(state, 'Contract done: +' + pay.toLocaleString('en-US') + ' cr, ★ +' + state.contract.stars);
  state.contractIndex = Math.min(state.contractIndex + 1, 4);
  state.contract = contractAt(state.contractIndex);
  state.contractProgress = 0;
  state.contractDaysLeft = state.contract.days;
  return { pay, stars: state.contract.stars };
}
export function failExpedition(state, cause, lostSamples) {
  const hullLoss = 18;
  state.samples = Math.max(0, state.samples - lostSamples);
  state.hull = Math.max(12, state.hull - hullLoss);
  state.budget = Math.max(0, state.budget - ECONOMY.rescueFee);
  state.failure = {
    title: 'FAILURE REPORT — ' + cause.toUpperCase(),
    detail: '−' + lostSamples + ' samples · hull −' + hullLoss +
      ' · tow ' + ECONOMY.rescueFee.toLocaleString('en-US') + ' cr',
    lesson: 'Lesson: sail Lv2 or take the short route.',
  };
  addLog(state, state.failure.title + ': ' + state.failure.detail);
  return state.failure;
}
export function tickContractDay(state) {
  state.day += 1;
  state.contractDaysLeft -= 1;
  if (state.contractDaysLeft < 0) {
    state.budget = Math.max(0, state.budget - state.contract.penalty);
    addLog(state, 'Contract late: penalty −' + state.contract.penalty.toLocaleString('en-US') + ' cr');
    state.contractDaysLeft = state.contract.days;
  }
}
