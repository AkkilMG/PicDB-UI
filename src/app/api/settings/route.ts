import { NextRequest, NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongoConnect";
import { resolveIdentity } from "@/lib/identityServer";
import { USER_COLLECTION, type UserIdentity } from "@/lib/userServer";
import {
  DEFAULT_PREFERENCES,
  mergePreferences,
  normalizePreferences,
} from "@/lib/preferences";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json({
        success: true,
        persisted: false,
        preferences: DEFAULT_PREFERENCES,
      });
    }

    return NextResponse.json({
      success: true,
      persisted: true,
      preferences: normalizePreferences(identity.user.preferences),
    });
  } catch (error) {
    console.error("Failed to load preferences:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load preferences", preferences: DEFAULT_PREFERENCES },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const identity = await resolveIdentity();
    if (!identity) {
      return NextResponse.json(
        { success: false, message: "Sign in or choose a username first" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const current = normalizePreferences(identity.user.preferences);
    const next = {
      ...mergePreferences(current, body),
      updatedAt: new Date().toISOString(),
    };

    const db = await getMongoClient();
    await db.collection<UserIdentity>(USER_COLLECTION).updateOne(
      { _id: identity.user._id },
      { $set: { preferences: next } }
    );

    return NextResponse.json({ success: true, persisted: true, preferences: next });
  } catch (error) {
    console.error("Failed to save preferences:", error);
    return NextResponse.json(
      { success: false, message: "Failed to save preferences" },
      { status: 500 }
    );
  }
}
