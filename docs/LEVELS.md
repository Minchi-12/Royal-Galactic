# Royal Galactic — Levels (1–56)

Level data: [`js/levels.js`](../js/levels.js). Every level is a map (rows of characters), a colour count, a move budget and a role.

The first 50 levels follow the roadmap of the Game Design Study (Part B, sections B3 and B5): **first the mechanic, then the tools, then other players and events.** Levels 51–56 carry the advanced obstacles that the study plans for after level 50. Two unnumbered celebration rounds follow the Flagship battles.

## How the 50 levels are built

- **One new element per tutorial, on the study's slots.** The four power-ups at L2, 3, 5 and 6, Cargo Crate at L1, Terraform Soil at L4, Royal Satellite at L11, Star Post Teleporter at L21, Alien Egg at L31, Fuel Tank at L41. Tutorials use 3 colours, one goal type on an open board and the Wizard's one-line tip; the first move's group glows.
- **Scripted first cascade.** On the power-up tutorials (L2, 3, 5, 6) the deal is fixed and the glowing group's fall builds that level's power-up. Every later cascade is the player's own. The deals were found with [`tools/tutorials.js`](../tools/tutorials.js).
- **Boosters one per tutorial level:** pre-level boosters at L7, Laser Scepter at L8, Starship Pass at L14 (on a wide twin board), Orbital Cannon at L17 (on tall spires), Zero Gravity at L19 (on a small walled board). The full toolkit is in hand by L19.
- **Eclipse Battles on every 10th level:** the Vanguard Fleet at L10, 30 and 50, the Flagship at L20 and 40. Each Flagship win is followed by a no-fail celebration round.
- **No difficulty label before L30**, as in both reference games. The first Hard level is L39, the chapter finale (Very hard) L49; L45 is a mid-block Hard level.
- **Level roles from the study (B5):** tutorial, breather (two ready power-ups side by side: L15, 26, 38, 46), big number (L24, 47), knowledge test (L12: a crate door over a pool fed only from the sides), hidden layer (soil under crates: L18, 28), split board (L25, 44), edge target (L29, 48), narrow board (L14, 17, 27, 35, 36).
- **Royal Convoy from L25:** the win-streak bonus. Budgets are tuned for a player without it.

### Where the earlier 20 levels went

The earlier build had 20 advanced levels that assumed every mechanic was already known. They were placed where their obstacles have been taught, keeping their maps:

| Earlier | Now | Why |
|---|---|---|
| L1 Royal Base | L16 | Teaches the 2-layer crate |
| L2 Moon Garden, L3 Launch Ramp | L9, L13 | Crate and soil only |
| L7 Mail Ring | L23 | After the Teleporter tutorial (L21) |
| L10 Vanguard Fleet | L30 | Introduces the Shield Ship; the study's L30 battle |
| L11, L4, L13, L6 (eggs) | L32, L34, L35, L36 | After the Alien Egg tutorial (L31) |
| L20 Flagship | L40 | The Garden Planet's Flagship battle, as before |
| L18 Twin Domes (reward) | Celebration round after L40 | It was already a 3-colour, generous-refill reward level |
| L8 Fuel Station | L43 | After the Fuel Tank tutorial (L41) |
| L14 Crystal Cross (Hard) | L45 | Mid-block Hard level |
| L19 Royal Greenhouse (Very hard) | L49 | Chapter finale: three goal types |
| L12, L5, L16, L15, L9, L17 | L51–56 | Nebula Mixer, Astronaut Dog, Force Field and Cosmic Vine belong after level 50 |

## Map codes

```
.  stone          #  off-board (gap)          s  Terraform Soil        W  Meteor Wall (unbreakable)
1 2 3  Cargo Crate (layers)                   U  Royal Satellite (2×2)
T  Star Post Teleporter                       e  Alien Egg
F  Fuel Tank      M  Nebula Mixer (2×1)       k  Force Field
v  Cosmic Vine                                d  Lost Astronaut Dog
a  Hunter   h  Shield Ship   y  Mine Layer   B  Flagship
R / I  ready Rocket (horizontal / vertical)   O  ready UFO   H  ready Black Hole   N  ready Nova
```

An optional second map, `soil`, puts soil under whatever the main map holds. Example, Level 18 (three crates hide soil):

```
map                 soil
.........           .........
.........           .........
.111.111.           .........
.........           .........
1.......1           .........
..11111..           ...sss...
1.......1           .........
.........           .........
..1...1..           .........
```

## Level table

