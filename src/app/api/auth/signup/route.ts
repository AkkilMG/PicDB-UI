import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { getMongoClient } from "@/lib/mongoConnect";
import { normalizeEmail } from "@/lib/identity";
import { validateUsername } from "@/lib/username";
import { isUsernameTaken } from "@/lib/userServer";
import { readGuestSession } from "@/lib/guestSession";
import { mergeGuestIntoAccount } from "@/lib/userServer";
import { getRequestMeta } from "@/lib/requestContext";
import { recordSecurityContext } from "@/lib/securityAudit";

export async function POST(req: NextRequest) {
  const { email, password, name, username } = await req.json();
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail || !password || !name) {
    return NextResponse.json(
      { success: false, message: 'Name, Email and password are required' },
      { status: 400 }
    );
  }

  if (typeof password !== 'string' || password.length < 8) {
    return NextResponse.json(
      { success: false, message: 'Password must be at least 8 characters' },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(normalizedEmail)) {
    return NextResponse.json(
      { success: false, message: 'Invalid email address' },
      { status: 400 }
    );
  }

  let finalUsername: string | undefined;
  if (typeof username === "string" && username.trim()) {
    const validation = validateUsername(username);
    if (!validation.ok) {
      return NextResponse.json(
        { success: false, message: validation.error },
        { status: 400 }
      );
    }
    if (await isUsernameTaken(validation.username)) {
      return NextResponse.json(
        { success: false, message: "This username is already taken." },
        { status: 409 }
      );
    }
    finalUsername = validation.username;
  }

  const db = await getMongoClient();
  const existingUser = await db.collection('user').findOne({ email: normalizedEmail });
  if (existingUser) {
    const providers = existingUser.providers && typeof existingUser.providers === "object"
      ? Object.keys(existingUser.providers)
      : [];

    return NextResponse.json(
      {
        success: false,
        message: providers.length ? 'This email is already linked to another sign-in method' : 'User already exists',
        providers,
        hasPassword: !!existingUser.password,
      },
      { status: 400 }
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const now = new Date();
  const result = await db.collection('user').insertOne({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    provider: 'credentials',
    providers: {},
    role: 'user',
    accountType: 'account',
    username: finalUsername || null,
    usernameNormalized: finalUsername || null,
    status: 'active',
    restrictions: {},
    warnings: [],
    groupUploadBytes: 0,
    groupUploadCount: 0,
    security: { recentSessions: [] },
    createdAt: now,
    updatedAt: now,
  });

  await db.collection<{ _id: string; images: unknown[]; totalStoredBytes: number; updatedAt: Date }>("library").updateOne(
    { _id: result.insertedId.toString() },
    { $setOnInsert: { images: [], totalStoredBytes: 0, updatedAt: now } },
    { upsert: true }
  );

  try {
    const guestSession = await readGuestSession();
    if (guestSession?.id) {
      await mergeGuestIntoAccount(guestSession.id, result.insertedId.toString());
    }
  } catch (error) {
    console.error("Failed to merge guest on signup:", error);
  }

  try {
    const meta = await getRequestMeta(req);
    await recordSecurityContext(result.insertedId.toString(), meta);
  } catch (error) {
    console.error("Failed to record security context on signup:", error);
  }

  return NextResponse.json({ success: true });
}
