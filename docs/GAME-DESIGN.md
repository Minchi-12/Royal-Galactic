# Royal Galactic — Story and Game Elements

This file holds the game's story and a short definition of every element on the board: match items, power-ups, combos, boosters and obstacles. How the rules work is in [MECHANICS.md](MECHANICS.md); the level list is in [LEVELS.md](LEVELS.md).

## Story

Defeated on Earth, the Dark King has fled to space and is putting out the light of the planets. Captain Bella and the royal family board the Royal Starship to relight every planet he has darkened. The fantasy is restoring, not conquering: each planet opens dark and each win brings back some light.

1. **The Fallen Star:** a meteorite lands in the castle garden; it is a shard of the Star Crown. The Wizard solves the riddle: the crown's jewels were once the stars of the galaxy, and the Dark King is putting them out one by one.
2. **The Journey:** the Builder builds the first starship. Every planet opens dark and in ruins. As the planet is rebuilt its light returns and a crown shard is won.
3. **The Finale:** once the crown is complete, the crew flies to the Dark Star for the last battle with the Dark King (the Eclipse Battles).

| Character | Role |
|---|---|
| Captain Bella | Captain of the Royal Starship, the player's guide; wields the Laser Scepter |
| The Wizard | Navigator; reads the star map, voices the tutorial tips and casts Zero Gravity |
| The Builder | Space architect; gives the planet tasks |
| The Butler | Comic relief; his tea tray floats away in zero gravity |
| King Robert and King Richard | Hologram guests; Robert tries to raise his own statue on every planet |
| The Dark King | The villain; drains the planets' light with his black-hole dreadnought |

**Meta loop:** win a level, earn 1 star. Stars complete planet tasks. On a planet's 10th level an Eclipse Battle is fought against the Vanguard Fleet, on its 20th against the Flagship; a no-fail celebration round follows each Flagship win. When a planet is fully lit, the Starship flies on to the next one on the star map.

| Planet | Levels | New on this planet |
|---|---|---|
| Crown Moon | 1–20 | The four power-ups, Cargo Crate, Terraform Soil, Royal Satellite, every booster, the first two Eclipse Battles |
| Garden Planet | 21–40 | Star Post Teleporter, Alien Egg, 3-layer crates, Shield Ship, Royal Convoy (win streak), the first Hard level |
| Ringed Ballroom | 41–60 | Fuel Tank, the chapter finale (L49); after level 50: Nebula Mixer, Lost Astronaut Dog, Force Field, Cosmic Vine |

## Match items

There are five basic items. Each one is a single silhouette in a single colour, so a colour-blind player can tell them apart by shape alone. How many colours a level uses (3, 4 or 5) is one of the levers that set difficulty.

| Colour | Item | Silhouette |
|---|---|---|
| Yellow | Star | Five-pointed, faceted star |
| Blue | Crescent Moon | Thick crescent, rounded tips |
| Purple | Ringed Planet | Circle with one diagonal ring |
| Green | Crystal | Hexagonal cut crystal |
| Red | Crown | Simple three-point crown |

## Power-ups

The shape of a cluster sets its power-up, not its size, and the power-up comes from the cascade, never from the player's tap (details in [MECHANICS.md](MECHANICS.md)).

| Shape | Power-up | Effect |
|---|---|---|
| Straight line of 5 | Nova Core | Clears every item of the colour most common on the board |
| L or T | Black Hole | Clears the 5×5 area around it |
| 2×2 square | Royal UFO | Clears its cell and its 4 neighbours, then flies to the goal the player can least easily reach |
| Straight line of 4 | Comet Rocket | Clears the row or column in the direction of its shape |

## Combos

Tapping one of two adjacent power-ups merges them (1 move).

