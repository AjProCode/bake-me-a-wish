import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Import the production SSR bundle rather than maintaining a second catalogue or
// metadata template. Everyone receives the same HTML, then the existing React
// entry point mounts normally (including any locally saved cart/catalogue).
process.env.NODE_ENV = "production";
const { publicPaths, render } = await import("../.seo-render/entry-prerender.js");
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const site = "https://www.bakemeawish.store";
const template = await readFile(join(dist, "index.html"), "utf8");
const escape = (value) => String(value).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
);
const safeJson = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

const managed = new Set([
  "description", "keywords", "robots", "googlebot", "bingbot",
  "og:type", "og:title", "og:description", "og:url", "og:image", "og:locale",
  "twitter:card", "twitter:title", "twitter:description", "twitter:image",
]);

function head(meta) {
  const { title, description, keywords = "", path, robots = "index,follow",
    image = "/images/bmw/cake_white_pearl.jpg", ogType = "website", structuredData } = meta;
  const url = path ? new URL(path, site).href : null;
  const imageUrl = new URL(image, site).href;
  const name = (key, value) => `<meta name="${key}" content="${escape(value)}" />`;
  const prop = (key, value) => `<meta property="${key}" content="${escape(value)}" />`;
  return [
    `<title>${escape(title)}</title>`,
    name("description", description), name("keywords", keywords),
    name("robots", robots), name("googlebot", robots), name("bingbot", robots),
    ...(url ? [`<link rel="canonical" href="${escape(url)}" />`, prop("og:url", url)] : []),
    prop("og:type", ogType), prop("og:title", title), prop("og:description", description),
    prop("og:image", imageUrl), prop("og:locale", "en_IN"),
    name("twitter:card", "summary_large_image"), name("twitter:title", title),
    name("twitter:description", description), name("twitter:image", imageUrl),
    ...(structuredData ? [`<script id="page-structured-data" type="application/ld+json">${safeJson(structuredData)}</script>`] : []),
  ].join("\n    ");
}
function documentFor(meta, markup = "") {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<link\b[^>]*\brel="canonical"[^>]*>/gi, "")
    .replace(/<meta\b[^>]*>/gi, (tag) => {
      const key = tag.match(/\b(?:name|property)="([^"]+)"/i)?.[1];
      return managed.has(key) ? "" : tag;
    })
    .replace("</head>", () => `    ${head(meta)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
  if (!html.includes(`<title>${escape(meta.title)}</title>`)) throw new Error("HTML template changed");
  return html;
}

const paths = [...new Set(publicPaths)];
if (paths.length !== publicPaths.length) throw new Error("Duplicate catalogue routes");
const pageImages = new Map();
for (const path of paths) {
  const { markup, metadata } = render(path);
  if (!markup.includes("<h1")) throw new Error(`Missing page heading at ${path}`);
  const output = join(dist, path === "/" ? "index.html" : `${path.slice(1)}.html`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, documentFor(metadata, markup));

  // Expose genuine, relevant bakery photographs to image search. Product pages
  // only advertise photos confirmed by their Product schema, never placeholders
  // or example photographs that might illustrate a different flavour.
  const primaryMarkup = markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || "";
  const candidates = path.startsWith("/products/")
    ? (metadata.structuredData?.image || [])
    : [...primaryMarkup.matchAll(/<img\b[^>]*>/gi)].flatMap(([tag]) => {
      const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
      const alt = tag.match(/\balt="([^"]*)"/)?.[1] || "";
      return src && alt && !/photo coming soon|flavou?r may vary|example design|exact flavour/i.test(alt) ? [src] : [];
    });
  const images = [...new Set(candidates.map(src => new URL(src, site).href))].filter(url => {
    const parsed = new URL(url);
    return parsed.origin === site && /^\/images\/bmw\/.+\.(?:jpe?g|webp|png)$/i.test(parsed.pathname)
      && !parsed.pathname.includes("styled-background");
  });
  pageImages.set(path, images);
}

// Client-only admin and any local-only product links must never inherit the
// public homepage canonical. Vercel serves real static pages before rewrites.
await writeFile(join(dist, "admin.html"), documentFor({
  title: "Product Admin | Bake Me A Wish", description: "Product administration.",
  path: "/admin", robots: "noindex,nofollow",
}));
await writeFile(join(dist, "spa.html"), documentFor({
  title: "Bake Me A Wish", description: "Browse the Bake Me A Wish catalogue.",
  robots: "noindex,follow",
}));

const urls = paths.map((path) => {
  const images = pageImages.get(path).map(url => `<image:image><image:loc>${escape(url)}</image:loc></image:image>`);
  return `  <url><loc>${escape(site + path)}</loc>${images.length ? `\n    ${images.join("\n    ")}\n  ` : ""}</url>`;
}).join("\n");
await writeFile(join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`);
await rm(fileURLToPath(new URL("../.seo-render/", import.meta.url)), { recursive: true, force: true });
console.log(`Pre-rendered ${paths.length} public routes with matching sitemap and HTML metadata.`);
