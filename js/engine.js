/* Royal Galactic — game engine
 * Runs with the same code in the browser (window.RG) and in Node (module.exports).
 * Rule source: Game Concept v2 + Core Mechanic v2 (Game Design Study, Part B).
 *   - A tap only blasts a shapeless cluster, fires a power-up or merges two power-ups.
 *   - Power-ups come from the cascade: when a settled cluster contains a shape, the whole cluster turns into that shape's power-up.
 *   - Shape priority: straight 5+ Nova › L/T Black Hole › 2×2 UFO › straight 4 Rocket.
 *   - Smart refill: a new stone that would complete a shape gets another colour (100% by default).
 */
(function (root) {
'use strict';

const FLY = 8, FLASH = 6, CHARGE = 5;
const CNAME = ['yellow', 'blue', 'purple', 'green', 'red'];
const PUN = { rocket: 'Rocket', ufo: 'UFO', bh: 'Black Hole', nova: 'Nova' };
const RANK = { nova: 4, bh: 3, ufo: 2, rocket: 1 };

// Obstacle kinds
//  b Cargo Crate (hp 1-3; ast:true = a Mine Layer's asteroid, not a goal)
//  u Royal Satellite 2×2 (o.hp=8)     m Star Post Teleporter (need/got)
//  e Alien Egg (falls)                t Fuel Tank (coloured tubes)
//  x Nebula Mixer 2×1 (o.hp=5, from→to)   f Force Field (only a power-up/booster breaks it)
//  v Cosmic Vine (spreads on a move in which it took no damage)
//  a Hunter  h Shield Ship  y Mine Layer  B Flagship (multi-cell boss)
//  d Lost Astronaut Dog: not an obstacle but a falling goal; rescued when it reaches the bottom.
//  w Meteor Wall: unbreakable cell, not a goal; stops the fall like any fixed obstacle.
const OBS = new Set(['b', 'u', 'm', 'e', 't', 'x', 'f', 'v', 'a', 'h', 'y', 'B']);
const STATIC = new Set(['b', 'u', 'm', 't', 'x', 'f', 'v', 'a', 'h', 'y', 'B', 'w']);
const SHIP = new Set(['a', 'h', 'y', 'B']);
const MULTI = new Set(['u', 'x', 'B']);
const OBN = { b: 'Cargo Crate', u: 'Royal Satellite', m: 'Star Post Teleporter', e: 'Alien Egg', t: 'Fuel Tank', x: 'Nebula Mixer', f: 'Force Field', v: 'Cosmic Vine', a: 'Hunter', h: 'Shield Ship', y: 'Mine Layer', B: 'Flagship', w: 'Meteor Wall' };
// Goal counters (HUD order)
const GOALS = [['b', 'Crates'], ['s', 'Soil'], ['u', 'Satellite panels'], ['m', 'Letters'], ['e', 'Eggs'], ['t', 'Tank tubes'], ['x', 'Mixer'], ['f', 'Force fields'], ['v', 'Vines'], ['d', 'Astronaut dogs'], ['sh', 'Fleet HP']];

const K = (x, y) => x + ',' + y;
const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const run = (x, y, dx, dy, n) => [...Array(n)].map((_, i) => [x + dx * i, y + dy * i]);

function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---- Free test levels (test bench). Layouts are for 9×9 and scale proportionally on smaller boards.
const SIZES = { '9': [9, 9], '7': [7, 7], '6': [6, 6], '5': [5, 5], wide: [9, 3], tall: [3, 9] };
const SZN = { '9': '9×9', '7': '7×7', '6': '6×6', '5': '5×5', wide: 'Wide 9×3', tall: 'Tall 3×9' };
function boxBand(e, hp) { const r = Math.floor(e.H * .35), rows = e.H >= 5 ? [r, r + 1] : [r], m = Math.floor(e.W / 3); rows.forEach(y => { for (let x = 0; x < e.W; x++) if (x < m || x >= e.W - m) e.g[y][x] = { k: 'b', hp }; }); }
function placeOne(e, fx, fy, mk) { const x = Math.min(e.W - 1, Math.round(fx * (e.W - 1))), y = Math.min(e.H - 1, Math.round(fy * (e.H - 1))); if (!e.g[y][x]) e.g[y][x] = mk(); }
function placeSat(e, fx, fy) { if (e.W < 2 || e.H < 2) return; const x = Math.min(e.W - 2, Math.round(fx * (e.W - 2))), y = Math.min(e.H - 2, Math.round(fy * (e.H - 2))); const cs = [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]]; if (cs.some(([a, b]) => e.g[b][a])) return; const o = { hp: 8, cells: cs }; cs.forEach(([a, b]) => e.g[b][a] = { k: 'u', o }); }
const TEST_LEVELS = {
  free: { name: 'Free board', moves: Infinity, setup() {} },
  box1: { name: 'Cargo Crate · 1 layer', moves: 25, setup(e) { boxBand(e, 1); } },
  box2: { name: 'Cargo Crate · 2 layers', moves: 25, setup(e) { boxBand(e, 2); } },
  box3: { name: 'Cargo Crate · 3 layers', moves: 25, setup(e) { boxBand(e, 3); } },
  soil: { name: 'Terraform Soil', moves: 22, setup(e) { for (let y = e.H - Math.round(e.H * .45); y < e.H; y++) for (let x = 0; x < e.W; x++) e.s[y][x] = true; } },
  sat: { name: 'Royal Satellite', moves: 25, setup(e) { for (const [fx, fy] of [[.15, .3], [.85, .3], [.15, .75], [.85, .75]]) placeSat(e, fx, fy); } },
  tele: { name: 'Star Post Teleporter', moves: 25, setup(e) { for (const [fx, fy] of [[.25, .55], [.75, .55]]) placeOne(e, fx, fy, () => ({ k: 'm', need: 10, got: 0 })); } },
  egg: { name: 'Alien Egg', moves: 22, setup(e) { const n = Math.max(3, Math.round(e.W * e.H * 12 / 81)); let i = 0; for (let y = 0; y < e.H && i < n; y++) for (let x = (y % 2); x < e.W && i < n; x += 2) { e.g[y][x] = { k: 'e', hp: 1 }; i++; } } },
  tank: { name: 'Fuel Tank', moves: 28, setup(e) { for (const [fx, fy] of [[.2, .35], [.5, .35], [.8, .35], [.2, .7], [.5, .7], [.8, .7]]) placeOne(e, fx, fy, () => ({ k: 't', slots: Array(Math.min(4, e.cfg.colors)).fill(false) })); } }
};
const OBS_TESTS = ['box1', 'box2', 'box3', 'soil', 'sat', 'tele', 'egg', 'tank'];
const movesFor = (L, W, H) => L.map ? L.moves : L.moves === Infinity ? Infinity : Math.max(8, Math.round(L.moves * (.4 + .6 * W * H / 81)));

// ---- Map parser (campaign levels)
// .  stone      #  off-board (gap)          s  soil + stone       W  Meteor Wall (unbreakable)
// 1 2 3  Cargo Crate layers   U  satellite (2×2)   T  teleporter   e  egg   F  fuel tank
// M  Nebula Mixer (2×1)   k  Force Field   v  vine   d  astronaut dog
// a  Hunter   h  Shield Ship   y  Mine Layer   B  Flagship (adjacent B's form one ship)
// Ready power-ups: R  Rocket (horizontal)   I  Rocket (vertical)   O  UFO   H  Black Hole   N  Nova
// Optional L.soil: a second map of the same size; every 's' in it puts soil under whatever the main map holds
// (soil under a crate is the "hidden layer" level role).
const PUMAP = { R: ['rocket', 'h'], I: ['rocket', 'v'], O: ['ufo', null], H: ['bh', null], N: ['nova', null] };
function loadMap(e, L) {
  const taken = new Set();
  for (let y = 0; y < e.H; y++) for (let x = 0; x < e.W; x++) {
    const ch = L.map[y][x] || '.';
    if (ch === '#') { e.v[y][x] = true; continue; }
    if (L.soil?.[y]?.[x] === 's') e.s[y][x] = true;
    if (ch === 's') { e.s[y][x] = true; continue; }
    if ('123'.includes(ch)) e.g[y][x] = { k: 'b', hp: +ch };
    else if (ch === 'W') e.g[y][x] = { k: 'w' };
    else if (PUMAP[ch]) e.g[y][x] = { k: 'p', t: PUMAP[ch][0], dir: PUMAP[ch][1], lt: 0 };
    else if (ch === 'T') e.g[y][x] = { k: 'm', need: L.tele || 10, got: 0 };
    else if (ch === 'e') e.g[y][x] = { k: 'e', hp: 1, lt: 0 };
    else if (ch === 'd') e.g[y][x] = { k: 'd', lt: 0 };
    else if (ch === 'F') e.g[y][x] = { k: 't', slots: Array(Math.min(4, e.cfg.colors)).fill(false) };
    else if (ch === 'k') e.g[y][x] = { k: 'f', hp: 1 };
    else if (ch === 'v') e.g[y][x] = { k: 'v', hp: 1 };
    else if (ch === 'a') e.g[y][x] = { k: 'a', hp: L.fighterHp || 2, dir: x < e.W / 2 ? 1 : -1 };
    else if (ch === 'h') e.g[y][x] = { k: 'h', hp: 3 };
    else if (ch === 'y') e.g[y][x] = { k: 'y', hp: 2, cd: 3 };
    else if ((ch === 'U' || ch === 'M' || ch === 'B') && !taken.has(K(x, y))) {
      // gather adjacent identical letters into one object
      const cells = [], st = [[x, y]]; taken.add(K(x, y));
      while (st.length) { const [a, b] = st.pop(); cells.push([a, b]); for (const [dx, dy] of N4) { const nx = a + dx, ny = b + dy; if (nx < 0 || ny < 0 || nx >= e.W || ny >= e.H || taken.has(K(nx, ny)) || L.map[ny][nx] !== ch) continue; taken.add(K(nx, ny)); st.push([nx, ny]); } }
      // satellites are split into 2×2 blocks
      if (ch === 'U') { const left = new Set(cells.map(c => K(...c))); for (const [a, b] of cells.sort((p, q) => p[1] - q[1] || p[0] - q[0])) { if (!left.has(K(a, b))) continue; const cs = [[a, b], [a + 1, b], [a, b + 1], [a + 1, b + 1]].filter(c => left.has(K(...c))); cs.forEach(c => left.delete(K(...c))); const o = { hp: 8, cells: cs }; cs.forEach(([p, q]) => e.g[q][p] = { k: 'u', o }); } }
      else if (ch === 'M') { const mx = L.mixer || { from: 0, to: 1 }; const o = { hp: 5, max: 5, cells, from: mx.from, to: mx.to }; cells.forEach(([p, q]) => e.g[q][p] = { k: 'x', o }); }
      else { const hp = L.bossHp || 16; const o = { hp, max: hp, cells, cd: 4 }; cells.forEach(([p, q]) => e.g[q][p] = { k: 'B', o }); }
    }
  }
}

class Engine {
  constructor(cfg, L, keepPU = true) {
    this.cfg = Object.assign({ colors: 4, casc: 'land', tapCombo: true, refill: 100, refillWhen: 'always' }, cfg);
    if (L.colors && !cfg.forceColors) this.cfg.colors = L.colors;
    this.seed = this.cfg.seed ?? Math.floor(Math.random() * 2 ** 31);
    this.r = mulberry32(this.seed);
    if (L.map) { this.W = L.map[0].length; this.H = L.map.length; } else [this.W, this.H] = SIZES[this.cfg.size] || [9, 9];
    const { W, H } = this;
    this.L = L; this.keepPU = keepPU; this.rec = null; this.recMax = 0; this.ready = false;
    this.g = [...Array(H)].map(() => Array(W).fill(null));
    this.s = [...Array(H)].map(() => Array(W).fill(false));
    this.v = [...Array(H)].map(() => Array(W).fill(false));
    this.t = 0; this.pending = []; this.dirty = true; this.falling = false; this.chain = 0; this.sched = 0; this.firedMove = false; this.lastMove = null;
    this.moved = new Set(); this.reserved = new Set(); this.flights = []; this.fx = new Map(); this.log = [];
    this.events = []; this.evSeq = 0; this.dark = new Set(); this.turnDue = false; this.vineHit = false; this.dogsSaved = 0; this.turns = 0;
    this.movesLeft = movesFor(L, W, H); this.over = null;
    this.st = { moves: 0, pu: { nova: 0, bh: 0, rocket: 0, ufo: 0 }, blasted: 0, groups: 0, combos: 0, shuffles: 0, fired: 0, cascMoves: 0, maxChain: 0, bigSum: 0, luck: 0, fixed: 0, adjBirth: 0, ready: 0, boosters: 0, hit: { tap: 0, casc: 0, pu: 0 } };
    if (L.map) loadMap(this, L); else L.setup(this);
    // neighbour table that skips gaps: the first real cell above / below
    this.up = [...Array(H)].map(() => Array(W).fill(-1)); this.dn = [...Array(H)].map(() => Array(W).fill(-1));
    for (let x = 0; x < W; x++) { let last = -1; for (let y = 0; y < H; y++) { if (this.v[y][x]) continue; this.up[y][x] = last; if (last >= 0) this.dn[last][x] = y; last = y; } }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!this.v[y][x] && !this.g[y][x]) this.g[y][x] = this.it();
    this.fixStart(); this.goal0 = this.goals(); this.s0 = this.s.map(r => r.slice()); this.ready = true;
  }
  rnd(a) { return a[Math.floor(this.r() * a.length)]; }
  inb(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H && !this.v[y][x]; }
  it() { return { k: 'i', c: Math.floor(this.r() * this.cfg.colors), lt: this.t, born: this.st.moves, fresh: this.ready }; }
  mov(c) { return !!c && (c.k === 'i' || c.k === 'p' || c.k === 'e' || c.k === 'd'); }
  say(m) { this.log.push((this.st.moves ? 'Move ' + this.st.moves + ' · ' : '') + m); if (this.log.length > 80) this.log.shift(); }
  later(d, fn) { this.pending.push({ at: this.t + d, fn }); }
  flash(x, y, kind = 'hit') { this.fx.set(K(x, y), { t: this.t, kind }); }
  // Visual events (damage, breaks, rocket trails...) — the renderer consumes them in order; they never change engine behaviour.
  ev(type, x, y, extra) { this.events.push(Object.assign({ seq: ++this.evSeq, t: this.t, type, x, y }, extra)); if (this.events.length > 200) this.events.splice(0, this.events.length - 200); }
  // A stone is tappable when it can move, is not glowing, did not fall this tick and the real cell below it is not empty.
  tappable(x, y) {
    if (!this.inb(x, y)) return false; const c = this.g[y][x];
    if (!this.mov(c) || c.charge || this.moved.has(K(x, y))) return false;
    const d = this.dn[y][x]; return !(d >= 0 && this.g[d][x] === null);
  }
  groupAt(x, y, settled) {
    const c = this.g[y][x]; if (!c || c.k !== 'i' || c.charge || (settled && !this.tappable(x, y))) return [];
    const seen = new Set([K(x, y)]), out = [[x, y]], st = [[x, y]];
    while (st.length) { const [a, b] = st.pop(); for (const [dx, dy] of N4) { const nx = a + dx, ny = b + dy, k = K(nx, ny); if (!this.inb(nx, ny) || seen.has(k)) continue; const d = this.g[ny][nx]; if (d && d.k === 'i' && !d.charge && d.c === c.c && (!settled || this.tappable(nx, ny))) { seen.add(k); out.push([nx, ny]); st.push([nx, ny]); } } }
    return out;
  }
  clusters(settled) { const seen = new Set(), out = []; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { if (seen.has(K(x, y))) continue; const gr = this.groupAt(x, y, settled); if (!gr.length) continue; gr.forEach(([a, b]) => seen.add(K(a, b))); out.push(gr); } return out; }
  // Shape → power-up: straight 5+ Nova › L/T (3+3) Black Hole › 2×2 UFO › straight 4 Rocket. 1×3 and shapeless clusters give nothing.
  shapeOf(cells) {
    if (cells.length < 4) return null;
    const S = new Set(cells.map(([x, y]) => K(x, y))), h = (x, y) => S.has(K(x, y));
    let nova = null, bh = null, rocket = null, ufo = null;
    for (const [x, y] of cells) {
      if (!h(x - 1, y)) { let n = 0; while (h(x + n, y)) n++; if (n >= 5 && (!nova || n > nova.cells.length)) nova = { t: 'nova', axis: 'h', cells: run(x, y, 1, 0, n) }; else if (n === 4 && !rocket) rocket = { t: 'rocket', axis: 'h', cells: run(x, y, 1, 0, 4) }; }
      if (!h(x, y - 1)) { let n = 0; while (h(x, y + n)) n++; if (n >= 5 && (!nova || n > nova.cells.length)) nova = { t: 'nova', axis: 'v', cells: run(x, y, 0, 1, n) }; else if (n === 4 && !rocket) rocket = { t: 'rocket', axis: 'v', cells: run(x, y, 0, 1, 4) }; }
      if (!ufo && h(x + 1, y) && h(x, y + 1) && h(x + 1, y + 1)) ufo = { t: 'ufo', axis: 'h', cells: [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]] };
      if (!bh) for (let a = -2; a <= 0 && !bh; a++) if (h(x + a, y) && h(x + a + 1, y) && h(x + a + 2, y)) for (let b = -2; b <= 0; b++) if (h(x, y + b) && h(x, y + b + 1) && h(x, y + b + 2)) { bh = { t: 'bh', axis: 'h', cells: [...run(x + a, y, 1, 0, 3), ...run(x, y + b, 0, 1, 3).filter(([p, q]) => !(p === x && q === y))] }; break; }
    }
    return nova || bh || ufo || rocket;
  }
  // A power-up is born on the cell of the last stone to settle; ties go to the cell nearest the shape's centre.
  spot(sh) { const cx = sh.cells.reduce((s, c) => s + c[0], 0) / sh.cells.length, cy = sh.cells.reduce((s, c) => s + c[1], 0) / sh.cells.length; let best = sh.cells[0], bv = -Infinity; for (const [x, y] of sh.cells) { const v = (this.g[y][x].lt ?? 0) * 100 - Math.hypot(x - cx, y - cy); if (v > bv) { bv = v; best = [x, y]; } } return best; }
  fixStart() { for (let i = 0; i < 600; i++) { const bad = this.clusters(false).map(c => this.shapeOf(c)).filter(Boolean); if (!bad.length) return; for (const sh of bad) { const [x, y] = this.rnd(sh.cells), cell = this.g[y][x]; cell.c = (cell.c + 1 + Math.floor(this.r() * (this.cfg.colors - 1))) % this.cfg.colors; } } }
  goals() {
    const o = { b: 0, s: 0, u: 0, m: 0, e: 0, t: 0, x: 0, f: 0, v: 0, d: 0, sh: 0 }, seen = new Set();
    for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
      if (this.s[y][x]) o.s++; const c = this.g[y][x]; if (!c) continue;
      if (c.k === 'b') { if (!c.ast) o.b++; }
      else if (MULTI.has(c.k)) { if (!seen.has(c.o)) { seen.add(c.o); if (c.k === 'u') o.u += c.o.hp; else if (c.k === 'x') o.x += c.o.hp; else o.sh += c.o.hp; } }
      else if (c.k === 'm') o.m += c.need - c.got; else if (c.k === 'e') o.e++; else if (c.k === 't') o.t += c.slots.filter(f => !f).length;
      else if (c.k === 'f') o.f++; else if (c.k === 'v') o.v++; else if (c.k === 'd') o.d++; else if (SHIP.has(c.k)) o.sh += c.hp;
    }
    o.all = Object.values(o).reduce((a, b) => a + b, 0); return o;
  }
  // For the bots: how many goals this cluster touches if blasted (adjacent obstacles + soil under it + columns with a dog above)
  goalHits(c, col) {
    let n = 0; const b = new Set(), dogCols = new Set(); if (col == null && c.length) col = this.g[c[0][1]][c[0][0]]?.c;
    for (const [x, y] of c) {
      if (this.s[y][x]) n++;
      for (let yy = y - 1; yy >= 0; yy--) if (this.g[yy][x]?.k === 'd' && !dogCols.has(x)) { dogCols.add(x); n++; }
      for (const [dx, dy] of N4) { const d = this.g[y + dy]?.[x + dx]; if (!d || !OBS.has(d.k) || d.k === 'f' || d.ast || this.shielded(x + dx, y + dy, d)) continue; if (d.k === 't' && !(col < d.slots.length && !d.slots[col])) continue; b.add(MULTI.has(d.k) ? d.o : d); }
    }
    return n + b.size;
  }
  gravity() {
    const { W, H } = this, g = this.g, mv = new Set(), feed = [...Array(H)].map(() => Array(W).fill(false));
    for (let x = 0; x < W; x++) { let ok = true; for (let y = 0; y < H; y++) { if (this.v[y][x]) continue; if (STATIC.has(g[y][x]?.k)) ok = false; feed[y][x] = ok; } }
    for (let y = H - 1; y >= 0; y--) for (let x = 0; x < W; x++) {
      if (this.v[y][x] || g[y][x] !== null) continue;
      const ay = this.up[y][x];
      if (ay < 0) { const n = this.it(); n._fx = 0; n._fy = -1; g[y][x] = n; mv.add(K(x, y)); continue; }      // the top cell of a column spawns
      const up = g[ay][x];
      if (this.mov(up)) { g[y][x] = up; up.lt = this.t; up._fx = 0; up._fy = ay - y; g[ay][x] = null; mv.add(K(x, y)); continue; } // also falls across gaps
      if (up === null && feed[y][x]) continue;
      for (const dx of (this.r() < .5 ? [-1, 1] : [1, -1])) {          // diagonal slide into the cell under an obstacle
        const nx = x + dx, sy = y - 1; if (!this.inb(nx, sy)) continue; const d = g[sy][nx], db = this.dn[sy][nx];
        if (this.mov(d) && (db < 0 || g[db][nx] !== null)) { g[y][x] = d; d.lt = this.t; d._fx = dx; d._fy = -1; g[sy][nx] = null; mv.add(K(x, y)); break; }
      }
    }
    this.moved = mv; this.falling = mv.size > 0; this.rescueDogs(); this.refillFix(); return this.falling;
  }
  rescueDogs() { for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { const c = this.g[y][x]; if (c?.k === 'd' && this.dn[y][x] < 0 && !this.moved.has(K(x, y))) { this.g[y][x] = null; this.dogsSaved++; this.flash(x, y, 'brk'); this.ev('dog', x, y); this.say('Astronaut dog rescued'); this.dirty = true; } } }
  // SMART REFILL: the moment a new stone settles, if it completes a shape in its cluster it is recoloured (at the set strength) to a colour that completes none.
  refillOn() { const w = this.cfg.refillWhen; return w === 'always' || (w === 'chain' && this.sched >= 1); }
  makesShape(x, y) { return !!this.shapeOf(this.groupAt(x, y, false)); }
  refillFix() {
    const p = (this.cfg.refill || 0) / 100;
    for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
      const o = this.g[y][x]; if (!o?.fresh || !this.tappable(x, y)) continue; o.fresh = false;
      if (!p || !this.st.moves || !this.refillOn() || this.r() >= p || !this.makesShape(x, y)) continue;
      const orig = o.c, cols = [...Array(this.cfg.colors).keys()].filter(k => k !== orig).sort(() => this.r() - .5); let ok = false;
      for (const k of cols) { o.c = k; if (!this.makesShape(x, y)) { ok = true; break; } }
      if (ok) { this.st.fixed++; this.flash(x, y, 'fix'); } else o.c = orig;
    }
  }
  idle() { return !this.falling && !this.dirty && !this.pending.length; }
  tick() {
    this.t++;
    if (this.pending.length) { const due = [], rest = []; for (const p of this.pending) (p.at <= this.t ? due : rest).push(p); this.pending = rest; due.forEach(p => p.fn()); if (due.length) this.dirty = true; }
    this.flights = this.flights.filter(f => f.end >= this.t);
    const fell = this.gravity(); if (fell) this.dirty = true;
    if (this.dirty) {
      if (this.cfg.casc === 'still') { if (!fell && !this.pending.length) { this.scan(false); this.dirty = false; } }
      else { this.scan(true); if (!fell) this.dirty = false; }
    }
    if (this.idle() && !this.over) {
      if (this.turnDue) { this.turnDue = false; if (this.goals().all > 0) this.turnEnd(); if (!this.idle()) return; }
      this.checkEnd(); if (!this.over && !this.hasMove()) this.shuffle();
    }
  }
  // End of move: enemy fleet, vine growth, blackout.
  turnEnd() {
    this.turns++; this.dark.clear();
    const all = []; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) if (this.g[y][x]) all.push([x, y, this.g[y][x]]);
    // Vine: spreads to one cell if no vine took damage this move
    const vines = all.filter(a => a[2].k === 'v');
    if (vines.length && !this.vineHit) {
      const opts = []; for (const [x, y] of vines) for (const [dx, dy] of N4) { const c = this.g[y + dy]?.[x + dx]; if (c?.k === 'i' && !c.charge && this.inb(x + dx, y + dy) && this.up[y + dy][x + dx] >= 0) opts.push([x + dx, y + dy]); } // never spreads onto spawn cells
      if (opts.length) { const [x, y] = this.rnd(opts); this.g[y][x] = { k: 'v', hp: 1 }; this.flash(x, y, 'grow'); this.ev('grow', x, y); this.say('The vine spread'); this.dirty = true; }
    }
    this.vineHit = false;
    // Hunters slide one cell
    for (const [x, y, c] of all) if (c.k === 'a' && this.g[y][x] === c) {
      for (const d of [c.dir, -c.dir]) { const nx = x + d, t = this.g[y]?.[nx]; if (this.inb(nx, y) && t?.k === 'i' && !t.charge) { this.g[y][nx] = c; this.g[y][x] = t; t.lt = this.t; c.dir = d; this.dirty = true; break; } }
    }
    // Mine Layer: drops an asteroid (1-layer crate) every 3 moves
    for (const [x, y, c] of all) if (c.k === 'y' && this.g[y][x] === c && --c.cd <= 0) {
      c.cd = 3; const opts = []; for (let yy = Math.floor(this.H / 3); yy < this.H; yy++) for (let xx = 0; xx < this.W; xx++) { const t = this.g[yy][xx]; if (t?.k === 'i' && !t.charge && !this.reserved.has(K(xx, yy))) opts.push([xx, yy]); }
      if (opts.length) { const [tx, ty] = this.rnd(opts), k = K(tx, ty); this.reserved.add(k); this.flights.push({ id: ++this.evSeq, kind: 'ast', fx: x, fy: y, tx, ty, start: this.t, end: this.t + FLY }); this.later(FLY, () => { this.reserved.delete(k); if (this.g[ty][tx]?.k === 'i') { this.g[ty][tx] = { k: 'b', hp: 1, ast: true }; this.flash(tx, ty, 'brk'); this.ev('impact', tx, ty); } }); this.say('A Mine Layer dropped an asteroid'); }
    }
    // Flagship: below half health it darkens one column every 4 moves
    const boss = all.find(a => a[2].k === 'B')?.[2].o;
    if (boss && boss.hp <= boss.max / 2 && --boss.cd <= 0) {
      boss.cd = 4; const cols = [...Array(this.W).keys()].filter(x => this.g.some((r, y) => r[x]?.k === 'i' && this.inb(x, y)));
      if (cols.length) { const c = this.rnd(cols); this.dark.add(c); this.say(`The Flagship darkened column ${c + 1}`); }
    }
  }
  snap() { return { g: this.g.map((r, y) => r.map((c, x) => this.v[y][x] ? '#' : !c ? null : c.k === 'i' ? c.c : c.k === 'p' ? 'p' + c.t + (c.dir === 'v' ? 'v' : '') : c.k)), s: this.s.map(r => r.slice()), n: this.g.map(r => r.map(c => c?.k === 'i' && this.st.moves > 0 && c.born === this.st.moves)) }; }
  scan(settled) {
    const found = this.clusters(settled).map(c => [c, this.shapeOf(c)]).filter(f => f[1]);
    for (const [c, sh] of found) {
      const sp = this.spot(sh), refs = c.map(([x, y]) => this.g[y][x]), pref = this.g[sp[1]][sp[0]];
      const nw = sh.cells.filter(([x, y]) => this.st.moves > 0 && this.g[y][x].born === this.st.moves).length, ord = ++this.sched, col = refs[0].c, n = c.length;
      let r = null; if (this.rec && this.rec.length < this.recMax && this.lastMove && this.st.moves) { r = { move: this.st.moves, ord, pre: this.lastMove, now: this.snap(), cluster: c, shape: sh.cells, gone: c, spot: sp, t: sh.t, axis: sh.axis, n, nw, ns: sh.cells.length, col, W: this.W, H: this.H }; this.rec.push(r); }
      refs.forEach(o => o.charge = true); pref.icon = 'p' + sh.t; pref.iv = sh.t === 'rocket' && sh.axis === 'v';
      this.later(CHARGE, () => this.convert(refs, pref, sh, col, n, nw > 0, r));
    }
  }
  convert(refs, pref, sh, col, n, luck, r) {
    const at = new Map(); for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) if (this.g[y][x]) at.set(this.g[y][x], [x, y]);
    const pos = refs.map(o => at.get(o)).filter(Boolean); if (!pos.length) return;
    const dir = sh.t === 'rocket' ? sh.axis : null, pp = at.get(pref) || pos[0];
    this.blast(pos, col, 'casc'); pos.forEach(([x, y]) => this.flash(x, y, 'conv'));
    if (this.keepPU && !this.g[pp[1]][pp[0]]) this.g[pp[1]][pp[0]] = { k: 'p', t: sh.t, dir, lt: this.t };
    const adj = N4.some(([a, b]) => this.g[pp[1] + b]?.[pp[0] + a]?.k === 'p'); if (adj) this.st.adjBirth++;
    if (r) { r.spot = pp; r.adj = adj; }
    this.st.pu[sh.t]++; if (luck) this.st.luck++; this.chain++; if (this.chain === 1 && this.st.moves) this.st.cascMoves++; if (this.chain > this.st.maxChain) this.st.maxChain = this.chain;
    this.say(`Cascade ${this.chain} · ${n}-stone ${CNAME[col]} cluster → ${PUN[sh.t]}${dir ? (dir === 'h' ? ' (horizontal)' : ' (vertical)') : ''}${luck ? ' · helped by a new stone' : ''}${adj ? ' · next to a power-up, combo ready' : ''}`);
  }
  checkEnd() { if (this.movesLeft === Infinity) return; const g = this.goals(); if (g.all === 0) { this.over = 'win'; this.say(`Level won · ${this.movesLeft} moves left`); } else if (this.movesLeft <= 0) { this.over = 'lose'; this.say('Out of moves'); } }
  hasMove() { for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { const c = this.g[y][x]; if (!c || this.dark.has(x)) continue; if (c.k === 'p') return true; if (c.k === 'i') for (const [dx, dy] of N4) { const d = this.g[y + dy]?.[x + dx]; if (d && d.k === 'i' && d.c === c.c && this.inb(x + dx, y + dy) && !this.dark.has(x + dx)) return true; } } return false; }
  shuffle(manual) {
    const pos = [], cs = []; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) if (this.g[y][x]?.k === 'i') { pos.push([x, y]); cs.push(this.g[y][x].c); }
    for (let i = cs.length - 1; i > 0; i--) { const j = Math.floor(this.r() * (i + 1)); [cs[i], cs[j]] = [cs[j], cs[i]]; }
    pos.forEach(([x, y], i) => this.g[y][x].c = cs[i]); this.fixStart();
    // If the shuffle still leaves no move, give two neighbouring stones the same colour; with no neighbouring stones the board is locked.
    if (!this.hasMove()) {
      const pairs = []; for (const [x, y] of pos) for (const [dx, dy] of [[1, 0], [0, 1]]) { const d = this.g[y + dy]?.[x + dx]; if (d?.k === 'i' && this.inb(x + dx, y + dy) && !this.dark.has(x) && !this.dark.has(x + dx)) pairs.push([x, y, d]); }
      if (pairs.length) { const [x, y, d] = this.rnd(pairs); d.c = this.g[y][x].c; }
      else if (!manual) { this.over = 'lose'; this.stuck = true; this.say('Board locked: no group left to blast'); return; }
    }
    if (!manual) { this.st.shuffles++; this.say('No group left, board shuffled'); } this.dirty = true;
  }
  // Blast and cascade conversion: one hit to every adjacent obstacle (once per obstacle).
  blast(cells, col, src = 'tap') {
    const obs = new Map();
    for (const [x, y] of cells) {
      if (this.g[y][x]?.k === 'i') { this.g[y][x] = null; this.st.blasted++; this.flash(x, y, 'pop'); }
      if (this.s[y][x]) { this.s[y][x] = false; this.st.hit[src]++; this.ev('soil', x, y); }
      for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (!this.inb(nx, ny)) continue; const d = this.g[ny][nx]; if (d && OBS.has(d.k)) { const key = MULTI.has(d.k) ? d.o : d; if (!obs.has(key)) obs.set(key, [nx, ny]); } }
    }
    obs.forEach(([x, y]) => this.hitObs(x, y, col, src)); this.dirty = true;
  }
  shielded(x, y, c) {
    if (!SHIP.has(c.k) || c.k === 'h') return false;
    const cells = c.k === 'B' ? c.o.cells : [[x, y]];
    return cells.some(([a, b]) => N4.some(([dx, dy]) => { const d = this.g[b + dy]?.[a + dx]; return d?.k === 'h' && d !== c; }));
  }
  hitObs(x, y, col, src) {
    const c = this.g[y][x]; if (!c || !OBS.has(c.k)) return false;
    if (c.k === 'f' && src !== 'pu' && src !== 'boost') return false;
    if (MULTI.has(c.k) && this._seen) { if (this._seen.has(c.o)) return false; this._seen.add(c.o); }
    if (this.shielded(x, y, c)) { this.flash(x, y, 'shield'); this.ev('shield', x, y); return false; }
    if (c.k === 't') { let i = -1; if (col == null) i = c.slots.indexOf(false); else if (col < c.slots.length && !c.slots[col]) i = col; if (i < 0) return false; c.slots[i] = true; this._tankCol = i; if (c.slots.every(Boolean)) this.g[y][x] = null; }
    else if (MULTI.has(c.k)) { c.o.hp--; if (c.o.hp <= 0) { c.o.cells.forEach(([a, b]) => { if (this.g[b][a]?.o === c.o) this.g[b][a] = null; }); if (c.k === 'x') this.later(3, () => this.mix(c.o)); if (c.k === 'B') this.say('The Flagship is down!'); } }
    else if (c.k === 'm') { c.got++; if (c.got >= c.need) this.g[y][x] = null; }
    else { if (c.k === 'v') this.vineHit = true; c.hp--; if (c.hp <= 0) this.g[y][x] = null; }
    const gone = MULTI.has(c.k) ? c.o.hp <= 0 : this.g[y][x] !== c;
    if (MULTI.has(c.k)) { c.o.hitT = this.t; const xs = c.o.cells.map(q => q[0]), ys = c.o.cells.map(q => q[1]); this.ev(gone ? 'brk' : 'dmg', (Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, { ob: c.k, big: true }); }
    else this.ev(gone ? 'brk' : 'dmg', x, y, { ob: c.k, col: c.k === 't' ? this._tankCol : undefined });
    this.st.hit[src === 'boost' ? 'pu' : src]++; this.flash(x, y, gone ? 'brk' : 'dmg'); this.dirty = true; return true;
  }
  // When the Nebula Mixer bursts, every stone of the source colour turns into the target colour; merged clusters enter the cascade.
  mix(o) { let n = 0; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { const c = this.g[y][x]; if (c?.k === 'i' && !c.charge && c.c === o.from) { c.c = o.to; c.lt = this.t; n++; this.flash(x, y, 'conv'); } } this.ev('mix', 0, 0, { from: o.from, to: o.to }); this.dirty = true; this.say(`Nebula Mixer burst · ${n} ${CNAME[o.from]} stones turned ${CNAME[o.to]}`); }
  dmg(x, y, src = 'pu') {
    if (!this.inb(x, y)) return; const c = this.g[y][x]; if (this.s[y][x]) { this.s[y][x] = false; this.st.hit.pu++; this.ev('soil', x, y); } this.flash(x, y); this.dirty = true; if (!c) return;
    if (c.k === 'i') { this.g[y][x] = null; this.st.blasted++; }
    else if (OBS.has(c.k)) this.hitObs(x, y, null, src);
    else if (c.k === 'p') { this.g[y][x] = null; this.later(2, () => this.fire(c.t, x, y, c.dir)); }
  }
  dmgSet(list, src) { const seen = new Set(); this._seen = new Set(); for (const [x, y] of list) { const k = K(x, y); if (seen.has(k) || !this.inb(x, y)) continue; seen.add(k); this.dmg(x, y, src); } this._seen = null; }
  line(x, y, d) { const o = []; if (d === 'h') for (let i = 0; i < this.W; i++) o.push([i, y]); else for (let i = 0; i < this.H; i++) o.push([x, i]); return o; }
  area(x, y, r) { const o = []; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) o.push([x + a, y + b]); return o; }
  all() { const o = []; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) o.push([x, y]); return o; }
  plus(x, y) { return [[x, y], ...N4.map(([a, b]) => [x + a, y + b])]; }
  common() { const n = [0, 0, 0, 0, 0]; for (const r of this.g) for (const c of r) if (c?.k === 'i') n[c.c]++; return n.indexOf(Math.max(...n)); }
  cellsOf(col) { const o = []; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { const c = this.g[y][x]; if (c?.k === 'i' && c.c === col) o.push([x, y]); } return o; }
  rdir(x, y, axis) { const cnt = l => l.filter(([a, b]) => this.inb(a, b) && (OBS.has(this.g[b][a]?.k) || this.s[b][a])).length, h = cnt(this.line(x, y, 'h')), v = cnt(this.line(x, y, 'v')); return h > v ? 'h' : v > h ? 'v' : axis; }
  fire(t, x, y, dir) {
    this.st.fired++; this.firedMove = true;
    if (t === 'rocket') { this.ev('rocket', x, y, { dir: dir || 'h' }); this.dmgSet(this.line(x, y, dir || 'h')); }
    else if (t === 'bh') { this.ev('bh', x, y, { r: 2 }); this.dmgSet(this.area(x, y, 2)); }
    else if (t === 'nova') { const cs = this.cellsOf(this.common()); this.ev('nova', x, y, { cells: cs }); this.dmgSet(cs.concat([[x, y]])); }
    else { this.dmgSet(this.plus(x, y)); this.fly(x, y, 'ufo', (tx, ty) => this.dmg(tx, ty)); }
  }
  // UFO target: goals the player cannot easily reach first, then the nearest.
  pick(sx, sy) {
    const { W, H } = this, cand = [], dist = ([x, y]) => Math.abs(x - sx) + Math.abs(y - sy);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!this.inb(x, y) || this.reserved.has(K(x, y))) continue; const c = this.g[y][x]; if (c?.k === 'p' || c?.ast) continue; if ((OBS.has(c?.k) && !this.shielded(x, y, c)) || this.s[y][x]) cand.push([x, y]); }
    // the stone right under a dog is a good target too
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (this.g[y][x]?.k === 'd') { const d = this.dn[y][x]; if (d >= 0 && this.g[d][x]?.k === 'i' && !this.reserved.has(K(x, d))) cand.push([x, d]); }
    if (!cand.length) { const it = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (this.g[y][x]?.k === 'i' && !this.reserved.has(K(x, y))) it.push([x, y]); return it.length ? this.rnd(it) : null; }
    const gs = [...Array(H)].map(() => Array(W).fill(0)); for (const c of this.clusters(false)) for (const [x, y] of c) gs[y][x] = c.length;
    const easy = ([x, y]) => { const c = this.g[y][x]; if (c?.k === 'f') return false; return OBS.has(c?.k) ? N4.some(([a, b]) => (gs[y + b]?.[x + a] || 0) >= 2) : gs[y][x] >= 2; };
    const hard = cand.filter(p => !easy(p)), pool = hard.length ? hard : cand;
    pool.sort((p, q) => dist(p) - dist(q)); return pool[0];
  }
  fly(x, y, kind, hit, carry) { const tg = this.pick(x, y); if (!tg) return; const [tx, ty] = tg, k = K(tx, ty); this.reserved.add(k); this.flights.push({ id: ++this.evSeq, kind, carry, fx: x, fy: y, tx, ty, start: this.t, end: this.t + FLY }); this.later(FLY, () => { this.reserved.delete(k); this.ev('impact', tx, ty, { ufo: true }); hit(tx, ty); }); }
  comboReady() { for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) { if (this.g[y][x]?.k !== 'p' || !this.tappable(x, y)) continue; if (N4.some(([a, b]) => this.g[y + b]?.[x + a]?.k === 'p' && this.tappable(x + a, y + b))) return true; } return false; }
  begin() { if (this.comboReady()) this.st.ready++; this.chain = 0; this.sched = 0; this.firedMove = false; const cl = this.clusters(true); this.st.groups += cl.filter(c => c.length >= 2).length; this.st.bigSum += cl.reduce((m, c) => Math.max(m, c.length), 0); this.st.moves++; this.movesLeft--; this.turnDue = true; }
  canTap(x, y) { return !this.over && !this.dark.has(x) && this.tappable(x, y); }
  tap(x, y) {
    if (!this.canTap(x, y)) return 'no';
    const c = this.g[y][x]; if (c.k === 'p') return this.tapPU(x, y); if (c.k !== 'i') { this.flash(x, y, 'no'); return 'no'; }
    const gr = this.groupAt(x, y, true);
    if (gr.length < 2 || this.shapeOf(gr) || gr.some(([a]) => this.dark.has(a))) { this.flash(x, y, 'no'); return 'no'; }
    this.lastMove = { snap: this.rec ? this.snap() : null, cells: gr, kind: 'tap', n: gr.length, col: c.c };
    this.begin(); this.blast(gr, c.c, 'tap'); this.say(`${gr.length}-stone ${CNAME[c.c]} cluster blasted`); return 'ok';
  }
  tapPU(x, y, ox, oy) {
    if (!this.canTap(x, y) || this.g[y][x]?.k !== 'p') return 'no';
    let o = null;
    if (ox != null) { if (Math.abs(ox - x) + Math.abs(oy - y) === 1 && this.g[oy]?.[ox]?.k === 'p' && this.canTap(ox, oy)) o = [ox, oy]; else return 'no'; }
    else if (this.cfg.tapCombo) { const nb = N4.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => this.g[b]?.[a]?.k === 'p' && this.canTap(a, b)); nb.sort((p, q) => RANK[this.g[q[1]][q[0]].t] - RANK[this.g[p[1]][p[0]].t]); o = nb[0] || null; }
    const a = this.g[y][x];
    this.lastMove = { snap: this.rec ? this.snap() : null, cells: o ? [[x, y], o] : [[x, y]], kind: o ? 'combo' : 'pu', t: a.t, t2: o ? this.g[o[1]][o[0]].t : null };
    this.begin(); this.firedMove = true; this.g[y][x] = null; this.dirty = true;
    if (o) { const b = this.g[o[1]][o[0]]; this.g[o[1]][o[0]] = null; this.st.combos++; this.combo(a, b, x, y); }
    else { this.fire(a.t, x, y, a.dir); this.say(`${PUN[a.t]} fired`); }
    return 'ok';
  }
  combo(a, b, x, y) {
    const [p, q] = [a, b].sort((m, n) => RANK[n.t] - RANK[m.t]), key = [p.t, q.t].sort().join('+'); let name; this.st.fired += 2;
    if (key === 'nova+nova') { name = 'Big Bang'; this.ev('bigbang', x, y); this.dmgSet(this.all()); }
    else if (p.t === 'nova') { name = 'Conversion'; this.dmg(x, y); this.cellsOf(this.common()).forEach(([cx, cy], i) => { this.g[cy][cx] = null; this.st.blasted++; this.flash(cx, cy, 'conv'); this.later(2 + i, () => this.fire(q.t, cx, cy, this.r() < .5 ? 'h' : 'v')); }); }
    else if (key === 'bh+bh') { name = 'Quasar'; this.ev('bh', x, y, { r: 3 }); this.dmgSet(this.area(x, y, 3)); }   // 7×7 (decision of 25 November)
    else if (key === 'bh+rocket') { name = 'Cosmic Channels'; for (let d = -1; d <= 1; d++) { this.ev('rocket', x, y + d, { dir: 'h' }); this.ev('rocket', x + d, y, { dir: 'v' }); } let l = []; for (let d = -1; d <= 1; d++) l = l.concat(this.line(x, y + d, 'h'), this.line(x + d, y, 'v')); this.dmgSet(l); }
    else if (key === 'rocket+rocket') { name = 'Star Cross'; this.ev('rocket', x, y, { dir: 'h' }); this.ev('rocket', x, y, { dir: 'v' }); this.dmgSet(this.line(x, y, 'h').concat(this.line(x, y, 'v'))); }
    else if (key === 'bh+ufo') { name = 'Satellite Delivery'; this.dmgSet(this.plus(x, y)); this.fly(x, y, 'ufo', (tx, ty) => { this.ev('bh', tx, ty, { r: 2 }); this.dmgSet(this.area(tx, ty, 2)); }, 'bh'); }
    else if (key === 'rocket+ufo') { name = 'Satellite Delivery'; this.dmgSet(this.plus(x, y)); this.fly(x, y, 'ufo', (tx, ty) => { const d = this.rdir(tx, ty, 'h'); this.ev('rocket', tx, ty, { dir: d }); this.dmgSet(this.line(tx, ty, d)); }, 'rocket'); }
    else { name = 'Fleet'; this.dmgSet(this.plus(x, y)); for (let i = 0; i < 3; i++) this.fly(x, y, 'ufo', (tx, ty) => this.dmg(tx, ty)); }
    this.dirty = true; this.say(`Combo · ${PUN[p.t]} + ${PUN[q.t]} → ${name}`); return name;
  }
  // ---- Boosters cost no move. In-level boosters are used while the board is still.
  booster(kind, x, y) {
    if (this.over || !this.idle()) return false;
    if (kind === 'laser') { if (!this.inb(x, y)) return false; this.dmg(x, y, 'boost'); }
    else if (kind === 'ship') this.dmgSet(this.line(0, y, 'h'), 'boost');
    else if (kind === 'orbit') this.dmgSet(this.line(x, 0, 'v'), 'boost');
    else if (kind === 'zero') this.shuffle(true);
    else return false;
    this.st.boosters++; this.say({ laser: 'Royal Laser Scepter', ship: 'Starship Pass', orbit: 'Orbital Cannon', zero: 'Zero Gravity' }[kind] + ' used'); this.dirty = true; return true;
  }
  // Pre-level booster: puts a power-up in place of a random stone.
  placePU(t) { const it = []; for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) if (this.g[y][x]?.k === 'i') it.push([x, y]); if (!it.length) return false; const [x, y] = this.rnd(it); this.g[y][x] = { k: 'p', t, dir: t === 'rocket' ? (this.r() < .5 ? 'h' : 'v') : null, lt: this.t }; this.flash(x, y, 'conv'); return true; }
}

