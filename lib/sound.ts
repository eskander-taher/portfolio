/**
 * The score: music made live with the Web Audio API, no audio files. Everything is in
 * D dorian and shares one room (reverb and echo), so whatever the visitor does plays in
 * tune with everything else.
 *
 * - A soft pad of pure tones holds one chord per section; scrolling between sections
 *   walks the page's chord progression, each arrival swelling in and landing on the
 *   instrument of the section's shape.
 * - Each shape of dots is an instrument: moving through the dots plays it (higher on
 *   the shape, higher notes, panned to where you touch), clicking it strikes a chord.
 * - Scrolling runs a finger over chimes, down or up with the scroll.
 * - Hovers, clicks, typing, menus and the page's moments each have their own sound.
 *
 * The instruments are synthesised once per note into buffers (modal synthesis for the
 * bells, bars and bowl, a plucked-string model for the harp) and cached.
 *
 * Off until the visitor turns it on; the choice is remembered.
 */

const KEY = "eskander.sound";

/**
 * Written by the page every frame, read by the score: scroll speed (Smooth), and how
 * much of the shape of dots is under the pointer and where (the world).
 */
export const scene = { velocity: 0, touch: 0, touchX: 0, touchY: 0, shape: "mind" };

const D2 = 73.42;
const hz = (semitones: number) => D2 * 2 ** (semitones / 12);

// Chords in semitones above D2, five voices each: bass first.
const DM9 = [0, 12, 15, 19, 26];
const BBMAJ9 = [-4, 12, 15, 19, 22];
const FMAJ7 = [3, 10, 15, 19, 26];
const CADD9 = [-2, 10, 14, 17, 24];
const GM9 = [5, 15, 20, 24, 31];
const AM7 = [7, 14, 19, 22, 29];
const DSUS2 = [0, 7, 12, 14, 19];

/** One chord per section, in page order: the progression a visitor scrolls through. */
const CHORDS: Record<string, number[]> = {
  top: DM9,
  services: BBMAJ9,
  work: FMAJ7,
  ventures: CADD9,
  impact: GM9,
  lab: AM7,
  skills: BBMAJ9,
  experience: FMAJ7,
  writing: GM9,
  why: DM9,
  process: CADD9,
  interlude: DSUS2,
  faq: BBMAJ9,
  contact: DSUS2,
};

type Instrument = "bell" | "marimba" | "kalimba" | "pluck" | "epiano" | "harp" | "choir" | "bowl" | "mallet";

/** The instrument each shape of dots plays. */
const VOICE: Record<string, Instrument> = {
  mind: "bell",
  lattice: "marimba",
  terrain: "kalimba",
  bars: "pluck",
  knot: "epiano",
  helix: "harp",
  glyph: "choir",
  portal: "bowl",
};

/** Shortest gap between two touch notes, per instrument: long sounds speak less often. */
const GAP: Record<Instrument, number> = {
  bell: 0.11,
  marimba: 0.08,
  kalimba: 0.09,
  pluck: 0.07,
  epiano: 0.1,
  harp: 0.08,
  choir: 0.45,
  bowl: 0.6,
  mallet: 0.06,
};

let on = false;
let initialised = false;
const listeners = new Set<() => void>();

let ctx: AudioContext | null = null;
let master: GainNode;
let fx: GainNode; // send to the reverb and the echo
let padGain: GainNode;
let pad: OscillatorNode[][] = [];
let glow: GainNode; // high partials that brighten while the shape is touched
let loop = 0;
let chord = DM9;
let section = "top";
let energy = 0; // pointer movement, 0..1
let touch = 0; // smoothed scene.touch
let lastPointer = { x: 0, y: 0, t: 0 };
let lastHover = 0;
let lastCount = 0;
let lastTouch = 0;
let lastTouchNote = -1;
let lastGrain = 0;
let grain = 4; // the chime the scroll is on
let arrival = 0;
const cache = new Map<string, AudioBuffer>();
let warming = 0;

const notify = () => listeners.forEach((fn) => fn());

