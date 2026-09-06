const COOKIE_NAME = "sp_admin_session";
const encoder = new TextEncoder();

function adminSecret(): string | null {
  return process.env.STACKPILOT_ADMIN_SECRET?.trim() || null;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(adminSecret());
}

export function getAdminCookieName() {
  return COOKIE_NAME;
}

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export async function createAdminSessionToken(): Promise<string | null> {
  const secret = adminSecret();
  if (!secret) return null;
  const issuedAt = Date.now().toString();
  const sig = await sign(issuedAt, secret);
  return `${issuedAt}.${sig}`;
}

export async function verifyAdminSessionToken(token: string | undefined | null): Promise<boolean> {
  const secret = adminSecret();
  if (!secret || !token) return false;
  const [issuedAt, sig] = token.split(".");
  if (!issuedAt || !sig) return false;

  const expected = await sign(issuedAt, secret);
  if (!safeEqual(sig, expected)) return false;

  const ageMs = Date.now() - Number(issuedAt);
  if (!Number.isFinite(ageMs) || ageMs < 0) return false;
  return ageMs < 7 * 24 * 60 * 60 * 1000;
}

export function verifyAdminPassword(password: string): boolean {
  const secret = adminSecret();
  if (!secret) return false;
  return safeEqual(password, secret);
}

export function adminSessionCookie(token: string) {
  const secure = process.env.NODE_ENV === "production";
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}${secure ? "; Secure" : ""}`;
}

export function clearAdminSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
