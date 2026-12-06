[![make.fun · best-point-and-click-game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![ref](https://make.fun/r/rark8n4j.svg)](https://make.fun/r/rark8n4j)

# The Lamplighter's Ledger

A dusk lighthouse point-and-click game. Wren the apprentice must relight the lamp before the nine o'clock ferry arrives.

## How to play

Click the gull, the roped crate, and the lamp-room door to investigate the scene. Press **1** or **2** to choose an inventory item.

## Run

Run `node serve.ts`, then open [http://localhost:8080](http://localhost:8080).

Alternatively, run `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## File map

- `game/src/art.js` — scene art
- `game/src/props.js` — interactive props
- `game/src/door.js` — lamp-room door
- `game/src/state.js` — game state
- `game/src/hotspots.js` — clickable hotspots
- `game/src/dialogue.js` — dialogue
- `game/src/main.js` — game entry point

Built with the kit's `vendor/makefun-game.ts`.