export function subscribeSound(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export const isSoundOn = () => on;

/** Whether the visitor has ever chosen on or off. */
export function hasSoundChoice() {
  try {
    return window.localStorage.getItem(KEY) !== null;
  } catch {
    return true;
  }
}

/** A note of the current chord, counted upward from the voice above the bass. */
function tone(i: number, lift = 2) {
  const upper = chord.slice(1);
  const n = Math.max(0, Math.round(i));
  return hz(upper[n % upper.length] + 12 * (lift + Math.floor(n / upper.length)));
}

// ── Instruments ─────────────────────────────────────────────────────────────────────

type Mode = [ratio: number, amp: number, decay: number];

/** Modal synthesis: a sum of decaying sine partials, the way struck objects ring. */
function modal(sr: number, f: number, modes: Mode[], seconds: number, attack = 0.002) {
  const len = Math.floor(sr * seconds);
  const out = new Float32Array(len);
  for (const [ratio, amp, decay] of modes) {
    const fr = f * ratio;
    if (fr > sr / 2.2) continue;
    const w = (2 * Math.PI * fr) / sr;
    const k = Math.exp(-1 / (decay * sr));
    let env = amp;
    const phase = Math.random() * Math.PI * 2;
    for (let i = 0; i < len; i++) {
      out[i] += Math.sin(w * i + phase) * env;
      env *= k;
    }
  }
  const a = Math.floor(sr * attack);
  for (let i = 0; i < a; i++) out[i] *= i / a;
  return out;
}

/** Karplus–Strong: a burst of noise circulating in a tuned, damped loop, a plucked string. */
function string(sr: number, f: number, seconds: number, brightness: number, sustain: number) {
  const len = Math.floor(sr * seconds);
  const out = new Float32Array(len);
  const period = sr / f - 0.5; // the averaging filter adds half a sample
  const n = Math.ceil(period) + 2;
  // A softer pluck has a duller burst: smooth the noise a few times.
  let burst = Array.from({ length: n }, () => Math.random() * 2 - 1);
  for (let pass = 0; pass < Math.round((1 - brightness) * 6); pass++) {
    burst = burst.map((v, i) => (v + burst[(i + 1) % n]) / 2);
  }
  for (let i = 0; i < n && i < len; i++) out[i] = burst[i];
  const loss = sustain ** (220 / f); // high strings die sooner
  for (let i = n; i < len; i++) {
    const p = i - period;
    const i0 = Math.floor(p);
    const frac = p - i0;
    const a = out[i0] + (out[i0 + 1] - out[i0]) * frac;
    const b = out[i0 - 1] + (out[i0] - out[i0 - 1]) * frac;
    out[i] = ((a + b) / 2) * loss;
  }
  return out;
}

/** Soft "aah": harmonics shaped by the vowel's formants, two voices a few cents apart. */
function voice(sr: number, f: number, seconds: number) {
  const len = Math.floor(sr * seconds);
  const out = new Float32Array(len);
  const formants: [number, number, number][] = [
    [800, 1, 90],
    [1150, 0.5, 110],
    [2900, 0.12, 160],
  ];
  // A gentle vibrato, as a warped clock shared by every harmonic.
  const clock = new Float32Array(len);
  for (let i = 0; i < len; i++) clock[i] = i / sr + (0.004 / (2 * Math.PI * 5.1)) * Math.sin((2 * Math.PI * 5.1 * i) / sr);
  for (const cents of [-6, 6]) {
    const f0 = f * 2 ** (cents / 1200);
    for (let h = 1; h * f0 < 4200; h++) {
      const fh = h * f0;
      const amp = (formants.reduce((s, [fc, a, bw]) => s + a * Math.exp(-(((fh - fc) / bw) ** 2)), 0) + (h === 1 ? 0.3 : 0)) / h ** 0.3;
      if (amp < 0.03) continue; // too quiet to hear: skip the work
      const w = 2 * Math.PI * fh;
      const phase = Math.random() * Math.PI * 2;
      for (let i = 0; i < len; i++) out[i] += amp * Math.sin(w * clock[i] + phase);
    }
  }
  // Breathe in, hold, let go.
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    out[i] *= Math.min(t / 0.45, 1) * Math.min((seconds - t) / 1.2, 1);
  }
  return out;
}

