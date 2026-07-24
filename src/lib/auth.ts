import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "cav_admin_session";

function secretKey() {
  if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is not set — copy .env.local.example to .env.local and fill it in.");
  }
  return new TextEncoder().encode(process.env.SESSION_SECRET);
}

export async function createSessionToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secretKey());
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    await jwtVerify(token, secretKey());
    return true;
  } catch {
    return false;
  }
}
