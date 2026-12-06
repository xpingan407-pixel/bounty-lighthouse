// Canvas scenery for the dusk squall. All randomness is deterministic so frames
// remain visually stable as the scene animates.
const TAU = Math.PI * 2;

function seeded(i) {
  const n = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function path(ctx, points, close = false) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  if (close) ctx.closePath();
}

export function paintSky(ctx, w, h, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.76);
  sky.addColorStop(0, '#10172f');
  sky.addColorStop(0.38, '#29304d');
  sky.addColorStop(0.72, '#79515b');
  sky.addColorStop(1, '#df8058');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Ragged storm bands.
  for (let band = 0; band < 5; band++) {
    const y = h * (0.12 + band * 0.105);
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 80) {
      ctx.lineTo(x, y + Math.sin(x * 0.009 + band * 2.4 + t * 0.00008) * 17 + seeded(band * 80 + x) * 13);
    }
    ctx.lineTo(w, y + 45);
    ctx.lineTo(0, y + 45);
    ctx.closePath();
    ctx.fillStyle = `rgba(13, 22, 42, ${0.09 + band * 0.012})`;
    ctx.fill();
  }

  // Thin, warm opening under the cloud shelf.
  const glow = ctx.createLinearGradient(0, h * 0.55, 0, h * 0.78);
  glow.addColorStop(0, 'rgba(255,155,103,0)');
  glow.addColorStop(1, 'rgba(255,145,91,0.27)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, h * 0.54, w, h * 0.24);
}

