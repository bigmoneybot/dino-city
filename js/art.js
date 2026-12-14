/* Dino City: all artwork is drawn in code (inline SVG), so there are no image files to load. */
(function () {
  const O = '#2a1838'; // outline colour shared by every character and prop

  // Outlined shape(s): stroke pass underneath, fill pass on top, so overlapping shapes merge cleanly.
  const blob = (shapes, fill, sw = 6) =>
    `<g fill="${O}" stroke="${O}" stroke-width="${sw * 2}" stroke-linejoin="round" stroke-linecap="round">${shapes}</g>` +
    `<g fill="${fill}" stroke="none">${shapes}</g>`;
  // Outlined thick line (for necks, crests, arms)
  const tube = (d, w, fill, sw = 6) =>
    `<path d="${d}" fill="none" stroke="${O}" stroke-width="${w + sw * 2}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eye = (cx, cy, r = 11) =>
    `<g class="eye"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${O}" stroke-width="4"/>` +
    `<circle cx="${cx + r * 0.2}" cy="${cy + r * 0.1}" r="${r * 0.55}" fill="${O}"/>` +
    `<circle cx="${cx + r * 0.42}" cy="${cy - r * 0.28}" r="${r * 0.22}" fill="#fff"/></g>`;
  const blush = (cx, cy, rx = 12, ry = 7) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#ff7aa2" opacity=".55"/>`;
  const tooth = (x, y, s = 7) => `<path d="M${x} ${y} l${s / 2} ${s * 1.5} l${s / 2} ${-s * 1.5}z" fill="#fff" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const line = (d, w = 5, c = O) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  const art = {};

  /* ---------- T. rex: barista ---------- */
  art.trex = () => {
    const c = '#f0714c', d = '#d9553a', b = '#ffd9a8';
    return `<svg viewBox="0 0 420 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-tail">${blob('<path d="M150 208 C100 198 50 226 14 282 C64 278 112 272 168 254 Z"/>', c)}</g>
    ${blob('<ellipse cx="172" cy="252" rx="34" ry="38"/><rect x="136" y="284" width="68" height="20" rx="10"/>', d)}
    <g class="d-body">
      ${blob('<ellipse cx="208" cy="196" rx="88" ry="78"/>', c)}
      <ellipse cx="228" cy="218" rx="52" ry="50" fill="${b}"/>
      <path d="M192 170 h74 l10 76 h-94 z" fill="#2fa36b" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M205 168 L196 122 M258 168 L270 122" stroke="${O}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g transform="translate(231 212)"><circle r="14" fill="#fff6e0" stroke="${O}" stroke-width="3.5"/><path d="M-6 -5 h12 l-2 11 h-8z" fill="#8a5a3c" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/></g>
    </g>
    ${blob('<ellipse cx="232" cy="254" rx="34" ry="38"/><rect x="196" y="286" width="68" height="20" rx="10"/>', c)}
    <g class="d-arm">
      ${tube('M268 190 Q300 196 318 172', 13, c)}
      ${blob('<path d="M306 140 h30 l-4 38 h-22 z"/>', '#fff6e0')}
      <rect x="307" y="156" width="28" height="12" fill="#8a5a3c" stroke="${O}" stroke-width="3"/>
      <g class="steam"><path d="M314 130 q-7 -10 0 -18 q7 -8 0 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M328 128 q-7 -10 0 -18 q7 -8 0 -16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/></g>
    </g>
    <g class="d-head">
      <g class="d-jaw">${blob('<ellipse cx="332" cy="131" rx="46" ry="17"/>', d)}</g>
      ${blob('<ellipse cx="292" cy="96" rx="76" ry="54"/><ellipse cx="344" cy="104" rx="46" ry="30"/>', c)}
      ${tooth(318, 128)}${tooth(334, 130)}${tooth(350, 128)}${tooth(366, 124, 6)}
      ${line('M308 118 Q340 138 372 114', 4)}
      ${eye(300, 78)}
      ${line('M284 62 Q300 52 318 62', 5)}
      <ellipse cx="376" cy="92" rx="5" ry="4" fill="${O}"/>
      ${blush(296, 108)}
    </g>
  </svg>`;
  };

  /* ---------- Triceratops: bus commuter ---------- */
  art.tri = () => {
    const c = '#c98a5a', d = '#a96e44', b = '#f2d3a8', fr = '#4cb6a8';
    let dots = '';
    for (let i = 0; i < 13; i++) {
      const a = (-190 + i * 15) * Math.PI / 180;
      dots += `<circle cx="${(318 + Math.cos(a) * 66).toFixed(1)}" cy="${(150 + Math.sin(a) * 80).toFixed(1)}" r="9"/>`;
    }
    return `<svg viewBox="0 0 440 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-tail">${blob('<path d="M100 222 C64 214 30 236 14 266 C50 262 84 260 116 250 Z"/>', c)}</g>
    ${blob('<rect x="226" y="236" width="56" height="66" rx="24"/>', d)}
    ${blob('<rect x="108" y="236" width="56" height="66" rx="24"/>', d)}
    <g class="d-body">
      ${blob('<ellipse cx="196" cy="206" rx="112" ry="70"/>', c)}
      <ellipse cx="200" cy="238" rx="86" ry="34" fill="${b}"/>
      <path d="M130 150 q8 -10 18 0 M170 140 q8 -10 18 0 M212 140 q8 -10 18 0" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
    </g>
    ${blob('<rect x="150" y="238" width="58" height="64" rx="24"/>', c)}
    ${blob('<rect x="262" y="238" width="58" height="64" rx="24"/>', c)}
    <g class="d-head">
      ${blob(`<ellipse cx="316" cy="148" rx="66" ry="82" transform="rotate(8 316 148)"/>${dots}`, fr)}
      <ellipse cx="312" cy="140" rx="40" ry="54" fill="#7fd5c8" transform="rotate(8 312 140)"/>
      ${blob('<path d="M352 176 L400 96 L376 184 Z"/>', '#fff3d6')}
      ${blob('<path d="M324 178 L366 112 L346 186 Z"/>', '#e8dcc0')}
      ${blob('<ellipse cx="350" cy="214" rx="62" ry="46"/>', c)}
      ${blob('<path d="M392 218 q38 -4 38 16 q-4 20 -40 14 z"/>', '#f3d27a')}
      ${blob('<path d="M404 204 L430 172 L420 212 Z"/>', '#fff3d6')}
      ${line('M372 238 Q392 250 410 238', 4)}
      ${eye(352, 196)}
      ${line('M338 180 Q352 172 366 180', 5)}
      ${blush(340, 224)}
    </g>
  </svg>`;
  };

  /* ---------- Stegosaurus: gardener ---------- */
  art.steg = () => {
    const c = '#9bd25a', d = '#79b13f', b = '#e3f3b8', pl = '#ff9f3d';
    let plates = '';
    const xs = [138, 170, 202, 236, 270, 304];
    const hs = [34, 52, 66, 66, 52, 36];
    xs.forEach((x, i) => {
      const y = 204 - 70 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 232) / 132, 2))) + 8;
      const ang = (x - 232) / 6;
      plates += `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M-18 0 L0 ${-hs[i] * 1.5} L18 0 Z" fill="${pl}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M-7 -4 L0 ${-hs[i] * 0.95} L7 -4 Z" fill="#ffd08a"/></g>`;
    });
    return `<svg viewBox="-44 0 514 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-tail">
      ${blob('<path d="M120 206 C80 200 50 176 24 140 C58 142 98 156 134 176 Z"/>', c)}
      <g transform="translate(26 138)">
        ${blob('<path d="M0 0 L-26 -22 L12 -10 Z"/>', '#fff3d6')}
        ${blob('<path d="M6 8 L-30 8 L4 -4 Z"/>', '#fff3d6')}
        ${blob('<path d="M14 -4 L-4 -34 L22 -10 Z"/>', '#fff3d6')}
      </g>
    </g>
    ${blob('<rect x="120" y="244" width="58" height="58" rx="24"/>', d)}
    ${blob('<rect x="266" y="244" width="58" height="58" rx="24"/>', d)}
    <g class="d-body">
      ${plates}
      ${blob('<ellipse cx="232" cy="206" rx="134" ry="68"/>', c)}
      <ellipse cx="236" cy="236" rx="100" ry="32" fill="${b}"/>
    </g>
    ${blob('<rect x="168" y="244" width="60" height="58" rx="24"/>', c)}
    ${blob('<rect x="304" y="244" width="60" height="58" rx="24"/>', c)}
    <g class="d-head">
      ${blob('<ellipse cx="376" cy="232" rx="40" ry="34"/><ellipse cx="410" cy="250" rx="36" ry="22"/>', c)}
      <g transform="translate(374 202)">
        ${blob('<ellipse cx="0" cy="0" rx="54" ry="12"/>', '#f4d27a')}
        ${blob('<path d="M-30 -2 Q-26 -34 0 -34 Q26 -34 30 -2 Z"/>', '#f4d27a')}
        <rect x="-30" y="-12" width="60" height="8" fill="#e0603e" stroke="${O}" stroke-width="3"/>
      </g>
      ${eye(386, 232, 9)}
      ${blush(380, 252, 10, 6)}
      ${line('M404 258 Q418 264 430 256', 4)}
    </g>
  </svg>`;
  };

  /* ---------- Parasaurolophus: busker ---------- */
  art.para = () => {
    const c = '#f28ab0', d = '#d96d97', b = '#ffd3e2', cr = '#ffd25a';
    return `<svg viewBox="0 0 420 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-tail">${blob('<path d="M130 240 C84 236 44 262 18 320 C70 308 120 300 160 280 Z"/>', c)}</g>
    ${blob('<ellipse cx="176" cy="288" rx="32" ry="36"/><rect x="142" y="316" width="64" height="22" rx="11"/>', d)}
    <g class="d-body">
      ${blob('<ellipse cx="190" cy="238" rx="82" ry="76"/>', c)}
      <ellipse cx="206" cy="258" rx="50" ry="52" fill="${b}"/>
    </g>
    ${blob('<ellipse cx="220" cy="290" rx="32" ry="36"/><rect x="184" y="318" width="66" height="22" rx="10"/>', c)}
    <g class="d-arm">${tube('M236 224 Q268 236 282 212', 13, c)}</g>
    <g class="d-head">
      ${tube('M262 90 C240 28 160 14 112 64', 24, cr)}
      ${blob('<ellipse cx="108" cy="64" rx="15" ry="22" transform="rotate(-30 108 64)"/>', '#ffb93d')}
      ${tube('M226 190 C232 150 252 128 270 118', 46, c)}
      ${blob('<ellipse cx="282" cy="112" rx="50" ry="42"/>', c)}
      ${blob('<ellipse cx="334" cy="124" rx="40" ry="20"/>', '#ffb7cf')}
      ${line('M318 134 Q340 144 366 130', 4)}
      <ellipse cx="350" cy="116" rx="4" ry="3.5" fill="${O}"/>
      ${eye(290, 96)}
      ${line('M274 80 Q290 70 306 80', 5)}
      ${blush(298, 124)}
    </g>
    <g class="notes" fill="${O}" font-family="Fredoka, sans-serif" font-weight="700">
      <text class="n1" x="70" y="40" font-size="34">&#9834;</text>
      <text class="n2" x="30" y="86" font-size="28">&#9835;</text>
      <text class="n3" x="92" y="16" font-size="26">&#9834;</text>
    </g>
  </svg>`;
  };

  /* ---------- Velociraptor: courier ---------- */
  art.raptor = () => {
    const c = '#f4c542', d = '#d9a62a', b = '#fff0b8', f = '#e8593f';
    return `<svg viewBox="-24 0 404 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-tail">
      ${blob('<path d="M120 196 C80 190 40 206 12 244 C52 246 96 240 134 224 Z"/>', c)}
      <g transform="translate(14 244)">${blob('<ellipse cx="-4" cy="-4" rx="20" ry="9" transform="rotate(-40 -4 -4)"/><ellipse cx="2" cy="6" rx="20" ry="9" transform="rotate(-5 2 6)"/>', f)}</g>
    </g>
    ${blob('<ellipse cx="172" cy="248" rx="26" ry="32"/><path d="M160 270 L176 296 L212 300 q10 0 6 10 L160 310 Z"/>', d)}
    <g class="d-body">
      ${blob('<ellipse cx="184" cy="200" rx="64" ry="54" transform="rotate(-14 184 200)"/>', c)}
      <ellipse cx="204" cy="214" rx="38" ry="38" fill="${b}"/>
      <path d="M142 168 q6 -10 14 0 M168 156 q6 -10 14 0" fill="none" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
      ${blob('<rect x="176" y="190" width="62" height="42" rx="8"/>', '#8a5a3c')}
      <path d="M150 168 L232 236" stroke="${O}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <text x="194" y="222" font-size="26" font-family="Fredoka, sans-serif" font-weight="700" fill="#fff6e0" stroke="${O}" stroke-width="1.5">!</text>
    </g>
    ${blob('<ellipse cx="206" cy="250" rx="26" ry="32"/><path d="M196 272 L210 298 L246 302 q10 0 6 10 L196 312 Z"/>', c)}
    ${blob('<path d="M240 304 q16 6 20 -4 q-6 -4 -14 -2 z"/>', '#fff6e0', 4)}
    <g class="d-arm">
      ${blob('<ellipse cx="238" cy="196" rx="26" ry="11" transform="rotate(30 238 196)"/><ellipse cx="256" cy="184" rx="24" ry="10" transform="rotate(10 256 184)"/><ellipse cx="240" cy="212" rx="22" ry="9" transform="rotate(50 240 212)"/>', f)}
    </g>
    <g class="d-head">
      ${tube('M214 168 C222 140 234 118 246 104', 34, c)}
      <g class="plume">${blob('<ellipse cx="250" cy="62" rx="8" ry="20" transform="rotate(-18 250 62)"/><ellipse cx="236" cy="66" rx="8" ry="18" transform="rotate(-36 236 66)"/><ellipse cx="264" cy="64" rx="8" ry="18" transform="rotate(6 264 64)"/>', f, 4)}</g>
      ${blob('<ellipse cx="254" cy="96" rx="40" ry="34"/><ellipse cx="298" cy="108" rx="42" ry="22"/>', c)}
      ${line('M286 116 Q310 126 336 112', 4)}
      <ellipse cx="320" cy="100" rx="3.6" ry="3" fill="${O}"/>
      ${eye(262, 84, 10)}
      ${line('M248 70 Q262 62 276 70', 5)}
      ${blush(268, 108, 10, 6)}
      <g transform="translate(250 60) rotate(-8)">${blob('<path d="M-34 8 Q-30 -22 0 -22 Q32 -22 36 8 Z"/>', '#2d8cff')}${blob('<path d="M16 6 L58 12 Q48 20 14 16 Z"/>', '#1f6fd6', 4)}</g>
    </g>
  </svg>`;
  };

  /* ---------- Brachiosaurus: streetlamp technician ---------- */
  art.brachio = () => {
    const c = '#8e9cf2', d = '#6c7bd6', b = '#d6dcff';
    return `<svg viewBox="0 0 520 720" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-tail">${blob('<path d="M120 560 C80 560 40 590 14 650 C70 640 120 630 170 610 Z"/>', c)}</g>
    ${blob('<rect x="132" y="580" width="56" height="116" rx="26"/>', d)}
    ${blob('<rect x="296" y="540" width="56" height="156" rx="26"/>', d)}
    <g class="d-body">
      ${blob('<ellipse cx="236" cy="540" rx="140" ry="86" transform="rotate(-8 236 540)"/>', c)}
      <ellipse cx="244" cy="576" rx="104" ry="38" fill="${b}" transform="rotate(-8 244 576)"/>
      <path d="M160 500 q8 -10 18 0 M204 488 q8 -10 18 0 M250 484 q8 -10 18 0" fill="none" stroke="${d}" stroke-width="6" stroke-linecap="round"/>
    </g>
    ${blob('<rect x="184" y="590" width="58" height="106" rx="26"/>', c)}
    ${blob('<rect x="344" y="550" width="58" height="146" rx="26"/>', c)}
    <g class="d-head">
      ${tube('M330 500 C380 410 330 270 372 130', 58, c)}
      <path d="M342 470 C368 400 336 300 366 200" fill="none" stroke="${b}" stroke-width="18" stroke-linecap="round" opacity=".7"/>
      ${blob('<ellipse cx="386" cy="92" rx="48" ry="40"/><ellipse cx="428" cy="106" rx="30" ry="22"/>', c)}
      ${eye(396, 80, 12)}
      ${line('M380 62 Q396 52 412 62', 5)}
      ${blush(402, 108, 11, 6)}
      <g class="bulb"><circle cx="456" cy="108" r="22" fill="#fff59a" opacity=".5"/>${blob('<circle cx="456" cy="108" r="14"/>', '#fff08a', 4)}${blob('<rect x="448" y="120" width="16" height="12" rx="3"/>', '#9aa0b0', 3)}</g>
      <g transform="translate(386 48) rotate(-6)">${blob('<path d="M-40 12 Q-36 -28 0 -28 Q36 -28 40 12 Z"/><rect x="-46" y="8" width="92" height="12" rx="6"/>', '#ffc931')}<rect x="-6" y="-26" width="12" height="20" fill="#ffe47d" stroke="${O}" stroke-width="3"/></g>
    </g>
  </svg>`;
  };

  /* ---------- Spinosaurus: fishmonger ---------- */
  art.spino = () => {
    const c = '#3c7fb8', d = '#2c659a', b = '#bfe3ff', sail = '#ff7a8a';
    let spines = '';
    for (let i = 0; i < 9; i++) {
      const x0 = 156 + i * 17, x1 = 136 + i * 24;
      const y1 = 40 + Math.abs(i - 4) * 14;
      spines += `<path d="M${x0} 160 L${x1} ${y1}" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="d-sail">
      ${blob('<path d="M140 176 C130 90 180 34 232 30 C284 28 334 80 318 176 Z"/>', sail)}
      ${spines}
      <path d="M150 170 C146 100 188 52 232 48 C276 46 318 96 308 170 Z" fill="#ffb3bc" opacity=".55"/>
    </g>
    <g class="d-tail">
      ${blob('<path d="M142 196 C100 186 70 196 54 214 L56 252 C90 250 120 244 150 232 Z"/><ellipse cx="46" cy="232" rx="30" ry="46"/>', c)}
      <path d="M46 200 q-12 30 0 64" fill="none" stroke="#7fb5e4" stroke-width="6" stroke-linecap="round"/>
    </g>
    ${blob('<ellipse cx="204" cy="268" rx="28" ry="30"/><rect x="176" y="288" width="60" height="18" rx="9"/>', d)}
    <g class="d-body">
      ${blob('<ellipse cx="232" cy="202" rx="104" ry="64"/>', c)}
      <ellipse cx="248" cy="226" rx="70" ry="38" fill="${b}"/>
      <path d="M214 176 h66 l8 86 h-82 z" fill="#f4f7fb" stroke="${O}" stroke-width="5" stroke-linejoin="round" transform="translate(4 -14)"/>
      <path d="M228 184 q18 12 36 0 M226 204 q22 14 44 0" fill="none" stroke="#9ec6ea" stroke-width="3.5" stroke-linecap="round" transform="translate(4 -14)"/>
    </g>
    ${blob('<ellipse cx="258" cy="270" rx="28" ry="30"/><rect x="232" y="290" width="62" height="18" rx="9"/>', c)}
    <g class="d-arm">
      ${tube('M300 214 Q330 226 350 212', 15, c)}
      <g class="rod">
        <path d="M336 214 L488 40" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M336 214 L488 40" stroke="#c98a5a" stroke-width="4.5" stroke-linecap="round"/>
        <path class="fline" d="M488 40 L492 332" stroke="#fff" stroke-width="2.5" fill="none"/>
        <g class="fish" transform="translate(492 326)">${blob('<ellipse cx="0" cy="0" rx="20" ry="11"/><path d="M-16 0 L-32 -10 L-30 10 Z"/>', '#ffcf4a', 4)}<circle cx="9" cy="-2" r="2.6" fill="${O}"/></g>
      </g>
    </g>
    <g class="d-head">
      ${tube('M296 170 C310 150 330 138 346 134', 56, c)}
      ${blob('<ellipse cx="366" cy="130" rx="40" ry="34"/><ellipse cx="424" cy="146" rx="62" ry="20"/>', c)}
      <ellipse cx="426" cy="160" rx="54" ry="10" fill="${b}"/>
      ${tooth(398, 152, 6)}${tooth(414, 154, 6)}${tooth(430, 154, 6)}${tooth(446, 152, 6)}
      ${line('M392 148 Q430 162 476 148', 4)}
      <ellipse cx="476" cy="136" rx="4.5" ry="3.5" fill="${O}"/>
      ${eye(372, 114, 11)}
      ${line('M358 98 Q372 90 388 98', 5)}
      ${blush(374, 140, 10, 6)}
      <g transform="translate(366 98) rotate(-4)">${blob('<path d="M-30 8 Q-26 -20 0 -20 Q26 -20 30 8 Z"/>', '#fff')}${blob('<rect x="-34" y="4" width="68" height="10" rx="5"/>', '#ff7a8a', 4)}</g>
    </g>
  </svg>`;
  };

  window.DINO_ART = art;
  window.DINO_OUTLINE = O;
})();
