// HexMagic procedural audio: looping fantasy background music + short sound effects.
// Everything is synthesized with the Web Audio API, so there are no audio files to download.
// Presentation only: nothing here reads or changes rules, AI or balance.

const MUTE_KEY = "hexmagic-sound-muted";

let noiseBuf = null;
function noise(ctx) {
  if (!noiseBuf || noiseBuf.sampleRate !== ctx.sampleRate) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  return s;
}

function env(g, t, a, peak, d) {
  const p = g.gain;
  p.cancelScheduledValues(t);
  p.setValueAtTime(0.0001, t);
  p.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
  p.exponentialRampToValueAtTime(0.0001, t + a + d);
}

function tone(ctx, out, t, o0) {
  const { type = "sine", f = 440, f2 = null, dur = 0.2, a = 0.005, peak = 0.3 } = o0;
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (f2 != null) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
  const g = ctx.createGain();
  env(g, t, a, peak, dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + a + dur + 0.05);
  return o;
}

function burst(ctx, out, t, o0) {
  const { dur = 0.1, peak = 0.3, filter = "bandpass", f = 2000, f2 = null, q = 1, a = 0.002 } = o0;
  const n = noise(ctx);
  const flt = ctx.createBiquadFilter();
  flt.type = filter;
  flt.frequency.setValueAtTime(f, t);
  if (f2 != null) flt.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
  flt.Q.value = q;
  const g = ctx.createGain();
  env(g, t, a, peak, dur);
  n.connect(flt).connect(g).connect(out);
  n.start(t);
  n.stop(t + a + dur + 0.05);
  return n;
}

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

