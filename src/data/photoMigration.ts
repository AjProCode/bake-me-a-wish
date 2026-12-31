import { ALL_PRODUCTS, Product } from "./catalog";
import { getStockPhoto } from "./stockPhotos";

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
  "pineapple-cake": { images: ["/images/bmw/cake_white_pearl.jpg"], imageNote: "Example design; flavour and decoration may vary." },
  "belgian-chocolate-truffle-cake": { images: ["/images/bmw/cake_ganache_ferrero.jpg", "/images/bmw/chocolate-celebration-cake.webp"], imageNote: "Example design; flavour and decoration may vary." },
  "choco-mocha-cake": { images: ["/images/bmw/chocolate-drip-cake.webp"], imageNote: "Example design; flavour and decoration may vary." },
  "pistachio-rose-celebration-cake": { images: ["/images/bmw/cake_strawberry_wine.jpg"], imageNote: "Example design; flavour and decoration may vary." },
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
    const stock = getStockPhoto(product.slug, product.images[0]);
    const isPublishedStock = product.images.length === 1 && stock && product.imageNote === stock.note;
    const lastPublished = lastPublishedPhotos[product.slug];
    const isLastPublished = lastPublished && product.imageNote === lastPublished.imageNote &&
      JSON.stringify(product.images) === JSON.stringify(lastPublished.images);
    if (!isPublishedPlaceholder && !isPublishedStock && !isLastPublished && (!previous || JSON.stringify(product.images) !== JSON.stringify(previous))) return product;
    return { ...product, images: current.images, imageNote: current.imageNote };
  });
}
