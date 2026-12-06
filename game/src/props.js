// Flat-shape prop art for the dusk lighthouse scene.
// Coordinates are centered on (x, y); ctx is an ordinary Canvas 2D context.
export function paintCrate(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Wet rock ledge and its subdued reflected highlights.
  ctx.fillStyle = '#252f35';
  ctx.beginPath();
  ctx.moveTo(-57, 31);
  ctx.lineTo(-48, 25);
  ctx.lineTo(-28, 27);
  ctx.lineTo(-13, 22);
  ctx.lineTo(8, 26);
  ctx.lineTo(25, 23);
  ctx.lineTo(48, 27);
  ctx.lineTo(58, 34);
  ctx.lineTo(53, 41);
  ctx.lineTo(31, 43);
  ctx.lineTo(14, 40);
  ctx.lineTo(-8, 44);
  ctx.lineTo(-31, 40);
  ctx.lineTo(-52, 42);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#465157';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-46, 31);
  ctx.lineTo(-30, 32);
  ctx.lineTo(-19, 29);
  ctx.moveTo(24, 30);
  ctx.lineTo(40, 31);
  ctx.lineTo(49, 35);
  ctx.moveTo(-24, 39);
  ctx.lineTo(-13, 37);
  ctx.stroke();
  ctx.fillStyle = '#697477';
  ctx.beginPath();
  ctx.ellipse(37, 37, 5, 1.5, -0.15, 0, Math.PI * 2);
  ctx.ellipse(-39, 37, 4, 1.2, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Straw showing through the lifted lid.
  ctx.strokeStyle = '#b39a65';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -13); ctx.lineTo(-31, -25);
  ctx.moveTo(-13, -14); ctx.lineTo(-17, -29);
  ctx.moveTo(-4, -14); ctx.lineTo(2, -27);
  ctx.moveTo(6, -15); ctx.lineTo(15, -25);
  ctx.moveTo(15, -15); ctx.lineTo(25, -22);
  ctx.stroke();
  ctx.strokeStyle = '#806f4d';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-27, -18); ctx.lineTo(-12, -28);
  ctx.moveTo(-5, -17); ctx.lineTo(12, -29);
  ctx.moveTo(3, -13); ctx.lineTo(27, -20);
  ctx.stroke();

  // Back edge of the open lid, tilted into the dusk.
  ctx.fillStyle = '#513b31';
  ctx.beginPath();
  ctx.moveTo(-31, -17);
  ctx.lineTo(-23, -35);
  ctx.lineTo(25, -35);
  ctx.lineTo(32, -17);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#755640';
  ctx.beginPath();
  ctx.moveTo(-28, -20);
  ctx.lineTo(-21, -32);
  ctx.lineTo(22, -32);
  ctx.lineTo(28, -20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#9a7854';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-21, -30); ctx.lineTo(21, -30);
  ctx.stroke();

  // Box body: dark tarred sides, warm worn plank faces.
  ctx.fillStyle = '#332d2b';
  ctx.beginPath();
  ctx.moveTo(-35, -19);
  ctx.lineTo(35, -19);
  ctx.lineTo(35, 28);
  ctx.lineTo(-35, 28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#554238';
  ctx.beginPath();
  ctx.moveTo(-31, -15);
  ctx.lineTo(31, -15);
  ctx.lineTo(31, 25);
  ctx.lineTo(-31, 25);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#624a39';
  ctx.fillRect(-28, -13, 17, 36);
  ctx.fillStyle = '#594334';
  ctx.fillRect(-9, -13, 17, 36);
  ctx.fillStyle = '#624a39';
  ctx.fillRect(10, -13, 17, 36);
  ctx.strokeStyle = '#3e332e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, -12); ctx.lineTo(-10, 23);
  ctx.moveTo(9, -12); ctx.lineTo(9, 23);
  ctx.stroke();

  // Tarred corner bands and scuffed lower edge.
  ctx.fillStyle = '#292c2b';
  ctx.fillRect(-34, -18, 7, 47);
  ctx.fillRect(27, -18, 7, 47);
  ctx.fillRect(-34, 22, 68, 6);
  ctx.strokeStyle = '#76604b';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-23, -8); ctx.lineTo(-17, -8);
  ctx.moveTo(14, 4); ctx.lineTo(21, 4);
  ctx.moveTo(-21, 15); ctx.lineTo(-16, 14);
  ctx.stroke();

  // Rope lashings wrap the front and sides, with a simple tied knot.
  ctx.strokeStyle = '#b29a70';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-30, -16); ctx.lineTo(-30, 25);
  ctx.moveTo(30, -16); ctx.lineTo(30, 25);
  ctx.moveTo(-34, 1); ctx.lineTo(34, 1);
  ctx.stroke();
  ctx.strokeStyle = '#786747';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-32, -14); ctx.lineTo(-32, 23);
  ctx.moveTo(28, -14); ctx.lineTo(28, 23);
  ctx.moveTo(-32, 3); ctx.lineTo(32, 3);
  ctx.stroke();
  ctx.fillStyle = '#c0a77a';
  ctx.beginPath();
  ctx.arc(0, 1, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#806d4c';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(1, 1); ctx.bezierCurveTo(9, -5, 13, 3, 5, 5);
  ctx.moveTo(-1, 1); ctx.bezierCurveTo(-9, -5, -13, 3, -5, 5);
  ctx.stroke();

  // Ajar front lid, slightly skewed so the straw remains visible.
  ctx.fillStyle = '#392e29';
  ctx.beginPath();
  ctx.moveTo(-34, -18);
  ctx.lineTo(34, -18);
  ctx.lineTo(29, -29);
  ctx.lineTo(-29, -29);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#76563e';
  ctx.beginPath();
  ctx.moveTo(-31, -20);
  ctx.lineTo(31, -20);
  ctx.lineTo(27, -26);
  ctx.lineTo(-27, -26);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#9a7854';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-25, -24); ctx.lineTo(25, -24);
  ctx.stroke();

  // Small iron nail heads and a faint damp sheen.
  ctx.fillStyle = '#9a8870';
  for (const [nx, ny] of [[-23, -3], [23, -3], [-23, 18], [23, 18]]) {
    ctx.beginPath();
    ctx.arc(nx, ny, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(140, 160, 160, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-18, 27); ctx.lineTo(16, 27);
  ctx.moveTo(39, 33); ctx.lineTo(47, 34);
  ctx.stroke();

  ctx.restore();
}