const SFX = {
  land(ctx, out, t) {
    tone(ctx, out, t, { type: "sine", f: 150, f2: 55, dur: 0.22, peak: 0.55 });
    burst(ctx, out, t, { dur: 0.09, peak: 0.35, filter: "lowpass", f: 900 });
    tone(ctx, out, t + 0.05, { type: "triangle", f: 330, dur: 0.18, peak: 0.08 });
  },
  deploy(ctx, out, t) {
    burst(ctx, out, t, { dur: 0.22, peak: 0.22, filter: "bandpass", f: 500, f2: 2600, q: 1.2, a: 0.08 });
    tone(ctx, out, t + 0.16, { type: "sine", f: 120, f2: 60, dur: 0.16, peak: 0.4 });
    [523, 659, 784].forEach((f, i) => tone(ctx, out, t + 0.2 + i * 0.055, { type: "triangle", f, dur: 0.22, peak: 0.13 }));
  },
  cast(ctx, out, t) {
    [659, 880, 1175, 1568].forEach((f, i) => tone(ctx, out, t + i * 0.06, { type: "sine", f, dur: 0.35, peak: 0.16 }));
    burst(ctx, out, t, { dur: 0.4, peak: 0.08, filter: "highpass", f: 3000, a: 0.15 });
  },
  spellResolve(ctx, out, t) {
    burst(ctx, out, t, { dur: 0.3, peak: 0.3, filter: "bandpass", f: 3500, f2: 400, q: 0.8 });
    tone(ctx, out, t + 0.02, { type: "sawtooth", f: 300, f2: 90, dur: 0.28, peak: 0.12 });
  },
  diceRoll(ctx, out, t, dur = 1.0) {
    // rattling clacks that slow down as the dice settle
    let x = t;
    let gap = 0.045;
    while (x < t + dur - 0.05) {
      burst(ctx, out, x, { dur: 0.035, peak: 0.16 + Math.random() * 0.1, filter: "bandpass", f: 1800 + Math.random() * 2600, q: 2.5 });
      tone(ctx, out, x, { type: "triangle", f: 700 + Math.random() * 500, f2: 300, dur: 0.03, peak: 0.06 });
      x += gap * (0.8 + Math.random() * 0.5);
      gap *= 1.07;
    }
  },
  diceSettle(ctx, out, t) {
    for (let i = 0; i < 2; i++) {
      const tt = t + i * 0.07;
      burst(ctx, out, tt, { dur: 0.05, peak: 0.28, filter: "bandpass", f: 2400 - i * 600, q: 3 });
      tone(ctx, out, tt, { type: "triangle", f: 520 - i * 120, f2: 260, dur: 0.06, peak: 0.14 });
    }
  },
  hit(ctx, out, t) {
    tone(ctx, out, t, { type: "sine", f: 190, f2: 60, dur: 0.18, peak: 0.6 });
    burst(ctx, out, t, { dur: 0.09, peak: 0.45, filter: "lowpass", f: 1800, f2: 300 });
    burst(ctx, out, t, { dur: 0.04, peak: 0.25, filter: "highpass", f: 2500 });
  },
  miss(ctx, out, t) {
    burst(ctx, out, t, { dur: 0.26, peak: 0.3, filter: "bandpass", f: 700, f2: 3200, q: 1.4, a: 0.05 });
    tone(ctx, out, t + 0.12, { type: "sine", f: 420, f2: 300, dur: 0.12, peak: 0.05 });
  },
  crit(ctx, out, t) {
    tone(ctx, out, t, { type: "sine", f: 220, f2: 45, dur: 0.32, peak: 0.75 });
    burst(ctx, out, t, { dur: 0.16, peak: 0.5, filter: "lowpass", f: 3000, f2: 250 });
    [1319, 1760, 2093, 2637].forEach((f, i) => tone(ctx, out, t + 0.03 + i * 0.045, { type: "triangle", f, dur: 0.3, peak: 0.14 }));
  },
  death(ctx, out, t) {
    tone(ctx, out, t, { type: "sawtooth", f: 330, f2: 70, dur: 0.55, peak: 0.16 });
    tone(ctx, out, t, { type: "triangle", f: 247, f2: 62, dur: 0.55, peak: 0.18 });
    burst(ctx, out, t + 0.3, { dur: 0.25, peak: 0.22, filter: "lowpass", f: 700, f2: 150 });
  },
  towerHit(ctx, out, t) {
    tone(ctx, out, t, { type: "sine", f: 95, f2: 32, dur: 0.6, peak: 0.85 });
    burst(ctx, out, t, { dur: 0.35, peak: 0.45, filter: "lowpass", f: 600, f2: 90 });
    tone(ctx, out, t + 0.01, { type: "triangle", f: 1240, f2: 1180, dur: 0.7, peak: 0.07 });
    tone(ctx, out, t + 0.01, { type: "triangle", f: 1860, f2: 1790, dur: 0.5, peak: 0.04 });
  },
  counter(ctx, out, t) {
    tone(ctx, out, t, { type: "square", f: 1400, f2: 180, dur: 0.32, peak: 0.1 });
    burst(ctx, out, t, { dur: 0.3, peak: 0.3, filter: "bandpass", f: 4000, f2: 500, q: 1.5 });
    tone(ctx, out, t + 0.22, { type: "sine", f: 300, f2: 120, dur: 0.2, peak: 0.25 });
  },
  move(ctx, out, t) {
    burst(ctx, out, t, { dur: 0.07, peak: 0.12, filter: "lowpass", f: 700 });
    burst(ctx, out, t + 0.12, { dur: 0.07, peak: 0.1, filter: "lowpass", f: 650 });
  },
  win(ctx, out, t) {
    [523, 659, 784, 1047].forEach((f, i) => {
      const tt = t + i * 0.15;
      tone(ctx, out, tt, { type: "triangle", f, dur: i === 3 ? 1.1 : 0.3, peak: 0.28 });
      tone(ctx, out, tt, { type: "sine", f: f * 2, dur: i === 3 ? 0.9 : 0.25, peak: 0.08 });
    });
    [523, 659, 784].forEach((f) => tone(ctx, out, t + 0.6, { type: "sawtooth", f, dur: 1.2, peak: 0.05, a: 0.1 }));
  },
  lose(ctx, out, t) {
    [392, 370, 311, 262].forEach((f, i) => {
      const tt = t + i * 0.24;
      tone(ctx, out, tt, { type: "triangle", f, dur: i === 3 ? 1.2 : 0.35, peak: 0.26 });
      tone(ctx, out, tt, { type: "sine", f: f / 2, dur: i === 3 ? 1.2 : 0.35, peak: 0.12 });
    });
  },
};

const MIN_GAP_MS = { diceRoll: 300, diceSettle: 120, hit: 90, miss: 90, crit: 90, death: 160, towerHit: 140, move: 200, land: 150, deploy: 150, cast: 120, counter: 200, spellResolve: 150, win: 2000, lose: 2000 };
const PRIORITY = { win: 5, lose: 5, crit: 4, towerHit: 4, counter: 4, death: 3, hit: 3, miss: 2, diceSettle: 2, diceRoll: 2, deploy: 2, cast: 2, land: 2, spellResolve: 1, move: 1 };

