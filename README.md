# EMBERVALE — an open-world adventure

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/acilpiw/embervale/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/acilpiw/embervale/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

A complete, original open-world game that plays **offline in a desktop browser**
from static files. No network requests, no external assets: one HTML file of
hand-drawn canvas art and synthesized WebAudio sound.

The Ember Crystal has shattered across the vale. Cross a 5200×3900 world —
Ember Village, Pinewood Forest, Mirror Lake, the Sunscar Dunes, Snowpeak,
the Harbor of Gulls, the Old Windmill and the Sky Beacon — on foot or by
horse cart, help its seven named inhabitants, and relight the beacon.

## Play

Open `game/index.html` in Chrome. That's it.

- **WASD / arrows** move · **Shift** sprint (stamina; desert heat drains it faster)
- **E** talk to NPCs / ride or leave the horse cart
- **Space** sword swing (slimes roam the wilds)
- **F** fish on the lakeshore, gather apples under trees
- **M** full map of Embervale with the golden quest route
- Touch: virtual joystick + ⚔ / ✦ / E buttons on mobile

## What's inside

- 6-stage main quest chain with dialogue, objective marker, golden route line
  and live distance readout; free-roam after the ending
- 7 NPCs with written dialogue, 26 roaming slimes with combat + health bars
- Day/night cycle with sunset tint, stars and lit road lamps; rain weather
- Minimap + full labelled map; 8 named landmarks; road network linking them
- Health / stamina / XP / level / gold / inventory HUD; 24 hidden ember gems
- Fishing, gathering, levelling, respawn — a complete loop, start to finish

## Handing it in (make.fun)

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored kit
library in `vendor/makefun-game.ts`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of the game's own code
(`game/index.html?shot=cover|quest|vehicle|map`).

MIT licensed. Original idea, art, sounds and names.