function synth(inst: Instrument, sr: number, f: number) {
  switch (inst) {
    case "bell": // glass: inharmonic partials, a long shimmer
      return modal(sr, f, [[1, 1, 2.6], [2.76, 0.45, 1.5], [5.4, 0.22, 0.8], [8.93, 0.1, 0.45], [13.34, 0.05, 0.25]], 3.4);
    case "marimba": // wood: a deep fundamental, the bar's 4th and 10th partials, a mallet knock
      return modal(sr, f, [[1, 1, 0.75], [3.93, 0.32, 0.18], [9.54, 0.1, 0.05], [16.6, 0.08, 0.008]], 1.3);
    case "kalimba": // a tine: bright attack, a long pure tail
      return modal(sr, f, [[1, 1, 1.5], [2, 0.05, 0.6], [5.92, 0.22, 0.12], [13.1, 0.07, 0.035]], 2.2);
    case "epiano": // a struck tine with its bark, like an electric piano
      return modal(sr, f, [[1, 1, 2], [2, 0.3, 0.7], [3, 0.12, 0.3], [4.02, 0.06, 0.15], [14.1, 0.1, 0.015]], 2.6);
    case "bowl": // two close modes beating slowly, struck softly
      return modal(sr, f, [[1, 1, 6], [1.0032, 0.85, 6], [2.71, 0.35, 3.5], [2.716, 0.3, 3.5], [5.16, 0.1, 1.8]], 6.5, 0.03);
    case "mallet": // the interface's own small wooden tap
      return modal(sr, f, [[1, 1, 0.3], [2.0, 0.18, 0.1], [4.1, 0.05, 0.03]], 0.6);
    case "pluck":
      return string(sr, f, 1.3, 0.85, 0.996);
    case "harp":
      return string(sr, f, 3, 0.45, 0.9985);
    case "choir":
      return voice(sr, f, 3.2);
  }
}

/** The buffer for an instrument at a pitch: synthesised once, then reused. */
function buffer(inst: Instrument, f: number) {
  const key = `${inst}:${f.toFixed(2)}`;
  let b = cache.get(key);
  if (!b) {
    const c = ctx!;
    const data = synth(inst, c.sampleRate, f);
    let peak = 0;
    for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
    const scale = peak > 0 ? 0.9 / peak : 1;
    for (let i = 0; i < data.length; i++) data[i] *= scale;
    b = c.createBuffer(1, data.length, c.sampleRate);
    b.copyToChannel(data, 0);
    cache.set(key, b);
  }
  return b;
}

/**
 * Synthesises, one per idle moment, the notes the visitor is likely to play next: the
 * current shape's instrument over the current chord, and the interface's sounds.
 */
function warm() {
  window.clearTimeout(warming);
  const inst = VOICE[scene.shape] ?? "bell";
  const long = inst === "choir" || inst === "bowl";
  const todo: [Instrument, number][] = [];
  for (let n = 0; n < 9; n++) todo.push([inst, tone(n, long ? 1 : 2)]);
  for (let n = 0; n < 8; n++) todo.push(["mallet", tone(n, 2)], ["bell", tone(n, 2)]);
  const next = () => {
    if (!ctx) return;
    let item = todo.shift();
    while (item && cache.has(`${item[0]}:${item[1].toFixed(2)}`)) item = todo.shift();
    if (!item) return;
    buffer(item[0], item[1]);
    warming = window.setTimeout(next, 30);
  };
  warming = window.setTimeout(next, 30);
}

type Play = { at?: number; gain?: number; pan?: number; send?: number };

/** One note of an instrument into the master and the shared room. */
function play(inst: Instrument, f: number, { at = 0, gain = 0.1, pan = 0, send = 0.8 }: Play = {}) {
  const c = ctx!;
  const t = c.currentTime + at;
  const src = c.createBufferSource();
  src.buffer = buffer(inst, f);
  const g = c.createGain();
  g.gain.value = gain;
  const p = c.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan));
  src.connect(g).connect(p);
  p.connect(master);
  const s = c.createGain();
  s.gain.value = send;
  p.connect(s).connect(fx);
  src.start(t);
}

/** A tiny pure blip, for hovers. */
function blip(f: number, gain: number, pan: number, at = 0) {
  const c = ctx!;
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.frequency.value = f;
  const g = c.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
  const p = c.createStereoPanner();
  p.pan.value = Math.max(-1, Math.min(1, pan));
  o.connect(g).connect(p);
  p.connect(master);
  const s = c.createGain();
  s.gain.value = 0.4;
  p.connect(s).connect(fx);
  o.start(t);
  o.stop(t + 0.16);
}

// ── The room, the pad, the loop ───────────────────────────────────────────────────

/** Reverb tail: stereo noise with an exponential decay. */
function impulse(c: AudioContext, seconds: number, decay: number) {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** decay;
  }
  return buf;
}

