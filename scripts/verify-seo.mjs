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
assert.ok(sitemap.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'), "Missing image sitemap namespace");
const galleryImages = new Set();
for (const entry of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const page = entry[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
  const images = [...entry[1].matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m => m[1]);
  assert.equal(images.length, new Set(images).size, `Duplicate image at ${page}`);
  for (const image of images) {
    const url = new URL(image);
    assert.equal(url.origin, site);
    assert.ok(url.pathname.startsWith("/images/bmw/") && !url.pathname.includes("styled-background"));
    await access(new URL(url.pathname.slice(1), dist));
    galleryImages.add(image);
  }
  if (page.endsWith("/pages/custom-cakes-lucknow")) {
    assert.ok(images.some(image => image.endsWith("floral-celebration-cake.webp")), "New original design photographs missing from image sitemap");
    assert.ok(images.length >= 7, "Custom cake gallery image coverage incomplete");
  }
  assert.ok(images.every(image => !image.includes("/images/examples/") && !image.includes("/images/stock/")), "Illustrative examples must not enter the original-image sitemap");
  if (page.endsWith("/products/coconut-cookies")) assert.equal(images.length, 0, "Illustrative product should not have sitemap images");
  if (page.endsWith("/products/nankhatai")) assert.ok(images.some(image => image.endsWith("nankhatai-ghee-shortbread.webp")), "Verified nankhatai photo missing");
  if (page.endsWith("/products/double-chocolate-muffins")) assert.ok(images.some(image => image.endsWith("double-chocolate-muffin.webp")), "Verified muffin photo missing");
  if (page.endsWith("/products/three-citrus-tea-cake")) assert.equal(images.length, 0, "Flavour example must not advertise exact product photography");
}
assert.ok(galleryImages.size >= 15, "Sitemap should expose genuine bakery photographs");

// The minimum purchasable total must be represented in schema and on-page copy,
// while the existing catalogue continues to use the per-piece price.
const minimumOrderPrices = new Map([
  ["vanilla-cupcakes", [60, 240]],
  ["chocolate-cupcakes", [60, 240]],
  ["truffle-cupcakes", [80, 320]],
  ["lemon-blueberry-cupcakes", [100, 400]],
  ["snickers-cupcakes", [100, 400]],
  ["biscoff-cupcakes", [100, 400]],
  ["citrus-bloom-cupcakes", [100, 400]],
  ["choco-chip-muffins", [70, 280]],
  ["double-chocolate-muffins", [80, 320]],
]);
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
    const minimum = minimumOrderPrices.get(schema.sku);
    if (minimum) {
      const [unitPrice, minimumTotal] = minimum;
      assert.equal(schema.offers.price, minimumTotal, `Incorrect minimum offer price at ${path}`);
      assert.ok(html.includes(`₹${unitPrice} each`), `Missing unit price at ${path}`);
      assert.ok(html.includes(`₹${minimumTotal} minimum`), `Missing visible minimum total at ${path}`);
    }
    assert.ok(schema.name && schema.description);
    const mainPhoto = html.match(/class="Product_Main_Frame "[^>]*><img[^>]+src="([^"]+)"/);
    assert.ok(mainPhoto, `No product photo rendered at ${path}`);
    assert.ok(!mainPhoto[1].includes("photo-coming-soon"), `Missing product photo at ${path}`);
    await access(new URL(mainPhoto[1].slice(1), dist));
    assert.ok(!html.includes('<span class="Product_Photo_Note">'), `Photo note should not cover imagery at ${path}`);
    assert.ok(!html.includes("Stock photo:"), `Old stock badge visible at ${path}`);

    if (mainPhoto[1].startsWith("/images/examples/")) {
      assert.equal(schema.image, undefined, "Illustrative examples must not be in Product schema");
      assert.ok(html.includes("Product_Photo_Note") && html.includes("Example presentation"), "Missing honest presentation context");
      assert.ok(!html.includes("Photo credits") && !html.includes("Stock_Photo_Credit"), "Obsolete image credits visible");
    }
    if (schema.image) {
      assert.ok(schema.image.length);
      for (const photo of schema.image) await access(new URL(new URL(photo).pathname.slice(1), dist));
    } else {
      assert.ok(html.includes("Product_Photo_Note") || html.includes("product-photo-coming-soon.svg"), "Missing image disclosure");
    }
  }
}
const provenance = JSON.parse(await readFile(new URL("../docs/photo-provenance.json", import.meta.url), "utf8"));
assert.equal(provenance.activeExamples.length, 17);
for (const entry of provenance.activeExamples) {
  assert.equal(entry.attributionRequired, false);
  assert.ok(["Pexels License", "Unsplash License", "CC0 1.0"].includes(entry.license));
  assert.ok(entry.source && entry.author && entry.licenseUrl);
  await access(new URL(entry.path.slice(1), dist));
}
await assert.rejects(access(new URL("images/stock/", dist)), "Retired attribution-required images must not be deployed without credits");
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
console.log(`PASS: ${galleryImages.size} distinct genuine bakery photographs in the image sitemap.`);
