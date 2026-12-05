// render-map.js — the star chart: fourteen worlds, routes priced in fuel.
import { COLORS } from './config.js';
import { drawBackdrop, dashedRoute, label, panel } from './draw.js';
import { drawPlanet } from './render-planet.js';
import { drawTopBar, drawLogStrip, drawHelpLine } from './render-panels.js';
import { WORLDS, worldById, chartProgress } from './worlds.js';
import { routeBetween } from './navigation.js';

const ROUTES = [
  ['vespera', 'korath'], ['vespera', 'ilume'], ['korath', 'brinefall'],
  ['ilume', 'brinefall'], ['brinefall', 'cindervault'], ['brinefall', 'thistledown'],
  ['brinefall', 'paleanchor'], ['paleanchor', 'nacre'], ['thistledown', 'saffron'],
  ['paleanchor', 'saffron'], ['saffron', 'hollowmere'], ['saffron', 'emberline'],
  ['nacre', 'choirrock'], ['emberline', 'choirrock'], ['hollowmere', 'vantareef'],
  ['emberline', 'vantareef'], ['vantareef', 'lastlantern'], ['choirrock', 'lastlantern'],
];
function chartPoint(world) { return { x: 70 + world.x * 0.94, y: 108 + world.y * 0.78 }; }
export function drawMapScreen(ctx, state) {
  drawBackdrop(ctx, state.time);
  for (const [a, b] of ROUTES) {
    const pa = chartPoint(worldById(a)); const pb = chartPoint(worldById(b));
    const hot = b === state.contract.target || a === state.contract.target;
    dashedRoute(ctx, pa.x, pa.y, pb.x, pb.y, hot ? 'rgba(255,200,87,0.85)' : 'rgba(126,184,240,0.35)');
  }
  for (const world of WORLDS) {
    const p = chartPoint(world);
    const known = state.discovered.includes(world.id);
    drawPlanet(ctx, world, p.x, p.y, Math.max(20, world.r * 0.42), state.time);
    if (world.id === state.contract.target) {
      ctx.strokeStyle = COLORS.amber; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(p.x, p.y, world.r * 0.42 + 12, 0, Math.PI * 2); ctx.stroke();
    }
    label(ctx, world.name, p.x, p.y + world.r * 0.42 + 26,
      19, known ? COLORS.ink : COLORS.dim, 'center', 800);
    label(ctx, world.charted + '% · ★' + world.stars, p.x, p.y + world.r * 0.42 + 48,
      17, COLORS.dim, 'center', 700);
  }
  const route = routeBetween(state.focusWorldId, state.contract.target);
  panel(ctx, 14, 92, 838, 58, 16);
  label(ctx, '14 WORLDS · ' + chartProgress() + '% MAPPED · NEXT ' +
    route.to.name + ': ' + route.fuel + ' fuel · ' + route.days + ' day · RISK ' + route.risk,
    433, 130, 22, COLORS.amber, 'center', 900);
  panel(ctx, 866, 92, 400, 58, 16);
  label(ctx, '★ chart stars · ring = port', 1066, 130, 20, COLORS.dim, 'center', 700);
  drawTopBar(ctx, state, '· STAR CHART');
  drawLogStrip(ctx, state, 14, 598, 838);
  panel(ctx, 866, 598, 400, 92, 16);
  label(ctx, 'FARTHER = RICHER + RISKIER', 1066, 638, 21, COLORS.coral, 'center', 900);
  label(ctx, 'Click a world to set course', 1066, 670, 20, COLORS.dim, 'center', 700);
  drawHelpLine(ctx, state);
}
export function worldAtChartPoint(x, y) {
  let best = null; let bestD = 70;
  for (const world of WORLDS) {
    const p = chartPoint(world);
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < bestD) { bestD = d; best = world; }
  }
  return best;
}