function build() {
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return false;
  const c = new AC();
  ctx = c;

  const limiter = c.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.knee.value = 10;
  limiter.ratio.value = 4;
  limiter.connect(c.destination);
  master = c.createGain();
  master.gain.value = 0;
  master.connect(limiter);

  // One room for everything: a long, dark hall and a dotted echo.
  const verb = c.createConvolver();
  verb.buffer = impulse(c, 4.8, 3);
  const verbTone = c.createBiquadFilter();
  verbTone.type = "lowpass";
  verbTone.frequency.value = 4800;
  const wet = c.createGain();
  wet.gain.value = 0.5;
  verb.connect(verbTone).connect(wet).connect(master);

  const echo = c.createDelay(1);
  echo.delayTime.value = 0.375;
  const feedback = c.createGain();
  feedback.gain.value = 0.3;
  const echoTone = c.createBiquadFilter();
  echoTone.type = "lowpass";
  echoTone.frequency.value = 2400;
  const echoOut = c.createGain();
  echoOut.gain.value = 0.22;
  echo.connect(echoTone).connect(feedback).connect(echo);
  echoTone.connect(echoOut).connect(master);
  echoOut.connect(verb);

  fx = c.createGain();
  fx.connect(verb);
  fx.connect(echo);

  // The pad: five voices of pure tones (a sine and its soft octave), each breathing on
  // its own slow cycle. No sawtooth and no filter sweeps: it never growls.
  const padTone = c.createBiquadFilter();
  padTone.type = "lowpass";
  padTone.frequency.value = 1400;
  padGain = c.createGain();
  padGain.gain.value = 0.15;
  padTone.connect(padGain);
  padGain.connect(master);
  padGain.connect(verb);
  const levels = [0.45, 0.24, 0.18, 0.14, 0.1];
  pad = chord.map((semi, i) => {
    const g = c.createGain();
    g.gain.value = levels[i];
    g.connect(padTone);
    const oscs = (
      [
        ["sine", 1, 1],
        ["sine", 1.0029, 0.5],
        ["triangle", 2, 0.08],
      ] as const
    ).map(([type, mult, level]) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = hz(semi) * mult;
      const og = c.createGain();
      og.gain.value = level;
      o.connect(og).connect(g);
      o.start();
      return o;
    });
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.05 + i * 0.021;
    const depth = c.createGain();
    depth.gain.value = levels[i] * 0.45;
    lfo.connect(depth).connect(g.gain);
    lfo.start();
    return oscs;
  });

  // Glow: the chord's high partials, almost all reverb; they brighten while the shape
  // of dots is touched and at the interlude.
  glow = c.createGain();
  glow.gain.value = 0;
  glow.connect(verb);
  [26, 31, 33, 38].forEach((semi, i) => {
    const o = c.createOscillator();
    o.frequency.value = hz(semi + 24);
    const vib = c.createOscillator();
    vib.frequency.value = 0.2 + i * 0.07;
    const vibDepth = c.createGain();
    vibDepth.gain.value = 3;
    vib.connect(vibDepth).connect(o.frequency);
    o.connect(glow);
    o.start();
    vib.start();
  });
  return true;
}

/** Glides the pad to the current chord. */
function retune() {
  if (!ctx) return;
  const t = ctx.currentTime;
  pad.forEach((oscs, i) =>
    oscs.forEach((o, n) => o.frequency.setTargetAtTime(hz(chord[i]) * [1, 1.0029, 2][n], t, 0.8)),
  );
}

/** Every 40 ms: the shape answers the pointer, the scroll runs over the chimes. */
function follow() {
  if (!ctx) return;
  const t = ctx.currentTime;
  energy *= 0.85;
  touch += (scene.touch - touch) * 0.35;

  // The glow and the pad lift while the dots are touched.
  const lift = section === "interlude" ? 0.05 : 0;
  glow.gain.setTargetAtTime(0.004 + touch * 0.05 + lift, t, 0.3);
  padGain.gain.setTargetAtTime(0.15 + touch * 0.05, t, 0.6);

  // Touching the shape plays its instrument; faster movement, more notes.
  const inst = VOICE[scene.shape] ?? "bell";
  if (touch > 0.06 && t - lastTouch > GAP[inst] && Math.random() < touch * (0.15 + energy * 1.1)) {
    lastTouch = t;
    let n = Math.round(((scene.touchY + 1) / 2) * 7);
    if (n === lastTouchNote) n += Math.random() < 0.5 ? -1 : 1;
    lastTouchNote = n;
    const long = inst === "choir" || inst === "bowl";
    play(inst, tone(n, long ? 1 : 2), { gain: (long ? 0.06 : 0.09) * (0.5 + touch), pan: scene.touchX * 0.9, send: 1 });
  }

  // Scrolling runs over chimes: down the scale going down, up going up.
  const speed = Math.min(Math.abs(scene.velocity) / 40, 1);
  if (speed > 0.12 && t - lastGrain > 0.16 - speed * 0.08 && t > arrival) {
    lastGrain = t;
    grain = Math.max(0, Math.min(9, grain + (scene.velocity > 0 ? -1 : 1)));
    if (grain === 0 || grain === 9) grain = 4 + (Math.random() < 0.5 ? -1 : 1);
    play("bell", tone(grain, 2), { gain: 0.018 + speed * 0.02, pan: Math.random() * 1.2 - 0.6, send: 1.2 });
  }
}

