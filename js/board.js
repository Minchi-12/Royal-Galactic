/* Royal Galactic — board renderer (shared by the game and the test bench)
 * Cells are drawn every tick; flights (UFO, asteroid) and effect particles are drawn smoothly with requestAnimationFrame.
 */
(function (root) {
'use strict';
const CC = ['#f7c531', '#3d8bff', '#a25bff', '#2fc46a', '#ff4d5e'];
function symbols() { if (!document.getElementById('gl')) document.body.insertAdjacentHTML('afterbegin', root.RG_SPRITES); }

// Chip colours, by obstacle kind
const CHIP = { b: ['#c88a4c', '#8c5426', '#e9c46a'], u: ['#5aa2ff', '#cfe4ff', '#e9c46a'], m: ['#fff', '#e2344c', '#9fe7ff'], e: ['#dcc6ff', '#9a6fd0', '#fff'], t: ['#9fe7ff', '#e9c46a', '#fff'],
  x: ['#ff4d5e', '#3d8bff', '#e9c46a'], f: ['#9fe7ff', '#e9f8ff', '#bff0ff'], v: ['#56d276', '#1f7a3a', '#b8f5a2'], a: ['#a25bff', '#ff4d5e', '#c9a2ff'], h: ['#a25bff', '#c9a2ff', '#9fe7ff'], y: ['#a25bff', '#ff9d2e', '#c9a2ff'], B: ['#a25bff', '#e9c46a', '#ff4d5e'], soil: ['#7ee2a0', '#b8f5a2', '#ffe680'] };

function satSVG(o) { // body + 4 panels on each wing; remaining panels are lit
  const P = [[2, 20], [2, 62], [2, 104], [2, 146], [158, 20], [158, 62], [158, 104], [158, 146]];
  return `<svg viewBox="0 0 200 200"><rect x="38" y="86" width="124" height="10" fill="url(#gSteel)"/><rect x="38" y="104" width="124" height="10" fill="url(#gSteel)"/>
  ${P.map(([x, y], i) => `<rect x="${x}" y="${y}" width="40" height="36" rx="5" fill="${i < o.hp ? '#2a5fd6' : '#ffffff10'}" stroke="${i < o.hp ? '#9fc8ff' : '#ffffff22'}" stroke-width="3"/>${i < o.hp ? `<path d="M${x + 4} ${y + 18}h32M${x + 20} ${y + 4}v28" stroke="#9fc8ff" stroke-width="1.5" opacity=".6"/><rect x="${x + 4}" y="${y + 4}" width="14" height="6" rx="3" fill="#fff" opacity=".35"/>` : ''}`).join('')}
  <rect x="48" y="38" width="104" height="128" rx="20" fill="#7a5512"/><rect x="48" y="34" width="104" height="128" rx="20" fill="url(#gGold)"/><rect x="60" y="46" width="80" height="104" rx="12" fill="#1d3f9a"/>
  <polygon points="78,92 86,66 100,84 114,66 122,92" fill="url(#gGold)"/><rect x="72" y="100" width="56" height="34" rx="10" fill="#0b1846"/><text x="100" y="126" text-anchor="middle" font-size="28" font-weight="800" fill="#fff" font-family="Nunito,sans-serif">${o.hp}</text>
  <rect x="58" y="40" width="40" height="8" rx="4" fill="#fff" opacity=".45"/><circle cx="100" cy="20" r="7" fill="#ff4d5e"/><rect x="98" y="20" width="4" height="16" fill="url(#gSteel)"/></svg>`;
}
function mixSVG(o, horiz) {
  const w = horiz ? 200 : 100, h = horiz ? 100 : 200, id = `gneb${o.from}${o.to}`;
  return `<svg viewBox="0 0 ${w} ${h}"><defs><linearGradient id="${id}"><stop offset="0" stop-color="${CC[o.from]}"/><stop offset="1" stop-color="${CC[o.to]}"/></linearGradient></defs>
  <rect x="5" y="9" width="${w - 10}" height="${h - 12}" rx="42" fill="#0a0820"/><rect x="5" y="5" width="${w - 10}" height="${h - 12}" rx="42" fill="url(#gGold)"/><rect x="13" y="13" width="${w - 26}" height="${h - 28}" rx="34" fill="#160f3a"/>
  <rect x="17" y="17" width="${w - 34}" height="${h - 36}" rx="30" fill="url(#${id})" opacity=".55"/><circle cx="${w * .3}" cy="${h * .42}" r="12" fill="#fff" opacity=".25"/><circle cx="${w * .62}" cy="${h * .56}" r="16" fill="#fff" opacity=".15"/>
  <circle cx="${w / 2 - 28}" cy="${h / 2 - 6}" r="15" fill="${CC[o.from]}" stroke="#fff" stroke-width="3"/><path d="M${w / 2 - 8} ${h / 2 - 6}h14m-6 -7 7 7-7 7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${w / 2 + 28}" cy="${h / 2 - 6}" r="15" fill="${CC[o.to]}" stroke="#fff" stroke-width="3"/>
  ${[...Array(o.max)].map((_, i) => `<circle cx="${w / 2 - 32 + i * 16}" cy="${h - 26}" r="5.5" fill="${i < o.max - o.hp ? '#ffe680' : '#ffffff26'}" stroke="#0008"/>`).join('')}<rect x="30" y="14" width="${w * .35}" height="7" rx="3.5" fill="#fff" opacity=".4"/></svg>`;
}
function bossSVG(o) { const p = Math.max(0, o.hp / o.max); return `<svg viewBox="0 0 300 200" preserveAspectRatio="none"><use href="#sboss"/><rect x="70" y="150" width="160" height="16" rx="8" fill="#0009"/><rect x="72" y="152" width="${156 * p}" height="12" rx="6" fill="${p > .5 ? '#ff4d5e' : '#ffb03a'}"/><text x="150" y="140" text-anchor="middle" font-size="30" font-weight="800" fill="#fff" font-family="Nunito,sans-serif" stroke="#000" stroke-width="1">${o.hp}</text></svg>`; }
function tankSVG(c) {
  const n = c.slots.length, w = 56 / n;
  return `<svg class="g" viewBox="0 0 100 100"><use href="#otank"/>${c.slots.map((f, i) => { const x = 22 + i * w + 1.5; return `<rect x="${x}" y="24" width="${w - 3}" height="56" rx="${(w - 3) / 2}" fill="${f ? CC[i] : '#0b1030'}" stroke="${CC[i]}" stroke-width="2.5"/>${f ? `<rect x="${x + 2}" y="28" width="3" height="44" rx="1.5" fill="#fff" opacity=".5"/>` : `<rect x="${x + 2}" y="70" width="${w - 7}" height="6" rx="3" fill="${CC[i]}" opacity=".5"/>`}`; }).join('')}</svg>`;
}

function cellHTML(c) {
  if (!c) return '';
  switch (c.k) {
    case 'i': return `<svg class="g it"><use href="#i${c.c}"/></svg>`;
    case 'p': return `<svg class="g pu${c.dir === 'v' ? ' v' : ''}"><use href="#p${c.t}"/></svg>`;
    case 'b': return c.ast ? '<svg class="g"><use href="#oast"/></svg>' : `<svg class="g fill"><use href="#obox"/>${c.hp >= 2 ? '<use href="#obox2s"/>' : ''}${c.hp >= 3 ? '<use href="#obox3s"/>' : ''}</svg>`;
    case 'm': return `<svg class="g fill"><use href="#omail"/></svg><b class="badge">${c.need - c.got}</b>`;
    case 'e': return '<svg class="g"><use href="#oegg"/></svg>';
    case 't': return tankSVG(c);
    case 'f': return '<svg class="g fill"><use href="#ofield"/></svg>';
    case 'v': return '<svg class="g fill"><use href="#ovine"/></svg>';
    case 'd': return '<svg class="g"><use href="#odog"/></svg>';
    case 'w': return '<svg class="g fill"><use href="#owall"/></svg>';
    case 'a': return `<svg class="g${c.dir < 0 ? ' flip' : ''}"><use href="#sfight"/></svg><b class="hp">${c.hp}</b>`;
    case 'h': return `<svg class="g"><use href="#sshield"/></svg><b class="hp">${c.hp}</b>`;
    case 'y': return `<svg class="g"><use href="#smine"/></svg><b class="hp">${c.hp}</b><b class="cd">${c.cd}</b>`;
    default: return ''; // u, x, B are drawn as one piece on the overlay layer
  }
}

function create(wrap, opt = {}) {
  wrap.innerHTML = '<div class="board"></div><div class="ovl"></div><div class="beams"></div><div class="fl"></div><div class="px"></div>';
  const board = wrap.querySelector('.board'), ovl = wrap.querySelector('.ovl'), fl = wrap.querySelector('.fl'), px = wrap.querySelector('.px'), beams = wrap.querySelector('.beams');
  let cells = [], built = '', E = null, down = null, ovSig = '', lastSeq = 0, raf = 0;
  const view = { hover: null, mark: null, hint: null, tickMs: 90, tickAt: performance.now() };
  function build(e) {
    const { W, H } = e, key = W + 'x' + H + ':' + e.v.map(r => r.map(b => b ? 1 : 0).join('')).join('');
    if (E !== e) { lastSeq = e.evSeq; } E = e;
    if (built === key) return; built = key;
    board.style.gridTemplateColumns = `repeat(${W},minmax(0,1fr))`; board.style.gridTemplateRows = `repeat(${H},minmax(0,1fr))`;
    wrap.style.aspectRatio = W + '/' + H; wrap.style.width = `min(100%, calc(var(--bh, 70vh) * ${W / H}))`;
    board.innerHTML = [...Array(W * H)].map((_, i) => `<div class="cell${e.v[Math.floor(i / W)][i % W] ? ' void' : ''}" data-i="${i}"></div>`).join(''); cells = [...board.children];
  }
  const pos = (x, y, w = 1, h = 1) => `left:${x / E.W * 100}%;top:${y / E.H * 100}%;width:${w / E.W * 100}%;height:${h / E.H * 100}%`;
  const ctr = (x, y) => `left:${(x + .5) / E.W * 100}%;top:${(y + .5) / E.H * 100}%`;
  // ---- effect particles
  function burst(e) {
    const s = E.W >= E.H ? 100 / E.W : 100 / E.H; let h = '';
    const add = (cls, style, life = 900) => { const d = document.createElement('div'); d.className = cls; d.setAttribute('style', style); px.appendChild(d); setTimeout(() => d.remove(), life); };
    if (e.type === 'dmg' || e.type === 'brk' || e.type === 'soil' || e.type === 'dog' || e.type === 'impact') {
      const cols = e.type === 'soil' ? CHIP.soil : e.ob === 't' && e.col != null ? [CC[e.col], '#fff', CC[e.col]] : CHIP[e.ob] || ['#fff', '#ffe680', '#9fe7ff'];
      const n = e.type === 'brk' ? (e.big ? 18 : 12) : e.type === 'impact' ? 10 : e.type === 'soil' ? 6 : 7, spread = (e.type === 'brk' ? 1.6 : 1.15) * (e.big ? 1.5 : 1);
      for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n + Math.random() * .6, d = (.45 + Math.random() * .55) * spread;
        h += `<i style="--dx:${(Math.cos(a) * d * 100).toFixed(0)}%;--dy:${(Math.sin(a) * d * 100 - 30).toFixed(0)}%;--r:${(Math.random() * 360) | 0}deg;background:${cols[i % cols.length]};${e.type === 'soil' ? 'border-radius:50% 0' : ''}"></i>`; }
      add(`burst ${e.type}${e.big ? ' big' : ''}`, `${ctr(e.x, e.y)};width:${s}%;--cs:${s}`, 1000);
      px.lastChild.innerHTML = h + '<b class="ring"></b>';
      if (e.type === 'dmg' || (e.type === 'brk' && e.ob !== 'v')) add('minus', `${ctr(e.x, e.y)}`, 1100), px.lastChild.textContent = '−1';
      if (e.type === 'soil') add('sprout', `${ctr(e.x, e.y)};width:${s * .6}%`, 1300);
    } else if (e.type === 'rocket') {
      const hz = e.dir === 'h', st = hz ? `left:0;right:0;top:${(e.y + .5) / E.H * 100}%;height:${100 / E.H * .55}%` : `top:0;bottom:0;left:${(e.x + .5) / E.W * 100}%;width:${100 / E.W * .55}%`;
      const d = document.createElement('div'); d.className = `beam ${hz ? 'h' : 'v'}`; d.setAttribute('style', st);
      d.innerHTML = `<i style="--o:${hz ? (e.x + .5) / E.W * 100 : (e.y + .5) / E.H * 100}%"></i>`; beams.appendChild(d); setTimeout(() => d.remove(), 800);
    } else if (e.type === 'bh' || e.type === 'bigbang') {
      const r = e.type === 'bigbang' ? Math.max(E.W, E.H) : e.r * 2 + 1; add(`wave${e.type === 'bigbang' ? ' bb' : ''}`, `${ctr(e.x, e.y)};width:${r * 100 / E.W}%;height:${r * 100 / E.H}%`, 900);
    } else if (e.type === 'nova') { for (const [cx, cy] of e.cells.slice(0, 40)) add('ray', `${ctr(cx, cy)};width:${s * .9}%`, 700); }
    else if (e.type === 'shield') add('shieldfx', `${ctr(e.x, e.y)};width:${s * 1.2}%`, 700);
    else if (e.type === 'grow') add('growfx', `${ctr(e.x, e.y)};width:${s}%`, 800);
    else if (e.type === 'mix') { const d = document.createElement('div'); d.className = 'mixwave'; d.style.background = `radial-gradient(circle,${CC[e.to]}55,transparent 70%)`; px.appendChild(d); setTimeout(() => d.remove(), 1000); }
  }
  function render(e) {
    build(e); const { W, H } = e, R = root.RG; let hv = [], hvSh = null;
    if (E.evSeq > lastSeq) { for (const ev of E.events) if (ev.seq > lastSeq) burst(ev); lastSeq = E.evSeq; }
    const hov = view.hover;
    if (hov && e.tappable(...hov) && e.g[hov[1]][hov[0]].k === 'i' && !view.mark) { hv = e.groupAt(hov[0], hov[1], true); if (hv.length >= 2) hvSh = e.shapeOf(hv); else hv = []; }
    const hs = new Set(hv.map(([x, y]) => x + ',' + y)), mk = view.mark && hov ? view.mark(hov) : null, ms = new Set((mk || []).map(([x, y]) => x + ',' + y)), hn = new Set((view.hint || []).map(([x, y]) => x + ',' + y));
    let charging = false; const objs = new Map();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const el = cells[y * W + x]; if (e.v[y][x]) continue; const c = e.g[y][x], k = x + ',' + y; let cls = 'cell', h = '';
      if (e.s[y][x]) cls += ' soil'; else if (e.s0?.[y][x]) cls += ' grass';
      const f = e.fx.get(k); if (f && e.t - f.t < R.FLASH) cls += ' fx-' + f.kind;
      if (c?.charge) { cls += ' charge'; charging = true; }
      if (hs.has(k)) cls += ' hl'; if (ms.has(k)) cls += ' tg'; if (hn.has(k)) cls += ' hint';
      if (e.dark.has(x)) cls += ' dark';
      if (c && (c.k === 'u' || c.k === 'x' || c.k === 'B')) { cls += ' under'; if (!objs.has(c.o)) objs.set(c.o, c.k); }
      h = cellHTML(c);
      if (c?.charge && c.icon) h += `<svg class="pv${c.iv ? ' v' : ''}"><use href="#${c.icon}"/></svg>`;
      const fell = e.moved.has(k) && c;
      if (fell) { h = `<div class="dc" style="--fx:${c._fx || 0};--fy:${c._fy ?? -1}">${h}</div><!--${e.t}-->`; }
      if (el._h !== h) { el.innerHTML = h; el._h = h; } if (el.className !== cls) el.className = cls;
    }
    let ov = '';
    objs.forEach((k, o) => { const xs = o.cells.map(c => c[0]), ys = o.cells.map(c => c[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0 + 1, h = Math.max(...ys) - y0 + 1, hit = o.hitT != null && e.t - o.hitT < R.FLASH;
      ov += `<div class="obj obj-${k}${hit ? ' hit' : ''}" style="${pos(x0, y0, w, h)}">${k === 'u' ? satSVG(o) : k === 'x' ? mixSVG(o, w >= h) : bossSVG(o)}</div>`; });
    if (ov !== ovSig) { ovl.innerHTML = ov; ovSig = ov; }
    if (!raf) raf = requestAnimationFrame(anim);
    return { hv, hvSh, charging };
  }
  // ---- smooth flights: the UFO flies to its target, the asteroid falls in flames
  const ease = p => p < .5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
  function anim() {
    raf = 0; if (!E) return;
    const frac = Math.min(1, (performance.now() - view.tickAt) / view.tickMs), now = E.t + frac;
    const live = E.flights.filter(f => now <= f.end + .5);
    fl.innerHTML = live.map(f => {
      const p = Math.max(0, Math.min(1, (now - f.start) / (f.end - f.start))), q = ease(p), dist = Math.hypot(f.tx - f.fx, f.ty - f.fy);
      if (f.kind === 'ast') { const x = f.fx + (f.tx - f.fx) * q, y = f.fy + (f.ty - f.fy) * q; return `<span class="fly ast" style="${ctr(x, y)};width:${70 / E.W}%"><svg viewBox="0 0 100 100"><use href="#oast"/></svg></span>`; }
      const lift = p < .2 ? p / .2 : p > .8 ? (1 - p) / .2 : 1, arc = (.5 + dist * .12) * Math.sin(Math.PI * q);
      const x = f.fx + (f.tx - f.fx) * q, y = f.fy + (f.ty - f.fy) * q - arc, sc = .95 + .3 * lift, tilt = Math.sign(f.tx - f.fx) * 14 * Math.sin(Math.PI * q) + Math.sin(now * 2.2 + f.id) * 4;
      return `<span class="fly ufo" style="${ctr(x, y)};width:${100 / E.W * .95}%;transform:translate(-50%,-50%) scale(${sc.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)"><svg viewBox="0 0 100 100"><use href="#pufo"/></svg>${f.carry ? `<svg class="carry${f.carry === 'rocket' ? ' r' : ''}" viewBox="0 0 100 100"><use href="#p${f.carry}"/></svg>` : ''}</span>`
        + (p > .05 ? `<span class="trail" style="${ctr(f.fx + (f.tx - f.fx) * ease(Math.max(0, p - .08)), f.fy + (f.ty - f.fy) * ease(Math.max(0, p - .08)) - (.5 + dist * .12) * Math.sin(Math.PI * ease(Math.max(0, p - .08))))};width:${100 / E.W * .5}%"></span>` : '');
    }).join('');
    if (live.length) raf = requestAnimationFrame(anim);
  }
  const cellAt = ev => { const el = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.cell'); if (!el || !board.contains(el) || el.classList.contains('void')) return null; const i = +el.dataset.i; return [i % E.W, Math.floor(i / E.W)]; };
  board.addEventListener('pointerdown', ev => { down = cellAt(ev); view.hover = down; ev.preventDefault(); });
  board.addEventListener('pointerup', ev => { const up = cellAt(ev);
    if (down && up) { if (up[0] === down[0] && up[1] === down[1]) opt.onTap?.(...up); else opt.onSwipe?.(down[0], down[1], up[0], up[1]); }
    down = null; view.hover = ev.pointerType === 'mouse' ? up : null; opt.onChange?.(); });
  board.addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse' || down) view.hover = cellAt(ev); });
  board.addEventListener('pointerleave', () => { view.hover = null; });
  board.addEventListener('pointercancel', () => { down = null; view.hover = null; });
  view.render = render; view.board = board;
  view.setTick = ms => { view.tickMs = ms; wrap.style.setProperty('--tick', ms + 'ms'); };
  view.setTick(view.tickMs);
  return view;
}

// Map preview (level card and modal); an optional soil overlay shows as a soil rim under crates
const TH = { '#': 'e', '.': '', s: 'so', '1': 'bx', '2': 'bx b2', '3': 'bx b3', U: 'sat', T: 'tel', e: 'egg', F: 'tnk', M: 'mix', k: 'fld', v: 'vin', d: 'dog', a: 'shp', h: 'shp', y: 'shp', B: 'bos', W: 'wal', R: 'pu', I: 'pu', O: 'pu', H: 'pu', N: 'pu' };
function thumb(map, cls = '', soil) { const W = map[0].length; return `<div class="th ${cls}" style="grid-template-columns:repeat(${W},1fr);aspect-ratio:${W}/${map.length}">${map.join('').split('').map((ch, i) => `<i class="${TH[ch] ?? ''}${soil && soil[Math.floor(i / W)][i % W] === 's' && ch !== 's' ? ' us' : ''}"></i>`).join('')}</div>`; }

root.RGBoard = { symbols, create, thumb, CC, cellHTML };
})(window);
