// vignette.js — frame finishing: a soft dark vignette at the corners, a
// warm glow at the lantern star, and a thin gold frame line. The vignette
// focuses the eye on the middle of the frame without ever making the sky
// black — the corners stay teal, never void.
export function drawVignette(ctx) {
  const g = ctx.createRadialGradient(640, 360, 300, 640, 360, 780);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(6,14,14,0.20)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

export function drawFrameLine(ctx) {
  ctx.strokeStyle = 'rgba(245,185,66,0.5)';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 1272, 712);
}

export function drawWarmCorner(ctx, x, y, r, alpha) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, r);
  g.addColorStop(0, 'rgba(245,185,66,' + alpha + ')');
  g.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