| Combination | Name | Effect |
|---|---|---|
| Rocket + Rocket | Star Cross | Clears a row and a column together |
| Rocket + Black Hole | Cosmic Channels | Clears 3 rows and 3 columns |
| Rocket / Black Hole + UFO | Satellite Delivery | The UFO carries the other power-up to a goal and fires it there |
| UFO + UFO | Fleet | 3 UFOs hit three different goals |
| Black Hole + Black Hole | Quasar | Clears a 7×7 area |
| Nova + Rocket / Black Hole / UFO | Conversion | The most common colour turns into that power-up and fires in turn |
| Nova + Nova | Big Bang | Clears the whole board |

## Boosters

Boosters cost no move and obey the cascade rule: if the stones falling into the gap a booster opens build a shape, a power-up is born. They unlock on the roadmap levels of the Game Design Study, one per tutorial level, each with free uses.

| Booster | Kind | Unlocks | Effect |
|---|---|---|---|
| Rocket | Pre-level | L7 (3 free) | Places a Rocket on the board at random |
| Black Hole | Pre-level | L7 (3 free) | Places a Black Hole on the board at random |
| Nova | Pre-level | L7 (3 free) | Places a Nova Core on the board at random |
| Royal Laser Scepter | In-level | L8 (2 free) | Clears one cell or takes 1 layer off one obstacle |
| Starship Pass | In-level | L14 (2 free) | Clears a row and takes 1 layer off every obstacle in it |
| Orbital Cannon | In-level | L17 (2 free) | Clears a column and takes 1 layer off every obstacle in it |
| Zero Gravity | In-level | L19 (2 free) | Reshuffles the board and deals it shapeless again |

## Obstacles

Unless stated otherwise an obstacle loses 1 layer in three ways: a group blasted next to it, a cluster next to it converting into a power-up in the cascade, or a power-up hitting it.

| Obstacle | Map code | First seen | Rule |
|---|---|---|---|
| Cargo Crate | `1` `2` `3` | L1 (2 layers L16, 3 layers L33) | Fixed; 1–3 layers. Stops stones from falling below it |
| Terraform Soil | `s` | L4 | Ground under a stone. Cleared only when the stone on top of it blasts; the cell turns to grass |
| Royal Satellite | `U` | L11 | 2×2, fixed, 8 panels; every hit knocks off one panel |
| Meteor Wall | `W` | L12 | Unbreakable cell and not a goal; cuts the feed of the column below it |
| Star Post Teleporter | `T` | L21 | Generator; every hit sends one star letter to the goal counter |
| Alien Egg | `e` | L31 | 1 layer; falls like a stone, so you have to read where it lands |
| Fuel Tank | `F` | L41 | One coloured tube per colour; each tube fills only from a blast of its own colour, a power-up fills any one |
| Nebula Mixer | `M` | L51 | 2×1, 5 hits. When it bursts, every stone of one colour turns into another |
| Lost Astronaut Dog | `d` | L53 | Falls like a stone and never breaks; rescued when it reaches the bottom of its column |
| Force Field | `k` | L54 | One cell; only a power-up or a booster breaks it |
| Cosmic Vine | `v` | L56 | If no vine takes damage in a move, it spreads to a neighbouring cell |

### Eclipse fleet (battle levels)

| Ship | Map code | First seen | Behaviour |
|---|---|---|---|
| Hunter | `a` | L10 | Slides one cell sideways at the end of every move, turns at a wall |
| Mine Layer | `y` | L10 | Drops a 1-layer asteroid on the board every 3 moves |
| Flagship | `B` | L20 | The boss (10–14 HP). Below half health it darkens a column for one move every 4 moves |
| Shield Ship | `h` | L30 | Protects the ships next to it; its neighbours take no damage until it falls |

### Ready power-ups

Some level roles start with power-ups already on the board, for example a breather level with a ready combo.

| Map code | Power-up |
|---|---|
| `R` / `I` | Comet Rocket, horizontal / vertical |
| `O` | Royal UFO |
| `H` | Black Hole |
| `N` | Nova Core |
