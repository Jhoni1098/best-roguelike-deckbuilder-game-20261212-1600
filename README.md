# Cinder Atlas 🗺🔥🃏

[![Make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![Rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Jhoni1098/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![Reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Jhoni1098/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

The great library is burning, wing by wing. You are its last cartographer:
chart a route across a branching map of fights, elites, rest alcoves and a
soot merchant, battle with a deck of living pages, draft new cards after
every victory, gather relics and potions — and face **The Ashen Librarian**
before the last page turns to ash.

## How to play

- **Map:** click a glowing room — ⚔ fight (card reward), 💀 elite (relic!),
  🔥 rest (heal or upgrade a card), 🛒 shop (spend gold), 👑 boss (win the run).
- **Combat:** draw 5 cards, spend ⚡3 Energy per turn. Click a card (or press
  `1`–`9`), then click an enemy to strike it. Every enemy shows an **intent
  bubble** — exactly what it will do next. `E` ends your turn.
- **Keywords:** 🛡 Block absorbs damage · 🔥 Burn ticks each turn ·
  🤫 Weak cuts attack damage · 💪 Strength boosts every hit.
- **Drafting:** pick 1 of 3 reward cards (or skip — a lean deck draws its
  best cards more often). Potions in the top bar are clickable; relics are
  permanent. 18 distinct cards, 6 relics, 3 potions, 6 enemy kinds.

## Run it

```sh
node serve.ts            # play at http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts   # build the make.fun hand-in + dossier.json
```

One self-contained `game/index.html` — no network, no dependencies, all art
inline SVG/CSS, sound via WebAudio. Node 22+, standard library only.

MIT licensed — see [LICENSE](LICENSE).
