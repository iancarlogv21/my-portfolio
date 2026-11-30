// lib/community.ts
// Shared helpers for the sidebar community chat (browser side).

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type ChatMessage = {
  id: number;
  created_at: string;
  nickname: string;
  avatar_seed: string;
  body: string;
  city: string | null;
  country: string | null;
  device: "mobile" | "desktop" | null;
};

export type Profile = { nickname: string; seed: string };

export const NICK_MIN = 2;
export const NICK_MAX = 20;
export const BODY_MAX = 280;

/* ---------- Supabase (public, read + realtime only) ---------- */

let browserClient: SupabaseClient | null | undefined;

/** Returns null when the chat isn't configured, so the widget can hide itself. */
export function getSupabase() {
  if (browserClient !== undefined) return browserClient;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  browserClient = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
  return browserClient;
}

/* ---------- Avatars ---------- */
// Original monochrome characters drawn from a seed: same seed, same face.

function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

const avatarCache = new Map<string, string>();

export function avatarSvg(seed: string) {
  const r = rng(seed);
  const pick = <T,>(list: T[]) => list[Math.floor(r() * list.length)];

  // 1 in 4 characters are inverted (dark face, light features)
  const dark = r() < 0.25;
  const bg = dark ? pick(["#18181b", "#27272a", "#3f3f46"]) : pick(["#f4f4f5", "#e4e4e7", "#d4d4d8", "#fafafa"]);
  const ink = dark ? "#fafafa" : "#18181b";
  const soft = dark ? "#71717a" : "#a1a1aa";

  const tilt = Math.round((r() - 0.5) * 16);
  const dx = Math.round((r() - 0.5) * 6);
  const dy = Math.round((r() - 0.5) * 4);
  const gap = 9 + Math.floor(r() * 4);

  const eyes = pick([
    // dots
    `<circle cx="${32 - gap}" cy="29" r="3.2" fill="${ink}"/><circle cx="${32 + gap}" cy="29" r="3.2" fill="${ink}"/>`,
    // tall ovals
    `<ellipse cx="${32 - gap}" cy="29" rx="2.4" ry="4" fill="${ink}"/><ellipse cx="${32 + gap}" cy="29" rx="2.4" ry="4" fill="${ink}"/>`,
    // happy arcs
    `<path d="M${29 - gap} 30 q3 -5 6 0 M${29 + gap} 30 q3 -5 6 0" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    // wink
    `<circle cx="${32 - gap}" cy="29" r="3.2" fill="${ink}"/><path d="M${29 + gap} 29 h6" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`,
    // square pixels
    `<rect x="${29 - gap}" y="26" width="6" height="6" rx="1.2" fill="${ink}"/><rect x="${29 + gap}" y="26" width="6" height="6" rx="1.2" fill="${ink}"/>`,
    // sleepy lines
    `<path d="M${29 - gap} 29 h6 M${29 + gap} 29 h6" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`,
  ]);

  const mouth = pick([
    `<path d="M26 40 q6 6 12 0" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    `<path d="M27 41 h10" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`,
    `<circle cx="32" cy="41" r="2.8" fill="${ink}"/>`,
    `<path d="M25 39 q7 9 14 0 z" fill="${ink}"/>`,
    `<path d="M27 42 q2.5 -3 5 0 q2.5 3 5 0" stroke="${ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  ]);

  const extra = pick([
    "",
    "",
    // glasses
    `<g stroke="${ink}" stroke-width="1.8" fill="none"><circle cx="${32 - gap}" cy="29" r="6"/><circle cx="${32 + gap}" cy="29" r="6"/><path d="M${38 - gap} 29 h${2 * gap - 12}"/></g>`,
    // blush
    `<circle cx="${30 - gap - 2}" cy="37" r="2.6" fill="${soft}" opacity=".6"/><circle cx="${34 + gap + 2}" cy="37" r="2.6" fill="${soft}" opacity=".6"/>`,
    // antenna
    `<path d="M32 18 v-5" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/><circle cx="32" cy="12" r="2.2" fill="${ink}"/>`,
    // brows
    `<path d="M${28 - gap} 21 l6 -1.5 M${30 + gap} 19.5 l6 1.5" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`,
    // freckles
    `<g fill="${soft}"><circle cx="${29 - gap}" cy="36" r="1"/><circle cx="${32 - gap}" cy="37.5" r="1"/><circle cx="${32 + gap}" cy="37.5" r="1"/><circle cx="${35 + gap}" cy="36" r="1"/></g>`,
  ]);

  // Subtle "hair" or ring shape behind the face
  const top = pick([
    "",
    `<path d="M14 22 q18 -18 36 0" stroke="${soft}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    `<circle cx="32" cy="32" r="27" stroke="${soft}" stroke-width="1.5" fill="none" stroke-dasharray="2 4"/>`,
  ]);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="${bg}"/>${top}<g transform="translate(${dx} ${dy}) rotate(${tilt} 32 32) translate(32 34) scale(1.3) translate(-32 -34)">${extra}${eyes}${mouth}</g></svg>`;
}

/** Data URI for an avatar (cached per seed). */
export function avatarUri(seed: string) {
  let uri = avatarCache.get(seed);
  if (!uri) {
    uri = `data:image/svg+xml;utf8,${encodeURIComponent(avatarSvg(seed))}`;
    avatarCache.set(seed, uri);
  }
  return uri;
}

/* ---------- Profile (nickname + avatar seed, saved in the browser) ---------- */

const ADJECTIVES = ["Curious", "Sunny", "Quiet", "Swift", "Clever", "Cosmic", "Brave", "Chill", "Lucky", "Witty", "Bright", "Calm"];
const NOUNS = ["Otter", "Falcon", "Panda", "Comet", "Fox", "Koala", "Pixel", "Tiger", "Owl", "Lynx", "Mango", "Rocket"];

export function randomSeed() {
  return Math.random().toString(36).slice(2, 10);
}

export function randomNickname() {
  const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
  return `${pick(ADJECTIVES)} ${pick(NOUNS)}`;
}

const PROFILE_KEY = "community_profile";

export function loadProfile(): Profile {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) ?? "null");
    if (saved?.nickname && saved?.seed) return saved;
  } catch {}
  const fresh = { nickname: randomNickname(), seed: randomSeed() };
  saveProfile(fresh);
  return fresh;
}

export function saveProfile(profile: Profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {}
}

/** Letters, numbers, spaces and . _ - only. */
export function cleanNickname(value: string) {
  return value.replace(/[^\p{L}\p{N} ._-]/gu, "").replace(/\s+/g, " ").trim().slice(0, NICK_MAX);
}

/* ---------- Formatting ---------- */

export function timeAgo(iso: string) {
  const s = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 45) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${Math.max(1, m)}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return d < 7 ? `${d}d ago` : new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
