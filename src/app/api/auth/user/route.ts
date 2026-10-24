import { NextRequest, NextResponse } from 'next/server';
import { getMongoClient } from "@/lib/mongoConnect";
import { resolveIdentity } from "@/lib/identityServer";
import { updateIdentityUsername } from "@/lib/userServer";

export async function POST(req: NextRequest) {
  const identity = await resolveIdentity();
  if (!identity) {
    return NextResponse.json(
      { success: false, message: 'Sign in or choose a username first' },
      { status: 401 }
    );
  }

  const { name } = await req.json();
  if (!name) {
    return NextResponse.json(
      { success: false, message: 'Name is required' },
      { status: 400 }
    );
  }

  try {
    await updateIdentityUsername(identity.user._id, name);
    return NextResponse.json({ success: true, id: identity.user._id.toString() });
  } catch (error) {
    console.error("Failed to update identity username:", error);
    return NextResponse.json({ success: false, message: 'Failed to update username' }, { status: 500 });
  }
}