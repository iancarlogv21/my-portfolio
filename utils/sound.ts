// utils/sound.ts
// UI sounds played through the Web Audio API: each file is downloaded and
// decoded once, then plays instantly from memory (no per-click loading lag).

type SoundType = "click" | "switch";

const FILES: Record<SoundType, string> = {
  click: "/sounds/click.mp3",
  switch: "/sounds/switch.mp3",
};

const VOLUME = 0.2;
// Ignore repeats within this window: mobile touch + click double-fire, and buttons
// that also call playSound() in onClick right after the global press sound
const THROTTLE_MS = 150;

let ctx: AudioContext | null = null;
let gain: GainNode | null = null;
const buffers: Partial<Record<SoundType, AudioBuffer>> = {};
const loading: Partial<Record<SoundType, Promise<void>>> = {};
let lastPlayedTime = 0;

function getContext() {
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  gain = ctx.createGain();
  gain.gain.value = VOLUME;
  gain.connect(ctx.destination);
  return ctx;
}

function load(type: SoundType) {
  const context = getContext();
  if (!context || buffers[type]) return Promise.resolve();
  loading[type] ??= fetch(FILES[type])
    .then((res) => res.arrayBuffer())
    .then((data) => context.decodeAudioData(data))
    .then((buffer) => {
      buffers[type] = buffer;
    })
    .catch(() => {
      delete loading[type];
    });
  return loading[type]!;
}

/** Fallback for browsers without Web Audio. */
function playWithAudioElement(type: SoundType) {
  try {
    const audio = new Audio(FILES[type]);
    audio.volume = VOLUME;
    audio.play().catch(() => {});
  } catch {}
}

/** Preload and decode sounds early so the first click is instant too. */
export function preloadSounds() {
  if (typeof window === "undefined") return;
  (Object.keys(FILES) as SoundType[]).forEach((t) => load(t));
}

export const playSound = (type: SoundType) => {
  if (typeof window === "undefined") return;

  try {
    if (localStorage.getItem("portfolio_muted") === "true") return;
  } catch {}

  const now = Date.now();
  if (now - lastPlayedTime < THROTTLE_MS) return;
  lastPlayedTime = now;

  const context = getContext();
  if (!context || !gain) return playWithAudioElement(type);

  // Browsers start audio "suspended" until a user gesture; this click is one
  if (context.state === "suspended") context.resume().catch(() => {});

  const buffer = buffers[type];
  if (!buffer) {
    // Not decoded yet (very first click): play via <audio> and finish loading
    playWithAudioElement(type);
    load(type);
    return;
  }

  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(gain);
  source.start();
};
