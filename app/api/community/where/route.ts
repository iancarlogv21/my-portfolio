// app/api/community/where/route.ts
// Locations for the community chat's map. Only city-level places, never exact positions.
//   GET                → the visitor's own approximate place (from their IP, like chat messages)
//   GET ?q=San Fernando → map coordinates for a Philippine city name (for recent messages)

import { PH_SUBDIVISIONS } from "@/data/ph-provinces";
import { placeLabel } from "@/lib/ph-geo";

export const runtime = "nodejs";

type Place = { city: string | null; country: string | null; lat: number | null; lng: number | null };

const num = (v: string | null | undefined) => {
  const n = Number(v);
  return v != null && v !== "" && Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
};

function decode(value: string | null) {
  if (!value) return null;
  try {
    return decodeURIComponent(value).slice(0, 60);
  } catch {
    return value.slice(0, 60);
  }
}

const isPublicIp = (ip: string) =>
  !!ip && ip !== "unknown" && !/^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::1$|fc|fd|fe80)/i.test(ip);

async function myPlace(request: Request): Promise<Place> {
  const country = request.headers.get("x-vercel-ip-country");
  if (country && /^[A-Z]{2}$/.test(country)) {
    const city = placeLabel({
      country,
      regionCode: request.headers.get("x-vercel-ip-country-region") ?? "",
      city: decode(request.headers.get("x-vercel-ip-city")),
    });
    return {
      city: city?.slice(0, 60) ?? null,
      country,
      lat: num(request.headers.get("x-vercel-ip-latitude")),
      lng: num(request.headers.get("x-vercel-ip-longitude")),
    };
  }
  // Local development: no Vercel headers, so ask a free IP lookup
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
    const target = isPublicIp(ip) ? encodeURIComponent(ip) : "";
    const res = await fetch(`https://ipwho.is/${target}?fields=success,country_code,region_code,city,latitude,longitude`, {
      signal: AbortSignal.timeout(1500),
    });
    const j = (await res.json()) as {
      success?: boolean; country_code?: string; region_code?: string; city?: string; latitude?: number; longitude?: number;
    };
    if (!j.success) throw new Error();
    const city = placeLabel({ country: j.country_code ?? null, regionCode: j.region_code ?? "", city: j.city ?? null });
    return { city: city ?? null, country: j.country_code ?? null, lat: num(String(j.latitude)), lng: num(String(j.longitude)) };
  } catch {
    return { city: null, country: null, lat: null, lng: null };
  }
}

// City name → coordinates, cached per server instance (OpenStreetMap asks callers to cache)
const cityCache = new Map<string, { lat: number; lng: number } | null>();

async function cityCoords(name: string) {
  const key = name.toLowerCase();
  if (cityCache.has(key)) return cityCache.get(key) ?? null;
  // A province code label (e.g. "Pampanga") geocodes fine too
  const query = PH_SUBDIVISIONS[name.toUpperCase()] ?? name;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=ph&accept-language=en&q=${encodeURIComponent(query)}`,
      { headers: { "User-Agent": "portfolio-community-chat/1.0" }, signal: AbortSignal.timeout(3000) }
    );
    if (!res.ok) return null; // don't cache failures, try again later
    const [hit] = (await res.json()) as { lat?: string; lon?: string }[];
    const coords = hit?.lat && hit?.lon ? { lat: num(hit.lat)!, lng: num(hit.lon)! } : null;
    if (cityCache.size > 2000) cityCache.clear();
    cityCache.set(key, coords);
    return coords;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim().slice(0, 60);
  if (q) {
    if (!/^[\p{L}\p{N} .,'()-]+$/u.test(q)) return Response.json({ error: "Invalid place." }, { status: 400 });
    const coords = await cityCoords(q);
    return Response.json(coords ?? { lat: null, lng: null }, {
      headers: coords ? { "Cache-Control": "public, s-maxage=2592000, max-age=86400" } : {},
    });
  }
  return Response.json(await myPlace(request), { headers: { "Cache-Control": "private, no-store" } });
}