function start() {
  if (!ctx && !build()) return Promise.resolve();
  const c = ctx!;
  const resumed = c.resume();
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setTargetAtTime(0.55, c.currentTime, 0.8);
  retune();
  warm();
  window.clearInterval(loop);
  loop = window.setInterval(follow, 40);
  return resumed;
}

function stop() {
  window.clearInterval(loop);
  if (!ctx) return;
  const c = ctx;
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setTargetAtTime(0, c.currentTime, 0.15);
  window.setTimeout(() => !on && void c.suspend(), 800);
}

function save() {
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // ignore
  }
}

/** Must run inside a click or key handler: browsers only start audio on a gesture. */
export function toggleSound() {
  on = !on;
  save();
  // Once the context runs, announce it with the launch chord.
  if (on) void start().then(playLaunch);
  else stop();
  notify();
}

/**
 * Once per page: restore the saved choice. A returning visitor who left sound on hears
 * it from their first click or key press (browsers block audio before that).
 */
export function initSound() {
  if (initialised) return;
  initialised = true;
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem(KEY);
  } catch {
    // ignore
  }
  if (saved === "on") {
    on = true;
    notify();
    const arm = () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      if (on && ctx?.state !== "running") void start();
    };
    window.addEventListener("pointerdown", arm);
    window.addEventListener("keydown", arm);
  }
  document.addEventListener("visibilitychange", () => {
    if (!ctx || !on) return;
    if (document.hidden) stop();
    else void start();
  });
}

const ready = () => on && ctx !== null && ctx.state === "running";

// ── What the page calls ───────────────────────────────────────────────────────────

/**
 * A new section in the middle of the screen: a soft swell rises into its chord, then
 * the section's own instrument (its shape's) plays the chord's first notes.
 */
export function setScoreSection(id: string) {
  if (id === section) return;
  section = id;
  chord = CHORDS[id] ?? chord;
  if (!ready()) return;
  retune();
  const c = ctx!;
  const t = c.currentTime;
  arrival = t + 1.1; // the scroll chimes rest while the section arrives
  // The swell: the new chord's upper voices fading in fast, then cut off.
  chord.slice(1, 4).forEach((semi, i) => {
    const o = c.createOscillator();
    o.frequency.value = hz(semi + 12);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.02, t + 0.75);
    g.gain.linearRampToValueAtTime(0, t + 0.82);
    const p = c.createStereoPanner();
    p.pan.value = (i - 1) * 0.5;
    o.connect(g).connect(p);
    p.connect(master);
    p.connect(fx);
    o.start(t);
    o.stop(t + 0.85);
  });
  // The landing, on the shape the world is turning into by then.
  window.setTimeout(() => {
    if (!ready()) return;
    warm();
    const inst = VOICE[scene.shape] ?? "bell";
    const long = inst === "choir" || inst === "bowl";
    const notes = long ? [0, 2] : [0, 1, 2];
    notes.forEach((n, k) =>
      play(inst, tone(n, long ? 1 : 2), { at: k * (long ? 0.25 : 0.09), gain: long ? 0.07 : 0.06, pan: (k - 1) * 0.4, send: 1 }),
    );
  }, 780);
}

/** The pointer moved: faster movement, livelier shape. */
export function trackPointer(x: number, y: number) {
  const now = performance.now();
  const dt = Math.max(now - lastPointer.t, 1);
  const v = Math.hypot(x - lastPointer.x, y - lastPointer.y) / dt; // px per ms
  lastPointer = { x, y, t: now };
  energy = Math.min(1, energy + v * 0.05);
}

/** A click on the shape of dots: its instrument strikes the whole chord. */
export function playStrike() {
  if (!ready()) return;
  const inst = VOICE[scene.shape] ?? "bell";
  const long = inst === "choir" || inst === "bowl";
  const pan = scene.touchX * 0.8;
  [0, 1, 2, 3].forEach((n, k) =>
    play(inst, tone(n, long ? 1 : 2), { at: k * 0.035, gain: long ? 0.07 : 0.08, pan: pan + (k - 1.5) * 0.15, send: 1.1 }),
  );
}