export function paintSea(ctx, w, h, t) {
  const top = h * 0.69;
  const sea = ctx.createLinearGradient(0, top, 0, h);
  sea.addColorStop(0, '#3b4658');
  sea.addColorStop(0.18, '#182b40');
  sea.addColorStop(1, '#091725');
  ctx.fillStyle = sea;
  ctx.fillRect(0, top, w, h - top);

  // Distant low swells.
  for (let row = 0; row < 7; row++) {
    const y = top + 10 + row * 22;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const yy = y + Math.sin(x * 0.012 + row * 1.7 + t * 0.0007) * (2 + row * 0.65);
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.strokeStyle = `rgba(${row < 2 ? '191,190,179' : '105,139,157'}, ${0.12 - row * 0.009})`;
    ctx.lineWidth = row < 2 ? 2 : 1;
    ctx.stroke();
  }

  // Stable foam marks that drift gently with the weather.
  for (let i = 0; i < 115; i++) {
    const x = (seeded(i + 5) * w + t * (0.008 + seeded(i + 900) * 0.018)) % w;
    const y = top + 9 + seeded(i + 110) * (h - top - 15);
    const len = 5 + seeded(i + 230) * 24;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.45, y - 2 - seeded(i + 450) * 3, x + len, y + 1);
    ctx.strokeStyle = `rgba(218,224,218,${0.12 + seeded(i + 640) * 0.28})`;
    ctx.lineWidth = 0.7 + seeded(i + 760) * 1.3;
    ctx.stroke();
  }

  // Slanting rain and wind-blown spray near the surface.
  for (let i = 0; i < 62; i++) {
    const x = (seeded(i + 1200) * w + t * 0.035) % w;
    const y = top + 24 + (seeded(i + 1350) * 220 + t * 0.012) % (h - top - 28);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5 - seeded(i + 1400) * 8, y - 10 - seeded(i + 1500) * 14);
    ctx.strokeStyle = `rgba(193,211,216,${0.13 + seeded(i + 1600) * 0.2})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

export function paintCliff(ctx, w, h) {
  // Left foreground headland.
  path(ctx, [
    [0, h * 0.69], [w * 0.055, h * 0.655], [w * 0.105, h * 0.675],
    [w * 0.15, h * 0.19], [w * 0.20, h * 0.17], [w * 0.26, h * 0.745],
    [w * 0.31, h * 0.73], [w * 0.36, h * 0.79], [w * 0.40, h * 0.80],
    [w * 0.43, h], [0, h]
  ], true);
  const rock = ctx.createLinearGradient(0, h * 0.68, w * 0.35, h);
  rock.addColorStop(0, '#171a24');
  rock.addColorStop(0.5, '#10131d');
  rock.addColorStop(1, '#080d16');
  ctx.fillStyle = rock;
  ctx.fill();
  ctx.strokeStyle = 'rgba(128,139,145,0.32)';
  ctx.lineWidth = 2;
  path(ctx, [[w * 0.06, h * 0.69], [w * 0.12, h * 0.69], [w * 0.17, h * 0.72], [w * 0.23, h * 0.70]]);
  ctx.stroke();
  path(ctx, [[w * 0.22, h * 0.76], [w * 0.19, h * 0.84], [w * 0.16, h * 0.9]]);
  ctx.stroke();
}

export function paintLighthouse(ctx, w, h, lampOn, t) {
  const cx = w * 0.79;
  const baseY = h * 0.72;
  const rockTop = h * 0.69;

  // Isolated rock stack on the right.
  path(ctx, [
    [cx - 112, rockTop + 20], [cx - 86, rockTop + 2], [cx - 62, rockTop + 12],
    [cx - 42, rockTop - 3], [cx - 13, rockTop + 4], [cx + 9, rockTop - 13],
    [cx + 38, rockTop - 4], [cx + 57, rockTop + 7], [cx + 88, rockTop + 1],
    [cx + 113, rockTop + 28], [cx + 96, h], [cx - 103, h]
  ], true);
  ctx.fillStyle = '#10151e';
  ctx.fill();
  ctx.strokeStyle = 'rgba(154,162,161,0.27)';
  ctx.lineWidth = 2;
  path(ctx, [[cx - 90, rockTop + 10], [cx - 58, rockTop + 18], [cx - 38, rockTop + 5]]);
  ctx.stroke();

  // Tower, slightly tapered, with a dark seaward side.
  const towerTop = h * 0.245;
  path(ctx, [[cx - 31, baseY], [cx - 24, towerTop], [cx + 24, towerTop], [cx + 34, baseY]], true);
  const masonry = ctx.createLinearGradient(cx - 30, 0, cx + 32, 0);
  masonry.addColorStop(0, '#d1c5aa');
  masonry.addColorStop(0.52, '#a99c86');
  masonry.addColorStop(1, '#5c5d60');
  ctx.fillStyle = masonry;
  ctx.fill();
  ctx.strokeStyle = 'rgba(21,27,34,0.8)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Narrow masonry courses and slit window.
  ctx.strokeStyle = 'rgba(49,50,53,0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i <= 4; i++) {
    const y = towerTop + i * (baseY - towerTop) / 5;
    ctx.beginPath(); ctx.moveTo(cx - 28 + i * 1.3, y); ctx.lineTo(cx + 27 - i * 1.5, y); ctx.stroke();
  }
  ctx.fillStyle = '#202832';
  ctx.fillRect(cx + 8, h * 0.49, 8, 22);
  ctx.fillStyle = '#d99a67';
  ctx.fillRect(cx + 10, h * 0.495, 4, 15);

  // Lantern room and cap.
  const roomX = cx - 39, roomY = towerTop - 39, roomW = 78, roomH = 38;
  if (lampOn) {
    const halo = ctx.createRadialGradient(cx, roomY + roomH / 2, 3, cx, roomY + roomH / 2, 155);
    halo.addColorStop(0, 'rgba(255,217,133,0.42)');
    halo.addColorStop(1, 'rgba(255,185,100,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - 160, roomY - 120, 320, 260);
    ctx.save();
    ctx.globalAlpha = 0.19 + 0.035 * Math.sin(t * 0.008);
    ctx.fillStyle = '#ffe2a0';
    ctx.beginPath(); ctx.moveTo(cx - 30, roomY + 18); ctx.lineTo(0, h * 0.76); ctx.lineTo(0, h * 0.56); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#252b31';
  ctx.fillRect(roomX - 3, roomY - 3, roomW + 6, roomH + 5);
  ctx.fillStyle = lampOn ? '#ffd579' : '#4c5150';
  ctx.fillRect(roomX + 3, roomY + 2, roomW - 6, roomH - 5);
  ctx.strokeStyle = '#202831';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 4; i++) {
    const x = roomX + 3 + i * (roomW - 6) / 4;
    ctx.beginPath(); ctx.moveTo(x, roomY + 1); ctx.lineTo(x, roomY + roomH - 3); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(roomX + 1, roomY + 16); ctx.lineTo(roomX + roomW - 1, roomY + 16); ctx.stroke();
  path(ctx, [[cx - 46, roomY - 4], [cx - 34, roomY - 18], [cx + 34, roomY - 18], [cx + 46, roomY - 4]], true);
  ctx.fillStyle = '#202831'; ctx.fill();
  ctx.fillRect(cx - 49, roomY - 5, 98, 5);
  ctx.fillRect(cx - 3, roomY - 25, 6, 8);

  // Gallery platform and fine iron railing.
  const gy = h * 0.39;
  ctx.fillStyle = '#292e33';
  ctx.fillRect(cx - 46, gy + 17, 92, 5);
  ctx.strokeStyle = '#252b31';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx - 44, gy + 16); ctx.lineTo(cx - 44, gy); ctx.lineTo(cx + 44, gy); ctx.lineTo(cx + 44, gy + 16); ctx.stroke();
  for (let i = 0; i <= 8; i++) {
    const x = cx - 44 + i * 11;
    ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x, gy + 16); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(cx - 49, gy); ctx.lineTo(cx + 49, gy); ctx.stroke();
}

export function paintGull(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#111a27';
  ctx.beginPath();
  ctx.moveTo(-17, 2);
  ctx.quadraticCurveTo(-10, -1, -4, -8);
  ctx.quadraticCurveTo(0, -12, 2, -7);
  ctx.quadraticCurveTo(8, -1, 17, 2);
  ctx.quadraticCurveTo(9, 1, 3, -2);
  ctx.quadraticCurveTo(0, -3, -3, 0);
  ctx.quadraticCurveTo(-10, 3, -17, 2);
  ctx.fill();
  ctx.restore();
}

export function paintKeeper(ctx, x, y, t) {
  ctx.save();
  // Lantern glow falls around the figure, with a subtle steady pulse.
  const pulse = 0.94 + 0.06 * Math.sin(t * 0.006);
  const glow = ctx.createRadialGradient(x + 15, y - 25, 2, x + 15, y - 25, 61 * pulse);
  glow.addColorStop(0, 'rgba(255,190,89,0.55)');
  glow.addColorStop(0.38, 'rgba(255,150,69,0.2)');
  glow.addColorStop(1, 'rgba(255,126,53,0)');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x + 15, y - 25, 62, 0, TAU); ctx.fill();

  // Coat, legs and head in silhouette.
  ctx.fillStyle = '#101721';
  ctx.beginPath(); ctx.ellipse(x, y - 47, 9, 11, 0, 0, TAU); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 37); ctx.lineTo(x + 7, y - 37);
  ctx.lineTo(x + 13, y - 7); ctx.lineTo(x + 8, y - 4);
  ctx.lineTo(x + 4, y - 22); ctx.lineTo(x, y - 5);
  ctx.lineTo(x - 5, y - 5); ctx.lineTo(x - 5, y - 22);
  ctx.lineTo(x - 12, y - 8); ctx.lineTo(x - 16, y - 12); ctx.closePath();
  ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 5, y - 6); ctx.lineTo(x - 7, y); ctx.lineTo(x - 1, y); ctx.lineTo(x + 1, y - 5); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 5, y - 6); ctx.lineTo(x + 5, y); ctx.lineTo(x + 12, y); ctx.lineTo(x + 10, y - 5); ctx.fill();

  // Extended arm and hand lantern.
  ctx.strokeStyle = '#101721'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 4, y - 33); ctx.lineTo(x + 15, y - 27); ctx.stroke();
  ctx.fillStyle = '#22232a';
  ctx.fillRect(x + 11, y - 34, 9, 15);
  ctx.strokeStyle = '#343039'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(x + 15.5, y - 34, 3.5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#ffc96d';
  ctx.fillRect(x + 13, y - 31, 6, 8);
  ctx.restore();
}
