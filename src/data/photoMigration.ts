import { ALL_PRODUCTS, Product } from "./catalog";

// Only migrate image lists that exactly match the old published catalogue.
// Locally edited photo lists and other product fields remain untouched.
const oldPhotos: Record<string, string[]> = {
  "pineapple-cake": [
    "/images/bmw/cake_white_pearl.jpg",
    "/images/bmw/cake_wood_box.jpg"
  ],
  "chocolate-cake": [
    "/images/bmw/cake_ganache_ferrero.jpg",
    "/images/bmw/dish_17.jpg"
  ],
  "black-forest-cake": [
    "/images/bmw/cake_striped_18.jpg",
    "/images/bmw/cake_60th.jpg"
  ],
  "butterscotch-cake": [
    "/images/bmw/cake_tropical_2025.jpg",
    "/images/bmw/cake_white_pearl.jpg"
  ],
  "belgian-chocolate-truffle-cake": [
    "/images/bmw/cake_ganache_ferrero.jpg",
    "/images/bmw/cake_60th.jpg"
  ],
  "lemon-blueberry-cake": [
    "/images/bmw/gallery_10.jpg",
    "/images/bmw/cake_strawberry_wine.jpg"
  ],
  "choco-mocha-cake": [
    "/images/bmw/dish_17.jpg",
    "/images/bmw/cake_ganache_ferrero.jpg"
  ],
  "salted-caramel-almond-crunch-cake": [
    "/images/bmw/cake_60th.jpg",
    "/images/bmw/cake_striped_18.jpg"
  ],
  "pistachio-rose-celebration-cake": [
    "/images/bmw/cake_strawberry_wine.jpg",
    "/images/bmw/tartlets_pistachio_rose.jpg"
  ],
  "pistachio-rose-tea-cake": [
    "/images/bmw/tartlets_pistachio_rose.jpg",
    "/images/bmw/cake_strawberry_wine.jpg"
  ],
  "pistachio-dark-chocolate-tea-cake": [
    "/images/bmw/dish_17.jpg",
    "/images/bmw/tartlets_pistachio_rose.jpg"
  ],
  "three-citrus-tea-cake": [
    "/images/bmw/hamper_diwali_4.jpg",
    "/images/bmw/cake_white_pearl.jpg"
  ],
  "very-berry-tea-cake": [
    "/images/bmw/hamper_diwali_9.jpg",
    "/images/bmw/dish_15.jpg"
  ],
  "coffee-caramel-tea-cake": [
    "/images/bmw/hamper_diwali_8.jpg",
    "/images/bmw/dish_17.jpg"
  ],
  "choco-chip-cookies": [
    "/images/bmw/cookie_choc_chip.jpg",
    "/images/bmw/hamper_diwali_2.jpg"
  ],
  "ragi-gluten-free-cookies": [
    "/images/bmw/cookie_ragi_gf.jpg",
    "/images/bmw/ragi_cookies_3.jpg"
  ],
  "nankhatai": [
    "/images/bmw/hamper_diwali_5.jpg",
    "/images/bmw/hamper_diwali_2.jpg"
  ],
  "coconut-cookies": [
    "/images/bmw/cookie_oats_raisin.jpg",
    "/images/bmw/hamper_diwali_5.jpg"
  ],
  "nutty-mocha-cookies": [
    "/images/bmw/hamper_diwali_8.jpg",
    "/images/bmw/cookie_choc_chip.jpg"
  ],
  "karachi-biscuits": [
    "/images/bmw/hamper_diwali_2.jpg",
    "/images/bmw/cookie_oats_raisin.jpg"
  ],
  "wholesome-granola": [
    "/images/bmw/hamper_diwali_10.jpg",
    "/images/bmw/hamper_diwali_9.jpg"
  ],
  "dark-chocolate-brownies": [
    "/images/bmw/hamper_diwali_4.jpg",
    "/images/bmw/cake_ganache_ferrero.jpg"
  ],
  "layered-exotic-brownies": [
    "/images/bmw/hamper_diwali_8.jpg",
    "/images/bmw/hamper_diwali_4.jpg"
  ],
  "vanilla-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/cake_white_pearl.jpg"
  ],
  "chocolate-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/cake_ganache_ferrero.jpg"
  ],
  "truffle-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/dish_17.jpg"
  ],
  "lemon-blueberry-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/cake_strawberry_wine.jpg"
  ],
  "snickers-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/cake_ganache_ferrero.jpg"
  ],
  "biscoff-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/valentine_2026.jpg"
  ],
  "citrus-bloom-cupcakes": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/cake_strawberry_wine.jpg"
  ],
  "choco-chip-muffins": [
    "/images/bmw/cookie_choc_chip.jpg",
    "/images/bmw/cupcakes_choc.jpg"
  ],
  "double-chocolate-muffins": [
    "/images/bmw/cupcakes_choc.jpg",
    "/images/bmw/cake_ganache_ferrero.jpg"
  ],
  "classic-vanilla-tres-leches": [
    "/images/bmw/dish_15.jpg",
    "/images/bmw/valentine_2026.jpg"
  ],
  "fruit-overload-tres-leches": [
    "/images/bmw/dish_15.jpg",
    "/images/bmw/hamper_diwali_9.jpg"
  ],
  "biscoff-tres-leches": [
    "/images/bmw/dish_15.jpg",
    "/images/bmw/cake_wood_box.jpg"
  ],
  "mocha-tres-leches": [
    "/images/bmw/dish_15.jpg",
    "/images/bmw/dish_17.jpg"
  ],
  "classic-tiramisu": [
    "/images/bmw/dish_17.jpg",
    "/images/bmw/dish_15.jpg"
  ]
};

