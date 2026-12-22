# CHILI HEAT GP — brake 33 m early, harvest +66 km/h at the exit

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Bounty-Hunter99/chili-heat-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Bounty-Hunter99/chili-heat-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

Entry for the make.fun bounty
[Make the best kart racer game](https://make.fun/bounty/best-kart-racer-game-20261222-1600).

**CHILI HEAT GP — brake 33 m early, harvest +66 km/h at the exit ·
12 tracks × 2 ways × 4 weathers × 8 karts = 768 races · 96 named
corners · 48 medals**

One verb, causal numbers: every metre you brake before the board
returns twice as exit speed. Brake 33 m early and the harvest is
+66 km/h (125 + 66 = 191 through the speed trap); rival Pip brakes
12 m early for +24 and leads by 0.1 s, Maiz trails by 0.2 s. Eat
chili item boxes to bank heat, pick a refit in the paddock (hot
tires +6% grip, or big harvest +78 for a 4 s pit), and cross the
finish first over 3 laps. The multiplication is the game's own
arithmetic: 12 track layouts, 2 directions, 4 weathers and 8 kart
types are real tables in the source, sectors 17.20 + 18.44 + 16.77
sum to the 52.41 best lap, and harvest +42 +54 +66 totals +162.

Played with keyboard and mouse (arrows/WASD drive, space brakes and
eats chili), static files under `game/` (57 files, no network
request, no build step).

## Play it

Open `game/index.html` in a desktop browser, or run
`node serve.ts` and open http://localhost:8080.

## Hand it in

`main.ts` (Node 22) copies `game/` and `screenshots/` to `/output`
and writes `/output/dossier.json` with `buildDossier` from
`vendor/makefun-game.ts`, copied unchanged from the kit.
Outside the grader: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

MIT licensed; see `LICENSE`.
