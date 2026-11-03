import { getMongoClient } from "@/lib/mongoConnect";

export interface HomeTestimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  company?: string;
  rating: number;
  /** True for seeded/illustrative copy that was not submitted by a reviewer. */
  illustrative?: boolean;
}

interface TestimonialDocument {
  _id?: { toString(): string };
  quote?: unknown;
  name?: unknown;
  location?: unknown;
  company?: unknown;
  rating?: unknown;
  reviewed?: unknown;
  hidden?: unknown;
}

function asText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Reads approved testimonials straight from Mongo for server components.
 * Never exposes unpublished or hidden submissions, and fails closed to an
 * empty list when the database is unavailable.
 */
export async function getApprovedTestimonials(limit = 12): Promise<HomeTestimonial[]> {
  try {
    const db = await getMongoClient();
    const documents = (await db
      .collection("testimonials")
      .find({ reviewed: true, hidden: { $ne: true } })
      .sort({ submittedAt: -1 })
      .limit(limit)
      .toArray()) as TestimonialDocument[];

    return documents
      .map((document): HomeTestimonial | null => {
        const quote = asText(document.quote);
        const name = asText(document.name);
        const location = asText(document.location);
        if (!quote || !name || !location) return null;
        const rating =
          typeof document.rating === "number" && document.rating >= 0 && document.rating <= 5
            ? document.rating
            : 5;
        return {
          id: document._id ? document._id.toString() : `${name}-${quote.slice(0, 12)}`,
          quote,
          name,
          location,
          company: asText(document.company) || undefined,
          rating,
        } satisfies HomeTestimonial;
      })
      .filter((item): item is HomeTestimonial => item !== null);
  } catch (error) {
    console.error("Unable to load approved testimonials:", error);
    return [];
  }
}
