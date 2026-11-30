// lib/ph-geo.ts
// Server-only: figure out a chat sender's "Province, PH" (or "City, CC" abroad).

import { PH_CITY_PROVINCES, PH_PROVINCES } from "@/data/ph-locations";
import { PH_SUBDIVISIONS } from "@/data/ph-provinces";

// Geolocation region codes ("03") → dataset region keys ("III")
const REGION_KEYS: Record<string, string> = {
  "00": "NCR", NCR: "NCR", "01": "I", "02": "II", "03": "III", "05": "V", "06": "VI", "07": "VII",
  "08": "VIII", "09": "IX", "10": "X", "11": "XI", "12": "XII", "13": "XIII", "14": "ARMM",
  "15": "CAR", "40": "IV-A", "41": "IV-B",
};

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/^city of /, "")
    .replace(/ city$/, "")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Province name for a Philippine city/town, using the region to break ties. */
function provinceForCity(city: string, regionCode: string) {
  const candidates = PH_CITY_PROVINCES[norm(city)];
  if (!candidates?.length) return null;
  const region = REGION_KEYS[regionCode.replace(/^0?(\d)$/, "0$1")];
  const inRegion = region ? candidates.filter((k) => PH_PROVINCES[k]?.[1] === region) : candidates;
  const key = (inRegion.length ? inRegion : candidates)[0];
  return PH_PROVINCES[key]?.[0] ?? null;
}

export type Geo = { country: string | null; regionCode: string; city: string | null };

/** The label stored with a message: "Pampanga" for PH, otherwise the city. */
export function placeLabel({ country, regionCode, city }: Geo) {
  if (country !== "PH") return city;
  const code = regionCode.toUpperCase();
  // Some lookups return the province code directly (e.g. "PAM")
  if (/^[A-Z]{3}$/.test(code) && PH_SUBDIVISIONS[code]) return PH_SUBDIVISIONS[code];
  return (city && provinceForCity(city, code)) || city || PH_SUBDIVISIONS[code] || null;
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
