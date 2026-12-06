import { paintSky, paintSea, paintCliff, paintLighthouse, paintGull, paintKeeper } from './art.js';
import { paintCrate } from './props.js';
import { paintDoor } from './door.js';
import { createGame } from './state.js';
import { HOTSPOTS, cursorFor } from './hotspots.js';

const WIDTH = 1280;
const HEIGHT = 720;

export function startGame(canvas) {
  const ctx = canvas.getContext('2d');
  const game = createGame();
  let pointer = { x: -1, y: -1 };
  let running = true;
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  function hoveredHotspot() {
    return HOTSPOTS.find((spot) => spot.hitTest(pointer.x, pointer.y)) || null;
  }

  function draw(t) {
    if (!running) return;
    const seconds = (t - start) / 1000;
    paintSky(ctx, WIDTH, HEIGHT, seconds);
    paintSea(ctx, WIDTH, HEIGHT, seconds);
    paintCliff(ctx, WIDTH, HEIGHT);
    paintLighthouse(ctx, WIDTH, HEIGHT, game.lampLit, seconds);

    // A shadow and low stone shelf ground the crate in the cliff scene.
    ctx.save();
    ctx.fillStyle = '#0d1116';
    ctx.beginPath();
    ctx.ellipse(620, 548, 74, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#151a21';
    ctx.beginPath();
    ctx.moveTo(548, 548);
    ctx.lineTo(566, 524);
    ctx.lineTo(676, 524);
    ctx.lineTo(694, 548);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    paintCrate(ctx, 620, 512);
    paintDoor(ctx, 1010, 300, !!game.flags.doorOpen, seconds);

    ctx.save();
    ctx.translate(250, 292 + Math.sin(seconds * 1.2) * 2);
    ctx.scale(2.6, 2.6);
    paintGull(ctx, 0, 0);
    ctx.restore();
    paintKeeper(ctx, 322, 470 + Math.sin(seconds * 0.9) * 1.5, seconds);

    const hovered = hoveredHotspot();
    for (const spot of HOTSPOTS) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, spot.r, 0, Math.PI * 2);
      ctx.strokeStyle = spot === hovered ? 'rgba(255,245,205,0.7)' : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (spot === hovered) {
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        const width = ctx.measureText(spot.label).width;
        const labelY = spot.y - spot.r - 10;
        ctx.fillStyle = 'rgba(8,18,29,0.78)';
        ctx.fillRect(spot.x - width / 2 - 8, labelY - 24, width + 16, 27);
        ctx.fillStyle = '#fff4d6';
        ctx.fillText(spot.label, spot.x, labelY - 3);
      }
      ctx.restore();
    }

    canvas.style.cursor = cursorFor(hovered ? hovered.id : null);
    requestAnimationFrame(draw);
  }

  function act(spot) {
    if (!spot) return;
    switch (spot.id) {
      case 'crate':
        if (!game.has('hook')) {
          game.addItem('hook', 'hook');
          game.say('A sturdy hook. It may come in handy.');
        } else if (!game.has('oil')) {
          game.addItem('oil', 'oil');
          game.say('There is a flask of oil tucked inside.');
        } else {
          game.say('The crate is empty.');
        }
        break;
      case 'gull':
        if (game.has('key')) {
          if (!game.has('lantern')) {
            game.addItem('lantern', 'lantern');
            game.say('The gull drops a lantern into your hands.');
          } else {
            game.say('The gull circles overhead.');
          }
        } else {
          game.say('The gull keeps its distance.');
        }
        break;
      case 'door':
        if (game.flags.doorOpen) {
          game.say('The lighthouse door is open.');
        } else if (game.has('hook')) {
          game.addItem('key', 'key');
          game.flags.doorOpen = true;
          game.say('You fish the key out with the hook and unlock the door.');
        } else {
          game.say('The door is locked.');
        }
        break;
    }
  }

  function onPointerMove(event) {
    const rect = canvas.getBoundingClientRect();
    pointer = {
      x: (event.clientX - rect.left) * WIDTH / rect.width,
      y: (event.clientY - rect.top) * HEIGHT / rect.height,
    };
  }

  function onClick(event) {
    onPointerMove(event);
    act(hoveredHotspot());
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', () => { pointer = { x: -1, y: -1 }; });
  canvas.addEventListener('click', onClick);
  requestAnimationFrame(draw);

  return {
    game,
    stop() {
      running = false;
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('click', onClick);
    },
  };
}

const canvas = document.querySelector('canvas#stage');
if (canvas) {
  const { game } = startGame(canvas);
  const shot = new URLSearchParams(window.location.search).get('shot');
  game.say("Wren: The lamp is out, and the nine o'clock ferry is already past the point.");
  if (shot === 'play') {
    game.addItem('hook', 'hook');
    game.addItem('key', 'key');
    game.say('The lighthouse door is locked.');
  } else if (shot === 'end') {
    game.flags.oilPoured = true;
    game.lampLit = true;
    game.say('The lamp catches, and the beam swings out over the water.');
  }
  setInterval(() => {
    const dialogue = document.querySelector('#dialogue');
    if (dialogue) dialogue.textContent = game.log[game.log.length - 1] || '';
    const slots = document.querySelectorAll('.inventory-slot');
    [...slots].forEach((slot, index) => {
      const item = game.inventory[index];
      slot.textContent = item ? item.label : '';
    });
  }, 60);
}
