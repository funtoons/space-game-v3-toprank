// contracts.js — the five-tier campaign: each job pays, stars and can fail.
export const CONTRACTS = [
  { tier: 'I · SURVEY', title: 'Chart the Korath dunes', target: 'korath', need: 'Scan 3 sites', needCount: 3, reward: 1400, stars: 1, days: 6, penalty: 400 },
  { tier: 'II · SAMPLE', title: 'Bring back storm salts', target: 'brinefall', need: 'Collect 5 samples', needCount: 5, reward: 3200, stars: 2, days: 8, penalty: 900 },
  { tier: 'III · RESCUE', title: 'Recover the Pale Anchor crew', target: 'paleanchor', need: 'Land + rescue 4 crew', needCount: 4, reward: 6800, stars: 3, days: 5, penalty: 2400 },
  { tier: 'IV · DEEP CHART', title: 'Map the Vanta Reef dark', target: 'vantareef', need: 'Chart 80% + 6 samples', needCount: 6, reward: 12500, stars: 4, days: 10, penalty: 4200 },
  { tier: 'V · LAST LANTERN', title: 'Light the Last Lantern', target: 'lastlantern', need: 'Deliver the lantern heart', needCount: 1, reward: 30000, stars: 5, days: 14, penalty: 9000 },
];
export function contractAt(index) { return CONTRACTS[Math.min(index, CONTRACTS.length - 1)]; }
export function contractSummary(contract, progress) {
  return contract.tier + ' — ' + contract.title + ' (' + progress + '/' + contract.needCount + ')';
}
export function contractPayout(contract, daysUsed) {
  const early = Math.max(0, contract.days - daysUsed) * 180;
  return contract.reward + early;
}
