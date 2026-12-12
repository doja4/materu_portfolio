import fs from "node:fs";
import path from "node:path";

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

/**
 * Screenshots for a project live in `public/work/<slug>/`.
 * Drop files in (01-home.png, 02-dashboard.png …) and they appear on the
 * site in name order — the first one is the cover. No code changes needed.
 */
export function getWorkGallery(slug: string): string[] {
  const dir = path.join(process.cwd(), "public", "work", slug);
  try {
    return fs
      .readdirSync(dir)
      .filter((file) => IMAGE_EXT.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/work/${slug}/${encodeURIComponent(file)}`);
  } catch {
    return [];
  }
}
