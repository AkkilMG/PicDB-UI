import { NextRequest, NextResponse } from 'next/server';
import { getMongoClient } from '@/lib/mongoConnect';
import { ObjectId } from 'mongodb';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import { isUserAdmin } from '@/lib/securityEvents';

// C3 hotfix: notification broadcast + deletion is admin-only.
// The previous version accepted any legacy `token` cookie and allowed any
// logged-in user to push fake platform-wide notifications or soft-delete any
// notification by id.

async function requireAdmin(): Promise<{ userId: string } | NextResponse> {
  const tokenCookie = (await cookies()).get('token');
  if (!tokenCookie?.value) {
    return NextResponse.json({ success: false, error: "No token found" }, { status: 401 });
  }
  const userId = await verifyToken(tokenCookie.value);
  if (!userId) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  if (!(await isUserAdmin(userId))) {
    return NextResponse.json({ success: false, error: "Forbidden" }, { status: 403 });
  }
  return { userId };
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  const { title, body } = await req.json().catch(() => ({}));
  if (!title || !body) {
    return NextResponse.json({ success: false, error: "title and body are required." }, { status: 400 });
  }

  const db = await getMongoClient();
  await db.collection('notifications').insertOne({ title, body, deleted: false, createdAt: new Date() });
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  const { _id } = await req.json().catch(() => ({}));
  if (!_id || !ObjectId.isValid(String(_id))) {
    return NextResponse.json({ success: false, error: "Invalid notification id" }, { status: 400 });
  }

  const db = await getMongoClient();
  const notification = await db.collection('notifications').findOne({ _id: new ObjectId(String(_id)) });
  if (!notification) {
    return NextResponse.json({ success: false, error: "Notification not found" }, { status: 404 });
  }

  await db.collection('notifications').updateOne(
    { _id: new ObjectId(String(_id)) },
    { $set: { deleted: true } }
  );
  return NextResponse.json({ success: true });
}

export async function GET(_req: NextRequest) {
  // Public read of active notifications is intentional (dashboard bell).
  const db = await getMongoClient();
  const notifications = await db.collection('notifications').find({ deleted: false }).toArray();
  if (!notifications || notifications.length === 0) {
    return NextResponse.json({ success: true, notifications: [] }, { status: 200 });
  }
  return NextResponse.json({ success: true, notifications });
}
