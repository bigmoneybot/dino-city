/* Dino City: camera, interaction, fact cards, field guide. */
(function () {
  'use strict';
  const S = window.SCENE, ART = window.DINO_ART, DINOS = window.DINOS, Sound = window.Sound;
  const WORLD = S.WORLD, GROUND = S.GROUND;
  const $ = (q) => document.querySelector(q);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = { tri: '#f6c27a', trex: '#ffb199', raptor: '#ffe27a', steg: '#b8e986', para: '#ffb3d1', brachio: '#b9c4ff', spino: '#8ed1f5' };
  const byId = {}; DINOS.forEach((d) => (byId[d.id] = d));
  const found = new Set();

  /* ---------- build the world ---------- */
  const stage = $('#stage'), viewport = $('#viewport');
  const mk = (cls, html, p) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html || ''; if (p != null) d.dataset.p = p; stage.appendChild(d); return d; };
  const pastel = ['#ffd6e8', '#d6f0ff', '#e4ffd6', '#fff0c2', '#e5d9ff', '#ffe0cc'];
  const hazy = ['#e8d5f7', '#d9e4fb', '#f6d9ec', '#dbeefb'];
  const worldFor = (p) => Math.ceil(WORLD * p + 2400);

  mk('layer', S.clouds(worldFor(0.06)), 0.06);
  mk('layer', `<div class="prop" style="left:0;top:60px">${S.hills(worldFor(0.16))}</div>`, 0.16);
  mk('layer', `<div class="prop" style="left:0;top:100px;opacity:.85">${S.skyline(worldFor(0.34), hazy, false)}</div>`, 0.34);
  mk('layer', `<div class="prop" style="left:0;top:100px">${S.skyline(worldFor(0.62), pastel, true)}</div>`, 0.62);

  const street = mk('layer', '', 1);
  street.innerHTML = `
    <div class="sidewalk" style="width:${WORLD}px"></div><div class="curb" style="width:${WORLD}px"></div><div class="road" style="width:${WORLD}px"></div>
    <div class="grass" style="left:2400px;width:960px"></div>
    <div class="water" style="left:4450px;width:${WORLD - 4450}px"></div>
    ${S.arch(-40)}
    ${S.busStop(540)}
    ${S.cafe(790)}
    ${S.parcels(1700)}
    ${S.mailbox(2330)}
    ${S.parkProps(2450)}
    ${S.jazz(3300)}
    ${S.lamp(4150, 178)}
    ${S.fishStall(4290)}
    ${S.dock(4450, 430)}
    ${S.boat(5080, 640)}${S.boat(5650, 660)}
    <div id="fx"></div>`;
  const fx = $('#fx');

  // dinosaurs
  const dEls = {};
  DINOS.forEach((d) => {
    const el = document.createElement('div');
    el.className = 'dino'; el.dataset.id = d.id;
    el.style.left = (d.x - d.w / 2) + 'px'; el.style.width = d.w + 'px'; el.style.bottom = (900 - GROUND - (d.foot || 0)) + 'px';
    el.innerHTML = `<button class="dino-btn" aria-label="Meet ${d.name}, ${d.job}"><span class="badge">?</span><span class="tag">${d.nick} \u00b7 ${d.job}</span><div class="bounce"><div class="flip">${ART[d.art]()}</div></div></button>`;
    street.appendChild(el); dEls[d.id] = el;
  });

  mk('layer fg', `${S.fern(-60, 1, false)}${S.fern(1500, .8, true)}${S.fern(3380, 1, false)}${S.fern(4300, .9, true)}`, 1.28).style.pointerEvents = 'none';
  const bw = document.createElement('div'); bw.className = 'buswrap'; bw.innerHTML = S.bus(); street.appendChild(bw);
  // place the "?" badge and name tag just above each dinosaur's head
  function placeTags() {
    DINOS.forEach((d) => {
      const el = dEls[d.id], b = el.querySelector('.dino-btn'), h = el.querySelector('.d-head') || el.querySelector('svg');
      const br = b.getBoundingClientRect(), hr = h.getBoundingClientRect(), k = br.width / d.w || 1;
      const cx = (hr.left + hr.width / 2 - br.left) / br.width * 100, top = (hr.top - br.top) / k;
      el.style.setProperty('--bx', cx + '%'); el.style.setProperty('--by', (top - 62) + 'px'); el.style.setProperty('--ty', (top - 8) + 'px');
    });
  }
  const layers = [...stage.querySelectorAll('.layer')];

  /* ---------- camera ---------- */
  let vw = innerWidth, vh = innerHeight, sc = 1, viewW = 1200, cam = 0, target = 0, lift = 0, started = false, cardId = null;
  const maxCam = () => Math.max(0, WORLD - viewW);
  const clampT = (v) => Math.min(maxCam(), Math.max(0, v));
  const isPortrait = () => vw < 700 || vw / vh < 0.9;

  function layout() {
    vw = innerWidth; vh = innerHeight;
    const base = vh / 900;
    let k = 1; lift = 0;
    if (cardId && isPortrait()) {
      k = 0.62; // zoom out so the dinosaur stays above the bottom sheet
      const avail = vh * 0.5; // top half of the screen
      lift = Math.max(0, avail - 790 * base * k);
    }
    if (cardId && !isPortrait() && vh < 500) k = 0.92;
    sc = base * k;
    viewW = vw / sc;
    stage.style.width = viewW + 'px';
    stage.style.transform = `translateY(${lift}px) scale(${sc})`;
    target = clampT(target); cam = Math.min(cam, maxCam());
    if (cardId) focus(cardId, true);
  }
  function applyCam() {
    for (const l of layers) l.style.transform = `translate3d(${-(cam * l.dataset.p).toFixed(2)}px,0,0)`;
    const w = $('#map-win'); if (w) { w.style.left = (cam / WORLD * 100) + '%'; w.style.width = (viewW / WORLD * 100) + '%'; }
  }
  function focus(id, instant) {
    const d = byId[id];
    const frac = isPortrait() ? 0.5 : (vw < 1100 ? 0.3 : 0.31);
    target = clampT(d.x - viewW * frac);
    if (instant) cam = target;
  }

  /* ---------- input ---------- */
  const keys = new Set(); let held = 0, drag = null, justDragged = false;
  addEventListener('keydown', (e) => {
    if (!started) return;
    if (e.key === 'Escape') { if (!$('#guide').hidden) return closeGuide(); if (!$('#win').hidden) return ($('#win').hidden = true); if (cardId) return closeCard(); }
    if (e.target.closest && e.target.closest('input,textarea')) return;
    if (!$('#guide').hidden) return;
    if (cardId) { if (e.key === 'ArrowRight') { nextStep(); e.preventDefault(); } else if (e.key === 'ArrowLeft') { prevStep(); e.preventDefault(); } return; }
    const k = e.key.toLowerCase();
    if (['arrowleft', 'arrowright', 'a', 'd'].includes(k)) { keys.add(k); hideHint(); e.preventDefault(); }
    if (k === 'm') toggleMute();
    if (k === 'g') openGuide();
  });
  addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());

  viewport.addEventListener('pointerdown', (e) => {
    if (cardId || !started) return;
    drag = { x: e.clientX, t: target, moved: false, id: e.pointerId };
  });
  viewport.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; viewport.classList.add('dragging'); try { viewport.setPointerCapture(drag.id); } catch (_) {} hideHint(); }
    if (drag.moved) target = clampT(drag.t - dx / sc);
  });
  const endDrag = () => { if (drag && drag.moved) { justDragged = true; setTimeout(() => (justDragged = false), 60); } drag = null; viewport.classList.remove('dragging'); };
  viewport.addEventListener('pointerup', endDrag); viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener('wheel', (e) => { if (cardId || !started) return; e.preventDefault(); target = clampT(target + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.2); hideHint(); }, { passive: false });
  const bindNav = (id, dir) => { const b = $(id); const on = (e) => { held = dir; hideHint(); e.preventDefault(); }; b.addEventListener('pointerdown', on); ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { if (held === dir) held = 0; })); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { target = clampT(target + dir * 400); e.preventDefault(); } }); };
  bindNav('#nav-l', -1); bindNav('#nav-r', 1);

  /* ---------- dinosaurs: click, hover, patrol ---------- */
  const bounceOf = (id) => dEls[id].querySelector('.bounce');
  function sparkle(id) {
    const d = byId[id], n = 9;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span'); s.className = 'spark';
      const a = (i / n) * Math.PI * 2, r = 70 + Math.random() * 60;
      s.style.left = d.x - 11 + 'px'; s.style.top = GROUND - 160 + 'px';
      s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r - 30 + 'px');
      s.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${i % 2 ? '#ffd23f' : '#ff6fa5'}" stroke="#2a1838" stroke-width="2" stroke-linejoin="round"/></svg>`;
      fx.appendChild(s); setTimeout(() => s.remove(), 900);
    }
  }
  street.addEventListener('click', (e) => {
    const el = e.target.closest && e.target.closest('.dino');
    if (!el || justDragged || !started) return;
    openCard(el.dataset.id);
  });

  // raptor patrol
  const R = { id: 'raptor', off: 0, dir: 1, pause: 0, base: byId.raptor.x };
  function patrol(dt) {
    const el = dEls.raptor; if (!el) return;
    if (cardId === 'raptor' || reduced) { return; }
    if (R.pause > 0) { R.pause -= dt; return; }
    R.off += R.dir * 46 * dt;
    if (R.off > 190) { R.off = 190; R.dir = -1; R.pause = 1.4; }
    if (R.off < -190) { R.off = -190; R.dir = 1; R.pause = 1.4; }
    el.classList.toggle('left', R.dir < 0);
    el.style.transform = `translateX(${R.off.toFixed(1)}px)`;
    byId.raptor.x = R.base + R.off;
  }

  /* ---------- fact card ---------- */
  const card = $('#card'); let step = -1, cur = null;
  const bubble = $('#bubble'), btxt = $('#bubble-text');
  function openCard(id) {
    const d = byId[id]; cur = d; step = -1;
    const wasOpen = !!cardId; cardId = id;
    document.body.classList.add('card-open');
    $('#card-name').textContent = d.name;
    $('#card-say').textContent = d.say;
    $('#card-job').textContent = d.nick + ' \u00b7 ' + d.job;
    $('#portrait').innerHTML = ART[d.art](); $('#portrait').style.setProperty('--card-c', COLORS[id]);
    $('#meta').innerHTML = d.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    $('#sources').innerHTML = d.sources.map(([l, u]) => `<li><a href="${u}" target="_blank" rel="noopener noreferrer">${l}</a></li>`).join('');
    $('#card .sources').open = false;
    $('#dots').innerHTML = d.facts.map((_, i) => `<button aria-label="Fact ${i + 1}" data-i="${i}"><i></i></button>`).join('');
    card.hidden = false;
    if (!wasOpen) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; }
    centerPortrait(); showStep();
    const first = !found.has(id);
    if (first) { found.add(id); updateProgress(); $('#stamp').hidden = false; Sound.jingle(); sparkle(id); dEls[id].classList.add('found'); } else { $('#stamp').hidden = true; Sound.pop(); }
    const b = bounceOf(id); b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); Sound.boing(); setTimeout(() => Sound.voice(d.voice), 140);
    dEls[id].classList.add('talking'); setTimeout(() => dEls[id] && dEls[id].classList.remove('talking'), 900);
    if (id === 'raptor') { dEls.raptor.classList.remove('left'); }
    layout(); focus(id, false);
    setTimeout(() => $('#next').focus({ preventScroll: true }), 50);
  }
  function centerPortrait() {
    const box = $('#portrait'), svg = box.querySelector('svg'); if (!svg) return;
    svg.style.left = '0px'; svg.style.top = '0px';
    const head = svg.querySelector('.d-head'), sr = svg.getBoundingClientRect(), br = box.getBoundingClientRect();
    if (!head) return;
    const hr = head.getBoundingClientRect();
    let cx = hr.left + hr.width / 2, cy = hr.top + Math.min(hr.height / 2, hr.width * 0.55);
    if (hr.height > hr.width * 1.6) { cx = hr.left + hr.width * 0.62; cy = hr.top + hr.width * 0.5; }
    const k = br.width / box.offsetWidth || 1;
    svg.style.left = ((br.left + br.width / 2 - cx) / k) + 'px'; svg.style.top = ((br.top + br.height / 2 - cy) / k + 4) + 'px';
  }
  function showStep() {
    const d = cur, n = d.facts.length;
    btxt.textContent = step < 0 ? d.intro : d.facts[step];
    bubble.classList.remove('pop'); void bubble.offsetWidth; bubble.classList.add('pop');
    $('#count').textContent = step < 0 ? 'Say hi!' : `Fact ${step + 1} of ${n}`;
    $('#next').textContent = step < 0 ? 'Tell me something!' : step < n - 1 ? 'Tell me more' : 'Back to town';
    [...$('#dots').children].forEach((b, i) => b.classList.toggle('on', i === step));
  }
  function nextStep() {
    if (!cur) return;
    if (step >= cur.facts.length - 1) return closeCard();
    step++; showStep(); Sound.pop();
    const el = dEls[cur.id]; el.classList.add('talking'); setTimeout(() => el.classList.remove('talking'), 700); Sound.voice({ ...cur.voice, dur: cur.voice.dur * .6 });
  }
  function prevStep() { if (cur && step > -1) { step--; showStep(); Sound.click(); } }
  function closeCard() {
    if (!cardId) return;
    const wasStamp = !$('#stamp').hidden; cardId = null; cur = null;
    card.hidden = true; document.body.classList.remove('card-open'); Sound.close();
    if (byId.raptor) R.base = R.base; layout();
    if (found.size === DINOS.length && !winShown) { winShown = true; setTimeout(celebrate, 450); }
    const f = document.activeElement; if (f && f.blur && card.contains(f)) f.blur();
  }
  $('#next').addEventListener('click', nextStep);
  $('#card-x').addEventListener('click', closeCard);
  $('#dots').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { step = +b.dataset.i; showStep(); Sound.click(); } });

  /* ---------- field guide ---------- */
  let winShown = false, lastFocus = null;
  function updateProgress() {
    $('#guide-count').textContent = `${found.size}/${DINOS.length}`;
    document.querySelectorAll('#map button').forEach((b) => b.classList.toggle('found', found.has(b.dataset.id)));
  }
  function openGuide() {
    if (cardId) closeCard();
    lastFocus = document.activeElement;
    $('#guide-sub').textContent = found.size === DINOS.length ? 'You found everyone. Nice work.' : `${found.size} of ${DINOS.length} residents met. Look for the ? bubbles around town to find the rest.`;
    $('#stickers').innerHTML = DINOS.map((d) => {
      const f = found.has(d.id);
      return `<button class="sticker ${f ? '' : 'locked'}" data-id="${d.id}" ${f ? '' : 'aria-disabled="true"'}><div class="pic" style="background:${f ? COLORS[d.id] : '#e4dcf3'}">${ART[d.art]()}</div><b>${f ? d.name : '???'}</b><small>${f ? d.meta[0][1] : 'Not met yet'}</small></button>`;
    }).join('');
    $('#guide').hidden = false; Sound.pop(); $('#guide-x').focus();
  }
  function closeGuide() { $('#guide').hidden = true; Sound.close(); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  $('#guide-btn').addEventListener('click', openGuide);
  $('#guide-x').addEventListener('click', closeGuide);
  $('#guide').addEventListener('click', (e) => { if (e.target.id === 'guide') closeGuide(); });
  $('#stickers').addEventListener('click', (e) => {
    const b = e.target.closest('.sticker'); if (!b || b.classList.contains('locked')) return;
    $('#guide').hidden = true; const id = b.dataset.id;
    layout(); focus(id, false); setTimeout(() => openCard(id), reduced ? 0 : 500);
  });

  /* ---------- town map ---------- */
  const map = $('#map'), track = map.querySelector('.track');
  DINOS.forEach((d) => {
    const b = document.createElement('button'); b.dataset.id = d.id; b.setAttribute('aria-label', `Go to ${d.name}`);
    b.style.left = `calc(22px + (100% - 44px) * ${d.x / WORLD})`; b.innerHTML = '<i></i>';
    b.addEventListener('click', (e) => { e.stopPropagation(); focus(d.id, false); Sound.click(); hideHint(); });
    map.appendChild(b);
  });
  track.addEventListener('click', (e) => { const r = track.getBoundingClientRect(); target = clampT((e.clientX - r.left) / r.width * WORLD - viewW / 2); Sound.click(); hideHint(); });
  map.addEventListener('click', (e) => { if (e.target === map) { const r = track.getBoundingClientRect(); target = clampT((e.clientX - r.left) / r.width * WORLD - viewW / 2); } });

  /* ---------- misc UI ---------- */
  let hintGone = false;
  function hideHint() { if (hintGone) return; hintGone = true; $('#hint').classList.add('gone'); }
  setTimeout(() => started && hideHint(), 14000);
  function toggleMute() { const m = Sound.toggle(); $('#mute-btn').setAttribute('aria-pressed', m); $('#mute-btn').setAttribute('aria-label', m ? 'Unmute sound' : 'Mute sound'); }
  $('#mute-btn').addEventListener('click', toggleMute);
  function celebrate() {
    $('#win').hidden = false; Sound.fanfare();
    const cols = ['#ffd23f', '#ff6fa5', '#2ec4b6', '#7fd1ff', '#b8e986'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('i'); c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
      c.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px'); c.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg');
      c.style.animationDuration = 2.4 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * .8 + 's';
      document.body.appendChild(c); setTimeout(() => c.remove(), 5500);
    }
  }
  $('#win-ok').addEventListener('click', () => { $('#win').hidden = true; });

  /* ---------- title screen ---------- */
  $('.parade').innerHTML = ['trex', 'tri', 'steg'].map((k) => `<div>${ART[k]()}</div>`).join('');
  let pct = 0; const fill = $('#loader-fill'), pt = $('#loader-pct');
  const ready = (document.fonts && document.fonts.ready) ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve();
  const lt = setInterval(() => { pct = Math.min(pct + 4 + Math.random() * 8, 96); fill.style.width = pct + '%'; pt.textContent = `Loading... ${Math.floor(pct)}%`; }, 90);
  const minWait = new Promise((r) => setTimeout(r, reduced ? 100 : 1300));
  Promise.all([ready, minWait]).then(() => { clearInterval(lt); fill.style.width = '100%'; pt.textContent = 'Ready'; setTimeout(() => { $('#loader').hidden = true; $('#play').hidden = false; $('#play').focus(); }, 250); });
  $('#play').addEventListener('click', () => {
    Sound.init(); Sound.pop(); started = true;
    $('#title').classList.add('out'); setTimeout(() => ($('#title').hidden = true), 700);
    // little intro stroll
    target = 0; cam = 0; setTimeout(() => { if (!cardId && target === 0) target = clampT(isPortrait() ? 330 : 160); }, 500);
  });

  /* ---------- main loop ---------- */
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (started && !cardId) {
      const dir = (keys.has('arrowright') || keys.has('d') ? 1 : 0) - (keys.has('arrowleft') || keys.has('a') ? 1 : 0) + held;
      if (dir) target = clampT(target + dir * 900 * dt);
    }
    cam += (target - cam) * (reduced ? 1 : 1 - Math.exp(-dt * 7));
    if (Math.abs(target - cam) < 0.05) cam = target;
    applyCam(); patrol(dt);
    requestAnimationFrame(frame);
  }
  addEventListener('resize', layout);
  layout(); placeTags(); updateProgress(); applyCam(); requestAnimationFrame(frame);

  window.__dino = { open: openCard, close: closeCard, guide: openGuide, state: () => ({ cam, target, found: [...found], cardId, sc, viewW, lift }), go: (x) => { target = clampT(x); }, start: () => $('#play').click(), celebrate };
})();