// Exact previous public photo sets for the owner-selected image refresh.
const lastPublishedPhotos: Record<string, Pick<Product, "images" | "imageNote">> = {
  "pistachio-dark-chocolate-tea-cake": { images: ["/images/examples/pistachio-dark-chocolate-tea-cake.webp"], imageNote: "Example presentation of chocolate-pistachio cake; our tea loaf and finish may differ." },
  "three-citrus-tea-cake": { images: ["/images/bmw/citrus-tea-cake-example.webp"], imageNote: "Citrus-glazed tea cake example from our bakery; exact flavour may vary." },
  "pineapple-cake": { images: ["/images/bmw/cake_white_pearl.jpg"], imageNote: "Example design; flavour and decoration may vary." },
  "belgian-chocolate-truffle-cake": { images: ["/images/bmw/cake_ganache_ferrero.jpg", "/images/bmw/chocolate-celebration-cake.webp"], imageNote: "Example design; flavour and decoration may vary." },
  "choco-mocha-cake": { images: ["/images/bmw/chocolate-drip-cake.webp"], imageNote: "Example design; flavour and decoration may vary." },
  "pistachio-rose-celebration-cake": { images: ["/images/bmw/cake_strawberry_wine.jpg"], imageNote: "Example design; flavour and decoration may vary." },
};

// Previously displayed example media, exact image and note pairs for saved baskets/catalogues.
const retiredExamples: Record<string, { path: string; note: string }> = {
  "nutty-mocha-cookies": { path: "/images/stock/nutty-mocha-cookies.webp", note: "Stock photo: chocolate nut cookie example. Actual appearance may vary." },
  "coconut-cookies": { path: "/images/stock/coconut-cookies.webp", note: "Stock photo: coconut cookies. Actual appearance may vary." },
  "dark-chocolate-brownies": { path: "/images/stock/dark-chocolate-brownies.webp", note: "Stock photo: chocolate brownies. Actual appearance may vary." },
  "layered-exotic-brownies": { path: "/images/stock/layered-exotic-brownies.webp", note: "Stock photo: decorated brownie example; layers vary. Actual appearance may vary." },
  "vanilla-cupcakes": { path: "/images/stock/vanilla-cupcakes.webp", note: "Stock photo: vanilla cupcake example. Actual appearance may vary." },
  "lemon-blueberry-cupcakes": { path: "/images/stock/lemon-blueberry-cupcakes.webp", note: "Stock photo: lemon blueberry cupcake example. Actual appearance may vary." },
  "citrus-bloom-cupcakes": { path: "/images/stock/citrus-bloom-cupcakes.webp", note: "Stock photo: citrus cupcake example. Actual appearance may vary." },
  "classic-vanilla-tres-leches": { path: "/images/stock/classic-vanilla-tres-leches.webp", note: "Stock photo: tres leches example; serve size varies. Actual appearance may vary." },
  "classic-tiramisu": { path: "/images/stock/classic-tiramisu.webp", note: "Stock photo: tiramisu example. Actual appearance may vary." },
  "pistachio-dark-chocolate-tea-cake": { path: "/images/stock/chocolate-pistachio-tea-cake-example.webp", note: "Chocolate cake slices with pistachios; our loaf and finish may differ." },
  "coffee-caramel-tea-cake": { path: "/images/stock/coffee-loaf-cake-example.webp", note: "Coffee loaf cake reference; our salted-caramel finish may differ." },
  "karachi-biscuits": { path: "/images/stock/karachi-fruit-biscuits-example.webp", note: "Karachi-style fruit biscuits reference; our handmade biscuits may look different." },
  "snickers-cupcakes": { path: "/images/stock/chocolate-caramel-cupcakes-example.webp", note: "Chocolate-caramel cupcake reference; our peanut and ganache finish may differ." },
  "biscoff-cupcakes": { path: "/images/stock/caramel-cupcakes-example.webp", note: "Caramel cupcake reference; our Biscoff cookie-butter frosting is not pictured." },
  "biscoff-tres-leches": { path: "/images/stock/tres-leches-serving-example.webp", note: "Tres leches serving reference; our Biscoff finish and 200g tub are not pictured." },
  "mocha-tres-leches": { path: "/images/stock/chocolate-tres-leches-example.webp", note: "Chocolate tres leches serving reference; our mocha finish and 200g tub may look different." },
};

export function refreshCatalogPhotos(products: Product[]): Product[] {
  const published = new Map(ALL_PRODUCTS.map((product) => [product.slug, product]));
  return products.map((product) => {
    const previous = oldPhotos[product.slug];
    const current = published.get(product.slug);
    if (!current) return product;
    // Previously deployed placeholders should receive newly verified photos too.
    // Match the exact published fallback and note, never a locally chosen asset.
    const isPublishedPlaceholder = product.images.length === 1 &&
      product.images[0] === "/assets/product-photo-coming-soon.svg" &&
      product.imageNote === "Product photo coming soon." &&
      current.images[0] !== "/assets/product-photo-coming-soon.svg";
    const retired = retiredExamples[product.slug];
    const isRetiredExample = product.images.length === 1 && retired &&
      product.images[0] === retired.path && product.imageNote === retired.note;
    const lastPublished = lastPublishedPhotos[product.slug];
    const isLastPublished = lastPublished && product.imageNote === lastPublished.imageNote &&
      JSON.stringify(product.images) === JSON.stringify(lastPublished.images);
    if (!isPublishedPlaceholder && !isRetiredExample && !isLastPublished && (!previous || JSON.stringify(product.images) !== JSON.stringify(previous))) return product;
    return { ...product, images: current.images, imageNote: current.imageNote };
  });
}
