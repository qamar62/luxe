import { list } from "@vercel/blob";
import { defaultContent, CONTENT_PATH } from "@/lib/defaults";

export { defaultContent, CONTENT_PATH };

// Server-side: read the saved content from Vercel Blob, falling back to defaults.
export async function getContent() {
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN) return defaultContent;
    const { blobs } = await list({ prefix: CONTENT_PATH });
    const blob = blobs.find((b) => b.pathname === CONTENT_PATH);
    if (!blob) return defaultContent;
    const res = await fetch(blob.url, { cache: "no-store" });
    if (!res.ok) return defaultContent;
    const saved = await res.json();
    // Merge so any missing field falls back to a sensible default.
    return {
      hero: { ...defaultContent.hero, ...(saved.hero || {}) },
      about: { ...defaultContent.about, ...(saved.about || {}) },
      categories: Array.isArray(saved.categories)
        ? saved.categories
        : defaultContent.categories,
      products: Array.isArray(saved.products)
        ? saved.products
        : defaultContent.products,
    };
  } catch {
    return defaultContent;
  }
}
