/* Royal Galactic — scripted first cascade for the power-up tutorials (Node)
 * Usage: node tools/tutorials.js
 * For each level whose tut is a power-up (rocket, ufo, bh, nova) it searches deals (seeds) for a group whose
 * fall builds exactly that power-up and nothing else on the first move, and prints the seed and the tap cell.
 * Copy the result into js/levels.js as  seed: <n>, hint: [x, y]  (the game highlights that group on the first move).
 */
const RG = require('../js/engine.js'), LV = require('../js/levels.js');
const PU = new Set(['rocket', 'ufo', 'bh', 'nova']);

function firstMove(L, seed, x, y) {
  const e = new RG.Engine({ seed, refill: 100, refillWhen: 'always' }, L, true); RG.settle(e);
  if (e.tap(x, y) !== 'ok') return null; RG.settle(e); return e.st.pu;
}
for (const L of LV.filter(L => PU.has(L.tut))) {
  let found = null;
  for (let seed = 1; seed < 3000 && !found; seed++) {
    const e = new RG.Engine({ seed, refill: 100, refillWhen: 'always' }, L, true); RG.settle(e);
    // prefer groups near the middle rows, where the player is looking
    const gs = e.clusters(true).filter(c => c.length >= 2 && !e.shapeOf(c)).sort((a, b) => Math.abs(a[0][1] - 4) - Math.abs(b[0][1] - 4));
    for (const g of gs) {
      const [x, y] = g[0], pu = firstMove(L, seed, x, y); if (!pu) continue;
      const others = Object.entries(pu).filter(([k, v]) => k !== L.tut && v > 0).length;
      if (pu[L.tut] === 1 && !others) { found = { id: L.id, tut: L.tut, seed, hint: [x, y], size: g.length }; break; }
    }
  }
  console.log(JSON.stringify(found || { id: L.id, tut: L.tut, found: false }));
}