Win rates use the real move limit, 300 runs per bot: **Smart** plans the cascade, **Medium** is closest to a human (aims at the goals, does not foresee the cascade), **Random** taps at random. PU/move is the smart bot's power-ups per move. *Was* is the level's number in the earlier 20-level build.

| L | Name | Role | Board | Goals | Col. | Moves | Smart | Medium | Random | PU/move | New | Was |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | First Light | Tutorial | 8×8 square | 16 crates | 3 | 15 | 100% | 100% | 89% | 1.59 | Cargo Crate |  |
| 2 | Comet Trail | Tutorial | 9×9 square | 16 crates | 3 | 15 | 100% | 100% | 86% | 3.1 | Comet Rocket |  |
| 3 | Royal Escort | Tutorial | 9×9 square | 16 crates | 3 | 19 | 100% | 100% | 91% | 3.47 | Royal UFO |  |
| 4 | Terraform Fields | Tutorial | 9×9 square | 45 soil | 3 | 14 | 100% | 100% | 85% | 4.19 | Terraform Soil |  |
| 5 | Dark Matter | Tutorial | 9×9 square | 18 crates | 3 | 16 | 100% | 100% | 86% | 2.4 | Black Hole |  |
| 6 | Nova Dawn | Tutorial | 9×9 square | 72 soil | 3 | 18 | 100% | 98% | 89% | 3.87 | Nova Core |  |
| 7 | Booster Bay | Normal | 9×9 square | 8 crates, 18 soil | 4 | 18 | 98% | 88% | 32% | 1.23 | Rocket, Black Hole, Nova |  |
| 8 | Scepter Peaks | Normal | 9×9 pockets | 8 crates | 4 | 25 | 99% | 85% | 49% | 1.32 | Laser |  |
| 9 | Moon Garden | Normal | 9×9 octagon | 30 soil | 5 | 35 | 100% | 79% | 40% | 0.9 |  | L2 |
| 10 | Eclipse Battle: Scouts | Battle | 9×9 square | 12 fleet HP | 4 | 19 | 92% | 100% | 36% | 1.46 | Eclipse Battle |  |
| 11 | Satellite Garden | Tutorial | 9×9 square | 24 panels | 3 | 23 | 100% | 100% | 88% | 2.33 | Royal Satellite |  |
| 12 | The Closed Door | Knowledge test | 9×9 pool | 9 crates, 8 panels | 4 | 20 | 97% | 97% | 20% | 0.89 |  |  |
| 13 | Launch Ramp | Normal | 9×9 hourglass | 4 crates, 30 soil | 4 | 26 | 98% | 88% | 37% | 1.07 |  | L3 |
| 14 | Starship Corridor | Narrow board | Twin wide 9×3 | 4 crates, 18 soil | 4 | 25 | 97% | 83% | 33% | 0.74 | Starship Pass |  |
| 15 | Combo Workshop | Breather | 9×9 square | 12 crates, 18 soil | 4 | 20 | 95% | 95% | 35% | 1.32 |  |  |
| 16 | Royal Base | Normal | 9×9 square | 16 crates | 4 | 19 | 96% | 99% | 26% | 0.97 | 2-layer crates | L1 |
| 17 | Twin Spires | Narrow board | Twin tall 3×9 | 6 crates, 12 soil | 3 | 20 | 97% | 100% | 73% | 0.98 | Orbital Cannon |  |
| 18 | Buried Garden | Hidden layer | 9×9 square | 17 crates, 3 soil | 4 | 17 | 97% | 97% | 32% | 1.1 |  |  |
| 19 | Zero-G Lab | Normal | 7×7 square | 5 crates, 7 soil | 4 | 20 | 97% | 81% | 46% | 0.64 | Zero Gravity |  |
| 20 | Eclipse Battle: Flagship | Battle | 9×9 square | 14 fleet HP | 4 | 27 | 95% | 100% | 37% | 1.26 |  |  |
| 21 | Star Post | Tutorial | 9×9 square | 20 letters | 3 | 27 | 100% | 100% | 89% | 3.82 | Teleporter |  |
| 22 | Letters and Lanes | Normal | 9×9 square | 4 crates, 18 soil, 16 letters | 4 | 23 | 93% | 74% | 17% | 1.33 |  |  |
| 23 | Mail Ring | Normal | 9×9 ring | 4 crates, 16 letters | 4 | 33 | 89% | 90% | 5% | 0.76 |  | L7 |
| 24 | Comet Harvest | Big number | 9×9 square | 81 soil, 50 letters | 3 | 32 | 99% | 80% | 31% | 3.04 |  |  |
| 25 | Split Orbit | Split board | Split 4+4 | 2 crates, 8 soil, 8 panels | 4 | 32 | 92% | 96% | 46% | 0.65 |  |  |
| 26 | Rest Stop | Breather | 9×9 square | 4 crates, 18 soil | 4 | 16 | 97% | 87% | 24% | 1.5 |  |  |
| 27 | Three Canyons | Narrow board | Three 3×9 canyons | 6 crates, 9 soil | 4 | 27 | 92% | 76% | 19% | 0.6 |  |  |
| 28 | Garden Vault | Hidden layer | 9×9 square | 10 crates, 4 soil | 4 | 17 | 94% | 94% | 24% | 1.13 |  |  |
| 29 | Corner Posts | Edge target | 9×9 square | 4 crates, 10 letters | 5 | 34 | 91% | 99% | 30% | 0.74 |  |  |
| 30 | Eclipse Battle: Vanguard Fleet | Battle | 9×9 square | 11 fleet HP | 4 | 29 | 94% | 46% | 27% | 1.32 | Shield Ship | L10 |
| 31 | Egg Drop | Tutorial | 9×9 square | 14 eggs | 3 | 12 | 100% | 100% | 86% | 3.15 | Alien Egg |  |
| 32 | Greenhouse Gate | Normal | 9×9 horseshoe | 18 soil, 4 eggs | 4 | 19 | 90% | 79% | 15% | 0.69 |  | L11 |
| 33 | Iron Crates | Normal | 9×9 square | 12 crates | 4 | 19 | 91% | 84% | 14% | 1.04 | 3-layer crates |  |
| 34 | Egg Towers | Normal | 9×9 twin towers | 4 crates, 10 eggs | 4 | 21 | 91% | 95% | 25% | 0.72 |  | L4 |
| 35 | Space Elevator | Narrow board | Twin tall 3×9 | 8 crates, 12 soil, 4 eggs | 3 | 18 | 91% | 95% | 39% | 0.84 |  | L13 |
| 36 | Orbit Corridor | Narrow board | Twin wide 9×3 | 4 crates, 27 soil, 2 eggs | 3 | 22 | 95% | 95% | 39% | 1.19 |  | L6 |
| 37 | Post Office | Normal | 9×9 walled | 9 soil, 16 letters, 4 eggs | 4 | 18 | 85% | 69% | 10% | 1.11 |  |  |
| 38 | Calm Before | Breather | 9×9 square | 4 crates, 9 soil, 4 eggs | 4 | 16 | 99% | 95% | 42% | 1.44 |  |  |
| 39 | The Egg Shelf | Hard | 9×9 shelf | 8 crates, 8 eggs | 5 | 22 | 68% | 72% | 5% | 0.51 |  |  |
| 40 | Eclipse Battle: Flagship | Battle | 9×9 square | 28 fleet HP | 4 | 36 | 56% | 98% | 4% | 1.11 |  | L20 |
| 41 | Fuel Line | Tutorial | 9×9 square | 15 tubes | 3 | 19 | 100% | 100% | 81% | 3.41 | Fuel Tank |  |
| 42 | Refuelling | Normal | 9×9 square | 4 crates, 18 soil, 8 tubes | 4 | 21 | 92% | 76% | 25% | 1.46 |  |  |
| 43 | Fuel Station | Normal | 8×8 square | 4 crates, 16 tubes | 4 | 21 | 96% | 80% | 18% | 0.97 |  | L8 |
| 44 | Twin Ballrooms | Split board | Split 4+4 | 6 crates, 8 soil, 4 tubes | 4 | 30 | 89% | 96% | 33% | 0.76 |  |  |
| 45 | Crystal Cross | Hard | 9×9 cross | 9 soil, 16 panels | 4 | 18 | 84% | 45% | 5% | 0.6 |  | L14 |
| 46 | Waltz Break | Breather | 9×9 square | 9 soil, 4 tubes | 4 | 18 | 99% | 86% | 30% | 1.43 |  |  |
| 47 | Grand Ball | Big number | 9×9 square | 63 soil, 60 letters, 6 tubes | 3 | 28 | 98% | 82% | 15% | 2.88 |  |  |
| 48 | Long Drop | Edge target | 9×9 square | 2 crates, 12 letters, 6 eggs | 4 | 22 | 92% | 78% | 9% | 1.38 |  |  |
| 49 | Royal Greenhouse | Very hard | 9×9 ring | 18 soil, 16 letters, 8 tubes | 4 | 32 | 59% | 43% | 7% | 0.83 |  | L19 |
| 50 | Eclipse Battle: Vanguard Returns | Battle | 9×9 square | 13 fleet HP | 4 | 37 | 97% | 53% | 29% | 1.24 |  |  |
| 51 | Nebula Lab | Normal | 9×9 square | 8 crates, 5 mixer hits | 5 | 30 | 87% | 92% | 8% | 0.76 | Nebula Mixer | L12 |
| 52 | Satellite Line | Hard | 9×9 square | 24 panels | 4 | 20 | 63% | 68% | 7% | 1.07 |  | L5 |
| 53 | Lost Dogs | Normal | 9×9 diamond | 6 crates, 4 dogs | 4 | 21 | 95% | 67% | 17% | 0.99 | Astronaut Dog | L16 |
| 54 | Shield Room | Hard | 7×7 square | 5 crates, 4 fields | 4 | 30 | 97% | 44% | 30% | 0.6 | Force Field | L15 |
| 55 | Crater Field | Normal | 9×9 pillared | 4 crates, 32 soil | 4 | 26 | 96% | 61% | 12% | 0.96 |  | L9 |
| 56 | Vine Garden | Hard | 6×6 square | 18 vines | 4 | 17 | 76% | 69% | 7% | 0.39 | Cosmic Vine | L17 |

