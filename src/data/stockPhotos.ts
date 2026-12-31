// Licensed third-party illustrative images, never genuine Bake Me A Wish product photos.
// Keep published entries for returning-browser migration even when a genuine photo replaces them.
type StockPhoto = { path: string; note: string; author: string; source: string; license: string; licenseUrl: string };
export const stockPhotos: Record<string, StockPhoto> = {
  "nutty-mocha-cookies": {
    "path": "/images/stock/nutty-mocha-cookies.webp",
    "note": "Stock photo: chocolate nut cookie example. Actual appearance may vary.",
    "author": "J Doll",
    "source": "https://commons.wikimedia.org/wiki/File:Chocolate_Walnut_Cookies_(140490681).jpeg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
  },
  "coconut-cookies": {
    "path": "/images/stock/coconut-cookies.webp",
    "note": "Stock photo: coconut cookies. Actual appearance may vary.",
    "author": "Cloud2225",
    "source": "https://commons.wikimedia.org/wiki/File:Coconut_biscuits_made_at_home.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "dark-chocolate-brownies": {
    "path": "/images/stock/dark-chocolate-brownies.webp",
    "note": "Stock photo: chocolate brownies. Actual appearance may vary.",
    "author": "Steph Laing; colour adjustment by Hohum",
    "source": "https://commons.wikimedia.org/wiki/File:Brownies_stacked_on_a_plate.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "layered-exotic-brownies": {
    "path": "/images/stock/layered-exotic-brownies.webp",
    "note": "Stock photo: decorated brownie example; layers vary. Actual appearance may vary.",
    "author": "Cloud2225",
    "source": "https://commons.wikimedia.org/wiki/File:Dark_chocolate_walnut_brownie_with_choco_chips.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "vanilla-cupcakes": {
    "path": "/images/stock/vanilla-cupcakes.webp",
    "note": "Stock photo: vanilla cupcake example. Actual appearance may vary.",
    "author": "Sarah Howells",
    "source": "https://commons.wikimedia.org/wiki/File:Gallery_1.JPG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "lemon-blueberry-cupcakes": {
    "path": "/images/stock/lemon-blueberry-cupcakes.webp",
    "note": "Stock photo: lemon blueberry cupcake example. Actual appearance may vary.",
    "author": "Janet Hudson",
    "source": "https://commons.wikimedia.org/wiki/File:Blueberried_Lemon_Poppyseed.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "citrus-bloom-cupcakes": {
    "path": "/images/stock/citrus-bloom-cupcakes.webp",
    "note": "Stock photo: citrus cupcake example. Actual appearance may vary.",
    "author": "Kristin Ausk",
    "source": "https://commons.wikimedia.org/wiki/File:Organic_vanilla_lemon_cupcake_topped_with_organic_lemon_buttercream.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
  },
  "classic-vanilla-tres-leches": {
    "path": "/images/stock/classic-vanilla-tres-leches.webp",
    "note": "Stock photo: tres leches example; serve size varies. Actual appearance may vary.",
    "author": "Lorelei Norman; colour adjustment by Totovicent",
    "source": "https://commons.wikimedia.org/wiki/File:TresLechesCake.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "classic-tiramisu": {
    "path": "/images/stock/classic-tiramisu.webp",
    "note": "Stock photo: tiramisu example. Actual appearance may vary.",
    "author": "Hungry Dudes",
    "source": "https://commons.wikimedia.org/wiki/File:A_serving_of_tiramisu_dusted_with_cacao.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  }
};

export function getStockPhoto(slug: string, image: string | undefined) {
  const entry = stockPhotos[slug];
  return entry?.path === image ? entry : undefined;
}
