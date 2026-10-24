import { NextRequest, NextResponse } from "next/server";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const token = typeof body?.token === "string" ? body.token.trim() : "";

    if (!token) {
      return NextResponse.json({ error: "Pairing token is required." }, { status: 400 });
    }

    try {
      const result = await signIn("device-token", {
        token,
        redirect: false,
      });

      if (result && typeof result === "object" && "error" in result && result.error) {
        return NextResponse.json({ error: "Invalid or expired pairing token." }, { status: 401 });
      }

      return NextResponse.json({ success: true });
    } catch (error) {
      if (error instanceof AuthError) {
        return NextResponse.json({ error: "Invalid or expired pairing token." }, { status: 401 });
      }
      throw error;
    }
  } catch (error) {
    console.error("Failed to redeem device pairing token:", error);
    return NextResponse.json({ error: "Failed to redeem pairing token." }, { status: 500 });
  }
}