### Celebration rounds

| L | Name | Role | Board | Goals | Col. | Moves | Smart | Medium | Random | PU/move | New | Was |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C20 | Moonlight Party | Celebration | 7×7 square | 3 crates, 14 soil | 3 | 10 | 100% | 99% | 82% | 2.41 |  |  |
| C40 | Twin Domes | Celebration | Twin 5×5 | 30 soil, 4 eggs | 3 | 16 | 99% | 99% | 72% | 1.39 |  | L18 |

Reading notes:

- Several Normal levels sit above the study's 0.5–0.9 power-up band (L7, 8, 13, 22, 33, 37, 42, 48): lightly obstructed boards on 4 colours. In the Crown Moon that is on purpose, while the player is still learning; later, more obstacle load or a fifth colour would bring them into the band. That is the next tuning pass.
- The smart bot chases cascades rather than goals, so on levels with a single big target (teleporters, the Flagship, satellites) it trails the medium bot. A human probably plays these closer to the medium bot.
- On L30, L50 and L54 the medium bot struggles: it does not "know" to hit the Shield Ship first or to break the Force Field with power-ups. That is what those levels teach.

## Move calibration

Every level is played by the bots with unlimited moves, and the moves each run needed to finish are recorded ([`tools/calibrate.js`](../tools/calibrate.js)). The budget is the largest of these percentiles, set by the level's role:

