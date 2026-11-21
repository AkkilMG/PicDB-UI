import { getAllPosts } from "@/content/blog";
import { guides } from "@/content/docs";
import { SITE_URL } from "@/lib/seo";

/**
 * /llms.txt — an AI-readable index of the site, following the emerging
 * llms.txt convention. It gives large language models and answer engines a
 * clean, structured map of PikDB's most useful content (GEO / AI SEO / AEO),
 * improving the odds of accurate citation and summarisation.
 */
export const dynamic = "force-static";

export async function GET() {
  const posts = getAllPosts();

  const docLines = guides
    .map((g) => `- [${g.title}](${SITE_URL}/docs/${g.slug}): ${g.description}`)
    .join("\n");

  const blogLines = posts
    .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`)
    .join("\n");

  const body = `# PikDB

> PikDB is a free, anonymous, encrypted image hosting web application by Arkynox.
> Upload an image and get a shareable direct link in seconds — no sign-up required.
> Images up to 60 MB each, unlimited uploads, a management dashboard, and
> end-to-end encrypted group rooms for private collaboration.

## Key facts
- Free to use, no cap on number of uploads.
- Anonymous guest uploads; an optional free account syncs your library across devices.
- Direct links load the original image at full quality and can be embedded anywhere.
- Encrypted in transit (HTTPS); group rooms are end-to-end encrypted.
- Available on the web and as an Android app on Google Play.

## Primary pages
- [Home](${SITE_URL}/): Product overview and upload entry point.
- [Upload](${SITE_URL}/upload): Upload an image and get a shareable link.
- [Dashboard](${SITE_URL}/dashboard): Manage, organise, and share your images.
- [Documentation](${SITE_URL}/docs): Step-by-step guides for every feature.
- [Blog](${SITE_URL}/blog): Guides on hosting, sharing, privacy, and image formats.

## Documentation
${docLines}

## Blog articles
${blogLines}

## Policies
- [Privacy](${SITE_URL}/policy/privacy)
- [Terms of Service](${SITE_URL}/policy/terms-of-service)
- [Acceptable Use](${SITE_URL}/policy/acceptable-use)
- [Data Security](${SITE_URL}/policy/data-security)

## About
PikDB is built and maintained by Arkynox (https://arkynox.com/).
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
