// draw.js — shared canvas helpers: panels, labels, bars, starfield.
import { COLORS, VIEW } from './config.js';
import { makeRng } from './rng.js';
export function panel(ctx, x, y, w, h, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius || 14);
  ctx.fillStyle = COLORS.panel; ctx.fill();
  ctx.strokeStyle = COLORS.edge; ctx.lineWidth = 2; ctx.stroke();
}
export function label(ctx, text, x, y, size, color, align, weight) {
  ctx.font = (weight || 700) + ' ' + size + 'px "Segoe UI", system-ui, sans-serif';
  ctx.fillStyle = color || COLORS.ink;
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
}
export function bar(ctx, x, y, w, h, fraction, color) {
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  ctx.fillStyle = color;
  const filled = Math.max(0, Math.min(1, fraction)) * w;
  if (filled > 2) { ctx.beginPath(); ctx.roundRect(x, y, filled, h, h / 2); ctx.fill(); }
}
export function drawBackdrop(ctx, time) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  grad.addColorStop(0, '#0a1834'); grad.addColorStop(0.55, '#071224'); grad.addColorStop(1, '#040913');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  const nebulae = [
    [240, 170, 300, 'rgba(62,230,196,0.13)'], [900, 120, 340, 'rgba(183,156,255,0.14)'],
    [700, 560, 380, 'rgba(55,182,255,0.11)'], [120, 600, 260, 'rgba(255,122,102,0.08)'],
  ];
  for (const [x, y, r, color] of nebulae) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const rng = makeRng(4242);
  for (let i = 0; i < 240; i++) {
    const x = rng() * VIEW.width; const y = rng() * VIEW.height;
    const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(time * 0.7 + i));
    ctx.fillStyle = 'rgba(234,244,255,' + (0.25 + rng() * 0.65 * twinkle).toFixed(3) + ')';
    const s = rng() < 0.08 ? 3 : 2;
    ctx.fillRect(x, y, s, s);
  }
}
export function dashedRoute(ctx, x1, y1, x2, y2, color) {
  ctx.save();
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.setLineDash([10, 9]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.restore();
}
