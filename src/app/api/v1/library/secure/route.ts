import { type NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getMongoClient } from "@/lib/mongoConnect";
import { getLibraryIdentity, getLibraryDoc } from "@/lib/libraryServer";
import { LibraryDoc } from "@/lib/types";

const PIKDB_API = process.env.PIKDB_API_BASE || "https://api.pikdb.com";

// POST /api/v1/library/secure
//   { id, action: "secure" | "unsecure", password? }
// Converts one of the signed-in user's own files between secured and normal.
// The password never touches the library DB — it's forwarded to the storage API
// which stores only a PBKDF2 hash. We authorize the storage call with MANAGE_TOKEN.
export async function POST(request: NextRequest) {
  const identity = await getLibraryIdentity();
  if (!identity) {
    return NextResponse.json({ success: false, error: "Choose a username first" }, { status: 401 });
  }
  // Password protection is a full-account feature — not for guest identities.
  if (identity.accountType !== "account") {
    return NextResponse.json(
      {
        success: false,
        error: "Password-protected files require a full account. Please sign in.",
        code: "SECURE_REQUIRES_ACCOUNT",
      },
      { status: 403 }
    );
  }
  const userId = identity.user._id.toString();

  const manageToken = process.env.MANAGE_TOKEN;
  if (!manageToken) {
    return NextResponse.json(
      { success: false, error: "Secured files are not configured on this server." },
      { status: 503 }
    );
  }

  let body: { id?: string; action?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action === "unsecure" ? "unsecure" : body.action === "secure" ? "secure" : null;
  if (!id || !action) {
    return NextResponse.json({ success: false, error: "id and a valid action are required" }, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (action === "secure" && (!password || password.length < 4)) {
    return NextResponse.json(
      { success: false, error: "A password of at least 4 characters is required." },
      { status: 400 }
    );
  }

  // Ownership check — the file must be in the caller's own, non-deleted library.
  const db = await getMongoClient();
  const doc = await getLibraryDoc(userId);
  const target = doc.images.find((img) => img.id === id && !img.deleted);
  if (!target) {
    return NextResponse.json({ success: false, error: "File not found in your library." }, { status: 404 });
  }

  // Forward to the storage API (server-to-server, authed with MANAGE_TOKEN).
  let apiRes;
  try {
    apiRes = await axios.post(
      `${PIKDB_API}/${action}/${encodeURIComponent(id)}`,
      action === "secure" ? { password } : {},
      { headers: { Authorization: `Bearer ${manageToken}`, "Content-Type": "application/json" }, timeout: 30_000 }
    );
  } catch (err: any) {
    const status = err?.response?.status || 502;
    const message = err?.response?.data?.message || "Storage server is unavailable. Please try again.";
    return NextResponse.json({ success: false, error: message }, { status });
  }

  const data = apiRes.data;
  if (!data?.success) {
    return NextResponse.json(
      { success: false, error: data?.message || "Could not update the file." },
      { status: apiRes.status || 500 }
    );
  }

  // Reflect the new state in the user's library entry.
  const secured = action === "secure";
  const images = doc.images.map((img) =>
    img.id === id ? { ...img, secured, secure: secured ? data.surl || "" : undefined } : img
  );
  await db.collection<LibraryDoc>("library").updateOne(
    { _id: userId },
    { $set: { images, updatedAt: new Date() } }
  );

  return NextResponse.json({
    success: true,
    id,
    secured,
    surl: data.surl || null,
    vurl: data.vurl || target.view,
    durl: data.durl || target.link,
  });
}
