import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const site = "https://www.bakemeawish.store";
const read = (path) => readFile(new URL(path, dist), "utf8");
const sitemap = await read("sitemap.xml");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
  const url = new URL(match[1]);
  assert.equal(url.origin, site);
  return url.pathname;
});
const catalog = await readFile(new URL("../src/data/catalog.ts", import.meta.url), "utf8");
const products = [...catalog.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((match) => `/products/${match[1]}`);
const expected = ["/", "/collections/cakes", "/collections/cookies", "/collections/treats",
  "/pages/about", "/pages/contact", "/pages/wholesale", "/menu", "/pages/custom-cakes-lucknow", "/pages/baking-workshops-lucknow", ...products];
assert.equal(paths.length, new Set(paths).size, "Duplicate URL in sitemap");
assert.deepEqual([...paths].sort(), [...new Set(expected)].sort(), "Sitemap and live catalogue differ");

const titles = new Set();
for (const path of paths) {
  const html = await read(path === "/" ? "index.html" : `${path.slice(1)}.html`);
  const head = html.split("</head>")[0];
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && title.includes("Bake Me A Wish"), `Missing title at ${path}`);
  assert.ok(!titles.has(title), `Duplicate title at ${path}`);
  titles.add(title);
  assert.equal([...head.matchAll(/<link[^>]+rel="canonical"[^>]+>/g)].length, 1);
  assert.ok(head.includes(`rel="canonical" href="${site + path}"`), `Wrong canonical for ${path}`);
  assert.equal([...head.matchAll(/<meta name="description"/g)].length, 1);
  const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && description.length <= 180, `Long description at ${path}`);
  assert.ok(head.includes('name="robots" content="index,follow"'));
  assert.ok(html.includes('<main ') && html.includes('<h1'), `Missing prerendered content: ${path}`);
  assert.ok(html.includes('href="/collections/cakes"'), `Missing crawlable navigation: ${path}`);
  for (const asset of head.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
    await access(new URL(asset[1].slice(1), dist));
  }
  if (path.startsWith("/products/")) {
    const schema = JSON.parse(head.match(/<script id="page-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(schema["@type"], "Product");
    assert.equal(schema.sku, path.split("/").at(-1));
    assert.equal(schema.offers.url, site + path);
    assert.equal(schema.offers.priceCurrency, "INR");
    assert.ok(schema.name && schema.description);
    if (schema.image) {
      assert.ok(schema.image.length);
      for (const photo of schema.image) await access(new URL(new URL(photo).pathname.slice(1), dist));
    } else {
      assert.ok(html.includes("Product_Photo_Note") || html.includes("product-photo-coming-soon.svg"), "Missing image disclosure");
    }
  }
}
const home = await read("index.html");
assert.ok(home.includes('fetchPriority="high"') || home.includes('fetchpriority="high"'));
for (const filename of ["admin.html", "spa.html"]) {
  const html = await read(filename);
  assert.ok(html.includes('name="robots" content="noindex,'));
  assert.ok(!html.includes('rel="canonical" href="https://www.bakemeawish.store/"'));
}
const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
assert.equal(config.cleanUrls, true);
assert.ok(!config.rewrites.some((rule) => rule.source === "/(.*)"), "Universal homepage fallback masks page HTML");
assert.ok(config.rewrites.some((rule) => rule.source === "/products/(.*)" && rule.destination === "/spa"));
console.log(`PASS: ${paths.length} indexable pages, ${products.length} products, unique titles/canonicals, product schema, static content, crawlable links and non-indexable fallback.`);
