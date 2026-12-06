export function paintDoor(ctx, x, y, open, t) {
  // Compact, flat-shaded iron door; x/y mark the center of the doorway.
  const w = 46;
  const h = 66;
  const left = x - w / 2;
  const top = y - h / 2;

  ctx.save();

  // Warm light spilling through the open doorway.
  if (open) {
    const flicker = 0.94 + Math.sin((t || 0) * 0.008) * 0.06;
    ctx.fillStyle = `rgba(255, 177, 74, ${0.2 * flicker})`;
    ctx.beginPath();
    ctx.moveTo(left + 5, top + 7);
    ctx.lineTo(left - 23, top - 8);
    ctx.lineTo(left - 29, top + h + 12);
    ctx.lineTo(left + 5, top + h - 3);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgba(255, 206, 117, ${0.24 * flicker})`;
    ctx.beginPath();
    ctx.moveTo(left + 8, top + 12);
    ctx.lineTo(left - 8, top + 5);
    ctx.lineTo(left - 12, top + h - 1);
    ctx.lineTo(left + 8, top + h - 7);
    ctx.closePath();
    ctx.fill();
  }

  // Stone recess and threshold.
  ctx.fillStyle = '#302d2b';
  ctx.fillRect(left - 5, top - 5, w + 10, h + 10);
  ctx.fillStyle = '#62584a';
  ctx.fillRect(left - 5, top - 5, w + 10, 4);
  ctx.fillRect(left - 5, top - 5, 4, h + 10);
  ctx.fillStyle = '#171b1c';
  ctx.fillRect(left, top, w, h);

  if (open) {
    // Dark interior, with a simple lit floor.
    ctx.fillStyle = '#17130f';
    ctx.fillRect(left + 3, top + 3, w - 6, h - 6);
    ctx.fillStyle = '#bc7334';
    ctx.beginPath();
    ctx.moveTo(left + 4, top + h - 16);
    ctx.lineTo(left + w - 4, top + h - 16);
    ctx.lineTo(left + w - 4, top + h - 4);
    ctx.lineTo(left + 4, top + h - 4);
    ctx.closePath();
    ctx.fill();

    // Door swung open against the left side.
    ctx.save();
    ctx.translate(left + 4, top + 4);
    ctx.rotate(-0.17);
    ctx.fillStyle = '#354044';
    ctx.fillRect(-2, 0, 13, h - 8);
    ctx.fillStyle = '#485357';
    ctx.fillRect(0, 2, 2, h - 12);
    ctx.fillStyle = '#252c2f';
    ctx.fillRect(4, 8, 6, 20);
    ctx.fillRect(4, 34, 6, 18);
    ctx.fillStyle = '#a97835';
    ctx.beginPath();
    ctx.arc(9, h / 2, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Closed iron leaf, inset panels and rivets.
    ctx.fillStyle = '#354044';
    ctx.fillRect(left + 3, top + 3, w - 6, h - 6);
    ctx.fillStyle = '#465156';
    ctx.fillRect(left + 6, top + 6, 3, h - 12);
    ctx.fillStyle = '#293134';
    ctx.fillRect(left + 11, top + 9, w - 20, 20);
    ctx.fillRect(left + 11, top + 35, w - 20, 21);
    ctx.strokeStyle = '#596267';
    ctx.lineWidth = 1;
    ctx.strokeRect(left + 10.5, top + 8.5, w - 20, 21);
    ctx.strokeRect(left + 10.5, top + 34.5, w - 20, 22);

    // Brass handle and backplate.
    ctx.fillStyle = '#171b1c';
    ctx.fillRect(left + w - 13, top + h / 2 - 6, 7, 13);
    ctx.fillStyle = '#d4a64d';
    ctx.fillRect(left + w - 11, top + h / 2 - 4, 3, 8);
    ctx.fillStyle = '#f0ce79';
    ctx.beginPath();
    ctx.arc(left + w - 7, top + h / 2, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#a9a18b';
    for (const ry of [top + 7, top + h - 8]) {
      for (const rx of [left + 7, left + w - 8]) {
        ctx.fillRect(rx, ry, 2, 2);
      }
    }
  }

  // Bottom sill.
  ctx.fillStyle = '#76664f';
  ctx.fillRect(left - 7, top + h + 1, w + 14, 4);
  ctx.fillStyle = '#a08a67';
  ctx.fillRect(left - 7, top + h + 1, w + 14, 1);
  ctx.restore();
}
