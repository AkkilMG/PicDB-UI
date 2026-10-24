import { createHmac, timingSafeEqual } from "node:crypto"
import { AUTH_SECRET, JWT_SECRET } from "@/config/env.config"
import { isOAuthProvider, normalizeEmail, type OAuthProvider } from "@/lib/identity"

export const OAUTH_LINK_APPROVAL_COOKIE = "oauth_link_approval"

const TOKEN_TTL_MS = 10 * 60 * 1000
const SECRET = AUTH_SECRET || JWT_SECRET || ""

export type OAuthLinkTokenKind = "link" | "approval"

export interface OAuthLinkTokenPayload {
  kind: OAuthLinkTokenKind
  email: string
  provider: OAuthProvider
  providerAccountId: string
  callbackUrl: string
  exp: number
}

function signBody(body: string): string {
  return createHmac("sha256", SECRET).update(body).digest("base64url")
}

export function signOAuthLinkToken(
  input: Omit<OAuthLinkTokenPayload, "exp"> & { exp?: number }
): string {
  if (!SECRET) throw new Error("AUTH_SECRET or JWT_SECRET must be configured")

  const payload: OAuthLinkTokenPayload = {
    ...input,
    email: normalizeEmail(input.email),
    exp: input.exp ?? Date.now() + TOKEN_TTL_MS,
  }
  const body = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")
  return `${body}.${signBody(body)}`
}

export function verifyOAuthLinkToken(
  token: string | null | undefined,
  kind: OAuthLinkTokenKind
): OAuthLinkTokenPayload | null {
  if (!SECRET || !token) return null

  const [body, signature] = token.split(".")
  if (!body || !signature) return null

  const expected = Buffer.from(signBody(body), "base64url")
  let provided: Buffer
  try {
    provided = Buffer.from(signature, "base64url")
  } catch {
    return null
  }

  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) {
    return null
  }

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"))
    if (!payload || payload.kind !== kind) return null
    if (typeof payload.exp !== "number" || payload.exp < Date.now()) return null
    if (!isOAuthProvider(payload.provider)) return null
    if (typeof payload.providerAccountId !== "string" || !payload.providerAccountId) return null
    if (typeof payload.callbackUrl !== "string") return null

    const email = normalizeEmail(payload.email)
    if (!email) return null

    return { ...payload, email }
  } catch {
    return null
  }
}
