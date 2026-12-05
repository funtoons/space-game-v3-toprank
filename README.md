# Starward Cartographer

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/funtoons/space-game-v3-toprank/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/funtoons/space-game-v3-toprank/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

Bounty: https://make.fun/bounty/best-space-exploration-game-20261204-1200

Chart the fourteen worlds of the Lantern Reach. Fly with thrust and drift,
scan planets for sites, land a rover, collect samples, and spend your budget
on ship modules and saved builds. Five contract tiers — Survey, Sample,
Rescue, Deep Chart, Last Lantern — pay credits and chart stars, and every
failure writes a report that changes your next route.

## Play

Serve `game/` with any static HTTP server and open `index.html` in desktop
Chrome. No network requests, no build step.

- `W` thrust · `A`/`D` steer · `S` brake · mouse click sets heading
- `E` scan / collect · `L` land / lift off · `R` port services (sell, refuel, repair)
- `M` star chart · `O` outfitter · `1`/`2`/`3` load a saved build · `P` pause

## Structure

The game's source is split into one-job files under `game/src/`:
worlds, contracts, modules, state, physics, navigation, scanner, economy,
missions, surface, events, logbook, storage, input, audio, and one renderer
per screen (space, star chart, outfitter, surface) plus shared panels.

## Hand in

`MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` to
`out/` and writes `out/dossier.json`.
