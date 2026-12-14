/* Tiny procedural chiptune and sound effects, made with the Web Audio API (no audio files). */
window.Sound = (function () {
  let ctx, master, music, sfx, muted = false, timer = null, step = 0, nextT = 0, started = false;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const MEL = [72, 0, 76, 0, 79, 76, 0, 72,  74, 0, 77, 0, 81, 77, 0, 74,  76, 79, 0, 76, 72, 0, 67, 0,  74, 0, 71, 0, 72, 0, 0, 0];
  const BASS = [48, 48, 53, 55];
  const SPB = 60 / 112 / 2; // seconds per step (eighth note)

  function tone(freq, t, dur, type, vol, dest) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.02);
  }
  function hat(t) {
    const len = 0.04, buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = 6000; g.gain.value = 0.35;
    s.buffer = buf; s.connect(f).connect(g).connect(music); s.start(t);
  }
  function schedule() {
    while (nextT < ctx.currentTime + 0.25) {
      const i = step % 32, bar = Math.floor(i / 8);
      const m = MEL[i];
      if (m) tone(mtof(m), nextT, SPB * 1.6, 'square', 0.16, music);
      if (i % 4 === 0) tone(mtof(BASS[bar]), nextT, SPB * 3.2, 'triangle', 0.5, music);
      if (i % 8 === 4) tone(mtof(BASS[bar] + 12), nextT, SPB * 1.2, 'triangle', 0.22, music);
      if (i % 2 === 1) hat(nextT);
      nextT += SPB; step++;
    }
  }
  function init() {
    if (started) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
    music = ctx.createGain(); music.gain.value = 0.14; music.connect(master);
    sfx = ctx.createGain(); sfx.gain.value = 0.7; sfx.connect(master);
    started = true; nextT = ctx.currentTime + 0.1;
    timer = setInterval(schedule, 80);
  }
  const ok = () => started && ctx && !muted;
  function sweep(type, f0, f1, dur, vol = 0.35, vib = 0) {
    if (!ok()) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = type; f.type = 'lowpass'; f.frequency.value = 1800;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    if (vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = vib; lg.gain.value = f0 * 0.04; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + 0.05); }
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(sfx); o.start(t); o.stop(t + dur + 0.05);
  }
  return {
    init,
    get muted() { return muted; },
    toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : 0.9; return muted; },
    click() { sweep('square', 520, 880, 0.08, 0.18); },
    boing() { sweep('sine', 180, 520, 0.22, 0.4); setTimeout(() => sweep('sine', 520, 240, 0.2, 0.3), 120); },
    voice(v) { if (v) sweep(v.type, v.f0, v.f1, v.dur, 0.32, v.vibrato || 0); },
    pop() { sweep('triangle', 700, 1200, 0.1, 0.25); },
    close() { sweep('square', 600, 300, 0.1, 0.15); },
    jingle() { if (!ok()) return; const t = ctx.currentTime; [72, 76, 79, 84].forEach((m, i) => tone(mtof(m), t + i * 0.09, 0.22, 'square', 0.22, sfx)); },
    fanfare() { if (!ok()) return; const t = ctx.currentTime; [72, 72, 76, 79, 76, 79, 84].forEach((m, i) => tone(mtof(m), t + i * 0.12, 0.3, 'square', 0.24, sfx)); }
  };
})();
