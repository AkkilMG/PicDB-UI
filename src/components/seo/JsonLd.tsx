import React from "react";

/**
 * Injects one or more JSON-LD structured-data blocks into the page.
 * Rendered server-side so crawlers and AI answer engines see it without JS.
 */
export default function JsonLd({ data }: { data: unknown | unknown[] }) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((block, index) => (
        <script
          key={index}
          type="application/ld+json"
          // Structured data is trusted, developer-authored content.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
