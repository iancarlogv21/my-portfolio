// utils/sound.ts
// UI sounds made live in the browser with the Web Audio API: short bursts of filtered
// noise and soft sine tones, so there is no file to download and nothing to decode.
// The recipes follow the MIT-licensed Cuelume library (tick, press, release, chime).
//
//   hover   → tick     (mouse only, once per button)
//   press   → mouse button goes down
//   release → mouse button comes up
//   click   → press + release together (touch, keyboard, and code that calls playSound)
//   sound on/off → chime going up / the same chime going down

type SoundType = "click";

type Layer =
  | { kind: "noise"; freq: number; q: number; peak: number; decay: number; offset?: number; attack?: number }
  | { kind: "tone"; freq: number; peak: number; decay: number; offset?: number; attack?: number };

const ATTACK = 0.001;

const TICK: Layer[] = [
  { kind: "noise", freq: 5400, q: 1.8, peak: 0.14, decay: 0.018 },
  { kind: "tone", freq: 2600, peak: 0.018, decay: 0.012 },
];
const PRESS: Layer[] = [{ kind: "noise", freq: 1700, q: 1.4, peak: 0.13, decay: 0.02 }];
const RELEASE: Layer[] = [
  { kind: "noise", freq: 4600, q: 1.8, peak: 0.12, decay: 0.016 },
  { kind: "tone", freq: 3200, peak: 0.02, decay: 0.05, offset: 0.006 },
];
// Two soft bell notes (C6 → G6) with a short, dark echo
const CHIME_ON: Layer[] = [
  { kind: "tone", freq: 1046.5, peak: 0.09, decay: 0.22, attack: 0.006 },
  { kind: "tone", freq: 1568, peak: 0.08, decay: 0.26, attack: 0.006, offset: 0.09 },
];
const CHIME_OFF: Layer[] = [
  { kind: "tone", freq: 1568, peak: 0.07, decay: 0.18, attack: 0.006 },
  { kind: "tone", freq: 1046.5, peak: 0.065, decay: 0.24, attack: 0.006, offset: 0.09 },
];
const ECHO = { delay: 0.12, feedback: 0.25, wet: 0.18, lowpass: 4000 };

// Overall levels (lower = softer)
const HOVER_VOLUME = 1.5;
const CLICK_VOLUME = 1.8;
const CHIME_VOLUME = 2.2;

// Ignore repeats within this window: touch + click double-fire, and buttons that
// also call playSound() in onClick right after the global sound
const THROTTLE_MS = 150;
const HOVER_THROTTLE_MS = 150; // sweeping across a row of buttons stays calm
// After a mouse press, the click that follows already has its sound
const PRESS_COVERS_CLICK_MS = 800;

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;
let lastPlayed = 0;
let lastHover = 0;
let lastPress = 0;

function muted() {
  try {
    return localStorage.getItem("portfolio_muted") === "true";
  } catch {
    return false;
  }
}

function getContext() {
  if (ctx) return ctx;
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  return ctx;
}

function render(context: AudioContext, layers: Layer[], volume: number, echo?: typeof ECHO) {
  const t = context.currentTime;
  const out = context.createGain();
  out.gain.value = volume;
  out.connect(context.destination);

  // Optional echo: a few quiet, darker repeats that fade out
  const echoNodes: AudioNode[] = [];
  if (echo) {
    const delay = context.createDelay(1);
    delay.delayTime.value = echo.delay;
    const tone = context.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = echo.lowpass;
    const feedback = context.createGain();
    feedback.gain.value = echo.feedback;
    const wet = context.createGain();
    wet.gain.value = echo.wet;
    out.connect(delay);
    delay.connect(tone).connect(feedback).connect(delay);
    tone.connect(wet).connect(context.destination);
    echoNodes.push(delay, tone, feedback, wet);
  }

  for (const layer of layers) {
    const start = t + (layer.offset ?? 0);
    const attack = layer.attack ?? ATTACK;
    const env = context.createGain();
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(layer.peak, start + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, start + attack + layer.decay);
    env.connect(out);
    const end = start + attack + layer.decay + 0.03;

    if (layer.kind === "noise") {
      if (!noise) {
        noise = context.createBuffer(1, Math.floor(context.sampleRate * 0.1), context.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      const src = context.createBufferSource();
      src.buffer = noise;
      const band = context.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = layer.freq;
      band.Q.value = layer.q;
      src.connect(band).connect(env);
      src.start(start);
      src.stop(end);
    } else {
      const osc = context.createOscillator();
      osc.type = "sine";
      osc.frequency.value = layer.freq;
      osc.connect(env);
      osc.start(start);
      osc.stop(end);
    }
  }
  setTimeout(() => {
    out.disconnect();
    echoNodes.forEach((n) => n.disconnect());
  }, echo ? 1400 : 200);
}

/** Plays now, or right after the browser lets audio start (first click or key press). */
function play(layers: Layer[], volume: number, echo?: typeof ECHO) {
  const context = getContext();
  if (!context) return;
  if (context.state === "running") render(context, layers, volume, echo);
  else context.resume().then(() => render(context, layers, volume, echo), () => {});
}

/** Creates the audio context early so the first sound starts without delay. */
export function preloadSounds() {
  getContext();
}

/** Mouse button down on something clickable. */
export function playPress() {
  if (muted()) return;
  lastPress = lastPlayed = Date.now();
  play(PRESS, CLICK_VOLUME);
}

/** Mouse button up after a press on something clickable. */
export function playRelease() {
  if (muted()) return;
  play(RELEASE, CLICK_VOLUME);
}

export const playSound = (type: SoundType) => {
  if (typeof window === "undefined" || muted()) return;
  const now = Date.now();
  if (type === "click" && now - lastPress < PRESS_COVERS_CLICK_MS) return;
  if (now - lastPlayed < THROTTLE_MS) return;
  lastPlayed = now;
  if (type === "click") play([...PRESS, ...RELEASE.map((l) => ({ ...l, offset: (l.offset ?? 0) + 0.045 }))], CLICK_VOLUME);
};

/** The sound on/off button: a chime going up when sound comes on, down when it goes off.
 *  Plays even while muting, so turning sound off is confirmed. */
export function playSoundToggle(on: boolean) {
  if (typeof window === "undefined") return;
  play(on ? CHIME_ON : CHIME_OFF, CHIME_VOLUME, ECHO);
}

/** Mouse enters a button or link. Silent until audio has been allowed by a first click. */
export function playHover() {
  if (typeof window === "undefined" || muted()) return;
  const now = performance.now();
  if (now - lastHover < HOVER_THROTTLE_MS) return;
  lastHover = now;
  const context = getContext();
  if (!context || context.state !== "running") return;
  render(context, TICK, HOVER_VOLUME);
}
