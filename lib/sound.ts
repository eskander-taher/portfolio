/**
 * The score: music made live with the Web Audio API (no audio files), all in D dorian so
 * everything the visitor does plays in tune with everything else.
 *
 * - A pad holds one chord per section; scrolling from section to section walks the
 *   page's chord progression, and scroll speed opens its filter and brings in air.
 * - Moving the pointer makes the particle world sparkle with notes from the current
 *   chord, panned to where the pointer is.
 * - Hovers and clicks pluck chord notes pitched by the pointer's position, so sweeping
 *   across the menu plays a phrase. Everything shares one reverb and one echo.
 *
 * Off until the visitor turns it on; the choice is remembered.
 */

const KEY = "eskander.sound";

/** Written by the smooth scroller every frame; read by the score. */
export const scene = { velocity: 0 };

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

let on = false;
let initialised = false;
const listeners = new Set<() => void>();

let ctx: AudioContext | null = null;
let master: GainNode;
let fx: GainNode; // send to the reverb and the echo
let noise: AudioBuffer;
let padFilter: BiquadFilterNode;
let pad: OscillatorNode[][] = [];
let shimmer: GainNode;
let wind: GainNode;
let windBand: BiquadFilterNode;
let loop = 0;
let chord = DM9;
let section = "top";
let energy = 0; // pointer movement, 0..1
let pointerX = 0.5;
let lastPointer = { x: 0, y: 0, t: 0 };
let lastHover = 0;
let lastCount = 0;
let swellUntil = 0; // the filter belongs to a section swell until then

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
  limiter.threshold.value = -14;
  limiter.knee.value = 8;
  limiter.ratio.value = 4;
  limiter.connect(c.destination);
  master = c.createGain();
  master.gain.value = 0;
  master.connect(limiter);

  // One room for everything: a long dark reverb, plus a dotted echo for the plucks.
  const verb = c.createConvolver();
  verb.buffer = impulse(c, 4.5, 2.8);
  const verbTone = c.createBiquadFilter();
  verbTone.type = "lowpass";
  verbTone.frequency.value = 5200;
  const wet = c.createGain();
  wet.gain.value = 0.55;
  verb.connect(verbTone).connect(wet).connect(master);

  const echo = c.createDelay(1);
  echo.delayTime.value = 0.375;
  const feedback = c.createGain();
  feedback.gain.value = 0.32;
  const echoTone = c.createBiquadFilter();
  echoTone.type = "lowpass";
  echoTone.frequency.value = 2600;
  const echoOut = c.createGain();
  echoOut.gain.value = 0.28;
  echo.connect(echoTone).connect(feedback).connect(echo);
  echoTone.connect(echoOut).connect(master);
  echoOut.connect(verb);

  fx = c.createGain();
  fx.connect(verb);
  fx.connect(echo);

  noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const n = noise.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;

  // The pad: five voices, each a detuned saw and triangle pair that breathes on its own
  // slow cycle, through one warm low-pass.
  padFilter = c.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 520;
  padFilter.Q.value = 0.8;
  const padGain = c.createGain();
  padGain.gain.value = 0.2;
  padFilter.connect(padGain);
  padGain.connect(master);
  padGain.connect(verb);
  const levels = [0.5, 0.22, 0.16, 0.12, 0.08];
  pad = chord.map((semi, i) => {
    const g = c.createGain();
    g.gain.value = levels[i];
    g.connect(padFilter);
    const oscs = (
      [
        ["sawtooth", -9],
        ["sawtooth", 9],
        ["triangle", 0],
      ] as const
    ).map(([type, cents]) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = hz(semi);
      o.detune.value = cents;
      const og = c.createGain();
      og.gain.value = type === "triangle" ? 0.9 : 0.25;
      o.connect(og).connect(g);
      o.start();
      return o;
    });
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.04 + i * 0.023;
    const depth = c.createGain();
    depth.gain.value = levels[i] * 0.5;
    lfo.connect(depth).connect(g.gain);
    lfo.start();
    return oscs;
  });

  // Shimmer: high partials of the chord, almost all reverb; rises at the interlude.
  shimmer = c.createGain();
  shimmer.gain.value = 0;
  shimmer.connect(verb);
  [26, 31, 33, 38].forEach((semi, i) => {
    const o = c.createOscillator();
    o.frequency.value = hz(semi + 24);
    const vib = c.createOscillator();
    vib.frequency.value = 0.2 + i * 0.07;
    const vibDepth = c.createGain();
    vibDepth.gain.value = 3;
    vib.connect(vibDepth).connect(o.frequency);
    o.connect(shimmer);
    o.start();
    vib.start();
  });

  // Air: band-passed noise that rises with scroll speed.
  const src = c.createBufferSource();
  src.buffer = noise;
  src.loop = true;
  windBand = c.createBiquadFilter();
  windBand.type = "bandpass";
  windBand.frequency.value = 350;
  windBand.Q.value = 0.9;
  wind = c.createGain();
  wind.gain.value = 0.008;
  src.connect(windBand).connect(wind);
  wind.connect(master);
  wind.connect(verb);
  src.start();
  return true;
}

