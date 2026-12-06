/* Royal Galactic — move calibration (Node)
 * Usage: node tools/calibrate.js [first-id] [last-id] [runs]      e.g. node tools/calibrate.js 1 56 200
 *        node tools/calibrate.js 3,17,C20 - [runs]                   a comma list of ids
 *        node tools/calibrate.js 1 C40 200 verify                    keep each level's current moves, only report win rates
 *        ids can also be C20 / C40 for the celebration rounds.
 *
 * 1. Each level is played with unlimited moves by the smart bot (plans the cascade) and the medium bot
 *    (closest to a human: aims at goals, does not foresee the cascade); the moves each run needed to finish are recorded.
 * 2. The suggested budget is the larger of two percentiles: the medium bot's pass-rate target and the smart bot's safety margin,
 *    both set by the level's role (TARGETS below).
 * 3. The level is then replayed with that budget by all three bots (smart, medium, random) to report real win rates,
 *    power-ups per move (smart bot) and shuffles.
 * Output: one JSON line per level on stdout.
 */
const RG = require('../js/engine.js'), LV = require('../js/levels.js');

// [medium-bot win target, smart-bot win target, random-bot win target] by role.
// Early Normal levels are gentler (no labels before L30); tutorials must also be passable by the random bot most of the time.
function targets(L) {
  const n = typeof L.id === 'number' ? L.id : 0;
  switch (L.role) {
    case 'intro': return [.97, .99, .85];
    case 'reward': return [.95, .99, .80];
    case 'breather': return [.90, .97];
    case 'hard': return [.40, .75];
    case 'vhard': return [.30, .65];
    case 'battle': return n <= 20 ? [.75, .92] : [.45, .75];
    default: return n <= 20 ? [.80, .95] : n <= 29 ? [.72, .92] : [.65, .90];
  }
}
const quant = (a, q) => { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.ceil(q * s.length) - 1)]; };

function calibrate(L, N, verify) {
  const cfg = { refill: 100, refillWhen: L.refill || 'always' }, need = {};
  if (verify) return measure(L, L.moves, N, cfg, { id: L.id, name: L.name, role: L.role, diff: L.diff, colors: L.colors, moves: L.moves });
  const [tg, ts, tr] = targets(L);
  for (const bot of tr ? ['smart', 'greedy', 'random'] : ['smart', 'greedy']) {
    need[bot] = [];
    for (let i = 0; i < N; i++) { const r = RG.playLevel(cfg, L, bot, { unlimited: true, cap: 150 }); need[bot].push(r.win ? r.used : Infinity); }
  }
  const moves = Math.max(quant(need.greedy, tg), quant(need.smart, ts), tr ? quant(need.random, tr) : 0);
  const out = { id: L.id, name: L.name, role: L.role, diff: L.diff, colors: L.colors, moves: Number.isFinite(moves) ? moves : 150, old: L.moves };
  out.median = { smart: quant(need.smart, .5), greedy: quant(need.greedy, .5) };
  return measure(L, out.moves, N, cfg, out);
}
function measure(L, moves, N, cfg, out) {
  const T = { ...L, moves };
  let ppm = 0, shf = 0;
  for (const bot of ['smart', 'greedy', 'random']) {
    let w = 0;
    for (let i = 0; i < N; i++) { const r = RG.playLevel(cfg, T, bot); if (r.win) w++; if (bot === 'smart') { ppm += r.pu / Math.max(1, r.used); shf += r.shuffles; } }
    out[bot] = Math.round(w * 100 / N);
  }
  out.ppm = +(ppm / N).toFixed(2); out.shuffles = +(shf / N).toFixed(2);
  return out;
}

const all = [...LV, ...LV.celebrations], a = process.argv[2] || '1', b = process.argv[3] || a, N = +process.argv[4] || 200, verify = process.argv[5] === 'verify';
const pick = a.includes(',') ? all.filter(L => a.split(',').includes(String(L.id)))
  : all.slice(all.findIndex(L => String(L.id) === a), all.findIndex(L => String(L.id) === b) + 1);
for (const L of pick) console.log(JSON.stringify(calibrate(L, N, verify)));
