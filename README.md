# Royal Galactic

**A tap-to-blast puzzle game built around one mechanic: power-ups are never made by your tap. They are born from the cascade you set up.**

Design and development: **İsmail Hakkı Bakır**

**[▶ Play it in your browser](https://minchi-12.github.io/Royal-Galactic/)** · installable on Android as an app · 56 levels · plain HTML, CSS and JavaScript

![The shape of a cluster sets its power-up](media/shape-to-powerup.png)

---

## The mechanic

Tap 2 or more touching stones of one colour and the whole group blasts. That is the entire input, as in any one-tap blaster. What is different is where power-ups come from:

> **The shape of a cluster sets its power-up, not its size, and the power-up comes from the cascade, never from the player's tap.**

When stones fall and settle, any cluster that contains a shape turns into that shape's power-up by itself, and the chain goes on until no shape is left:

| Shape inside the cluster | Power-up | Effect |
|---|---|---|
| Straight line of 4 | Comet Rocket | Clears the row or column of its line |
| 2×2 square | Royal UFO | Hits its cell and 4 neighbours, then flies to a goal |
| L or T | Black Hole | Clears the 5×5 area around it |
| Straight line of 5 | Nova Core | Clears every stone of the most common colour |
| No shape (any size) | none | Taps blast it normally |

A tap costs one move and does one of three things: blast a group, fire a power-up, or merge two adjacent power-ups. It never makes a power-up.

![A tap, the fall, a Rocket born in the cascade, then fired](media/cascade-rocket.gif)

*One move on tutorial level 2: the tap blasts a group, the stones fall, the settled cluster holds a line of 4 and becomes a Rocket at no extra move. Frames are drawn from the game's own engine and sprites.*

## Why it is designed this way

The goal was a one-tap game where **skill means reading the fall of the stones.** The input stays as simple as in any one-tap blaster, and the decision moves somewhere else: *where will the stones land?*

- **You plan the fall, not the tap.** A good move is the one whose blast makes the right stones drop into the right shape. The same tap can be worth nothing or a chain of power-ups, depending on what it uncovers.
- **Shape over size.** A huge cluster with no shape gives nothing; a small one with the right shape gives a power-up. That makes every power-up legible: you can see why it was born, and you can aim for it.
- **Luck must not do the work.** If new stones fall in from above and complete shapes by chance, the cascade stops being the player's decision: with the refill left uncontrolled, 70% of power-ups contained a freshly dropped stone. So the **smart refill** never lets a new stone complete a shape. The luck share drops to 12%, and a planning player earns **2.8× the power-ups** of a casual one.
- **Power-ups feel earned.** Because the cascade makes them, the player gets the reward for a plan, not for a tap.

### Choices that follow from the mechanic

- **The whole cluster goes.** When a cluster converts, every stone in it is removed, not only the stones of the shape. Converting only the shape was tested: it gave 10–20% fewer power-ups and left a meaningless 1–2 stone tail in 70% of conversions.
- **No preview, a short glow.** A cluster the cascade has found glows briefly, then converts.
- **No input lock.** Each stone is checked the moment it settles, and you can tap settled stones while a chain is running.
- **Born where you look.** The power-up appears on the cell of the stone that completed the shape and settled last.
- **One conversion per cluster.** If a cluster holds several shapes, the highest priority wins: Nova, then Black Hole, then UFO, then Rocket.
- **Shapeless boards.** Every level is dealt without shapes, and shuffles remove them, so nothing is made before the first move.

## How the rest of the game is built on it

- **Concept and meta.** You are restoring light to planets a Dark King has put out; each win brings some back. A planet is finished as its stars complete tasks, with an Eclipse Battle on every tenth level.
- **Levels.** The mechanic is introduced before anything else. On the four power-up tutorials (L2, 3, 5, 6) the deal is fixed, so the first cascade is scripted and every later one is the player's own. Boosters are unlocked one per level from L7 to L19, with new obstacles and Eclipse Battles along the way. There are 56 levels over three planets.
- **Obstacles reward cascades.** An obstacle loses a layer from a group blasted next to it, a cluster converting next to it, or a power-up hitting it. Because the cascade deals damage too, the best play is to build the cascade *next to* the obstacle.
- **Boosters obey the same rule.** They cost no move, and if the stones falling into the gap a booster opens build a shape, a power-up is born.
- **Difficulty is cascade density.** The setting that changes it most is the colour count: on an empty 9×9 board, per 100 moves, 3 colours give 337 power-ups, 4 give 142 and 5 give 81. Board shape, obstacles and the move budget come after it.
- **Measured, not guessed.** A test bench plays the same engine with three bots (a planning bot, a goal-focused bot, a random bot) and measures power-ups per move, luck share, shuffles and win rates. Every level's move budget is calibrated from those runs.

## Play

Open the game at **https://minchi-12.github.io/Royal-Galactic/**, or download the repo and open `index.html`. `lab.html` is the test bench.

**On an Android phone:** the game is a Progressive Web App. Open the address in Chrome, then use the menu's **Install app** (or **Add to Home screen**). It gets its own icon, opens full screen in portrait and keeps working offline once opened.

## Read more

| File | Contents |
|---|---|
| [docs/MECHANICS.md](docs/MECHANICS.md) | The full rules: cascade, shape priority, smart refill, obstacle damage, difficulty levers |
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | Story, characters, planets, match items, power-ups, combos, boosters, obstacles |
| [docs/LEVELS.md](docs/LEVELS.md) | The 56 levels with roles, map codes, bot measurements and move calibration |

## Project structure

```
index.html          Game: star map, board, boosters, Royal Convoy, celebration rounds
lab.html            Test bench: bots, measurements, seeded randomness
manifest.webmanifest, sw.js, icons/   Installable app (PWA): name, icons, offline cache
css/style.css       Interface styles
js/engine.js        Game engine: cascade, shape detection, smart refill, power-ups, combos, obstacles, bots
js/levels.js        Level data (map, colours, moves, role, tutorial tips)
js/sprites.js       Drawings of items, power-ups and obstacles
js/board.js         Board rendering and animation
tools/              Move calibration and tutorial deal search (Node)
docs/               Rules, game elements, level list
media/              Images used in this README
```

No build step and no libraries. The only external file is the Google Fonts stylesheet (Cinzel, Nunito); offline the game falls back to system fonts. After changing a game file, raise `VERSION` in `sw.js` so installed copies pick up the new build.

---

Royal Galactic is an original personal concept project. It is not affiliated with any company; the character references in the story belong to the concept's fictional setting.