/** Glides the pad to the chord of a section, with a swell as it arrives. */
function retune() {
  if (!ctx) return;
  const t = ctx.currentTime;
  pad.forEach((oscs, i) => oscs.forEach((o) => o.frequency.setTargetAtTime(hz(chord[i]), t, 0.7)));
  padFilter.frequency.cancelScheduledValues(t);
  padFilter.frequency.setTargetAtTime(1500, t, 0.25);
  swellUntil = t + 0.9;
  shimmer.gain.setTargetAtTime(section === "interlude" ? 0.06 : 0.008, t, 1.2);
}

/** Every 60 ms: the pad and the air follow scroll speed, the pointer makes sparkles. */
function follow() {
  if (!ctx) return;
  const t = ctx.currentTime;
  const speed = Math.min(Math.abs(scene.velocity) / 40, 1);
  if (t > swellUntil) padFilter.frequency.setTargetAtTime(520 + speed * 2200, t, 0.4);
  windBand.frequency.setTargetAtTime(320 + speed * 2600, t, 0.3);
  wind.gain.setTargetAtTime(0.006 + speed * 0.06, t, 0.3);
  energy *= 0.86;
  if (Math.random() < energy * 0.55) sparkle();
}

function start() {
  if (!ctx && !build()) return Promise.resolve();
  const c = ctx!;
  const resumed = c.resume();
  master.gain.cancelScheduledValues(c.currentTime);
  master.gain.setTargetAtTime(0.5, c.currentTime, 0.8);
  retune();
  window.clearInterval(loop);
  loop = window.setInterval(follow, 60);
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

/** The section in the middle of the screen: the pad moves to its chord. */
export function setScoreSection(id: string) {
  if (id === section) return;
  section = id;
  chord = CHORDS[id] ?? chord;
  if (ready()) {
    retune();
    playWhoosh();
  }
}

/** The pointer moved: faster movement, more sparkles; position sets their pan. */
export function trackPointer(x: number, y: number) {
  const now = performance.now();
  const dt = Math.max(now - lastPointer.t, 1);
  const v = Math.hypot(x - lastPointer.x, y - lastPointer.y) / dt; // px per ms
  lastPointer = { x, y, t: now };
  pointerX = x / window.innerWidth;
  energy = Math.min(1, energy + v * 0.04);
}

const ready = () => on && ctx !== null && ctx.state === "running";

type Note = {
  freq: number;
  at?: number;
  type?: OscillatorType;
  gain?: number;
  attack?: number;
  decay?: number;
  pan?: number;
  send?: number;
  /** Extra partial: frequency multiple and level, for a bell or a pluck body. */
  partial?: [number, number];
};

/** One enveloped note into the master and the shared room. */
function note({ freq, at = 0, type = "sine", gain = 0.03, attack = 0.005, decay = 0.6, pan = 0, send = 1, partial }: Note) {
  const c = ctx!;
  const t = c.currentTime + at;
  const env = c.createGain();
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(gain, t + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  const panner = c.createStereoPanner();
  panner.pan.value = Math.max(-1, Math.min(1, pan));
  env.connect(panner);
  panner.connect(master);
  const s = c.createGain();
  s.gain.value = send;
  panner.connect(s).connect(fx);
  const parts: [number, number][] = partial ? [[1, 1], partial] : [[1, 1]];
  for (const [mult, level] of parts) {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.value = freq * mult;
    const og = c.createGain();
    og.gain.value = level;
    o.connect(og).connect(env);
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  }
}

/** A burst of filtered noise: the click of a pluck, or a breath. */
function air(at: number, from: number, to: number, length: number, gain: number) {
  const c = ctx!;
  const t = c.currentTime + at;
  const src = c.createBufferSource();
  src.buffer = noise;
  const band = c.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.9;
  band.frequency.setValueAtTime(from, t);
  band.frequency.exponentialRampToValueAtTime(to, t + length);
  const g = c.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + length * 0.35);
  g.gain.linearRampToValueAtTime(0, t + length);
  src.connect(band).connect(g);
  g.connect(master);
  g.connect(fx);
  src.start(t, Math.random());
  src.stop(t + length + 0.05);
}

/** A glint from the particles, high in the current chord. */
function sparkle() {
  note({
    freq: tone(Math.floor(Math.random() * 8), 3),
    gain: 0.006 + Math.random() * 0.006,
    decay: 0.9,
    pan: pointerX * 2 - 1,
    send: 1.4,
    partial: [3.01, 0.15],
  });
}

/** Hovering something clickable: a soft blip, pitched by where the pointer is. */
export function playHover(x: number) {
  if (!ready()) return;
  const now = ctx!.currentTime;
  if (now - lastHover < 0.045) return;
  lastHover = now;
  note({ freq: tone(x * 7, 2), gain: 0.014, decay: 0.16, pan: x * 1.6 - 0.8, send: 0.5 });
}

/** A click: a plucked chord note. The main buttons ring a bell chord instead. */
export function playClick(x: number, strong = false) {
  if (!ready()) return;
  if (strong) return playChime();
  air(0, 3000, 1800, 0.03, 0.02);
  note({ freq: tone(x * 7, 1), type: "triangle", gain: 0.05, decay: 0.45, pan: x * 1.6 - 0.8, partial: [2, 0.3] });
}

/** Air moving past: arriving in a new section. */
export function playWhoosh() {
  if (!ready()) return;
  air(0, 220, 1900, 0.8, 0.045);
}

/** A rising bell chord: the main buttons, and anything that just worked. */
export function playChime(at = 0) {
  if (!ready()) return;
  [0, 1, 2, 4].forEach((i, n) =>
    note({ freq: tone(i, 2), at: at + n * 0.06, gain: 0.028, decay: 2.2, pan: (n - 1.5) * 0.3, partial: [2.01, 0.25] }),
  );
}

/** The curtain lifts: a deep breath down to the root, then the chord blooms open. */
export function playLaunch() {
  if (!ready()) return;
  const c = ctx!;
  const t = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  o.frequency.setValueAtTime(hz(12), t);
  o.frequency.exponentialRampToValueAtTime(hz(0), t + 0.9);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.16, t + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  o.connect(g);
  g.connect(master);
  g.connect(fx);
  o.start(t);
  o.stop(t + 2.3);
  air(0, 400, 3200, 1.2, 0.05);
  [0, 1, 2, 3, 4, 5].forEach((i) =>
    note({ freq: tone(i, 2), at: 0.35 + i * 0.09, gain: 0.022, decay: 2.6, pan: (i - 2.5) * 0.25, partial: [2.01, 0.2] }),
  );
}

/** The quick menu opens: glass sliding up, a rising fifth. */
export function playOpen() {
  if (!ready()) return;
  air(0, 600, 4200, 0.35, 0.035);
  note({ freq: tone(0, 2), gain: 0.022, decay: 0.5, partial: [3, 0.1] });
  note({ freq: tone(2, 2), at: 0.07, gain: 0.022, decay: 0.7, partial: [3, 0.1] });
}

/** …and closes: the same, falling. */
export function playClose() {
  if (!ready()) return;
  air(0, 3200, 500, 0.3, 0.025);
  note({ freq: tone(2, 2), gain: 0.016, decay: 0.35 });
  note({ freq: tone(0, 1), at: 0.06, gain: 0.016, decay: 0.5 });
}

/** Something done (copied, sent): a short major lift. */
export function playSuccess() {
  if (!ready()) return;
  note({ freq: tone(1, 2), gain: 0.03, decay: 0.5, partial: [2, 0.2] });
  note({ freq: tone(4, 2), at: 0.09, gain: 0.03, decay: 1.4, partial: [2, 0.2] });
}

/** Data moving: three quick filtered blips, like a request and its answer. */
function blips(at: number) {
  [5, 7, 6].forEach((i, n) =>
    note({ freq: tone(i, 3), at: at + n * 0.055, type: "square", gain: 0.006, decay: 0.05, pan: 0.4 - n * 0.4, send: 0.6 }),
  );
}

/** One step of the AI lab: a rising line; the tools call out; going live resolves. */
export function playStep(step: number) {
  if (!ready()) return;
  note({ freq: tone(step * 2, 1), type: "triangle", gain: 0.045, decay: 0.9, partial: [2, 0.25] });
  if (step === 1 || step === 2) blips(0.12);
  if (step === 4) playChime(0.15);
}

/** Numbers counting up: a fast run of rising ticks. */
export function playCount() {
  if (!ready()) return;
  const now = ctx!.currentTime;
  if (now - lastCount < 0.4) return;
  lastCount = now;
  for (let i = 0; i < 10; i++) {
    note({ freq: tone(i, 2), at: i * 0.07 * (1 + i * 0.08), gain: 0.012, decay: 0.12, pan: (i / 9) * 1.2 - 0.6, send: 0.5 });
  }
}

/** A skill group filling its bars: an arpeggio up the chord. */
export function playArp(at = 0) {
  if (!ready()) return;
  for (let i = 0; i < 4; i++) note({ freq: tone(i, 2), at: at + i * 0.08, gain: 0.014, decay: 0.5, send: 0.9 });
}
