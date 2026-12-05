// render-outfitter.js — modules and saved builds, priced against budget.
import { COLORS } from './config.js';
import { drawBackdrop, label, panel, bar } from './draw.js';
import { drawShip } from './render-ship.js';
import { drawTopBar, drawBuildsCard, drawHelpLine } from './render-panels.js';
import { MODULES, moduleLevelCost, buildCost } from './modules.js';
import { credits } from './format.js';

export function drawOutfitterScreen(ctx, state) {
  drawBackdrop(ctx, state.time);
  panel(ctx, 14, 92, 400, 400, 18);
  label(ctx, 'OUTFITTER — ' + state.buildName, 214, 138, 24, COLORS.teal, 'center', 900);
  drawShip(ctx, 214, 292, -0.35, 2.5, true, state.time);
  label(ctx, 'Build value ' + credits(buildCost(state.levels)), 214, 428, 24, COLORS.amber, 'center', 900);
  label(ctx, 'Budget left ' + credits(state.budget), 214, 462, 22, COLORS.ink, 'center', 800);
  MODULES.forEach((module, i) => {
    const col = i % 2; const row = Math.floor(i / 2);
    const x = 432 + col * 424; const y = 92 + row * 138;
    panel(ctx, x, y, 408, 124, 16);
    if (i === state.selectedModule) {
      ctx.strokeStyle = COLORS.amber; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(x, y, 408, 124, 16); ctx.stroke();
    }
    label(ctx, module.icon + ' ' + module.slot, x + 20, y + 36, 20, COLORS.teal, 'left', 900);
    label(ctx, 'Lv ' + state.levels[i] + '/3', x + 388, y + 36, 21, COLORS.amber, 'right', 900);
    label(ctx, module.name, x + 20, y + 70, 27, COLORS.ink, 'left', 900);
    bar(ctx, x + 20, y + 82, 220, 12, state.levels[i] / 3, COLORS.teal);
    const next = state.levels[i] < 3 ? 'Next ' + credits(moduleLevelCost(module, state.levels[i])) : 'MAXED';
    label(ctx, module.effect, x + 20, y + 116, 19, COLORS.dim, 'left', 700);
    label(ctx, next, x + 388, y + 116, 20, COLORS.amber, 'right', 800);
  });
  drawBuildsCard(ctx, state, 14, 506, 400);
  panel(ctx, 432, 506, 834, 128, 16);
  label(ctx, 'EVERY MODULE CHANGES THE NEXT ROUTE', 849, 548, 25, COLORS.ink, 'center', 900);
  label(ctx, 'Scanner finds more sites · Sail burns less fuel · Lab pays more per sample',
    849, 586, 21, COLORS.dim, 'center', 700);
  label(ctx, 'Click a module card to upgrade it', 849, 618, 20, COLORS.amber, 'center', 800);
  drawTopBar(ctx, state, '· OUTFITTER');
  drawHelpLine(ctx, state);
}
export function moduleAtPoint(x, y) {
  for (let i = 0; i < MODULES.length; i++) {
    const col = i % 2; const row = Math.floor(i / 2);
    const mx = 432 + col * 424; const my = 92 + row * 138;
    if (x >= mx && x <= mx + 408 && y >= my && y <= my + 124) return i;
  }
  return -1;
}
