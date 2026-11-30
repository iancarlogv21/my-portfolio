// app/api/community/route.ts
// Receives community chat messages, validates and cleans them, then saves them
// with the Supabase secret key (visitors can't write to the table directly).

import { createClient } from "@supabase/supabase-js";
import { lookupGeo, placeLabel, type Geo } from "@/lib/ph-geo";

export const runtime = "nodejs";

const NICK_MIN = 2;
const NICK_MAX = 20;
const BODY_MAX = 280;

// Best-effort per-instance rate limits
const MIN_GAP_MS = 3000; // at most one message every 3 seconds
const WINDOW_MS = 10 * 60 * 1000;
const WINDOW_LIMIT = 15; // and 15 messages per 10 minutes
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  const tooSoon = recent.length > 0 && now - recent[recent.length - 1] < MIN_GAP_MS;
  if (tooSoon || recent.length >= WINDOW_LIMIT) return true;
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

// Masked rather than rejected, so conversation keeps flowing.
const BLOCKED = [
  "fuck", "shit", "bitch", "asshole", "bastard", "dick", "pussy", "cunt", "nigga", "nigger", "slut", "whore",
  "putang", "puta", "tangina", "tang ina", "gago", "gaga", "ulol", "bobo", "tanga", "kupal", "pakyu", "tarantado",
  "leche", "punyeta", "hayop ka", "pokpok", "kantot", "jakol", "tite", "puke",
];
const blockedRe = new RegExp(`(${BLOCKED.map((w) => w.replace(/\s+/g, "\\s*")).join("|")})`, "gi");

function cleanBody(text: string) {
  return text
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/(https?:\/\/|www\.)\S+/gi, "[link]")
    .replace(blockedRe, (m) => m[0] + "*".repeat(Math.max(1, m.length - 1)))
    .slice(0, BODY_MAX);
}

function cleanNickname(text: string) {
  return text
    .replace(/[^\p{L}\p{N} ._-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(blockedRe, (m) => m[0] + "*".repeat(Math.max(1, m.length - 1)))
    .slice(0, NICK_MAX);
}

function decodeHeader(value: string | null) {
  if (!value) return null;
  try {
    return decodeURIComponent(value).slice(0, 60);
  } catch {
    return value.slice(0, 60);
  }
}

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) {
    return Response.json({ error: "Chat is not configured yet." }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Slow down a little — try again in a few seconds." }, { status: 429 });
  }

  let payload: { nickname?: unknown; seed?: unknown; body?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const nickname = typeof payload.nickname === "string" ? cleanNickname(payload.nickname) : "";
  const seed = typeof payload.seed === "string" ? payload.seed.replace(/[^a-z0-9]/gi, "").slice(0, 40) : "";
  const body = typeof payload.body === "string" ? cleanBody(payload.body) : "";

  if (nickname.length < NICK_MIN) {
    return Response.json({ error: `Nickname needs at least ${NICK_MIN} characters.` }, { status: 400 });
  }
  if (!seed || !body) {
    return Response.json({ error: "Message can't be empty." }, { status: 400 });
  }

  // Location: Vercel's edge headers in production, an IP lookup as fallback (local dev).
  // Philippines → province (e.g. "Pampanga"); elsewhere → city.
  const countryRaw = request.headers.get("x-vercel-ip-country");
  let geo: Geo | null =
    countryRaw && /^[A-Z]{2}$/.test(countryRaw)
      ? {
          country: countryRaw,
          regionCode: request.headers.get("x-vercel-ip-country-region") ?? "",
          city: decodeHeader(request.headers.get("x-vercel-ip-city")),
        }
      : null;
  if (!geo) geo = await lookupGeo(ip);
  const country = geo?.country && /^[A-Z]{2}$/.test(geo.country) ? geo.country : null;
  const city = geo ? placeLabel(geo)?.slice(0, 60) ?? null : null;
  const ua = request.headers.get("user-agent") ?? "";
  const device = /Mobi|Android|iPhone|iPad/i.test(ua) ? "mobile" : "desktop";

  const supabase = createClient(url, secret, { auth: { persistSession: false } });
  const { data, error } = await supabase
    .from("chat_messages")
    .insert({ nickname, avatar_seed: seed, body, city, country, device })
    .select()
    .single();

  if (error) {
    console.error("[community] insert failed", error.message);
    return Response.json({ error: "Couldn't send right now. Please try again." }, { status: 500 });
  }

  return Response.json({ message: data });
}
