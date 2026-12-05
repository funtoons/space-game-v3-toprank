// render-ship.js — one recognisable silhouette: lantern prow, sail fins.
export function drawShip(ctx, x, y, angle, scale, thrusting, time) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle); ctx.scale(scale, scale);
  if (thrusting) {
    const flame = 26 + Math.sin(time * 31) * 7;
    const grad = ctx.createLinearGradient(-24, 0, -24 - flame, 0);
    grad.addColorStop(0, '#fff3c4'); grad.addColorStop(0.5, '#ffc857'); grad.addColorStop(1, 'rgba(255,122,102,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.moveTo(-22, -8); ctx.lineTo(-24 - flame, 0); ctx.lineTo(-22, 8); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#3ee6c4';
  ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(-30, -30); ctx.lineTo(-34, -8); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-6, 6); ctx.lineTo(-30, 30); ctx.lineTo(-34, 8); ctx.closePath(); ctx.fill();
  const hull = ctx.createLinearGradient(0, -16, 0, 16);
  hull.addColorStop(0, '#ffffff'); hull.addColorStop(0.5, '#cfe6ff'); hull.addColorStop(1, '#6f9fd8');
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(44, 0); ctx.lineTo(16, -15); ctx.lineTo(-26, -11); ctx.lineTo(-32, 0);
  ctx.lineTo(-26, 11); ctx.lineTo(16, 15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#12345e'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#ffc857';
  ctx.beginPath(); ctx.arc(30, 0, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff8dc';
  ctx.beginPath(); ctx.arc(30, 0, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#12345e';
  ctx.beginPath(); ctx.arc(6, 0, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff7a66'; ctx.fillRect(-24, -3, 12, 6);
  ctx.restore();
}
export function drawRover(ctx, x, y, time) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = '#eaf4ff'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(14, -58); ctx.stroke();
  ctx.fillStyle = '#ffc857'; ctx.beginPath(); ctx.arc(17, -60, 7, 0, Math.PI * 2); ctx.fill();
  const body = ctx.createLinearGradient(0, -40, 0, 0);
  body.addColorStop(0, '#ffffff'); body.addColorStop(1, '#7fb2e5');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.roundRect(-46, -40, 92, 34, 10); ctx.fill();
  ctx.strokeStyle = '#12345e'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#3ee6c4'; ctx.fillRect(-34, -32, 30, 14);
  ctx.fillStyle = '#12345e'; ctx.fillRect(8, -32, 26, 14);
  for (const wx of [-34, 0, 34]) {
    ctx.fillStyle = '#1b2b47'; ctx.beginPath(); ctx.arc(wx, 2, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#9fc3e8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(wx, 2, 8, time * 2, time * 2 + 4.4); ctx.stroke();
  }
  ctx.restore();
}
