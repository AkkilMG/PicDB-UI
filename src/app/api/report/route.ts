import { NextRequest, NextResponse } from 'next/server';
import { getMongoClient } from '@/lib/mongoConnect';
import { ObjectId } from 'mongodb';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import { isUserAdmin } from '@/lib/securityEvents';
import { requireHuman } from '@/lib/turnstile';

// H2 hotfix: PUT (close) and GET (list w/ PII) are admin-only.
// POST remains public (report submission) but the schema is allow-listed.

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
  // Turnstile human verification.
  const human = await requireHuman(req, "report-submit");
  if (!human.ok) {
    return NextResponse.json({ success: false, message: human.error }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ success: false, message: "Invalid payload" }, { status: 400 });
  }
  const report = typeof body.report === "string" ? body.report : "";
  const contact = typeof body.contact === "string" ? body.contact : "";
  let link = typeof body.link === "string" ? body.link : "";

  if (!report || !contact || !link) {
    return NextResponse.json(
      { success: false, message: "report, contact and link are required." },
      { status: 400 }
    );
  }

  if (link.includes('/d/') || link.includes('/download/')) {
    link = link.replace(/\/d\/|\/download\//, '/v/');
  }

  const db = await getMongoClient();
  await db.collection('reports').insertOne({ report, contact, link, closed: false, createdAt: new Date() });
  return NextResponse.json({ success: true });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  const body = await req.json().catch(() => ({}));
  const _id = body?._id;
  if (!_id || !ObjectId.isValid(String(_id))) {
    return NextResponse.json({ success: false, error: "Invalid report id" }, { status: 400 });
  }

  const db = await getMongoClient();
  const report = await db.collection('reports').findOne({ _id: new ObjectId(String(_id)) });
  if (!report) {
    return NextResponse.json({ success: false, error: "Report not found" }, { status: 404 });
  }

  await db.collection('reports').updateOne(
    { _id: new ObjectId(String(_id)) },
    { $set: { closed: true } }
  );
  return NextResponse.json({ success: true });
}

export async function GET(_req: NextRequest) {
  const auth = await requireAdmin();
  if (auth instanceof NextResponse) return auth;

  const db = await getMongoClient();
  const reports = await db.collection('reports').find({ closed: false }).toArray();
  if (!reports || reports.length === 0) {
    return NextResponse.json({ success: true, reports: [] }, { status: 200 });
  }
  return NextResponse.json({ success: true, reports });
}
