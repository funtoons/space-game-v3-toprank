// render-space.js — the cover view: ship, great planet, route, ledger rail.
import { COLORS } from './config.js';
import { drawBackdrop, dashedRoute, label, panel } from './draw.js';
import { drawPlanet, drawWorldTag } from './render-planet.js';
import { drawShip } from './render-ship.js';
import {
  drawTopBar, drawContractCard, drawShipCard, drawBuildsCard,
  drawFailureCard, drawLogStrip, drawHelpLine,
} from './render-panels.js';
import { worldById } from './worlds.js';
import { routeFromShip } from './navigation.js';
import { hazardWarning } from './events.js';

export function drawSpaceScreen(ctx, state) {
  drawBackdrop(ctx, state.time);
  const focus = worldById(state.focusWorldId);
  const target = worldById(state.contract.target);
  const korath = worldById('korath');
  drawPlanet(ctx, korath, 128, 196, 42, state.time);
  label(ctx, 'KORATH', 128, 268, 22, COLORS.dim, 'center', 800);
  dashedRoute(ctx, state.ship.x, state.ship.y, 716, 206, COLORS.amber);
  drawPlanet(ctx, target, 716, 206, 48, state.time);
  label(ctx, target.name, 716, 292, 26, COLORS.ink, 'center', 900);
  label(ctx, 'CONTRACT TARGET', 716, 320, 19, COLORS.amber, 'center', 800);
  drawPlanet(ctx, focus, 428, 356, 128, state.time);
  drawWorldTag(ctx, focus, 428, 356, 128, true);
  if (state.scanPulse > 0) {
    ctx.strokeStyle = 'rgba(62,230,196,' + (state.scanPulse * 0.8).toFixed(3) + ')';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(state.ship.x, state.ship.y, 40 + (1 - state.scanPulse) * 190, 0, Math.PI * 2); ctx.stroke();
  }
  drawShip(ctx, state.ship.x, state.ship.y, state.ship.angle, 1.45, true, state.time);
  const route = routeFromShip(state, target.id);
  panel(ctx, 142, 96, 560, 52, 26);
  label(ctx, 'ROUTE TO ' + target.name + ': ' + route.fuel + ' fuel · ' + route.days +
    ' days · RISK ' + route.risk, 422, 131, 22, COLORS.amber, 'center', 900);
  label(ctx, hazardWarning(focus), 428, 586, 20, COLORS.coral, 'center', 700);
  drawTopBar(ctx, state, '· IN FLIGHT');
  drawContractCard(ctx, state, 866, 92, 400);
  drawShipCard(ctx, state, 866, 236, 400);
  drawBuildsCard(ctx, state, 866, 398, 400);
  drawFailureCard(ctx, state, 866, 538, 400);
  drawLogStrip(ctx, state, 14, 598, 838);
  drawHelpLine(ctx, state);
}
