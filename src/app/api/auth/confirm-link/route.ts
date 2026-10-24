import { NextRequest, NextResponse } from "next/server"
import {
  OAUTH_LINK_APPROVAL_COOKIE,
  signOAuthLinkToken,
  verifyOAuthLinkToken,
} from "@/lib/oauthLinkToken"

export async function POST(request: NextRequest) {
  let body: { token?: unknown; decision?: unknown }

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 })
  }

  if (body.decision !== "yes") {
    return NextResponse.json({ message: "Account linking cancelled" }, { status: 400 })
  }

  const token = typeof body.token === "string" ? body.token : ""
  const payload = verifyOAuthLinkToken(token, "link")

  if (!payload) {
    return NextResponse.json(
      { message: "This confirmation link is invalid or has expired." },
      { status: 400 }
    )
  }

  const approval = signOAuthLinkToken({
    kind: "approval",
    email: payload.email,
    provider: payload.provider,
    providerAccountId: payload.providerAccountId,
    callbackUrl: payload.callbackUrl,
  })

  const response = NextResponse.json({
    provider: payload.provider,
    callbackUrl: payload.callbackUrl,
  })

  response.cookies.set(OAUTH_LINK_APPROVAL_COOKIE, approval, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 10 * 60,
  })

  return response
}
