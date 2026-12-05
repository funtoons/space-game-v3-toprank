// render-panels.js — ledger cards: contract, ship, builds, failure, log.
import { COLORS, KEYS_HELP } from './config.js';
import { panel, label, bar } from './draw.js';
import { credits, starCount } from './format.js';
import { buildCost } from './modules.js';
import { recentLog } from './logbook.js';

export function drawTopBar(ctx, state, screenName) {
  panel(ctx, 14, 12, 1252, 66, 16);
  label(ctx, 'STARWARD CARTOGRAPHER', 36, 56, 32, COLORS.ink, 'left', 900);
  label(ctx, screenName, 560, 56, 24, COLORS.teal, 'left', 800);
  label(ctx, 'BUDGET ' + credits(state.budget), 1260, 40, 27, COLORS.amber, 'right', 900);
  label(ctx, starCount(state.stars, state.totalStars) + '  ·  DAY ' + state.day, 1260, 68, 22, COLORS.ink, 'right', 800);
}
export function drawContractCard(ctx, state, x, y, w) {
  panel(ctx, x, y, w, 132, 16);
  label(ctx, 'CONTRACT ' + state.contract.tier, x + 20, y + 36, 21, COLORS.amber, 'left', 900);
  label(ctx, state.contract.title, x + 20, y + 68, 25, COLORS.ink, 'left', 800);
  bar(ctx, x + 20, y + 82, w - 40, 14, state.contractProgress / state.contract.needCount, COLORS.teal);
  label(ctx, state.contractProgress + '/' + state.contract.needCount + ' done · ' +
    state.contractDaysLeft + ' days · pays ' + credits(state.contract.reward) +
    ' + ★' + state.contract.stars, x + 20, y + 122, 20, COLORS.dim, 'left', 700);
}
export function drawShipCard(ctx, state, x, y, w) {
  panel(ctx, x, y, w, 150, 16);
  label(ctx, 'SHIP · ' + state.buildName, x + 20, y + 36, 21, COLORS.teal, 'left', 900);
  const rows = [
    ['FUEL', state.fuel + '/' + state.maxFuel, state.fuel / state.maxFuel, COLORS.amber],
    ['HULL', state.hull + '/' + state.maxHull, state.hull / state.maxHull, COLORS.coral],
    ['SAMPLES', state.samples + '/' + state.cargoSpace, state.samples / state.cargoSpace, COLORS.violet],
  ];
  rows.forEach((row, i) => {
    const ry = y + 66 + i * 30;
    label(ctx, row[0], x + 20, ry, 20, COLORS.dim, 'left', 800);
    bar(ctx, x + 128, ry - 15, w - 228, 13, row[2], row[3]);
    label(ctx, row[1], x + w - 20, ry, 21, COLORS.ink, 'right', 800);
  });
}
export function drawBuildsCard(ctx, state, x, y, w) {
  panel(ctx, x, y, w, 128, 16);
  label(ctx, 'SAVED BUILDS — press 1 · 2 · 3', x + 20, y + 34, 20, COLORS.violet, 'left', 900);
  state.builds.forEach((build, i) => {
    const ry = y + 66 + i * 28;
    const active = build.name === state.buildName;
    label(ctx, (i + 1) + '  ' + build.name, x + 20, ry, 21, active ? COLORS.amber : COLORS.ink, 'left', 800);
    label(ctx, credits(buildCost(build.levels)), x + w - 20, ry, 20, COLORS.dim, 'right', 700);
  });
}
export function drawFailureCard(ctx, state, x, y, w) {
  panel(ctx, x, y, w, 118, 16);
  ctx.strokeStyle = COLORS.coral; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, 118, 16); ctx.stroke();
  label(ctx, state.failure.title, x + 20, y + 34, 19, COLORS.coral, 'left', 900);
  label(ctx, state.failure.detail, x + 20, y + 66, 20, COLORS.ink, 'left', 700);
  label(ctx, state.failure.lesson, x + 20, y + 96, 19, COLORS.dim, 'left', 600);
}
export function drawLogStrip(ctx, state, x, y, w) {
  panel(ctx, x, y, w, 92, 16);
  label(ctx, 'LOG — WHAT WAS FOUND', x + 20, y + 32, 19, COLORS.teal, 'left', 900);
  recentLog(state, 2).forEach((line, i) => {
    label(ctx, '• ' + line, x + 20, y + 60 + i * 26, 20, COLORS.ink, 'left', 600);
  });
}
export function drawHelpLine(ctx, state) {
  label(ctx, KEYS_HELP, 36, 708, 17, COLORS.faint, 'left', 600);
  if (state.messageTimer > 0) label(ctx, state.message, 1244, 708, 18, COLORS.amber, 'right', 700);
}