| Role | Medium bot target | Smart bot target | Random bot target |
|---|---|---|---|
| Tutorial | 97% | 99% | 85% |
| Celebration | 95% | 99% | 80% |
| Breather | 90% | 97% | – |
| Normal, L1–20 | 80% | 95% | – |
| Normal, L21–29 | 72% | 92% | – |
| Normal, L30+ | 65% | 90% | – |
| Hard | 40% | 75% | – |
| Very hard | 30% | 65% | – |
| Battle, L10 and L20 | 75% | 92% | – |
| Battle, L30+ | 45% | 75% | – |

"Normal" here covers the knowledge test, hidden layer, split board, edge target, narrow and big-number roles too. The budgets of L40, L52 and L54 were tuned by hand in the earlier build and kept; L30 keeps its earlier 29 moves.

```
node tools/calibrate.js 1 56 200          # suggest budgets for L1–56
node tools/calibrate.js 12,C20 - 200      # a list of levels
node tools/calibrate.js 1 C40 300 verify  # keep the current budgets, report win rates
```

## Adding a level

Add an object to the `LEVELS` array in `js/levels.js`:

```js
{ id: 57, name: 'New Level', planet: 'Ringed Ballroom', board: '9×9 square', diff: 'Normal', role: 'normal',
  colors: 4, moves: 25, note: 'Short description.',
  map: ['.........', '.........', '..2...2..', /* ... 9 rows ... */] }
```

Optional fields: `tele` (letters per teleporter), `mixer: { from, to }` (colour indexes), `fighterHp`, `bossHp`, `refill: 'chain'`, `soil` (second map), `tut` + `tip` (tutorial), `seed` + `hint` (scripted first cascade), `unlock` (boosters). Set the budget with `tools/calibrate.js` or the test bench (`lab.html`).
