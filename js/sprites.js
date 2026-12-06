/* Royal Galactic — SVG sprites
 * Match items follow the item designs in the Game Concept document (3D-looking 2D, no outline, facets + highlight).
 * Obstacles use the same language: body colour, bottom thickness, top light, one bright highlight.
 */
(function (root) {
const STAR = '50,11 62.3,38 91.8,41.4 70,61.5 75.9,90.6 50,76 24.1,90.6 30,61.5 8.2,41.4 37.7,38';
const HEX = '50,7 87,28.5 87,71.5 50,93 13,71.5 13,28.5';
root.RG_SPRITES = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>
<radialGradient id="gl" cx="32%" cy="28%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>
<radialGradient id="gbh"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#16002e"/><stop offset=".72" stop-color="#8a3dff"/><stop offset=".88" stop-color="#ffcf5a"/><stop offset="1" stop-color="#ffcf5a" stop-opacity="0"/></radialGradient>
<radialGradient id="gsun"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffe680"/><stop offset=".78" stop-color="#ff9d2e"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
<!-- item colours -->
<radialGradient id="gMoon" cx="34%" cy="30%" r="80%"><stop offset="0" stop-color="#9fd0ff"/><stop offset=".45" stop-color="#4a9bff"/><stop offset="1" stop-color="#1257e6"/></radialGradient>
<radialGradient id="gPlan" cx="34%" cy="26%" r="78%"><stop offset="0" stop-color="#f0dcff"/><stop offset=".3" stop-color="#b47bff"/><stop offset=".75" stop-color="#7f3df0"/><stop offset="1" stop-color="#5a22c4"/></radialGradient>
<linearGradient id="gRing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d2ff"/><stop offset="1" stop-color="#d690ec"/></linearGradient>
<linearGradient id="gGemC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6f7b2"/><stop offset=".5" stop-color="#7ee87a"/><stop offset="1" stop-color="#55d655"/></linearGradient>
<linearGradient id="gCrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a7c"/><stop offset=".55" stop-color="#f4392b"/><stop offset="1" stop-color="#d4231a"/></linearGradient>
<linearGradient id="gBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7466"/><stop offset=".6" stop-color="#e5281c"/><stop offset="1" stop-color="#b3150c"/></linearGradient>
<clipPath id="cRingFront"><rect x="-10" y="54" width="120" height="60"/></clipPath>
<mask id="mmoon"><rect width="100" height="100" fill="#fff"/><circle cx="69" cy="35" r="31" fill="#000"/></mask>


<symbol id="i0" viewBox="0 0 100 100"><g stroke-linejoin="round">
 <polygon points="${STAR}" transform="translate(0 4)" fill="#d98000" stroke="#d98000" stroke-width="9"/>
 <polygon points="${STAR}" fill="#f8b417" stroke="#f8b417" stroke-width="9"/>
 <polygon points="50,55 50,11 37.7,38" fill="#ffe462"/><polygon points="50,55 50,11 62.3,38" fill="#ffd94f"/><polygon points="50,55 91.8,41.4 62.3,38" fill="#ffbf1f"/><polygon points="50,55 91.8,41.4 70,61.5" fill="#f5a300"/><polygon points="50,55 75.9,90.6 70,61.5" fill="#ef9500"/><polygon points="50,55 75.9,90.6 50,76" fill="#f29c00"/><polygon points="50,55 24.1,90.6 50,76" fill="#ffc21a"/><polygon points="50,55 24.1,90.6 30,61.5" fill="#ffcc2a"/><polygon points="50,55 8.2,41.4 30,61.5" fill="#ffd843"/><polygon points="50,55 8.2,41.4 37.7,38" fill="#ffe462"/></g>
 <ellipse cx="33" cy="39" rx="9" ry="4.5" transform="rotate(-28 33 39)" fill="#fff" opacity=".75" filter="url(#soft)"/><circle cx="26" cy="43" r="1.8" fill="#fff"/></symbol>

<symbol id="i1" viewBox="0 0 100 100">
 <g transform="translate(0 3)"><g mask="url(#mmoon)"><circle cx="45" cy="53" r="40" fill="#0d47c8"/></g></g>
 <g mask="url(#mmoon)"><circle cx="45" cy="53" r="40" fill="url(#gMoon)"/><circle cx="45" cy="53" r="40" fill="none" stroke="#7fbcff" stroke-width="5" opacity=".5"/></g>
 <ellipse cx="22" cy="44" rx="4.5" ry="11" transform="rotate(18 22 44)" fill="#fff" opacity=".7" filter="url(#soft)"/><circle cx="27" cy="29" r="2" fill="#fff"/></symbol>

<symbol id="i2" viewBox="0 0 100 100">
 <g transform="rotate(-16 50 54)"><ellipse cx="50" cy="54" rx="46" ry="12.5" fill="none" stroke="#9230b8" stroke-width="9"/><ellipse cx="50" cy="54" rx="46" ry="12.5" fill="none" stroke="url(#gRing)" stroke-width="5"/></g>
 <circle cx="50" cy="55" r="30" fill="#4b18a8"/><circle cx="50" cy="53" r="30" fill="url(#gPlan)"/>
 <g transform="rotate(-16 50 54)" clip-path="url(#cRingFront)"><ellipse cx="50" cy="54" rx="46" ry="12.5" fill="none" stroke="#9230b8" stroke-width="9"/><ellipse cx="50" cy="54" rx="46" ry="12.5" fill="none" stroke="url(#gRing)" stroke-width="5"/><ellipse cx="50" cy="53" rx="44" ry="11" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/></g>
 <ellipse cx="40" cy="35" rx="9" ry="5" transform="rotate(-20 40 35)" fill="#fff" opacity=".75" filter="url(#soft)"/><circle cx="33" cy="40" r="1.8" fill="#fff"/></symbol>

<symbol id="i3" viewBox="0 0 100 100"><g stroke-linejoin="round">
 <polygon points="${HEX}" transform="translate(0 3)" fill="#126a1c" stroke="#126a1c" stroke-width="7"/>
 <polygon points="${HEX}" fill="#2fbf3c" stroke="#2fbf3c" stroke-width="7"/>
 <polygon points="50,7 87,28.5 69,39 50,28" fill="#7aee78"/><polygon points="50,7 13,28.5 31,39 50,28" fill="#5fe35d"/>
 <polygon points="87,28.5 87,71.5 69,61 69,39" fill="#3ed248"/><polygon points="13,28.5 13,71.5 31,61 31,39" fill="#2bb236"/>
 <polygon points="87,71.5 50,93 50,72 69,61" fill="#1f9a2a"/><polygon points="13,71.5 50,93 50,72 31,61" fill="#187d22"/>
 <polygon points="50,28 69,39 69,61 50,72 31,61 31,39" fill="url(#gGemC)"/></g>
 <polygon points="50,28 69,39 50,50 31,39" fill="#fff" opacity=".18"/>
 <ellipse cx="40" cy="35" rx="8" ry="3.5" transform="rotate(-24 40 35)" fill="#fff" opacity=".8" filter="url(#soft)"/><circle cx="21" cy="34" r="1.8" fill="#fff"/></symbol>

<symbol id="i4" viewBox="0 0 100 100"><g stroke-linejoin="round">
 <path d="M13 29 Q20 36 27 44 Q30 47 32 43 L46 15 Q50 8 54 15 L68 43 Q70 47 73 44 Q80 36 87 29 Q89 28 88 32 L80 72 H20 L12 32 Q11 28 13 29 Z" fill="#a8140c" stroke="#a8140c" stroke-width="6" transform="translate(0 3)"/>
 <path d="M13 29 Q20 36 27 44 Q30 47 32 43 L46 15 Q50 8 54 15 L68 43 Q70 47 73 44 Q80 36 87 29 Q89 28 88 32 L80 72 H20 L12 32 Q11 28 13 29 Z" fill="url(#gCrown)" stroke="#e23324" stroke-width="6"/>
 <path d="M46 18 L36 56 H64 L54 18 Q50 12 46 18Z" fill="#ff9a8c" opacity=".45"/>
 <rect x="11" y="66" width="78" height="21" rx="10.5" fill="#94100a" transform="translate(0 3)"/>
 <rect x="11" y="66" width="78" height="21" rx="10.5" fill="url(#gBand)"/>
 <rect x="20" y="70" width="60" height="5" rx="2.5" fill="#fff" opacity=".45"/></g>
 <ellipse cx="46" cy="26" rx="3" ry="9" transform="rotate(18 46 26)" fill="#fff" opacity=".7" filter="url(#soft)"/><circle cx="19" cy="38" r="1.6" fill="#fff" opacity=".9"/></symbol>

<!-- power-ups -->
<symbol id="procket" viewBox="0 0 100 100"><polygon points="20,43 3,50 20,57" fill="#ff9d2e"/><polygon points="26,38 12,24 34,38" fill="#e0334a"/><polygon points="26,62 12,76 34,62" fill="#e0334a"/><rect x="18" y="37" width="58" height="26" rx="13" fill="#f2efff"/><rect x="18" y="37" width="58" height="26" rx="13" fill="url(#gl)"/><polygon points="74,36 95,50 74,64 80,50" fill="#e9c46a"/><circle cx="58" cy="50" r="6.5" fill="#3d8bff"/><rect x="34" y="37" width="5" height="26" fill="#e9c46a"/></symbol>
<symbol id="pufo" viewBox="0 0 100 100"><ellipse cx="50" cy="44" rx="19" ry="17" fill="#9fe7ff" opacity=".9"/><ellipse cx="44" cy="38" rx="6" ry="4" fill="#fff" opacity=".8"/><polygon points="44,27 47,20 50,25 53,20 56,27" fill="#e9c46a"/><ellipse cx="50" cy="59" rx="42" ry="14" fill="#8e88bb"/><ellipse cx="50" cy="56" rx="42" ry="14" fill="#dcd8f2"/><ellipse cx="50" cy="56" rx="42" ry="14" fill="url(#gl)"/><ellipse cx="50" cy="60" rx="38" ry="6" fill="#c3243a"/><circle cx="30" cy="57" r="3" fill="#ffe680"/><circle cx="50" cy="61" r="3" fill="#ffe680"/><circle cx="70" cy="57" r="3" fill="#ffe680"/></symbol>
<symbol id="pbh" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="url(#gbh)"/><ellipse cx="50" cy="50" rx="44" ry="14" transform="rotate(25 50 50)" fill="none" stroke="#e9c46a" stroke-width="2.5" opacity=".7"/></symbol>
<symbol id="pnova" viewBox="0 0 100 100"><g stroke="#ffd25a" stroke-width="5" stroke-linecap="round"><path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M83 17 73 27M27 73 17 83"/></g><circle cx="50" cy="50" r="38" fill="url(#gsun)"/></symbol>

<!-- obstacle gradients -->
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88a4c"/><stop offset="1" stop-color="#8c5426"/></linearGradient>
<linearGradient id="gWoodD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6030"/><stop offset="1" stop-color="#6a3d18"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".45" stop-color="#e9c46a"/><stop offset="1" stop-color="#a87a22"/></linearGradient>
<linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f4fa"/><stop offset=".5" stop-color="#a9afc2"/><stop offset="1" stop-color="#6d7388"/></linearGradient>
<linearGradient id="gMail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f1426"/><stop offset=".35" stop-color="#e2344c"/><stop offset=".6" stop-color="#c3243a"/><stop offset="1" stop-color="#7a0f20"/></linearGradient>
<radialGradient id="gEgg" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fbf5ff"/><stop offset=".45" stop-color="#dcc6ff"/><stop offset="1" stop-color="#9f7ee0"/></radialGradient>
<linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fe7ff" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#9fe7ff" stop-opacity=".15"/><stop offset="1" stop-color="#5aa9d6" stop-opacity=".35"/></linearGradient>
<radialGradient id="gField" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#e9f8ff" stop-opacity=".1"/><stop offset=".7" stop-color="#9fe7ff" stop-opacity=".25"/><stop offset="1" stop-color="#9fe7ff" stop-opacity=".65"/></radialGradient>
<radialGradient id="gRock" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#b9a593"/><stop offset=".6" stop-color="#7a6656"/><stop offset="1" stop-color="#4d3e33"/></radialGradient>
<linearGradient id="gHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3fb0"/><stop offset=".5" stop-color="#3a1d6e"/><stop offset="1" stop-color="#1e0d3e"/></linearGradient>
<linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8f5a2"/><stop offset="1" stop-color="#3fae52"/></linearGradient>

<!-- Cargo Crate: 1 layer wooden chest, 2 layers gold straps, 3 layers chain and lock -->
<symbol id="obox" viewBox="0 0 100 100"><rect x="7" y="11" width="86" height="84" rx="10" fill="#4a2a10"/><rect x="7" y="7" width="86" height="84" rx="10" fill="url(#gWood)"/>
 <rect x="15" y="15" width="70" height="68" rx="5" fill="url(#gWoodD)"/><path d="M15 38 H85 M15 61 H85" stroke="#5c3414" stroke-width="3"/><path d="M15 36 H85 M15 59 H85" stroke="#d9a066" stroke-width="1.5" opacity=".6"/>
 <path d="M18 18 L82 80 M82 18 L18 80" stroke="#c88a4c" stroke-width="7" stroke-linecap="round"/>
 <g fill="url(#gSteel)"><path d="M7 21 V17 Q7 7 17 7 H21 V15 H15 V21Z"/><path d="M93 21 V17 Q93 7 83 7 H79 V15 H85 V21Z"/><path d="M7 77 V81 Q7 91 17 91 H21 V83 H15 V77Z"/><path d="M93 77 V81 Q93 91 83 91 H79 V83 H85 V77Z"/></g>
 <circle cx="50" cy="49" r="11" fill="url(#gGold)" stroke="#7a5512" stroke-width="2"/><polygon points="43,52 45,44 50,49 55,44 57,52" fill="#7a5512"/>
 <rect x="11" y="9" width="40" height="4" rx="2" fill="#fff" opacity=".3"/></symbol>
<symbol id="obox2s" viewBox="0 0 100 100"><g fill="url(#gGold)" stroke="#7a5512" stroke-width="1.5"><rect x="28" y="5" width="11" height="88" rx="3"/><rect x="61" y="5" width="11" height="88" rx="3"/></g><g fill="#7a5512"><circle cx="33.5" cy="14" r="2"/><circle cx="33.5" cy="84" r="2"/><circle cx="66.5" cy="14" r="2"/><circle cx="66.5" cy="84" r="2"/></g></symbol>
<symbol id="obox3s" viewBox="0 0 100 100"><g fill="none" stroke="url(#gSteel)" stroke-width="5"><path d="M4 18 L96 82"/><path d="M96 18 L4 82"/></g><g fill="none" stroke="#4d5266" stroke-width="1.5" stroke-dasharray="5 4"><path d="M4 18 L96 82"/><path d="M96 18 L4 82"/></g>
 <path d="M40 46 V38 a10 10 0 0 1 20 0 V46" fill="none" stroke="url(#gSteel)" stroke-width="5"/><rect x="34" y="45" width="32" height="26" rx="5" fill="url(#gGold)" stroke="#7a5512" stroke-width="2"/><circle cx="50" cy="56" r="3.5" fill="#5a3a08"/><rect x="48.5" y="57" width="3" height="8" fill="#5a3a08"/></symbol>

<!-- Alien Egg -->
<symbol id="oegg" viewBox="0 0 100 100"><ellipse cx="50" cy="92" rx="26" ry="5" fill="#000" opacity=".3"/>
 <path d="M50 8 C74 8 84 44 84 60 C84 80 69 92 50 92 C31 92 16 80 16 60 C16 44 26 8 50 8Z" fill="url(#gEgg)"/>
 <g fill="#9a6fd0"><ellipse cx="62" cy="58" rx="7" ry="6"/><ellipse cx="38" cy="72" rx="5" ry="4.5"/><ellipse cx="44" cy="44" rx="4" ry="3.5"/><ellipse cx="68" cy="78" rx="3.5" ry="3"/><ellipse cx="57" cy="31" rx="3" ry="2.5"/></g>
 <ellipse cx="37" cy="30" rx="7" ry="12" transform="rotate(20 37 30)" fill="#fff" opacity=".7" filter="url(#soft)"/></symbol>

<!-- Star Post Teleporter: royal mailbox -->
<symbol id="omail" viewBox="0 0 100 100"><ellipse cx="50" cy="18" rx="30" ry="8" fill="none" stroke="#9fe7ff" stroke-width="3.5" opacity=".9"/>
 <path d="M22 40 Q22 20 50 20 Q78 20 78 40 V92 H22Z" fill="url(#gMail)"/><rect x="18" y="86" width="64" height="9" rx="3" fill="url(#gGold)"/>
 <path d="M22 40 Q22 20 50 20 Q78 20 78 40" fill="none" stroke="url(#gGold)" stroke-width="4"/><rect x="34" y="44" width="32" height="6" rx="3" fill="#2a0810"/><rect x="34" y="44" width="32" height="2" rx="1" fill="#e9c46a"/>
 <polygon points="42,66 44,58 50,63 56,58 58,66" fill="url(#gGold)"/><rect x="28" y="26" width="7" height="50" rx="3.5" fill="#fff" opacity=".18"/></symbol>

<!-- Fuel Tank: glass cylinder, gold caps -->
<symbol id="otank" viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="74" rx="12" fill="#0d1840"/><rect x="14" y="14" width="72" height="74" rx="12" fill="url(#gGlass)"/>
 <rect x="10" y="6" width="80" height="13" rx="5" fill="url(#gGold)"/><rect x="10" y="83" width="80" height="13" rx="5" fill="url(#gGold)"/><rect x="18" y="20" width="6" height="60" rx="3" fill="#fff" opacity=".35"/></symbol>

<!-- Force Field -->
<symbol id="ofield" viewBox="0 0 100 100"><polygon points="50,4 90,27 90,73 50,96 10,73 10,27" fill="url(#gField)" stroke="#bff0ff" stroke-width="4"/>
 <g stroke="#9fe7ff" stroke-width="1.5" opacity=".6" fill="none"><polygon points="50,18 74,32 74,60 50,74 26,60 26,32"/><path d="M50 18 V74 M26 32 L74 60 M74 32 L26 60"/></g>
 <ellipse cx="34" cy="26" rx="10" ry="4" transform="rotate(-30 34 26)" fill="#fff" opacity=".7" filter="url(#soft)"/></symbol>

<!-- Cosmic Vine -->
<symbol id="ovine" viewBox="0 0 100 100"><rect x="3" y="3" width="94" height="94" rx="16" fill="#14361f"/><rect x="3" y="3" width="94" height="94" rx="16" fill="none" stroke="#2c6b3e" stroke-width="3"/>
 <path d="M6 80 C26 58 40 92 56 62 S82 38 94 16" stroke="#1f7a3a" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M6 80 C26 58 40 92 56 62 S82 38 94 16" stroke="#56d276" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M6 28 C28 40 40 12 60 28 S86 70 94 74" stroke="#2e9c4c" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g fill="url(#gLeaf)"><path d="M30 64 q-12 -14 4 -20 q6 12 -4 20z"/><path d="M68 38 q14 -8 18 6 q-12 6 -18 -6z"/><path d="M52 20 q-2 -14 12 -12 q0 12 -12 12z"/><path d="M18 46 q-10 4 -8 14 q10 0 8 -14z"/></g>
 <g fill="#e9f7c0"><circle cx="44" cy="76" r="2.4"/><circle cx="76" cy="56" r="2.4"/><circle cx="24" cy="30" r="2"/></g></symbol>

<!-- Lost Astronaut Dog -->
<symbol id="odog" viewBox="0 0 100 100"><circle cx="50" cy="48" r="42" fill="#1a2350"/><circle cx="50" cy="48" r="42" fill="#9fe7ff" fill-opacity=".22" stroke="url(#gSteel)" stroke-width="5"/>
 <ellipse cx="29" cy="44" rx="9" ry="16" fill="#7a4a22" transform="rotate(22 29 44)"/><ellipse cx="71" cy="44" rx="9" ry="16" fill="#7a4a22" transform="rotate(-22 71 44)"/>
 <ellipse cx="50" cy="55" rx="22" ry="20" fill="#e0a465"/><ellipse cx="50" cy="64" rx="12" ry="9" fill="#f7dcb4"/><circle cx="41" cy="50" r="4" fill="#1a1030"/><circle cx="59" cy="50" r="4" fill="#1a1030"/><circle cx="42.3" cy="48.6" r="1.3" fill="#fff"/><circle cx="60.3" cy="48.6" r="1.3" fill="#fff"/><ellipse cx="50" cy="60" rx="5.5" ry="4" fill="#1a1030"/><path d="M45 67 q5 4 10 0" stroke="#1a1030" stroke-width="2" fill="none"/>
 <ellipse cx="34" cy="24" rx="12" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 34 24)" filter="url(#soft)"/><rect x="28" y="86" width="44" height="10" rx="5" fill="url(#gGold)"/></symbol>

<!-- Meteor Wall: unbreakable dark rock with a gold rim -->
<symbol id="owall" viewBox="0 0 100 100"><rect x="4" y="8" width="92" height="88" rx="14" fill="#15111f"/><rect x="4" y="4" width="92" height="88" rx="14" fill="#3b3548" stroke="#8f7a3e" stroke-width="3"/>
 <path d="M14 30 L34 18 L52 26 L46 44 L24 48 Z" fill="#4c455b"/><path d="M56 52 L80 46 L86 70 L64 80 L50 70 Z" fill="#4c455b"/><path d="M18 62 L36 60 L40 78 L22 82 Z" fill="#2d2838"/>
 <path d="M30 20 L42 50 L36 70 M64 14 L58 40 L76 58" stroke="#1d1928" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="14" y="10" width="40" height="6" rx="3" fill="#fff" opacity=".18"/></symbol>

<!-- Asteroid -->
<symbol id="oast" viewBox="0 0 100 100"><path d="M20 32 L44 12 L78 18 L92 50 L76 86 L38 90 L12 64 Z" fill="#3a2e26" transform="translate(0 4)"/><path d="M20 32 L44 12 L78 18 L92 50 L76 86 L38 90 L12 64 Z" fill="url(#gRock)" stroke="#c9b29c" stroke-width="2" stroke-linejoin="round"/>
 <circle cx="40" cy="40" r="9" fill="#5a4a3e"/><circle cx="41" cy="38" r="7" fill="#6e5c4e"/><circle cx="64" cy="64" r="11" fill="#5a4a3e"/><circle cx="65" cy="62" r="8.5" fill="#6e5c4e"/><circle cx="66" cy="34" r="4" fill="#5a4a3e"/><path d="M14 64 L4 72 M20 76 L10 88" stroke="#ff9d2e" stroke-width="4" stroke-linecap="round" opacity=".8"/></symbol>

<!-- Eclipse fleet -->
<symbol id="sfight" viewBox="0 0 100 100"><path d="M50 96 L12 34 L34 42 L50 6 L66 42 L88 34 Z" fill="#12062a" transform="translate(0 3)"/><path d="M50 96 L12 34 L34 42 L50 6 L66 42 L88 34 Z" fill="url(#gHull)" stroke="#c9a2ff" stroke-width="3" stroke-linejoin="round"/>
 <path d="M50 18 L60 52 L50 62 L40 52Z" fill="#ff4d5e"/><path d="M50 22 L56 44 L50 48Z" fill="#ffb3bb"/><circle cx="50" cy="84" r="5" fill="#ff9d2e"/><circle cx="50" cy="84" r="9" fill="#ff9d2e" opacity=".35"/></symbol>
<symbol id="sshield" viewBox="0 0 100 100"><polygon points="50,3 91,26 91,74 50,97 9,74 9,26" fill="#a25bff22" stroke="#d6b8ff" stroke-width="3"/><polygon points="50,3 91,26 91,74 50,97 9,74 9,26" fill="none" stroke="#a25bff" stroke-width="1.5" stroke-dasharray="6 5"/>
 <path d="M50 20 L74 30 V52 C74 68 62 78 50 84 C38 78 26 68 26 52 V30 Z" fill="url(#gHull)" stroke="#c9a2ff" stroke-width="3" stroke-linejoin="round"/><path d="M50 30 L64 36 V52 C64 62 57 68 50 72Z" fill="#a25bff" opacity=".7"/><circle cx="50" cy="48" r="6" fill="#9fe7ff"/></symbol>
<symbol id="smine" viewBox="0 0 100 100"><ellipse cx="50" cy="44" rx="44" ry="24" fill="#12062a"/><ellipse cx="50" cy="40" rx="44" ry="24" fill="url(#gHull)" stroke="#c9a2ff" stroke-width="3"/>
 <ellipse cx="50" cy="32" rx="18" ry="10" fill="#9fe7ff" opacity=".55"/><ellipse cx="44" cy="29" rx="6" ry="3" fill="#fff" opacity=".8"/><g fill="#ff9d2e"><circle cx="20" cy="46" r="3"/><circle cx="35" cy="52" r="3"/><circle cx="65" cy="52" r="3"/><circle cx="80" cy="46" r="3"/></g>
 <circle cx="50" cy="74" r="14" fill="url(#gRock)" stroke="#ff9d2e" stroke-width="3"/></symbol>
<symbol id="sboss" viewBox="0 0 300 200"><path d="M150 196 L14 80 L62 16 H238 L286 80 Z" fill="#0a0320" transform="translate(0 4)"/><path d="M150 192 L16 78 L64 14 H236 L284 78 Z" fill="url(#gHull)" stroke="#c9a2ff" stroke-width="5" stroke-linejoin="round"/>
 <path d="M64 14 L150 192 L236 14" fill="none" stroke="#e9c46a" stroke-width="4" opacity=".55"/><path d="M40 70 H260" stroke="#c9a2ff" stroke-width="2" opacity=".4"/><circle cx="150" cy="86" r="42" fill="url(#gbh)"/>
 <polygon points="130,32 138,16 150,30 162,16 170,32" fill="url(#gGold)"/><g fill="#ff4d5e"><circle cx="70" cy="62" r="5"/><circle cx="230" cy="62" r="5"/></g></symbol>
</defs></svg>`;
})(window);
