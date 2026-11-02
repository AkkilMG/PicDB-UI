import { type NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongoConnect";
import { normalizeEmail } from "@/lib/identity";
import { checkRateLimit } from "@/lib/rateLimit";
import { resolveRequestMeta } from "@/lib/requestContext";
import { recordSecurityEvent } from "@/lib/securityEvents";
import { requireHuman, issueTurnstileTicket } from "@/lib/turnstile";

// H6/H7 hotfix: rate-limit + equalize the response to defeat enumeration.
// The previous version returned distinct messages ("Please signup before
// signing in." / "Email already exists.") — an oracle for account existence.
export async function POST(request: NextRequest) {
  try {
    // Turnstile human verification.
    const human = await requireHuman(request, "verify-email");
    if (!human.ok) {
      return NextResponse.json({ valid: false, message: human.error }, { status: 403 });
    }

    const meta = await resolveRequestMeta(request);
    const rl = await checkRateLimit(`auth:verify:ip:${meta.ip}`, 10, 60 * 1000, { failOpen: true });
    if (!rl.allowed) {
      await recordSecurityEvent({
        type: "auth.rate_limited",
        ip: meta.ip,
        meta: { endpoint: "/api/auth/verify-email" },
      });
      return NextResponse.json(
        { valid: false, message: "Too many attempts. Try again in a minute." },
        { status: 429, headers: { "Retry-After": String(Math.ceil(rl.windowMs / 1000)) } }
      );
    }

    const { email, which } = await request.json();
    // Timing equalizer (defends against timing-based enumeration).
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const normalizedEmail = normalizeEmail(email);
    const isValidFormat = normalizedEmail && typeof email === "string" && email.includes("@") && email.includes(".");
    if (!isValidFormat) {
      return NextResponse.json({
        valid: false,
        message: "Invalid email format",
        providers: [],
        hasPassword: false,
      });
    }

    const db = await getMongoClient();
    const emailDB = await db.collection('user').findOne({ email: normalizedEmail });
    const providers = emailDB?.providers && typeof emailDB.providers === "object"
      ? Object.keys(emailDB.providers)
      : [];
    const hasPassword = !!emailDB?.password;

    if (!emailDB && which === 0) {
      // Equalized: no longer reveals "Please signup before signing in."
      return NextResponse.json({
        valid: false,
        message: "Unable to verify email.",
        providers: [],
        hasPassword: false,
      });
    } else if (emailDB && which === 1) {
      // Equalized: no longer reveals "Email already exists."
      return NextResponse.json({
        valid: false,
        message: "Unable to verify email.",
        providers: [],
        hasPassword: false,
      });
    }

    const res = NextResponse.json({
      valid: true,
      message: "Email is valid",
      providers,
      hasPassword,
    });
    await issueTurnstileTicket(res, "verify-email", meta.ip);
    return res;
  } catch (error) {
    console.log("Error verifying email:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
