// Small, self-contained 2D props for a muted dusk lighthouse scene.
// Coordinates are centered on (x, y); callers may scale the context as desired.

const palette = {
  ink: '#171b1a',
  tar: '#292d2b',
  tarLight: '#3c403b',
  wood: '#514a3c',
  woodLight: '#70634b',
  rope: '#b49a68',
  ropeShadow: '#776746',
  rock: '#424744',
  rockLight: '#656b64',
  brass: '#d0a85c',
  brassShade: '#8c6a38',
  glow: '#ffd58a',
};

function path(ctx, points, close = true) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (close) ctx.closePath();
}

function fillShape(ctx, points, fill, stroke = palette.ink, width = 1.5) {
  path(ctx, points);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

/** Tarred wooden crate, bound with rope and resting on slick rock. */
export function paintCrate(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft reflected glow and the uneven wet rock beneath the cargo.
  ctx.save();
  ctx.shadowColor = 'rgba(255, 192, 111, 0.32)';
  ctx.shadowBlur = 13;
  ctx.fillStyle = 'rgba(204, 149, 91, 0.11)';
  ctx.beginPath();
  ctx.ellipse(0, 24, 35, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  fillShape(ctx, [[-36, 19], [-28, 14], [-16, 17], [-5, 12], [7, 17], [22, 13], [36, 19], [31, 25], [-29, 25]], palette.rock, '#252a29', 1.4);
  ctx.strokeStyle = palette.rockLight;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-25, 20); ctx.lineTo(-13, 19); ctx.moveTo(12, 20); ctx.lineTo(27, 19);
  ctx.stroke();

  // Crate body: broad front, narrow right side, with plank seams.
  fillShape(ctx, [[-25, -12], [17, -12], [27, -18], [27, 10], [17, 17], [-25, 17]], palette.tar, '#171b1a', 2);
  fillShape(ctx, [[17, -12], [27, -18], [27, 10], [17, 17]], '#242927', '#171b1a', 1.5);
  ctx.strokeStyle = '#4b4d44';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-11, -10); ctx.lineTo(-11, 15);
  ctx.moveTo(3, -10); ctx.lineTo(3, 15);
  ctx.moveTo(21, -10); ctx.lineTo(21, 13);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(139, 133, 105, 0.48)';
  ctx.beginPath(); ctx.moveTo(-21, 13); ctx.lineTo(13, 13); ctx.stroke();

  // Inside of slightly ajar lid, visible straw, and lifted lid.
  fillShape(ctx, [[-23, -13], [-9, -21], [19, -21], [10, -13]], '#5a4b35', '#1b1d1a', 1.4);
  ctx.strokeStyle = '#c1a16b';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-17, -15); ctx.lineTo(-10, -22);
  ctx.moveTo(-12, -14); ctx.lineTo(-5, -23);
  ctx.moveTo(-5, -14); ctx.lineTo(1, -22);
  ctx.moveTo(0, -14); ctx.lineTo(8, -22);
  ctx.moveTo(5, -15); ctx.lineTo(14, -21);
  ctx.stroke();
  fillShape(ctx, [[-27, -16], [-17, -28], [25, -22], [17, -11]], palette.tarLight, '#171b1a', 2);
  ctx.strokeStyle = '#616052';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-17, -28); ctx.lineTo(-7, -23); ctx.lineTo(25, -22); ctx.stroke();

  // Rope lashings wrap over lid and around the front face.
  ctx.strokeStyle = palette.ropeShadow;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-20, -26); ctx.lineTo(-18, -13); ctx.lineTo(-18, 15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -24); ctx.lineTo(12, -12); ctx.lineTo(12, 16); ctx.stroke();
  ctx.strokeStyle = palette.rope;
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-20, -26); ctx.lineTo(-18, -13); ctx.lineTo(-18, 15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, -24); ctx.lineTo(12, -12); ctx.lineTo(12, 16); ctx.stroke();
  // Small crossing knot at the front.

  ctx.strokeStyle = palette.rope;
  ctx.lineWidth = 2.6;
  ctx.strokeRect(-18, -12, 30, 10);
  ctx.restore();
}