// ---------- music: slow D-minor fantasy loop (8 bars of 4/4 at 76 BPM, ~25 s) ----------
const BPM = 76;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const CHORDS = [
  [50, 57, 62, 65], [46, 53, 58, 62], [53, 57, 60, 65], [48, 55, 60, 64],
  [50, 57, 62, 65], [46, 53, 58, 62], [43, 50, 55, 58], [45, 52, 57, 61],
];
const BASS = [38, 34, 41, 36, 38, 34, 43, 33];
const MELODY = [
  [0, 0, 74, 1.5], [0, 1.5, 77, 0.5], [0, 2, 76, 1], [0, 3, 74, 1],
  [1, 0, 72, 2], [1, 2, 70, 1], [1, 3, 69, 1],
  [2, 0, 69, 1], [2, 1, 72, 1], [2, 2, 77, 2],
  [3, 0, 76, 1.5], [3, 1.5, 74, 0.5], [3, 2, 72, 2],
  [4, 0, 74, 1], [4, 1, 77, 1], [4, 2, 81, 1.5], [4, 3.5, 79, 0.5],
  [5, 0, 77, 2], [5, 2, 74, 2],
  [6, 0, 70, 1], [6, 1, 74, 1], [6, 2, 79, 2],
  [7, 0, 76, 1], [7, 1, 73, 1], [7, 2, 69, 2],
];
const LOOP_BARS = 8;

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    try { this.muted = localStorage.getItem(MUTE_KEY) === "1"; } catch (e) { /* ignore */ }
    this.history = [];
    this.started = [];
    this.lastAt = {};
    this.recentStarts = [];
    this.musicOn = false;
    this.musicTimer = null;
    this.nextBarTime = 0;
    this.barIndex = 0;
  }

  // Must be called from a user gesture (tap/click/key). Safe to call repeatedly.
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 1;
      this.limiter = ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -10;
      this.limiter.knee.value = 12;
      this.limiter.ratio.value = 6;
      this.limiter.attack.value = 0.003;
      this.limiter.release.value = 0.2;
      this.master.connect(this.limiter).connect(ctx.destination);

      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = 0.8;
      this.sfxBus.connect(this.master);

      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0.0001;
      this.musicFilter = ctx.createBiquadFilter();
      this.musicFilter.type = "lowpass";
      this.musicFilter.frequency.value = 3200;
      this.delay = ctx.createDelay(1.0);
      this.delay.delayTime.value = BEAT * 0.75;
      this.fb = ctx.createGain();
      this.fb.gain.value = 0.28;
      this.wet = ctx.createGain();
      this.wet.gain.value = 0.22;
      this.musicBus.connect(this.musicFilter).connect(this.master);
      this.musicFilter.connect(this.delay);
      this.delay.connect(this.fb).connect(this.delay);
      this.delay.connect(this.wet).connect(this.master);
    }
    if (this.ctx.state !== "running") this.ctx.resume().then(() => this.startMusic()).catch(() => {});
    this.startMusic();
    return true;
  }

  startMusic() {
    if (!this.ctx || this.musicOn || this.ctx.state !== "running") return;
    this.musicOn = true;
    const now = this.ctx.currentTime;
    this.musicBus.gain.cancelScheduledValues(now);
    this.musicBus.gain.setValueAtTime(0.0001, now);
    this.musicBus.gain.exponentialRampToValueAtTime(0.16, now + 3.0);
    this.nextBarTime = now + 0.1;
    this.barIndex = 0;
    this.scheduleMusic();
    this.musicTimer = setInterval(() => this.scheduleMusic(), 250);
  }

  scheduleMusic() {
    if (!this.ctx) return;
    while (this.nextBarTime < this.ctx.currentTime + 1.2) {
      this.scheduleBar(this.barIndex % LOOP_BARS, this.nextBarTime);
      this.nextBarTime += BAR;
      this.barIndex++;
    }
  }

  scheduleBar(bar, t) {
    const ctx = this.ctx;
    const out = this.musicBus;
    const chord = CHORDS[bar];
    for (const m of chord) {
      for (const det of [-6, 6]) {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = midi(m);
        o.detune.value = det;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.045, t + 0.9);
        g.gain.setValueAtTime(0.045, t + BAR - 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, t + BAR + 0.3);
        o.connect(g).connect(out);
        o.start(t);
        o.stop(t + BAR + 0.4);
      }
    }
    for (const b of [0, 2]) {
      const tt = t + b * BEAT;
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = midi(BASS[bar]);
      const g = ctx.createGain();
      env(g, tt, 0.03, 0.22, BEAT * 1.8);
      o.connect(g).connect(out);
      o.start(tt);
      o.stop(tt + BEAT * 2);
    }
    const arp = [0, 1, 2, 3, 2, 1, 2, 3];
    for (let i = 0; i < 8; i++) {
      const tt = t + i * BEAT * 0.5;
      const m = chord[arp[i]] + 12;
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = midi(m);
      const g = ctx.createGain();
      env(g, tt, 0.004, 0.07, 0.55);
      o.connect(g).connect(out);
      o.start(tt);
      o.stop(tt + 0.6);
    }
    for (const [mb, beat, m, len] of MELODY) {
      if (mb !== bar) continue;
      const tt = t + beat * BEAT;
      const dur = len * BEAT;
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = midi(m);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 5.2;
      const lfoG = ctx.createGain();
      lfoG.gain.value = 4;
      lfo.connect(lfoG).connect(o.detune);
      const o2 = ctx.createOscillator();
      o2.type = "triangle";
      o2.frequency.value = midi(m);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, tt);
      g.gain.exponentialRampToValueAtTime(0.11, tt + 0.08);
      g.gain.setValueAtTime(0.11, tt + Math.max(0.1, dur - 0.12));
      g.gain.exponentialRampToValueAtTime(0.0001, tt + dur + 0.05);
      const g2 = ctx.createGain();
      g2.gain.value = 0.25;
      o.connect(g);
      o2.connect(g2).connect(g);
      g.connect(out);
      o.start(tt); o2.start(tt); lfo.start(tt);
      o.stop(tt + dur + 0.1); o2.stop(tt + dur + 0.1); lfo.stop(tt + dur + 0.1);
    }
  }

  setMuted(m) {
    this.muted = !!m;
    try { localStorage.setItem(MUTE_KEY, this.muted ? "1" : "0"); } catch (e) { /* ignore */ }
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(this.muted ? 0 : 1, now, 0.03);
    }
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  play(name, opts = {}) {
    const rec = { name, played: false, reason: "", t: Math.round(performance.now()), delay: opts.delay || 0 };
    this.history.push(rec);
    if (this.history.length > 300) this.history.shift();
    if (!SFX[name]) { rec.reason = "unknown"; return false; }
    if (!this.ctx) { rec.reason = "locked"; return false; }
    if (this.ctx.state !== "running") {
      rec.reason = "suspended";
      this.ctx.resume().catch(() => {});
      return false;
    }
    if (this.muted) { rec.reason = "muted"; return false; }
    const nowMs = performance.now();
    const gap = MIN_GAP_MS[name] ?? 80;
    if (!opts.delay && this.lastAt[name] != null && nowMs - this.lastAt[name] < gap) { rec.reason = "throttled"; return false; }
    this.recentStarts = this.recentStarts.filter((x) => nowMs - x.t < 140);
    const pr = PRIORITY[name] ?? 2;
    if (this.recentStarts.length >= 4 && pr < 5) {
      const lowest = Math.min(...this.recentStarts.map((x) => x.pr));
      if (pr <= lowest) { rec.reason = "crowded"; return false; }
    }
    this.lastAt[name] = nowMs;
    this.recentStarts.push({ t: nowMs, pr });
    const t = this.ctx.currentTime + 0.01 + (opts.delay || 0) / 1000;
    try {
      if (name === "diceRoll") SFX.diceRoll(this.ctx, this.sfxBus, t, (opts.dur || 1000) / 1000);
      else SFX[name](this.ctx, this.sfxBus, t);
    } catch (e) { rec.reason = "error"; return false; }
    rec.played = true;
    this.started.push(rec);
    if (this.started.length > 300) this.started.shift();
    return true;
  }

  debug() {
    return {
      hasContext: !!this.ctx,
      state: this.ctx ? this.ctx.state : "none",
      muted: this.muted,
      musicOn: this.musicOn,
      masterGain: this.master ? +this.master.gain.value.toFixed(3) : null,
      musicGain: this.musicBus ? +this.musicBus.gain.value.toFixed(3) : null,
      history: this.history.slice(-80),
      played: this.started.slice(-80).map((r) => r.name),
    };
  }
}

export const gameAudio = new GameAudio();