/** Hovering something clickable: a soft blip, pitched by where the pointer is. */
export function playHover(x: number) {
  if (!ready()) return;
  const now = ctx!.currentTime;
  if (now - lastHover < 0.045) return;
  lastHover = now;
  blip(tone(x * 7, 3), 0.01, x * 1.6 - 0.8);
}

/** A click: a small wooden tap in the chord. The main buttons ring a bell chord. */
export function playClick(x: number, strong = false) {
  if (!ready()) return;
  if (strong) return playChime();
  play("mallet", tone(x * 7, 2), { gain: 0.12, pan: x * 1.6 - 0.8, send: 0.5 });
}

/** A rising bell chord: the main buttons, and anything that just worked. */
export function playChime(at = 0) {
  if (!ready()) return;
  [0, 1, 2, 4].forEach((n, k) => play("bell", tone(n, 2), { at: at + k * 0.06, gain: 0.07, pan: (k - 1.5) * 0.3, send: 1 }));
}

/** Sound switched on, or the curtain lifting: a bowl on the root, a harp blooming up. */
export function playLaunch() {
  if (!ready()) return;
  play("bowl", hz(12), { gain: 0.12, send: 1 });
  play("bowl", hz(19), { at: 0.05, gain: 0.06, send: 1 });
  [0, 1, 2, 3, 4, 5, 6].forEach((n, k) => play("harp", tone(n, 1), { at: 0.25 + k * 0.08, gain: 0.08, pan: (k - 3) * 0.2 }));
}

/** A menu opens: a kalimba's rising fifth. */
export function playOpen() {
  if (!ready()) return;
  play("kalimba", tone(0, 2), { gain: 0.07 });
  play("kalimba", tone(2, 2), { at: 0.07, gain: 0.07 });
}

/** …and closes: the same, falling. */
export function playClose() {
  if (!ready()) return;
  play("kalimba", tone(2, 2), { gain: 0.05 });
  play("kalimba", tone(0, 2), { at: 0.07, gain: 0.05 });
}

/** A fold opens or closes (the FAQ): one marimba step up or down. */
export function playFold(open: boolean) {
  if (!ready()) return;
  play("marimba", tone(open ? 1 : 3, 2), { gain: 0.09 });
  play("marimba", tone(open ? 3 : 1, 2), { at: 0.08, gain: 0.08 });
}

/** A key typed in the quick menu, or a letter typed by the hero: the quietest tap. */
export function playType() {
  if (!ready()) return;
  play("mallet", tone(5 + Math.floor(Math.random() * 4), 2), { gain: 0.035, pan: Math.random() * 0.6 - 0.3, send: 0.3 });
}

/** One item of a list coming alive (the jobs, the promises): a harp note, rising with i. */
export function playNote(i: number) {
  if (!ready()) return;
  play("harp", tone(i, 1), { gain: 0.08, pan: ((i % 5) - 2) * 0.2 });
}

/** Something done (copied, sent): a short major lift. */
export function playSuccess() {
  if (!ready()) return;
  play("bell", tone(1, 2), { gain: 0.07 });
  play("bell", tone(4, 2), { at: 0.09, gain: 0.08 });
}

/** One step of the AI lab: an electric-piano line; tools call out; going live resolves. */
export function playStep(step: number) {
  if (!ready()) return;
  play("epiano", tone(step * 2, 1), { gain: 0.1 });
  if (step === 1 || step === 2) [5, 7, 6].forEach((n, k) => play("pluck", tone(n, 3), { at: 0.12 + k * 0.06, gain: 0.03, pan: 0.4 - k * 0.4 }));
  if (step === 4) playChime(0.15);
}

/** Numbers counting up: a marimba run that speeds up the scale. */
export function playCount() {
  if (!ready()) return;
  const now = ctx!.currentTime;
  if (now - lastCount < 0.4) return;
  lastCount = now;
  for (let i = 0; i < 9; i++) play("marimba", tone(i, 2), { at: i * 0.065 * (1 + i * 0.07), gain: 0.05, pan: (i / 8) * 1.2 - 0.6, send: 0.5 });
}

/** A skill group filling its bars: a marimba arpeggio up the chord. */
export function playArp(at = 0) {
  if (!ready()) return;
  for (let i = 0; i < 4; i++) play("marimba", tone(i, 2), { at: at + i * 0.08, gain: 0.05, send: 0.7 });
}
