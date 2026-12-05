// render-surface.js — on the ground: rover, sites, oxygen, samples.
import { COLORS } from './config.js';
import { drawBackdrop, label, panel, bar } from './draw.js';
import { drawPlanet } from './render-planet.js';
import { drawRover } from './render-ship.js';
import { drawTopBar, drawLogStrip, drawHelpLine } from './render-panels.js';
import { worldById } from './worlds.js';
import { surfaceSites } from './surface.js';
import { makeRng, seedFromName } from './rng.js';

export function drawSurfaceScreen(ctx, state) {
  drawBackdrop(ctx, state.time);
  const world = worldById(state.landedWorldId);
  const moon = worldById('paleanchor');
  drawPlanet(ctx, moon, 1090, 302, 54, state.time);
  label(ctx, 'PALE ANCHOR', 1090, 386, 21, COLORS.dim, 'center', 800);
  ctx.fillStyle = 'rgba(10,92,74,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 560); ctx.lineTo(220, 430); ctx.lineTo(430, 560);
  ctx.lineTo(660, 452); ctx.lineTo(900, 560); ctx.lineTo(1120, 466);
  ctx.lineTo(1280, 560); ctx.lineTo(1280, 620); ctx.lineTo(0, 620);
  ctx.closePath(); ctx.fill();
  const sky = ctx.createLinearGradient(0, 300, 0, 620);
  sky.addColorStop(0, 'rgba(46,230,168,0.20)'); sky.addColorStop(1, 'rgba(4,9,19,0)');
  ctx.fillStyle = sky; ctx.fillRect(0, 300, 1280, 320);
  const rng = makeRng(seedFromName(world.name) + 7);
  ctx.beginPath(); ctx.moveTo(0, 640);
  for (let x = 0; x <= 1280; x += 64) ctx.lineTo(x, 596 + Math.sin(x * 0.008) * 26 + rng() * 14);
  ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.closePath();
  const ground = ctx.createLinearGradient(0, 540, 0, 720);
  ground.addColorStop(0, world.c1); ground.addColorStop(1, world.c2);
  ctx.fillStyle = ground; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
  const sites = surfaceSites(world);
  for (const site of sites) {
    ctx.strokeStyle = site.done ? COLORS.faint : COLORS.amber; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(site.x, site.y + 34); ctx.lineTo(site.x, site.y - 34); ctx.stroke();
    ctx.fillStyle = site.done ? COLORS.faint : COLORS.coral;
    ctx.beginPath(); ctx.moveTo(site.x, site.y - 34); ctx.lineTo(site.x + 34, site.y - 24);
    ctx.lineTo(site.x, site.y - 14); ctx.closePath(); ctx.fill();
    label(ctx, site.kind, site.x, site.y - 46, 20, site.done ? COLORS.faint : COLORS.ink, 'center', 800);
    label(ctx, site.done ? 'collected' : '+' + site.value + ' samples', site.x, site.y + 62, 19,
      site.done ? COLORS.faint : COLORS.amber, 'center', 800);
  }
  drawRover(ctx, state.rover.x, 562, state.time);
  panel(ctx, 14, 92, 620, 118, 16);
  label(ctx, 'LANDED: ' + world.name + ' — ' + world.kind.toUpperCase(), 36, 132, 27, COLORS.ink, 'left', 900);
  label(ctx, 'Hazard: ' + world.hazard + ' · Yield: ' + world.yieldName, 36, 166, 21, COLORS.coral, 'left', 700);
  label(ctx, 'Drive A/D · E collect · L lift off', 36, 196, 20, COLORS.dim, 'left', 700);
  panel(ctx, 866, 92, 400, 118, 16);
  label(ctx, 'OXYGEN ' + Math.round(state.oxygen) + '%', 886, 130, 23, COLORS.teal, 'left', 900);
  bar(ctx, 886, 142, 360, 14, state.oxygen / 100, COLORS.teal);
  label(ctx, 'SAMPLES ' + state.samples + '/' + state.cargoSpace + ' · HULL ' + state.hull,
    886, 188, 22, COLORS.amber, 'left', 900);
  drawTopBar(ctx, state, '· SURFACE');
  drawLogStrip(ctx, state, 14, 598, 838);
  panel(ctx, 866, 598, 400, 92, 16);
  label(ctx, 'RESCUE BEACON: 2/4 CREW', 1066, 638, 22, COLORS.amber, 'center', 900);
  label(ctx, 'Oxygen is the clock here', 1066, 670, 20, COLORS.dim, 'center', 700);
  drawHelpLine(ctx, state);
}
