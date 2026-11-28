import { NextResponse } from "next/server";
import { auth } from "@/auth";

/**
 * GET /api/v1/auth/me
 *
 * Returns the current session for client-side consumption.
 * This replaces the NextAuth `/api/v1/auth/session` endpoint.
 */
export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ user: null }, { status: 401 });
  }
  return NextResponse.json({ user: session.user });
}
