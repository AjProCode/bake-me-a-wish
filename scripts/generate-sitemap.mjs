import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const siteUrl = "https://www.bakemeawish.store";
const catalogPath = fileURLToPath(new URL("../src/data/catalog.ts", import.meta.url));
const sitemapPath = fileURLToPath(new URL("../dist/sitemap.xml", import.meta.url));
const catalog = await readFile(catalogPath, "utf8");
const productSlugs = new Set(
  [...catalog.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map(([, slug]) => slug)
);
const paths = [
  "/",
  "/collections/cakes",
  "/collections/cookies",
  "/collections/treats",
  "/pages/about",
  "/pages/contact",
  "/pages/wholesale",
  ...[...productSlugs].map((slug) => `/products/${slug}`),
];
const urls = paths
  .map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`)
  .join("\n");

await writeFile(
  sitemapPath,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
