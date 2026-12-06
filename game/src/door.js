export function paintDoor(ctx, x, y, open, t) {
  const sway = Math.sin(t * 0.002) * 0.8;
  const doorX = open ? x + 4 + sway : x;
  const doorY = y;

  // Soft spill from the lamp room, visible only through the open doorway.
  if (open) {
    ctx.save();
    ctx.globalAlpha = 0.16 + (Math.sin(t * 0.006) + 1) * 0.035;
    ctx.fillStyle = '#ffd879';
    ctx.beginPath();
    ctx.moveTo(x - 9, doorY - 22);
    ctx.lineTo(x + 28, doorY - 33);
    ctx.lineTo(x + 28, doorY + 28);
    ctx.lineTo(x - 9, doorY + 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Recess and stone surround.
  ctx.fillStyle = '#514842';
  ctx.fillRect(x - 13, doorY - 24, 27, 49);
  ctx.fillStyle = '#938174';
  ctx.fillRect(x - 16, doorY - 27, 5, 55);
  ctx.fillRect(x + 11, doorY - 27, 5, 55);
  ctx.fillRect(x - 16, doorY - 28, 32, 5);
  ctx.fillStyle = '#b19c83';
  ctx.fillRect(x - 13, doorY - 23, 2, 46);

  if (open) {
    // Dark passage behind the swung door.
    ctx.fillStyle = '#201f25';
    ctx.fillRect(x - 9, doorY - 21, 19, 43);
    ctx.fillStyle = '#ffc85d';
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(x + 2, doorY + 1, 5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Iron-plated door, hinged on its left edge when open.
  const width = open ? 8 : 19;
  const left = open ? doorX - 11 : doorX - 9;
  ctx.fillStyle = '#34363a';
  ctx.fillRect(left, doorY - 21, width, 42);
  ctx.fillStyle = '#56575a';
  ctx.fillRect(left + 2, doorY - 19, Math.max(2, width - 4), 38);
  ctx.fillStyle = '#292b2e';
  ctx.fillRect(left, doorY - 21, width, 3);
  ctx.fillRect(left, doorY + 18, width, 3);

  // Rivets and simple iron cross-bracing.
  ctx.fillStyle = '#aaa39a';
  for (const ry of [doorY - 16, doorY + 15]) {
    ctx.beginPath();
    ctx.arc(left + Math.min(width - 2, 3), ry, 1, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!open) {
    ctx.fillStyle = '#414346';
    ctx.fillRect(left + 4, doorY - 10, 11, 2);
    ctx.fillRect(left + 4, doorY + 8, 11, 2);
    // Brass latch and rounded handle.
    ctx.fillStyle = '#d3a64d';
    ctx.fillRect(left + 14, doorY - 3, 3, 7);
    ctx.beginPath();
    ctx.arc(left + 17, doorY + 1, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f1cf79';
    ctx.fillRect(left + 14, doorY - 3, 1, 4);
  } else {
    ctx.fillStyle = '#d3a64d';
    ctx.fillRect(left + width - 2, doorY - 3, 2, 6);
  }
}