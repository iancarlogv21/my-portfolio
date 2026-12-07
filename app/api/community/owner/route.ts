// app/api/community/owner/route.ts
//   GET ?key=<CHAT_OWNER_KEY>  → marks this browser as the owner's (chat as "Ian"), then back to the home page
//   GET ?logout                → forgets it

import { OWNER_COOKIE, OWNER_HINT_COOKIE, keyMatches, ownerToken } from "@/lib/chat-owner";

export const runtime = "nodejs";

const YEAR = 60 * 60 * 24 * 365;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const secure = url.protocol === "https:" ? "; Secure" : "";
  const home = new URL("/", url);

  if (url.searchParams.has("logout")) {
    const headers = new Headers({ Location: home.toString(), "Cache-Control": "no-store" });
    headers.append("Set-Cookie", `${OWNER_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`);
    headers.append("Set-Cookie", `${OWNER_HINT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}`);
    return new Response(null, { status: 303, headers });
  }

  const token = ownerToken();
  if (!token || !keyMatches(url.searchParams.get("key"))) {
    return new Response("Not found", { status: 404 });
  }

  const headers = new Headers({ Location: home.toString(), "Cache-Control": "no-store" });
  headers.append("Set-Cookie", `${OWNER_COOKIE}=${token}; Path=/; Max-Age=${YEAR}; HttpOnly; SameSite=Lax${secure}`);
  headers.append("Set-Cookie", `${OWNER_HINT_COOKIE}=1; Path=/; Max-Age=${YEAR}; SameSite=Lax${secure}`);
  return new Response(null, { status: 303, headers });
}
