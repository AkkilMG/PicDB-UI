import { type NextRequest, NextResponse } from "next/server"
import { getMongoClient } from "@/lib/mongoConnect";
import { normalizeEmail } from "@/lib/identity";

export async function POST(request: NextRequest) {
  try {
    const { email, which } = await request.json()
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const normalizedEmail = normalizeEmail(email)
    const isValidFormat = normalizedEmail && typeof email === "string" && email.includes("@") && email.includes(".")
    if (!isValidFormat) {
      return NextResponse.json({
        valid: false,
        message: "Invalid email format",
        providers: [],
        hasPassword: false,
      })
    }

    const db = await getMongoClient();
    const emailDB = await db.collection('user').findOne({ email: normalizedEmail });
    const providers = emailDB?.providers && typeof emailDB.providers === "object"
      ? Object.keys(emailDB.providers)
      : [];
    const hasPassword = !!emailDB?.password;

    if (!emailDB && which === 0) {
      return NextResponse.json({
        valid: false,
        message: "Please signup before signing in.",
        providers,
        hasPassword,
      })
    } else if (emailDB && which === 1) {
      return NextResponse.json({
        valid: false,
        message: "Email already exists.",
        providers,
        hasPassword,
      })
    }

    return NextResponse.json({
      valid: true,
      message: "Email is valid",
      providers,
      hasPassword,
    })
  } catch (error) {
    console.log("Error verifying email:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
