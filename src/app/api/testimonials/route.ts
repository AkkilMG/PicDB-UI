import { verifyToken } from "@/lib/auth"
import { getMongoClient } from "@/lib/mongoConnect"
import { ObjectId } from "mongodb"
import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"
import { isUserAdmin } from "@/lib/securityEvents"
import { requireHuman } from "@/lib/turnstile"

interface TestimonialData {
  logo: string
  logoColor: string
  rating: number
  quote: string
  name: string
  username: string
  location: string
  company: string
}

// H1 hotfix: PATCH/DELETE/GET are admin-only.
// POST is intentionally public (anyone can submit a testimonial) but the
// schema is now allow-listed to defeat mass-assignment (M3).
const POST_ALLOWED_FIELDS: Array<keyof TestimonialData> = [
  "logo", "logoColor", "rating", "quote", "name", "username", "location", "company",
];

async function requireAdmin(): Promise<{ userId: string } | NextResponse> {
  const tokenCookie = (await cookies()).get('token');
  if (!tokenCookie?.value) {
    return NextResponse.json({ success: false, message: 'Admin login required' }, { status: 401 });
  }
  const userId = await verifyToken(tokenCookie.value);
  if (!userId) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }
  if (!(await isUserAdmin(userId))) {
    return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
  }
  return { userId };
}

export async function POST(request: NextRequest) {
  try {
    // Turnstile human verification.
    const human = await requireHuman(request, "testimonial-submit");
    if (!human.ok) {
      return NextResponse.json({ error: human.error }, { status: 403 });
    }

    const raw = await request.json().catch(() => null);
    if (!raw || typeof raw !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const allowed: Partial<TestimonialData> = {};
    for (const key of POST_ALLOWED_FIELDS) {
      if (key in raw) (allowed as any)[key] = raw[key];
    }
    const testimonialData = allowed as TestimonialData;

    if (!testimonialData.quote || !testimonialData.name || !testimonialData.location) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (typeof testimonialData.rating !== "number" || testimonialData.rating < 0 || testimonialData.rating > 5) {
      return NextResponse.json({ error: "Rating must be between 0 and 5" }, { status: 400 });
    }
    const ratingRemainder = (testimonialData.rating * 4) % 1;
    if (ratingRemainder !== 0) {
      return NextResponse.json({ error: "Rating must be in 0.25 increments" }, { status: 400 });
    }
    const db = await getMongoClient();
    await db.collection('testimonials').insertOne({
      quote: testimonialData.quote,
      name: testimonialData.name,
      username: testimonialData.username ?? "",
      location: testimonialData.location,
      company: testimonialData.company ?? "",
      logo: testimonialData.logo ?? "",
      logoColor: testimonialData.logoColor ?? "",
      rating: testimonialData.rating,
      submittedAt: new Date().toISOString(),
      reviewed: false,
      hidden: false,
    });

    return NextResponse.json(
      { success: true, message: "Testimonial submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing testimonial:", error);
    return NextResponse.json({ error: "Failed to process testimonial" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth instanceof NextResponse) return auth;

    const updateData = await request.json().catch(() => null);
    if (!updateData || typeof updateData !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const id = updateData._id;
    if (!id || !ObjectId.isValid(String(id))) {
      return NextResponse.json({ error: "Invalid testimonial ID" }, { status: 400 });
    }

    const allowedFields = ["reviewed", "hidden"];
    const updates: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(updateData)) {
      if (allowedFields.includes(key)) updates[key] = value;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update" }, { status: 400 });
    }

    const db = await getMongoClient();
    const result = await db.collection("testimonials").updateOne({ _id: new ObjectId(id) }, { $set: updates });

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Testimonial updated successfully" });
  } catch (error) {
    console.error("Error updating testimonial:", error);
    return NextResponse.json({ error: "Failed to update testimonial" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth instanceof NextResponse) return auth;

    const { id } = await request.json().catch(() => ({}));
    if (!id || !ObjectId.isValid(String(id))) {
      return NextResponse.json({ error: "Invalid testimonial ID" }, { status: 400 });
    }

    const db = await getMongoClient();
    const result = await db.collection("testimonials").deleteOne({ _id: new ObjectId(String(id)) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Testimonial not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Testimonial deleted successfully" });
  } catch (error) {
    console.error("Error deleting testimonial:", error);
    return NextResponse.json({ error: "Failed to delete testimonial" }, { status: 500 });
  }
}

export async function GET(_request: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth instanceof NextResponse) return auth;

    const db = await getMongoClient();
    const testimonials = await db.collection("testimonials").find({}).sort({ submittedAt: -1 }).toArray();
    return NextResponse.json({ success: true, data: testimonials });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return NextResponse.json({ error: "Failed to fetch testimonials" }, { status: 500 });
  }
}
