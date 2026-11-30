// lib/ph-geo.ts
// Server-only: figure out a chat sender's city (shown as "City, CC", e.g. "San Fernando, PH").

import { PH_SUBDIVISIONS } from "@/data/ph-provinces";

export type Geo = { country: string | null; regionCode: string; city: string | null };

/** The label stored with a message: the city, or the province when the city is unknown (PH only). */
export function placeLabel({ country, regionCode, city }: Geo) {
  const name = city?.replace(/^City of /i, "").trim();
  if (name) return name;
  if (country !== "PH") return null;
  // Some lookups only give the province code (e.g. "PAM")
  return PH_SUBDIVISIONS[regionCode.toUpperCase()] ?? null;
}

const isPublicIp = (ip: string) =>
  !!ip && ip !== "unknown" && !/^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::1$|fc|fd|fe80)/i.test(ip);

/**
 * Fallback when Vercel's geo headers are missing (local development):
 * asks a free IP geolocation service. Returns null on any failure.
 */
export async function lookupGeo(ip: string): Promise<Geo | null> {
  try {
    const target = isPublicIp(ip) ? encodeURIComponent(ip) : "";
    const res = await fetch(`https://ipwho.is/${target}?fields=success,country_code,region_code,city`, {
      signal: AbortSignal.timeout(1500),
    });
    const j = (await res.json()) as { success?: boolean; country_code?: string; region_code?: string; city?: string };
    if (!j.success) return null;
    return { country: j.country_code ?? null, regionCode: j.region_code ?? "", city: j.city ?? null };
  } catch {
    return null;
  }
}
