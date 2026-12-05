// render-planet.js — planets as places: bands, craters, rings, terminator.
import { makeRng, seedFromName } from './rng.js';
import { label } from './draw.js';
import { COLORS } from './config.js';
export function drawPlanet(ctx, world, x, y, r, time) {
  ctx.save();
  if (world.ring) {
    ctx.strokeStyle = 'rgba(255,233,168,0.55)'; ctx.lineWidth = Math.max(4, r * 0.09);
    ctx.beginPath(); ctx.ellipse(x, y + r * 0.12, r * 1.55, r * 0.42, -0.22, 0, Math.PI * 2); ctx.stroke();
  }
  const grad = ctx.createRadialGradient(x - r * 0.45, y - r * 0.5, r * 0.1, x, y, r * 1.15);
  grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.25, world.c1); grad.addColorStop(1, world.c2);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
  ctx.clip();
  const rng = makeRng(seedFromName(world.name));
  ctx.globalAlpha = 0.22; ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 5; i++) {
    const bandY = y - r + (i + 0.5) * (r * 2 / 5) + Math.sin(time * 0.2 + i) * 2;
    ctx.beginPath(); ctx.ellipse(x, bandY, r * 1.05, r * 0.13, 0.06, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 0.3; ctx.fillStyle = world.c2;
  for (let i = 0; i < 9; i++) {
    const cx = x + (rng() - 0.5) * r * 1.5; const cy = y + (rng() - 0.5) * r * 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, 3 + rng() * r * 0.14, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const shade = ctx.createLinearGradient(x - r, y, x + r, y);
  shade.addColorStop(0.55, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(2,6,18,0.55)');
  ctx.fillStyle = shade; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = 'rgba(234,244,255,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}
export function drawWorldTag(ctx, world, x, y, r, big) {
  label(ctx, world.name, x, y + r + (big ? 38 : 30), big ? 34 : 24, COLORS.ink, 'center', 800);
  label(ctx, world.kind + ' · ' + world.charted + '% charted', x, y + r + (big ? 66 : 54), big ? 22 : 18, COLORS.dim, 'center', 600);
}
