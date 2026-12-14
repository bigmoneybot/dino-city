/* Dino City scenery: every building and prop is inline SVG. */
(function () {
  const O = '#2a1838';
  const WORLD = 6100;
  const GROUND = 770;   // y where characters' feet rest
  const WALK = 736;     // top edge of the sidewalk (buildings sit here)

  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  const sv = (x, y, w, h, vb, inner, cls = '', extra = '') =>
    `<div class="prop ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}"><svg viewBox="${vb}" width="100%" height="100%" overflow="visible" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg></div>`;
  const st = (w = 5) => `stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const T = (x, y, txt, size, fill, extra = '') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="700" font-size="${size}" fill="${fill}" ${extra}>${txt}</text>`;

  /* ---------- far layers ---------- */
  function hills(width) {
    let a = '', b = '';
    for (let layer = 0; layer < 2; layer++) {
      let d = `M0 600 `;
      const step = 180;
      for (let x = 0; x <= width + step; x += step) {
        const y = (layer ? 470 : 400) + Math.sin(x * (layer ? .0042 : .0027) + layer * 2) * (layer ? 38 : 62);
        d += `L${x} ${y.toFixed(0)} `;
      }
      d += `L${width + step} 700 L0 700 Z`;
      (layer ? b : a).length; // noop
      if (layer) b = `<path d="${d}" fill="#8fd3a4" stroke="${O}" stroke-width="4" stroke-linejoin="round" opacity=".92"/>`;
      else a = `<path d="${d}" fill="#b5e6c4" stroke="${O}" stroke-width="4" stroke-linejoin="round" opacity=".9"/>`;
    }
    // volcano with smoke
    const v = `<g transform="translate(900 120)"><path d="M0 480 L150 150 Q180 120 210 150 L360 480 Z" fill="#b98f86" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M130 190 Q180 230 230 190 L240 214 Q180 262 120 214 Z" fill="#ff7a4a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
      <g class="smoke"><circle cx="180" cy="110" r="30" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="212" cy="70" r="38" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="170" cy="34" r="30" fill="#f0f0f6" stroke="${O}" stroke-width="4"/></g></g>`;
    let ferns = '';
    for (let x = 300; x < width; x += 620) ferns += `<g transform="translate(${x} 430)"><path d="M0 120 C0 60 -4 20 10 -30" stroke="${O}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M10 -30 q-60 -10 -90 30 q40 -14 82 0 M10 -30 q60 -14 96 24 q-42 -10 -88 8 M10 -30 q-16 -48 -60 -56 q36 22 52 56 M10 -30 q20 -50 70 -50 q-42 20 -62 52" fill="#5fae7a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>`;
    return `<svg viewBox="0 0 ${width} 700" width="${width}" height="700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${a}${v}${b}${ferns}</svg>`;
  }

  function skyline(width, pal, windows) {
    let x = -40, out = '';
    while (x < width) {
      const w = 90 + Math.floor(rnd() * 130), h = 160 + Math.floor(rnd() * 300);
      const col = pick(pal);
      const kind = rnd();
      const top = 640 - h;
      let body = '';
      if (kind < .22) body = `<path d="M${x} 640 V${top + 70} Q${x + w / 2} ${top - 40} ${x + w} ${top + 70} V640 Z" fill="${col}" stroke="${O}" stroke-width="4"/>`; // egg dome
      else if (kind < .4) body = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="10" fill="${col}" stroke="${O}" stroke-width="4"/><rect x="${x + w * .3}" y="${top - 34}" width="${w * .4}" height="38" rx="8" fill="${col}" stroke="${O}" stroke-width="4"/><path d="M${x + w / 2} ${top - 34} v-28" stroke="${O}" stroke-width="4"/><circle cx="${x + w / 2}" cy="${top - 66}" r="6" fill="#ff7a8a" stroke="${O}" stroke-width="3"/>`;
      else body = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="12" fill="${col}" stroke="${O}" stroke-width="4"/>`;
      let win = '';
      if (windows) for (let wy = top + 40; wy < 610; wy += 44) for (let wx = x + 16; wx < x + w - 22; wx += 34) if (rnd() > .25) win += `<rect x="${wx}" y="${wy}" width="18" height="24" rx="5" fill="${rnd() > .6 ? '#ffe9a0' : '#e8f6ff'}" stroke="${O}" stroke-width="2.5"/>`;
      out += body + win;
      x += w + 8 + Math.floor(rnd() * 24);
    }
    return `<svg viewBox="0 0 ${width} 700" width="${width}" height="700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${out}</svg>`;
  }

  function clouds(width) {
    let out = '';
    for (let x = 80; x < width; x += 340 + rnd() * 240) {
      const y = 110 + rnd() * 150, s = .5 + rnd() * .5, dur = 50 + rnd() * 40;
      out += `<div class="cloud" style="left:${x}px;top:${y}px;transform:scale(${s});animation-duration:${dur}s"><svg viewBox="0 0 220 100" width="220" height="100" aria-hidden="true"><path d="M30 86 Q4 86 6 62 Q8 40 36 42 Q40 14 76 16 Q96 -4 124 14 Q158 4 170 34 Q206 34 206 62 Q206 86 178 86 Z" fill="#fff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></svg></div>`;
    }
    return out;
  }

  /* ---------- named buildings ---------- */
  const cafe = (x) => sv(x, WALK - 440, 600, 440, '0 0 600 440', `
    <rect x="20" y="70" width="560" height="370" rx="14" fill="#ffd9b0" ${st()}/>
    <rect x="20" y="70" width="560" height="26" rx="10" fill="#e8a56b" ${st()}/>
    <rect x="130" y="10" width="340" height="72" rx="18" fill="#7a4a30" ${st()}/>
    ${T(300, 60, 'REX ESPRESSO', 40, '#fff0d6')}
    <path d="M20 200 H580 V236 Q555 262 530 236 Q505 262 480 236 Q455 262 430 236 Q405 262 380 236 Q355 262 330 236 Q305 262 280 236 Q255 262 230 236 Q205 262 180 236 Q155 262 130 236 Q105 262 80 236 Q55 262 30 236 L20 236 Z" fill="#ff5a4d" ${st()}/>
    ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${20 + i * 70}" y="200" width="35" height="36" fill="#fff6e0"/>`).join('')}
    <path d="M20 200 H580 V236 Q555 262 530 236 Q505 262 480 236 Q455 262 430 236 Q405 262 380 236 Q355 262 330 236 Q305 262 280 236 Q255 262 230 236 Q205 262 180 236 Q155 262 130 236 Q105 262 80 236 Q55 262 30 236 L20 236 Z" fill="none" ${st()}/>
    <rect x="50" y="270" width="250" height="150" rx="12" fill="#bfe9ff" ${st()}/>
    <path d="M60 300 l60 -24 M60 350 l140 -74" stroke="#fff" stroke-width="10" opacity=".6" stroke-linecap="round"/>
    <g transform="translate(110 392)"><rect x="0" y="-34" width="34" height="34" rx="6" fill="#fff6e0" ${st(4)}/><rect x="70" y="-34" width="34" height="34" rx="6" fill="#fff6e0" ${st(4)}/><rect x="140" y="-34" width="34" height="34" rx="6" fill="#fff6e0" ${st(4)}/></g>
    <rect x="470" y="262" width="94" height="178" rx="10" fill="#7a4a30" ${st()}/><rect x="482" y="276" width="70" height="90" rx="8" fill="#bfe9ff" ${st(4)}/><circle cx="545" cy="370" r="5" fill="#ffd23f"/>
    <g transform="translate(396 330)"><circle r="42" fill="#fff6e0" ${st()}/>${T(0, 6, 'OPEN', 18, '#2fa36b')}</g>`, 'bld');

  const busStop = (x) => sv(x, WALK - 300, 340, 300, '0 0 340 300', `
    <rect x="30" y="40" width="270" height="14" rx="7" fill="#4cb6a8" ${st()}/>
    <rect x="42" y="54" width="10" height="246" fill="#8a7aa8" ${st(4)}/><rect x="278" y="54" width="10" height="246" fill="#8a7aa8" ${st(4)}/>
    <rect x="52" y="64" width="226" height="170" fill="#bfe9ff" opacity=".55" stroke="${O}" stroke-width="3"/>
    <path d="M70 200 l50 -110 M110 200 l60 -126" stroke="#fff" stroke-width="9" opacity=".7" stroke-linecap="round"/>
    <rect x="70" y="240" width="190" height="14" rx="6" fill="#c98a5a" ${st(4)}/><rect x="84" y="254" width="8" height="40" fill="${O}"/><rect x="238" y="254" width="8" height="40" fill="${O}"/>
    <g transform="translate(316 0)"><rect x="-3" y="30" width="8" height="270" fill="#8a7aa8" ${st(3)}/><circle cx="1" cy="32" r="30" fill="#ffd23f" ${st()}/>${T(1, 44, '66', 32, O)}</g>
    <rect x="96" y="12" width="140" height="26" rx="8" fill="#2a1838"/>${T(166, 32, 'BUS STOP', 18, '#ffd23f')}`, 'bld');

  const parcels = (x) => sv(x, WALK - 400, 560, 400, '0 0 560 400', `
    <rect x="20" y="60" width="520" height="340" rx="14" fill="#9ad0ff" ${st()}/>
    <rect x="20" y="60" width="520" height="26" rx="10" fill="#5aa0e8" ${st()}/>
    <rect x="90" y="8" width="380" height="70" rx="16" fill="#2d8cff" ${st()}/>
    ${T(290, 56, 'PRESTO PARCELS', 38, '#fff')}
    <path d="M36 150 h52 M28 176 h66 M40 202 h50" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <rect x="110" y="150" width="190" height="180" rx="10" fill="#cfe6ff" ${st()}/>${[0,1,2,3,4,5].map(i => `<path d="M110 ${170 + i * 28} H300" stroke="#8fbfe8" stroke-width="3"/>`).join('')}
    <rect x="340" y="140" width="170" height="130" rx="12" fill="#fff6e0" ${st()}/>
    <rect x="360" y="160" width="60" height="50" rx="4" fill="#c98a5a" ${st(4)}/><rect x="430" y="170" width="60" height="40" rx="4" fill="#d9a05f" ${st(4)}/><rect x="380" y="214" width="80" height="40" rx="4" fill="#c98a5a" ${st(4)}/>
    <g transform="translate(240 372)"><path d="M0 0 h100 l-8 -50 h-84 z" fill="#ffd23f" ${st(4)}/></g>`, 'bld');

  const mailbox = (x) => sv(x, WALK - 150, 110, 150, '0 0 110 150', `
    <rect x="48" y="70" width="14" height="80" fill="#8a7aa8" ${st(4)}/>
    <path d="M12 70 V40 Q12 14 55 14 Q98 14 98 40 V70 Z" fill="#2d8cff" ${st()}/><rect x="28" y="38" width="54" height="10" rx="4" fill="#0d2c5a"/>
    <path d="M98 30 h16 v22 h-16" fill="#ff5a4d" ${st(4)}/>`, 'bld');

  const jazz = (x) => sv(x, WALK - 440, 620, 440, '0 0 620 440', `
    <rect x="20" y="70" width="580" height="370" rx="14" fill="#7d5ec9" ${st()}/>
    <rect x="20" y="70" width="580" height="26" rx="10" fill="#5a3fa6" ${st()}/>
    <g class="neon"><rect x="130" y="8" width="360" height="86" rx="20" fill="#2a1838" ${st()}/>${T(310, 66, 'ROAR RECORDS', 44, '#ff8fd0', 'stroke="#ff4fb0" stroke-width="2"')}</g>
    <rect x="60" y="140" width="130" height="170" rx="8" fill="#ffd25a" ${st()}/><circle cx="125" cy="215" r="40" fill="#f28ab0" ${st(4)}/><circle cx="125" cy="215" r="10" fill="${O}"/>
    <rect x="220" y="140" width="130" height="170" rx="8" fill="#4cb6a8" ${st()}/><path d="M236 290 L286 170 L336 290" fill="none" stroke="#fff6e0" stroke-width="10" stroke-linejoin="round"/>
    <rect x="460" y="150" width="116" height="290" rx="10" fill="#2a1838" ${st()}/><rect x="474" y="166" width="88" height="200" rx="8" fill="#ffe9a0" ${st(4)}/>
    <g transform="translate(380 330)"><rect x="-4" y="-80" width="64" height="110" rx="8" fill="#2a1838" ${st(4)}/><circle cx="28" cy="-30" r="22" fill="#4a3a66" ${st(3)}/><circle cx="28" cy="-30" r="8" fill="#8a7aa8"/><circle cx="28" cy="-62" r="8" fill="#4a3a66" ${st(3)}/></g>`, 'bld');

  const lamp = (x, topY) => sv(x, topY, 120, WALK - topY, `0 0 120 ${WALK - topY}`, `
    <rect x="52" y="60" width="16" height="${WALK - topY - 60}" rx="6" fill="#4a3a66" ${st(4)}/>
    <rect x="34" y="${WALK - topY - 24}" width="52" height="24" rx="8" fill="#4a3a66" ${st(4)}/>
    <path d="M30 56 Q60 20 90 56 Z" fill="#4a3a66" ${st(4)}/><rect x="44" y="36" width="32" height="26" fill="#bfe9ff" opacity=".4" stroke="${O}" stroke-width="3"/>
    <g class="lampglow"><circle cx="60" cy="52" r="46" fill="#fff59a" opacity=".0"/></g>`, 'lamp');

  function parkProps(x) {
    const tree = (tx, s, c) => `<g transform="translate(${tx} 330) scale(${s})"><rect x="-18" y="-120" width="36" height="150" rx="12" fill="#9a6a45" ${st()}/><g class="treetop"><circle cx="0" cy="-170" r="82" fill="${c}" ${st()}/><circle cx="-62" cy="-130" r="52" fill="${c}" ${st()}/><circle cx="64" cy="-134" r="54" fill="${c}" ${st()}/></g><circle cx="-24" cy="-190" r="14" fill="#fff" opacity=".25"/></g>`;
    const flowers = (fx) => { let f = `<rect x="${fx}" y="296" width="190" height="34" rx="12" fill="#9a6a45" ${st()}/>`; const cols = ['#ff6fa5', '#ffd23f', '#fff', '#ff9f3d']; for (let i = 0; i < 6; i++) { const cx = fx + 20 + i * 30, cy = 268 - (i % 2) * 14; f += `<path d="M${cx} 296 V${cy + 8}" stroke="#2f9a5a" stroke-width="5" fill="none"/><g class="flower" style="transform-origin:${cx}px 296px;animation-delay:${i * .3}s"><circle cx="${cx}" cy="${cy}" r="13" fill="${cols[i % 4]}" ${st(3.5)}/><circle cx="${cx}" cy="${cy}" r="5" fill="#ff7a4a"/></g>`; } return f; };
    const bench = (bx) => `<g transform="translate(${bx} 270)"><rect x="0" y="0" width="120" height="14" rx="6" fill="#c98a5a" ${st(4)}/><rect x="0" y="-34" width="120" height="12" rx="6" fill="#c98a5a" ${st(4)}/><rect x="10" y="14" width="10" height="48" fill="${O}"/><rect x="100" y="14" width="10" height="48" fill="${O}"/></g>`;
    const pond = `<g transform="translate(560 304)"><ellipse cx="130" cy="30" rx="170" ry="34" fill="#4fb8e8" ${st()}/><ellipse cx="130" cy="26" rx="140" ry="22" fill="#8fd6f5"/><g class="ripple"><ellipse cx="100" cy="30" rx="30" ry="6" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/></g><ellipse cx="190" cy="22" rx="20" ry="8" fill="#5fcf80" ${st(3)}/><circle cx="196" cy="18" r="6" fill="#ff8fd0" ${st(2.5)}/><ellipse cx="60" cy="32" rx="18" ry="7" fill="#5fcf80" ${st(3)}/></g>`;
    return sv(x, WALK - 330, 900, 330, '0 0 900 330', `
      ${tree(60, 1, '#58b868')}${tree(300, .8, '#74c665')}${tree(870, .9, '#58b868')}
      ${bench(470)}${flowers(100)}${flowers(300)}${pond}
      <g transform="translate(24 330)"><rect x="-4" y="-170" width="10" height="170" fill="#8a7aa8" ${st(3)}/><rect x="-60" y="-210" width="122" height="50" rx="10" fill="#2f9a5a" ${st()}/>${T(1, -174, 'DINO PARK', 28, '#fff6e0')}</g>`, 'park');
  }

  const fishStall = (x) => sv(x, WALK - 300, 380, 300, '0 0 380 300', `
    <rect x="30" y="100" width="320" height="200" rx="10" fill="#e9f4ff" ${st()}/>
    <rect x="30" y="100" width="320" height="26" fill="#7fc2ff" ${st(4)}/>
    <path d="M20 66 H360 V110 H20 Z" fill="#ff7a8a" ${st()}/>${[0,1,2,3,4,5].map(i => `<rect x="${20 + i * 57}" y="66" width="28.5" height="44" fill="#fff6e0"/>`).join('')}<path d="M20 66 H360 V110 H20 Z" fill="none" ${st()}/>
    <rect x="90" y="4" width="200" height="54" rx="14" fill="#2c659a" ${st()}/>${T(190, 40, 'SAIL FISH MARKET', 22, '#fff')}
    <rect x="50" y="200" width="280" height="90" rx="8" fill="#b9e0ff" ${st(4)}/>
    ${[0,1,2,3].map(i => `<g transform="translate(${96 + i * 62} ${236 + (i % 2) * 10})"><ellipse rx="22" ry="11" fill="${['#ffcf4a','#ff8f6a','#9be0ff','#c9a8ff'][i]}" ${st(3.5)}/><path d="M-20 0 l-14 -9 v18 z" fill="${['#ffcf4a','#ff8f6a','#9be0ff','#c9a8ff'][i]}" ${st(3.5)}/><circle cx="10" cy="-2" r="2.6" fill="${O}"/></g>`).join('')}`, 'bld');

  function dock(x, w) {
    let planks = '';
    for (let i = 0; i < w / 56; i++) planks += `<path d="M${i * 56} 0 V64" stroke="${O}" stroke-width="3" opacity=".5"/>`;
    return sv(x, WALK, w, 170, `0 0 ${w} 170`, `
      <rect x="0" y="0" width="${w}" height="64" fill="#c98a5a"/>${planks}<path d="M0 0 H${w}" stroke="${O}" stroke-width="5"/><path d="M0 64 H${w}" stroke="${O}" stroke-width="5"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${40 + i * (w - 100) / 3}" y="64" width="26" height="110" rx="6" fill="#8a5a3c" ${st(4)}/>`).join('')}`, 'dock');
  }

  const arch = (x) => sv(x, WALK - 330, 520, 330, '0 0 520 330', `
    <rect x="30" y="80" width="26" height="250" rx="8" fill="#8a7aa8" ${st()}/><rect x="464" y="80" width="26" height="250" rx="8" fill="#8a7aa8" ${st()}/>
    <rect x="10" y="20" width="500" height="120" rx="26" fill="#ffd23f" ${st(6)}/>
    <rect x="26" y="34" width="468" height="92" rx="18" fill="#ff6fa5" ${st(4)}/>
    ${T(260, 74, 'WELCOME TO', 24, '#fff6e0')}${T(260, 112, 'DINO CITY', 44, '#fff', `stroke="${O}" stroke-width="2"`)}
    <g transform="translate(260 8)"><path d="M-38 12 l8 -26 l14 14 l16 -22 l16 22 l14 -14 l8 26 z" fill="#ffd23f" ${st(4)}/></g>`, 'bld');

  const bus = () => sv(0, 0, 330, 170, '0 0 330 170', `
    <g class="busbody"><rect x="10" y="28" width="300" height="104" rx="26" fill="#ffd23f" ${st()}/><rect x="10" y="96" width="300" height="20" fill="#ff9f3d" stroke="${O}" stroke-width="4"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${28 + i * 62}" y="44" width="50" height="42" rx="10" fill="#bfe9ff" ${st(4)}/>`).join('')}
    <rect x="266" y="40" width="40" height="50" rx="10" fill="#bfe9ff" ${st(4)}/>
    <path d="M44 74 q8 -16 18 -2 l8 -10 l6 12" fill="none" stroke="#2fa36b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="120" y="4" width="80" height="26" rx="8" fill="#2a1838"/>${T(160, 24, 'BUS 66', 18, '#ffd23f')}
    <circle cx="70" cy="136" r="26" fill="#2a1838"/><circle cx="70" cy="136" r="11" fill="#bdb3d0"/><circle cx="250" cy="136" r="26" fill="#2a1838"/><circle cx="250" cy="136" r="11" fill="#bdb3d0"/></g>`, 'bus');

  const boat = (x, y) => sv(x, y, 240, 130, '0 0 240 130', `
    <g class="boat"><path d="M10 70 H230 Q220 112 180 116 H60 Q22 112 10 70 Z" fill="#ff7a8a" ${st()}/><rect x="104" y="30" width="6" height="42" fill="${O}"/><path d="M110 8 L110 44 L176 44 Z" fill="#fff6e0" ${st(4)}/><path d="M104 14 L104 44 L60 44 Z" fill="#ffd23f" ${st(4)}/></g>`, 'boat');

  const fern = (x, s, flip) => sv(x, 770, 360 * s, 260 * s, '0 0 360 260', `
    <g transform="${flip ? 'translate(360 0) scale(-1 1)' : ''}"><g class="fern">
    <path d="M30 260 C60 150 120 80 190 40" stroke="${O}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M30 260 C60 150 120 80 190 40" stroke="#2f9a5a" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5].map(i => { const t = i / 6; const px = 30 + (190 - 30) * t + 10, py = 260 - 220 * t; return `<path d="M${px} ${py} q-50 -50 -90 -30 q40 14 90 30 Z M${px} ${py} q46 -56 96 -40 q-46 10 -96 40 Z" fill="#3fb36a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`; }).join('')}</g></g>`, 'fern');

  window.SCENE = { WORLD, GROUND, WALK, hills, skyline, clouds, cafe, busStop, parcels, mailbox, jazz, lamp, parkProps, fishStall, dock, arch, bus, boat, fern, sv, rnd, pick, O };
})();
