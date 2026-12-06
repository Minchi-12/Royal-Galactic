# Royal Galactic

**A tap-to-blast puzzle game whose power-ups come from the cascade: a playable prototype with 56 levels and a bot-driven test bench.**

Design and development: **İsmail Hakkı Bakır**

---

Royal Galactic is a tap-to-blast mobile puzzle game concept with a playable browser prototype. Its core twist: **a power-up's type is set by the shape of a cluster, not its size, and power-ups are created only by cascades, never by the player's tap.** After stones fall, any settled cluster that contains a straight 4, a 2×2 square, an L/T or a straight 5 turns into a Rocket, UFO, Black Hole or Nova. A "smart refill" rule stops new stones from completing shapes by luck, so cascades reward players who read the fall.

The repo contains:

- a playable game with **56 levels** across three planets: the first 50 follow the Game Design Study's roadmap (tutorials, booster unlocks, level roles, Eclipse Battles every 10 levels), levels 51–56 bring the advanced obstacles planned for after level 50, plus two celebration rounds,
- a **test bench** that plays the same engine with three bots (planning, goal-focused, random) to measure power-ups per move, luck share, shuffles and win rates,
- **calibration tools** (Node) that set every level's move budget from bot runs,
- design docs: story and elements, mechanics, and the level list with measurements.

Plain HTML, CSS and JavaScript; no build step and no libraries. The only external file is the Google Fonts stylesheet (Cinzel, Nunito); offline the game falls back to system fonts.

## Play

Download the repo and open `index.html` in a browser. Open `lab.html` for the test bench.

If GitHub Pages is on, the game is playable at: https://minchi-12.github.io/Royal-Galactic/

### On an Android phone

The game is a Progressive Web App. Open the GitHub Pages address in Chrome on the phone, then use the menu's **Install app** (or **Add to Home screen**). It gets its own icon, opens full screen in portrait, and keeps working offline once it has been opened. On a phone the board and the boosters share one screen; the event log is hidden.

After changing a game file, raise `VERSION` in `sw.js` so installed copies pick up the new build.

## Docs

| File | Contents |
|---|---|
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | Story, characters, planets, match items, power-ups, combos, boosters, obstacles |
| [docs/MECHANICS.md](docs/MECHANICS.md) | Gameplay mechanics: cascade, shape priority, smart refill, obstacle damage, difficulty levers, in-game rules |
| [docs/LEVELS.md](docs/LEVELS.md) | The 56 levels with roles, map codes, bot measurements and move calibration |

## Highlights

- **Shape → power-up:** straight 4 = Rocket, 2×2 = UFO, L/T = Black Hole, straight 5 = Nova. A shapeless cluster gives no power-up, however big it is.
- **Only the cascade makes power-ups:** a tap blasts a cluster, fires a power-up or makes a combo.
- **Smart refill:** new stones are stopped from building shapes by luck; the luck share falls from 70% to 12%, and a planning player earns 2.8× the power-ups of a casual one.
- **A first 50 levels built on the roadmap:** one new element per tutorial level with the Wizard's tip and a glowing first move, a scripted first cascade on the four power-up tutorials, boosters unlocked one per level from L7 to L19, no difficulty labels before L30, the first Hard level at L39 and the chapter finale at L49.
- **Data-driven level design:** every level is played by three bots hundreds of times; move budgets are calibrated to each level role's target win rate (`tools/calibrate.js`).
- **Obstacles and the Eclipse fleet:** Cargo Crate (1–3 layers), Terraform Soil, Royal Satellite, Meteor Wall, Star Post Teleporter, Alien Egg, Fuel Tank, Nebula Mixer, Force Field, Cosmic Vine, Lost Astronaut Dog; Hunter, Shield Ship, Mine Layer and the Flagship.
- **Royal Convoy:** from L25, a win streak puts up to three ready power-ups on the next board.
- **Many board shapes:** square, octagon, hourglass, pockets, walled pool, ring, horseshoe, cross, diamond, pillared, split bays, three canyons and twin boards (two 9×3, two 3×9, two 5×5).

## Project structure

```
index.html          Game: star map, board, boosters, Royal Convoy, celebration rounds
manifest.webmanifest, sw.js, icons/   Installable app (PWA): name, icons, offline cache
lab.html            Test bench: bots, measurements, seeded randomness
css/style.css       Interface styles
js/engine.js        Game engine: cascade, shape detection, smart refill, power-ups, combos, obstacles, bots
js/levels.js        Level data (map, colours, moves, role, tutorial tips)
js/sprites.js       Drawings of items, power-ups and obstacles
js/board.js         Board rendering and animation
tools/calibrate.js  Move calibration with the bots (Node)
tools/tutorials.js  Finds the scripted first cascade for the power-up tutorials (Node)
docs/               Design documents
```

## Note

Royal Galactic is a personal concept project prepared for a game design case study. It is not affiliated with Dream Games or any other company; the character references in the story belong to the concept's fictional setting.
