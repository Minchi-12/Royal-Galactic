# Royal Galactic — Gameplay Mechanics

Royal Galactic is a tap-to-blast puzzle game: tap 2 or more touching items of one colour and the whole group blasts. The rule that sets it apart from the rest of the genre:

> **The shape of a cluster sets its power-up, not its size; and the power-up comes from the cascade, never from the player's tap.**

It joins Royal Match's shape logic with Toon Blast's one-tap ease. The player's skill is reading the fall and building the cascade with their own move.

The rules in code: [`js/engine.js`](../js/engine.js).

## 1. The tap

Every tap costs 1 move and does one of three things:

1. blasts a cluster of 2 or more stones of one colour,
2. fires a power-up on the board,
3. merges two adjacent power-ups (a combo).

A tap never creates a power-up.

## 2. The cascade

When stones fall and settle, every cluster that contains a shape turns into that shape's power-up by itself. The chain goes on until no shape is left on the board.

| Priority | Shape inside the cluster | Min. stones | Power-up |
|---|---|---|---|
| 1 | Straight line of 5+ | 5 | Nova Core |
| 2 | L or T (3+3) | 5 | Black Hole |
| 3 | 2×2 square | 4 | Royal UFO |
| 4 | Straight line of 4 | 4 | Comet Rocket |
| – | None | 2+ | No power-up; never blasts by itself |

Rules:

- **The whole cluster goes.** Nothing is left of a converting cluster: in a 6-stone cluster whose 5 stones form an L, the 6th stone goes too. Converting only the shape stones was tested; it cut power-ups by 10–20% and left a meaningless 1–2 stone tail in 70% of conversions.
- **No shape, no power-up.** An 8-stone zigzag never blasts by itself; tapped, it blasts normally.
- **One conversion, one power-up.** If a cluster holds more than one shape, the highest priority in the table wins. Power-ups born in the cascade cost no move.
- **Birth cell:** the power-up appears on the cell of the stone that completed the shape and settled last, where the player is already looking as they watch the fall.
- **No preview, a glow instead.** A cluster the cascade has found glows briefly, then converts.
- **No input lock.** Each stone is checked the moment it settles; while a chain runs, the player can tap stones that have settled.
- **Rocket direction** follows the line of 4 it was born from: a horizontal line clears the row, a vertical line the column.

## 3. Smart refill

If the new stones from above feed the cascade by luck, the chain stops being the player's decision. With the refill uncontrolled, 70% of power-ups contain a freshly dropped stone in their shape.

- **Always 100% (default):** a new stone that would complete a shape gets a colour that completes none. The luck share falls to 12%; a planning player earns 2.8× the power-ups of a casual one.
- **After first power-up:** once the move's first power-up is born, the refill runs free. Used in celebration rounds and for the generous refill.

## 4. Start and shuffle

A level's board is dealt shapeless; otherwise the game would create power-ups before the first move. When neither a pair nor a power-up is left, the stones are reshuffled and the board is made shapeless again. If the shuffle cannot produce a group, a pair is guaranteed.

## 5. Combos and chain reactions

Tapping one of two adjacent power-ups merges them (1 move). When three or more power-ups touch, the tapped one merges with its nearest neighbour. A power-up caught in another one's blast fires too. The combo list: [GAME-DESIGN.md](GAME-DESIGN.md#combos).

## 6. Obstacle damage

Obstacles lose 1 layer in three ways: a group blasted next to them, a cluster next to them converting in the cascade, or a power-up hitting them. Because the cascade deals damage too, the player's aim is to build the cascade next to the obstacle. Exceptions: Terraform Soil clears only from a blast directly on top of it, the Force Field only from a power-up or booster, and Fuel Tank tubes depend on colour. The Meteor Wall never breaks.

## 7. Difficulty levers

| Lever | Effect |
|---|---|
| **Colour count** | The setting that changes cascade density most. On an empty 9×9, per 100 moves: 337 power-ups with 3 colours, 142 with 4, 81 with 5. |
| **Board shape** | Square (9×9 to 6×6), octagon, hourglass, ring, horseshoe, cross, diamond, pillared, walled pool; split boards (4+4 bays, three canyons) and twin boards (two 9×3, two 3×9, two 5×5). Narrow boards cannot form vertical Rockets/Novas (or horizontal ones). |
| **Obstacle type and count** | Obstacles shrink the board and cut the feed. A Royal Satellite cuts power-ups by 42%, Terraform Soil by only 6%. Meteor Walls take cells away for good. |
| **Ready power-ups** | Breather levels start with a ready combo, which buys 25–50% of the goals in a few moves. |
| **Moves** | Calibrated with the bots ([LEVELS.md](LEVELS.md)). The last lever, not the first. |

Colour rules: 4 colours are the main setting for normal levels with obstacles; 5 colours only on open boards with light obstacles (never below 6×6) and on Hard levels; 3 colours on tutorials, narrow twin boards, big-number levels and celebration rounds. A normal level's target band is 0.5–0.9 power-ups per move; tutorial and big-number levels sit above 1.0.

## 8. Split, twin and gapped boards

The top real cell of every column spawns stones. Stones above a gap (`#`) jump over it to the cell below; on twin boards the upper board's stones and eggs land on the lower one this way. A fixed obstacle or a Meteor Wall cuts its column's feed: the cells below it refill only diagonally from the neighbouring columns.

## 9. In-game rules

- **Tutorials:** every level that introduces something shows the Wizard's one-line tip on the start screen, and the first move's group glows. On the four power-up tutorials (L2, L3, L5, L6) the deal is fixed and the glowing group's fall builds that level's power-up: the first cascade is scripted, every later one is the player's.
- **Booster unlocks:** pre-level boosters at L7 (3 of each free), Laser Scepter at L8, Starship Pass at L14, Orbital Cannon at L17, Zero Gravity at L19 (2 free each). Locked boosters show their unlock level. Every win gives +1 random unlocked booster.
- **Extra moves:** after a loss, +5 moves once.
- **Generous refill:** after 3 losses in a row on one level, the next attempt plays with the after-first-power-up refill; a win resets the counter.
- **Royal Convoy (from L25):** every win fills a 3-step meter, and the next level starts with that many ready power-ups (Rocket, then UFO, then Black Hole). A loss you give up on, or leaving a level mid-attempt, empties it; the out-of-moves screen warns first. Levels are tuned for a player without the streak.
- **Celebration rounds:** after each Flagship win (L20, L40) a short, unnumbered round with 3 colours and the generous refill. It cannot be lost and always pays boosters.
- **Stars:** 1 per level; a planet's light grows with the number of levels completed on it.
- **Test mode:** every level open, boosters unlimited.

## 10. Test bench

[`lab.html`](../lab.html) plays the same engine with bots. There are three:

- **Smart:** foresees the cascade (planning player),
- **Medium:** does not foresee the cascade but works towards the goals (closest to a human),
- **Random:** plays at random (casual player).

Randomness is seeded, so measurements are repeatable. The bench shows power-ups per move, the cascade's luck share, shuffle frequency and win rates. The same measurements run from the command line with [`tools/calibrate.js`](../tools/calibrate.js).