// ---- Bots. The smart bot removes a cluster, drops the stones on the board and scores the shapes that would form; it cannot see the stones still to come.
function predict(e, cells) {
  const { W, H } = e, g = e.g.map((r, y) => r.map((c, x) => e.v[y][x] ? -9 : !c ? null : c.k === 'i' ? c.c : c.k === 'p' || c.k === 'e' || c.k === 'd' ? -2 : -3));
  for (const [x, y] of cells) g[y][x] = null;
  const mv = [];
  for (let x = 0; x < W; x++) {
    const col = []; for (let y = H - 1; y >= 0; y--) if (g[y][x] !== -9) col.push(y);
    let w = 0; for (let i = 0; i < col.length; i++) { const y = col[i], v = g[y][x]; if (v === -3) { w = i + 1; continue; } if (v === null) continue; const wy = col[w]; if (wy !== y) { g[wy][x] = v; g[y][x] = null; mv.push([x, wy]); } w++; }
  }
  const seen = new Set(); let sc = 0;
  for (const [x, y] of mv) {
    if (seen.has(K(x, y)) || g[y][x] < 0) continue; const col = g[y][x], cl = [[x, y]], st = [[x, y]]; seen.add(K(x, y));
    while (st.length) { const [a, b] = st.pop(); for (const [dx, dy] of N4) { const nx = a + dx, ny = b + dy; if (!e.inb(nx, ny) || seen.has(K(nx, ny)) || g[ny][nx] !== col) continue; seen.add(K(nx, ny)); cl.push([nx, ny]); st.push([nx, ny]); } }
    const sh = e.shapeOf(cl); if (sh) sc += RANK[sh.t] * 100;
  }
  return sc;
}
function botMove(e, kind) {
  if (!e.idle() || e.over) return false;
  const gs = e.clusters(true).filter(c => c.length >= 2 && !e.shapeOf(c) && !c.some(([x]) => e.dark.has(x))), pus = [];
  for (let y = 0; y < e.H; y++) for (let x = 0; x < e.W; x++) if (e.g[y][x]?.k === 'p' && e.canTap(x, y)) pus.push([x, y]);
  if (!gs.length && !pus.length) return false;
  if (kind === 'random') { const i = Math.floor(e.r() * (gs.length + pus.length)); return e.tap(...(i < gs.length ? e.rnd(gs[i]) : pus[i - gs.length])) === 'ok'; }
  if (kind === 'greedy') {
    // Medium player (closest to a human): does not foresee the cascade; picks the big cluster that touches or is near the remaining goals,
    // fires power-ups early where they hit the most goals, and likes combos.
    if (pus.length && (!gs.length || e.r() < .55)) return e.tap(...bestPU(e, pus)) === 'ok';
    const gl = goalCells(e);
    let best = null, bs = -Infinity; for (const c of gs) { let d = 99; if (gl.length) for (const [x, y] of c) for (const [a, b] of gl) { const m = Math.abs(a - x) + Math.abs(b - y); if (m < d) d = m; } const s = e.goalHits(c) * 5 + c.length - (gl.length ? d : 0) + e.r() * 2; if (s > bs) { bs = s; best = c; } }
    return e.tap(...e.rnd(best)) === 'ok';
  }
  let best = null, bs = -1;
  for (const c of gs) { const s = predict(e, c) + e.goalHits(c) * (e.goalW ?? 5) + c.length * .5 + e.r(); if (s > bs) { bs = s; best = c; } }
  if (pus.length && (!best || bs < 100 || pus.length >= 4)) return e.tap(...bestPU(e, pus)) === 'ok';
  return e.tap(...e.rnd(best)) === 'ok';
}
// Remaining goal cells: soil, (unshielded) obstacles, the cell under each dog.
function goalCells(e) { const o = []; for (let y = 0; y < e.H; y++) for (let x = 0; x < e.W; x++) { const c = e.g[y][x]; if (e.s[y][x] || (c && OBS.has(c.k) && !c.ast && !e.shielded(x, y, c))) o.push([x, y]); else if (c?.k === 'd' && e.dn[y][x] >= 0) o.push([x, e.dn[y][x]]); } return o; }
// Power-up to fire: a combo if there is one, otherwise the one with the most goals in reach.
function bestPU(e, pus) {
  const pair = pus.find(([x, y]) => N4.some(([a, b]) => e.g[y + b]?.[x + a]?.k === 'p' && e.canTap(x + a, y + b))); if (pair) return pair;
  const G = new Set(goalCells(e).map(([x, y]) => K(x, y))), cnt = l => l.filter(([x, y]) => G.has(K(x, y))).length;
  let best = pus[0], bv = -1;
  for (const [x, y] of pus) { const p = e.g[y][x]; const v = p.t === 'rocket' ? cnt(e.line(x, y, p.dir || 'h')) : p.t === 'bh' ? cnt(e.area(x, y, 2)) : p.t === 'ufo' ? 1.5 + cnt(e.plus(x, y)) : 3; if (v + e.r() * .1 > bv) { bv = v; best = [x, y]; } }
  return best;
}
function settle(e) { let n = 0; while (!e.idle() && n++ < 20000) e.tick(); if (e.idle() && !e.over) e.tick(); }
// Play a level start to finish; result: win, moves left, moves used, power-ups.
function playLevel(cfg, L, bot = 'smart', opts = {}) {
  const e = new Engine(cfg, L, true); if (opts.unlimited) { e.movesLeft = Infinity; }
  let g = 0; const cap = opts.cap || 150;
  while (!e.over && g++ < 3000) { settle(e); if (e.over) break; if (opts.unlimited && (e.goals().all === 0 || e.st.moves >= cap)) break; if (!botMove(e, bot)) e.tick(); }
  settle(e);
  const puSum = Object.values(e.st.pu).reduce((a, b) => a + b, 0);
  return { win: opts.unlimited ? e.goals().all === 0 : e.over === 'win', left: e.movesLeft, used: e.st.moves, pu: puSum, combos: e.st.combos, shuffles: e.st.shuffles, e };
}

const RG = { Engine, botMove, predict, goalCells, bestPU, settle, playLevel, mulberry32, TEST_LEVELS, OBS_TESTS, SIZES, SZN, CNAME, PUN, RANK, OBS, STATIC, SHIP, OBN, GOALS, K, N4, FLY, FLASH, CHARGE, movesFor };
if (typeof module !== 'undefined' && module.exports) module.exports = RG; else root.RG = RG;
})(typeof window !== 'undefined' ? window : globalThis);
