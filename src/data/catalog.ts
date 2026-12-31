export interface IngredientBadge {
  label: string;
  top: string;
  left: string;
  rotation: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  available?: boolean;
}

export interface Product {
  slug: string;
  title: string;
  category: "cookies" | "cakes" | "treats";
  subcategory: string;
  format: string;
  weight: string;
  price: number;
  priceLabel?: string;
  minQty?: number;
  flavours?: string[];
  images: string[];
  imageNote?: string;
  ingredients: IngredientBadge[];
  description: string;
  allergyNote: string;
  pickupNote: string;
  variants?: ProductVariant[];
}

export const CAKES: Product[] = [
  // CELEBRATION CAKES
  {
    slug: "pineapple-cake",
    title: "Pineapple Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 600,
    priceLabel: "₹600 / ₹1,100",
    images: ["/images/bmw/cake_strawberry_wine.jpg"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Fresh Pineapple", top: "26%", left: "26%", rotation: "-12deg" },
      { label: "Whipped Cream", top: "25%", left: "74%", rotation: "16deg" },
    ],
    description:
      "Light vanilla sponge layered with caramelized pineapple compote and cloud-like whipped cream — a beloved Bake Me A Wish classic.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 600, available: true },
      { id: "1 kg", label: "1 kg", price: 1100, available: true },
    ],
  },
  {
    slug: "chocolate-cake",
    title: "Chocolate Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 650,
    priceLabel: "₹650 / ₹1,200",
    images: ["/images/bmw/chocolate-celebration-cake.webp", "/images/bmw/chocolate-drip-cake.webp"],
    ingredients: [
      { label: "Rich Cocoa", top: "25%", left: "25%", rotation: "-18deg" },
      { label: "Silky Ganache", top: "28%", left: "73%", rotation: "18deg" },
    ],
    description:
      "Moist eggless dark cocoa sponge frosted in smooth whipped chocolate ganache, crafted fresh for every celebration.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 650, available: true },
      { id: "1 kg", label: "1 kg", price: 1200, available: true },
    ],
  },
  {
    slug: "black-forest-cake",
    title: "Black Forest Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 700,
    priceLabel: "₹700 / ₹1,300",
    images: ["/images/bmw/chocolate-drip-cake.webp"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Dark Chocolate", top: "26%", left: "26%", rotation: "-14deg" },
      { label: "Cherry Compote", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Decadent chocolate sponge soaked with cherry syrup, layered with whipped cream and dark chocolate shavings.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 700, available: true },
      { id: "1 kg", label: "1 kg", price: 1300, available: true },
    ],
  },
  {
    slug: "butterscotch-cake",
    title: "Butterscotch Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 600,
    priceLabel: "₹600 / ₹1,100",
    images: ["/images/bmw/custom-theme-cake.webp"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Caramel Praline", top: "24%", left: "26%", rotation: "-12deg" },
      { label: "Butterscotch", top: "26%", left: "74%", rotation: "18deg" },
    ],
    description:
      "Soft caramel sponge filled with house-made butterscotch sauce and crunchy almond-sugar praline.",
    allergyNote: "100% Eggless • May contain nuts",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 600, available: true },
      { id: "1 kg", label: "1 kg", price: 1100, available: true },
    ],
  },
  {
    slug: "belgian-chocolate-truffle-cake",
    title: "Belgian Chocolate Truffle Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 850,
    priceLabel: "₹850 / ₹1,500",
    images: ["/images/bmw/chocolate-celebration-cake.webp", "/images/bmw/cake_ganache_ferrero.jpg"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Belgian Couverture", top: "26%", left: "28%", rotation: "-14deg" },
      { label: "Dark Truffle", top: "28%", left: "72%", rotation: "16deg" },
      { label: "Hazelnut Crunch", top: "73%", left: "28%", rotation: "12deg" },
    ],
    description:
      "Our bestseller celebration cake: deeply fudgy chocolate sponge layered with pure Belgian dark chocolate truffle ganache.",
    allergyNote: "100% Eggless • May contain hazelnuts",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 850, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  {
    slug: "lemon-blueberry-cake",
    title: "Lemon Blueberry Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 800,
    priceLabel: "₹800 / ₹1,400",
    images: ["/images/bmw/gallery_10.jpg"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Zesty Lemon", top: "26%", left: "26%", rotation: "-16deg" },
      { label: "Blueberry Compote", top: "27%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Bright citrus-infused sponge paired with wild blueberry compote and velvety lemon buttercream.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1400, available: true },
    ],
  },
  {
    slug: "choco-mocha-cake",
    title: "Choco Mocha Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 700,
    priceLabel: "₹700 / ₹1,300",
    images: ["/images/bmw/calendar-choco-mocha-birthday-cake.webp"],
    ingredients: [
      { label: "Espresso Roast", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Dark Chocolate", top: "29%", left: "72%", rotation: "18deg" },
    ],
    description:
      "Rich chocolate sponge kissed with fresh brewed espresso and layered in silky mocha truffle cream.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 700, available: true },
      { id: "1 kg", label: "1 kg", price: 1300, available: true },
    ],
  },
  {
    slug: "salted-caramel-almond-crunch-cake",
    title: "Salted Caramel with Almond Crunch",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 850,
    priceLabel: "₹850 / ₹1,500",
    images: ["/images/bmw/cake_tropical_2025.jpg"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Salted Caramel", top: "24%", left: "27%", rotation: "-15deg" },
      { label: "Almond Crunch", top: "28%", left: "73%", rotation: "17deg" },
    ],
    description:
      "Velvety caramel-infused layers finished with sea-salted caramel drizzle and roasted almond brittle.",
    allergyNote: "100% Eggless • Contains tree nuts (almonds)",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 850, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  {
    slug: "pistachio-rose-celebration-cake",
    title: "Pistachio Rose Celebration Cake",
    category: "cakes",
    subcategory: "Celebration Cakes",
    format: "½ kg / 1 kg",
    weight: "100% Eggless",
    price: 850,
    priceLabel: "₹850 / ₹1,500",
    images: ["/images/bmw/floral-celebration-cake.webp"],
    imageNote: "Example design; flavour and decoration may vary.",
    ingredients: [
      { label: "Pistachio", top: "26%", left: "26%", rotation: "-14deg" },
      { label: "Damask Rose", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Aromatic pistachio sponge layered with delicate rose-infused cream and crushed pistachios. Custom fondant & theme designs available upon request.",
    allergyNote: "100% Eggless • Contains pistachios",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "½ kg", label: "½ kg", price: 850, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  // TEA TIME CAKES
  {
    slug: "pistachio-rose-tea-cake",
    title: "Pistachio Rose Tea Time Cake",
    category: "cakes",
    subcategory: "Tea Time Cakes",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 800,
    priceLabel: "₹800 / ₹1,500",
    images: ["/images/bmw/pistachio-rose-loaf-cakes.webp"],
    ingredients: [
      { label: "Roasted Pistachio", top: "26%", left: "28%", rotation: "-14deg" },
      { label: "Rose Petals", top: "28%", left: "73%", rotation: "18deg" },
    ],
    description:
      "Fragrant cardamom-and-rose tea cake studded with green pistachios — perfect alongside evening chai or coffee.",
    allergyNote: "100% Eggless • Contains pistachios",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  {
    slug: "pistachio-dark-chocolate-tea-cake",
    title: "Pistachio Dark Chocolate Tea Cake",
    category: "cakes",
    subcategory: "Tea Time Cakes",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 800,
    priceLabel: "₹800 / ₹1,500",
    images: ["/images/stock/chocolate-pistachio-tea-cake-example.webp"],
    imageNote: "Chocolate cake slices with pistachios; our loaf and finish may differ.",
    ingredients: [
      { label: "Dark Chocolate", top: "25%", left: "26%", rotation: "-16deg" },
      { label: "Pistachio", top: "28%", left: "74%", rotation: "15deg" },
    ],
    description:
      "Tender dark chocolate loaf glazed with glossy bittersweet ganache and finished with roasted pistachio slivers.",
    allergyNote: "100% Eggless • Contains pistachios",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  {
    slug: "three-citrus-tea-cake",
    title: "Three Citrus Tea Time Cake",
    category: "cakes",
    subcategory: "Tea Time Cakes",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 800,
    priceLabel: "₹800 / ₹1,500",
    images: ["/images/bmw/citrus-tea-cake-example.webp"],
    imageNote: "Citrus-glazed tea cake example from our bakery; exact flavour may vary.",
    ingredients: [
      { label: "Orange & Lemon", top: "25%", left: "27%", rotation: "-14deg" },
      { label: "Candied Citrus", top: "28%", left: "73%", rotation: "18deg" },
    ],
    description:
      "Zesty lemon, orange, and lime zest baked into a buttery crumb and finished with a bright citrus soak.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  {
    slug: "very-berry-tea-cake",
    title: "Very Berry Tea Time Cake",
    category: "cakes",
    subcategory: "Tea Time Cakes",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 900,
    priceLabel: "₹900 / ₹1,600",
    images: ["/images/bmw/lemon-blueberry-tea-cake.webp"],
    imageNote: "Berry tea cake example; exact flavour may vary.",
    ingredients: [
      { label: "Cranberries", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Mixed Berries", top: "29%", left: "73%", rotation: "18deg" },
    ],
    description:
      "Juicy dried cranberries, blueberries, and berry compote folded into a moist golden tea cake.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 900, available: true },
      { id: "1 kg", label: "1 kg", price: 1600, available: true },
    ],
  },
  {
    slug: "coffee-caramel-tea-cake",
    title: "Coffee Caramel Tea Time Cake",
    category: "cakes",
    subcategory: "Tea Time Cakes",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 800,
    priceLabel: "₹800 / ₹1,500",
    images: ["/images/stock/coffee-loaf-cake-example.webp"],
    imageNote: "Coffee loaf cake reference; our salted-caramel finish may differ.",
    ingredients: [
      { label: "Roasted Coffee", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Golden Caramel", top: "29%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Aromatic espresso-spiked tea loaf swirled with warm salted caramel — made for slow afternoon pours.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
];

export const COOKIES: Product[] = [
  {
    slug: "choco-chip-cookies",
    title: "Choco Chip Cookies",
    category: "cookies",
    subcategory: "Classic Favourites",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 650,
    priceLabel: "₹650 / ₹1,200",
    images: ["/images/bmw/cookie_choc_chip.jpg", "/images/bmw/chocolate-chip-cookies-coffee.webp", "/images/bmw/chocolate-chip-cookies-tray.webp"],
    ingredients: [
      { label: "Belgian Choco", top: "26%", left: "26%", rotation: "-12deg" },
      { label: "Real Butter", top: "26%", left: "73%", rotation: "16deg" },
      { label: "Gooey Center", top: "73%", left: "28%", rotation: "18deg" },
    ],
    description:
      "Thick, golden-edged chocolate chunk cookies baked fresh to order with real butter and rich dark chocolate.",
    allergyNote: "100% Eggless • May contain nuts",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 650, available: true },
      { id: "1 kg", label: "1 kg", price: 1200, available: true },
    ],
  },
  {
    slug: "ragi-gluten-free-cookies",
    title: "Ragi Gluten Free Cookies",
    category: "cookies",
    subcategory: "Classic Favourites",
    format: "Half kg / 1 kg",
    weight: "Gluten Free",
    price: 700,
    priceLabel: "₹700 / ₹1,400",
    images: ["/images/bmw/cookie_ragi_gf.jpg", "/images/bmw/ragi_cookies_3.jpg", "/images/bmw/ragi_cookies_1.jpg"],
    ingredients: [
      { label: "Finger Millet (Ragi)", top: "26%", left: "28%", rotation: "-14deg" },
      { label: "Almonds & Oats", top: "27%", left: "73%", rotation: "16deg" },
      { label: "Flax Seeds", top: "74%", left: "26%", rotation: "14deg" },
    ],
    description:
      "Wholesome gluten-free ragi cookies loaded with roasted almonds, rolled oats, and flax seeds — guilt-free crunch in every bite.",
    allergyNote: "Gluten Free • 100% Eggless • Contains almonds",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 700, available: true },
      { id: "1 kg", label: "1 kg", price: 1400, available: true },
    ],
  },
  {
    slug: "nankhatai",
    title: "Nankhatai",
    category: "cookies",
    subcategory: "Classic Favourites",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 600,
    priceLabel: "₹600 / ₹1,100",
    images: ["/images/bmw/nankhatai-ghee-shortbread.webp"],
    ingredients: [
      { label: "Pure Ghee", top: "25%", left: "26%", rotation: "-15deg" },
      { label: "Cardamom", top: "27%", left: "74%", rotation: "18deg" },
    ],
    description:
      "Melt-in-your-mouth traditional Indian shortbread cookies infused with green cardamom and roasted nuts.",
    allergyNote: "100% Eggless • Contains dairy, wheat & pistachios",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 600, available: true },
      { id: "1 kg", label: "1 kg", price: 1100, available: true },
    ],
  },
  {
    slug: "coconut-cookies",
    title: "Coconut Cookies",
    category: "cookies",
    subcategory: "Classic Favourites",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 600,
    priceLabel: "₹600 / ₹1,100",
    images: ["/images/stock/coconut-cookies.webp"],
    imageNote: "Stock photo: coconut cookies. Actual appearance may vary.",
    ingredients: [
      { label: "Toasted Coconut", top: "26%", left: "26%", rotation: "-12deg" },
      { label: "Crisp & Buttery", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Fragrant desiccated coconut baked into crisp, golden butter cookies made for pairing with afternoon chai.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 600, available: true },
      { id: "1 kg", label: "1 kg", price: 1100, available: true },
    ],
  },
  {
    slug: "nutty-mocha-cookies",
    title: "Nutty Mocha Cookies",
    category: "cookies",
    subcategory: "Classic Favourites",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 650,
    priceLabel: "₹650 / ₹1,200",
    images: ["/images/stock/nutty-mocha-cookies.webp"],
    imageNote: "Stock photo: chocolate nut cookie example. Actual appearance may vary.",
    ingredients: [
      { label: "Roasted Nuts", top: "26%", left: "26%", rotation: "-14deg" },
      { label: "Espresso & Cocoa", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Bold espresso, cocoa, and crunchy roasted nuts folded into chewy artisanal cookies.",
    allergyNote: "100% Eggless • Contains tree nuts",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 650, available: true },
      { id: "1 kg", label: "1 kg", price: 1200, available: true },
    ],
  },
  {
    slug: "karachi-biscuits",
    title: "Karachi Biscuits",
    category: "cookies",
    subcategory: "Classic Favourites",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 650,
    priceLabel: "₹650 / ₹1,200",
    images: ["/images/stock/karachi-fruit-biscuits-example.webp"],
    imageNote: "Karachi-style fruit biscuits reference; our handmade biscuits may look different.",
    ingredients: [
      { label: "Cashews", top: "26%", left: "26%", rotation: "-14deg" },
      { label: "Tutti Frutti", top: "27%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Nostalgic fruit-and-cashew shortbread biscuits crisp at the edges with delicate cardamom warmth.",
    allergyNote: "100% Eggless • Contains cashews, dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 650, available: true },
      { id: "1 kg", label: "1 kg", price: 1200, available: true },
    ],
  },
  {
    slug: "wholesome-granola",
    title: "Wholesome Granola",
    category: "cookies",
    subcategory: "Granola",
    format: "1 kg Jar / Pack",
    weight: "100% Eggless",
    price: 1400,
    priceLabel: "₹1,400 / kg",
    images: ["/images/bmw/wholesome-granola-jar.webp", "/images/bmw/hamper_diwali_10.jpg"],
    ingredients: [
      { label: "Roasted Seeds", top: "25%", left: "26%", rotation: "-12deg" },
      { label: "Almonds & Oats", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Slow-toasted rolled oats, pumpkin seeds, sunflower seeds, flax, and roasted nuts lightly sweetened for everyday crunch.",
    allergyNote: "Contains tree nuts & seeds",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [{ id: "1 kg", label: "1 kg Pack", price: 1400, available: true }],
  },
];

export const TREATS: Product[] = [
  // BROWNIES
  {
    slug: "dark-chocolate-brownies",
    title: "Dark Chocolate Brownies",
    category: "treats",
    subcategory: "Brownies",
    format: "Half kg / 1 kg",
    weight: "100% Eggless",
    price: 800,
    priceLabel: "₹800 / ₹1,500",
    images: ["/images/stock/dark-chocolate-brownies.webp"],
    imageNote: "Stock photo: chocolate brownies. Actual appearance may vary.",
    ingredients: [
      { label: "Rich Dark Cocoa", top: "26%", left: "28%", rotation: "-14deg" },
      { label: "Fudgy Crinkle Top", top: "28%", left: "72%", rotation: "15deg" },
    ],
    description:
      "Rich, fudgy, and classic — dense dark chocolate brownies baked to a glossy crinkle top.",
    allergyNote: "100% Eggless • May contain nuts",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
  {
    slug: "layered-exotic-brownies",
    title: "Layered Exotic Brownies",
    category: "treats",
    subcategory: "Brownies",
    format: "Half kg / 1 kg",
    weight: "Flavours upon request",
    price: 1000,
    priceLabel: "₹1,000 / ₹1,800",
    images: ["/images/stock/layered-exotic-brownies.webp"],
    imageNote: "Stock photo: decorated brownie example; layers vary. Actual appearance may vary.",
    ingredients: [
      { label: "Biscoff / Nutella", top: "26%", left: "28%", rotation: "-14deg" },
      { label: "Fudge Swirls", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Indulgent double-layered brownies finished with gourmet toppings — custom flavours available upon request.",
    allergyNote: "100% Eggless • May contain nuts",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 1000, available: true },
      { id: "1 kg", label: "1 kg", price: 1800, available: true },
    ],
  },
  // CUPCAKES (Min 4 per flavour)
  {
    slug: "vanilla-cupcakes",
    title: "Vanilla Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹60 each",
    price: 60,
    priceLabel: "₹60 each (Min 4)",
    minQty: 4,
    images: ["/images/stock/vanilla-cupcakes.webp"],
    imageNote: "Stock photo: vanilla cupcake example. Actual appearance may vary.",
    ingredients: [
      { label: "Madagascar Vanilla", top: "25%", left: "26%", rotation: "-12deg" },
      { label: "Buttercream Swirl", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Small treats, big joy — fluffy eggless vanilla cupcakes topped with swirled buttercream. Minimum order 4 per flavour.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "chocolate-cupcakes",
    title: "Chocolate Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹60 each",
    price: 60,
    priceLabel: "₹60 each (Min 4)",
    minQty: 4,
    images: ["/images/bmw/cupcakes_choc.jpg"],
    ingredients: [
      { label: "Dark Cocoa", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Whipped Frosting", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Soft chocolate cupcakes crowned with whipped cocoa buttercream and chocolate pearls. Minimum order 4 per flavour.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "truffle-cupcakes",
    title: "Truffle Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹80 each",
    price: 80,
    priceLabel: "₹80 each (Min 4)",
    minQty: 4,
    images: ["/images/bmw/cupcakes_choc.jpg"],
    imageNote: "Chocolate cupcake example; exact frosting may vary.",
    ingredients: [
      { label: "Chocolate Truffle", top: "25%", left: "28%", rotation: "-12deg" },
      { label: "Gold Sprinkles", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Rich dark sponge piped with silky chocolate truffle ganache. Minimum order 4 per flavour.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "lemon-blueberry-cupcakes",
    title: "Lemon Blueberry Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹100 each",
    price: 100,
    priceLabel: "₹100 each (Min 4)",
    minQty: 4,
    images: ["/images/stock/lemon-blueberry-cupcakes.webp"],
    imageNote: "Stock photo: lemon blueberry cupcake example. Actual appearance may vary.",
    ingredients: [
      { label: "Lemon Zest", top: "26%", left: "26%", rotation: "-14deg" },
      { label: "Blueberry", top: "27%", left: "74%", rotation: "15deg" },
    ],
    description:
      "Tender lemon cupcakes filled with berry compote and crowned with tangy citrus frosting. Minimum order 4 per flavour.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "snickers-cupcakes",
    title: "Snickers Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹100 each",
    price: 100,
    priceLabel: "₹100 each (Min 4)",
    minQty: 4,
    images: ["/images/stock/chocolate-caramel-cupcakes-example.webp"],
    imageNote: "Chocolate-caramel cupcake reference; our peanut and ganache finish may differ.",
    ingredients: [
      { label: "Roasted Peanuts", top: "25%", left: "26%", rotation: "-15deg" },
      { label: "Caramel Drip", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Chocolate cupcakes loaded with salted caramel, roasted peanuts, and chocolate ganache swirl. Minimum order 4.",
    allergyNote: "100% Eggless • Contains peanuts • Min 4",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "biscoff-cupcakes",
    title: "Biscoff Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹100 each",
    price: 100,
    priceLabel: "₹100 each (Min 4)",
    minQty: 4,
    images: ["/images/stock/caramel-cupcakes-example.webp"],
    imageNote: "Caramel cupcake reference; our Biscoff cookie-butter frosting is not pictured.",
    ingredients: [
      { label: "Lotus Biscoff", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Cookie Butter", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Spiced caramel sponge cored with melted Lotus Biscoff spread and topped with cookie butter frosting. Minimum order 4.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "citrus-bloom-cupcakes",
    title: "Citrus Bloom Cupcakes",
    category: "treats",
    subcategory: "Cupcakes",
    format: "Min 4 cupcakes",
    weight: "₹100 each",
    price: 100,
    priceLabel: "₹100 each (Min 4)",
    minQty: 4,
    images: ["/images/stock/citrus-bloom-cupcakes.webp"],
    imageNote: "Stock photo: citrus cupcake example. Actual appearance may vary.",
    ingredients: [
      { label: "Citrus Floral", top: "25%", left: "26%", rotation: "-12deg" },
      { label: "Zesty Cream", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Delicate floral-piped citrus cupcakes bursting with bright orange and lemon aroma. Minimum order 4.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  // MUFFINS
  {
    slug: "choco-chip-muffins",
    title: "Choco Chip Muffins",
    category: "treats",
    subcategory: "Muffins",
    format: "Min 4 muffins",
    weight: "₹70 each",
    price: 70,
    priceLabel: "₹70 each (Min 4)",
    minQty: 4,
    images: ["/images/bmw/choco-chip-muffins.webp"],
    ingredients: [
      { label: "Soft & Moist", top: "25%", left: "26%", rotation: "-12deg" },
      { label: "Choco Chips", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Soft, moist, and irresistible bakery-style vanilla muffins studded with dark chocolate chips. Minimum order 4 per flavour.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "double-chocolate-muffins",
    title: "Double Chocolate Muffins",
    category: "treats",
    subcategory: "Muffins",
    format: "Min 4 muffins",
    weight: "₹80 each",
    price: 80,
    priceLabel: "₹80 each (Min 4)",
    minQty: 4,
    images: ["/images/bmw/double-chocolate-muffin.webp"],
    ingredients: [
      { label: "Double Cocoa", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Melted Chips", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Rich cocoa batter packed with chocolate chips for a tall, tender crumb. Minimum order 4 per flavour.",
    allergyNote: "100% Eggless • Minimum 4 per flavour",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  // TRES LECHES (200g tub)
  {
    slug: "classic-vanilla-tres-leches",
    title: "Classic Vanilla Tres Leches",
    category: "treats",
    subcategory: "Tres Leches",
    format: "200g tub",
    weight: "Individual size",
    price: 350,
    priceLabel: "₹350",
    images: ["/images/stock/classic-vanilla-tres-leches.webp"],
    imageNote: "Stock photo: tres leches example; serve size varies. Actual appearance may vary.",
    ingredients: [
      { label: "Three-Milk Soak", top: "25%", left: "28%", rotation: "-14deg" },
      { label: "Whipped Cream", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Soft, creamy, unforgettable — airy vanilla sponge soaked in sweet three-milk blend inside a 200g individual tub.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "fruit-overload-tres-leches",
    title: "Fruit Overload Tres Leches",
    category: "treats",
    subcategory: "Tres Leches",
    format: "200g tub",
    weight: "Individual size",
    price: 400,
    priceLabel: "₹400",
    images: ["/images/bmw/dish_15.jpg"],
    imageNote: "Fruit tres leches example; toppings may vary.",
    ingredients: [
      { label: "Fresh Strawberries", top: "25%", left: "28%", rotation: "-14deg" },
      { label: "Gold Leaf & Cream", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Milk-soaked sponge layered with strawberry compote, piped cream rosettes, and fresh seasonal fruits in a 200g tub.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "biscoff-tres-leches",
    title: "Biscoff Tres Leches",
    category: "treats",
    subcategory: "Tres Leches",
    format: "200g tub",
    weight: "Individual size",
    price: 400,
    priceLabel: "₹400",
    images: ["/images/stock/tres-leches-serving-example.webp"],
    imageNote: "Tres leches serving reference; our Biscoff finish and 200g tub are not pictured.",
    ingredients: [
      { label: "Biscoff Milk Soak", top: "25%", left: "28%", rotation: "-12deg" },
      { label: "Speculoos Crumble", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Caramelized Lotus Biscoff milk soak topped with whipped cream and crunchy Biscoff biscuit crumble (200g tub).",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  {
    slug: "mocha-tres-leches",
    title: "Mocha Tres Leches",
    category: "treats",
    subcategory: "Tres Leches",
    format: "200g tub",
    weight: "Individual size",
    price: 350,
    priceLabel: "₹350",
    images: ["/images/stock/chocolate-tres-leches-example.webp"],
    imageNote: "Chocolate tres leches serving reference; our mocha finish and 200g tub may look different.",
    ingredients: [
      { label: "Espresso Milk", top: "25%", left: "26%", rotation: "-14deg" },
      { label: "Cocoa Cream", top: "28%", left: "73%", rotation: "15deg" },
    ],
    description:
      "Espresso-chocolate three-milk sponge finished with mocha whipped cream in a 200g individual tub.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
  },
  // TIRAMISU
  {
    slug: "classic-tiramisu",
    title: "Tiramisu",
    category: "treats",
    subcategory: "Tiramisu",
    format: "Half kg / 1 kg",
    weight: "Italian Classic, Reimagined",
    price: 800,
    priceLabel: "₹800 / ₹1,500",
    images: ["/images/stock/classic-tiramisu.webp"],
    imageNote: "Stock photo: tiramisu example. Actual appearance may vary.",
    ingredients: [
      { label: "Espresso Soak", top: "26%", left: "26%", rotation: "-14deg" },
      { label: "Mascarpone Cream", top: "28%", left: "73%", rotation: "16deg" },
    ],
    description:
      "Italian classic, reimagined eggless — espresso-soaked sponge layered with whipped mascarpone cream and dusted cocoa.",
    allergyNote: "100% Eggless • Contains dairy & wheat",
    pickupNote: "48 hours advance order • 50% booking advance",
    variants: [
      { id: "Half kg", label: "Half kg", price: 800, available: true },
      { id: "1 kg", label: "1 kg", price: 1500, available: true },
    ],
  },
];

export const ALL_PRODUCTS: Product[] = [...CAKES, ...COOKIES, ...TREATS];

export const BESTSELLERS: Product[] = [
  CAKES[4],   // Belgian Chocolate Truffle Cake
  COOKIES[0], // Choco Chip Cookies
  CAKES[9],   // Pistachio Rose Tea Time Cake
];

export const ARCHES_ITEMS: Array<
  | { type: "photo"; src: string; alt: string; random: number }
  | { type: "icon"; src: string; alt: string }
> = [
  { type: "photo", src: "/images/bmw/cake_white_pearl.jpg", alt: "White pearl celebration cake", random: 0 },
  { type: "photo", src: "/images/bmw/cupcakes_choc.jpg", alt: "Chocolate frosted cupcakes", random: 1 },
  { type: "photo", src: "/images/bmw/dish_17.jpg", alt: "Hazelnut chocolate strawberry cake", random: 0 },
  { type: "icon", src: "/assets/cake_full.svg", alt: "Cake illustration" },
  { type: "photo", src: "/images/bmw/cookie_choc_chip.jpg", alt: "Choco chip cookies", random: 1 },
  { type: "photo", src: "/images/bmw/dish_15.jpg", alt: "Strawberry Tres Leches tubs", random: 0 },
  { type: "photo", src: "/images/bmw/pistachio-rose-loaf-cakes.webp", alt: "Pistachio and rose tea cakes", random: 1 },
  { type: "icon", src: "/assets/cookie_full.svg", alt: "Cookie illustration" },
  { type: "photo", src: "/images/bmw/cake_strawberry_wine.jpg", alt: "Fresh strawberry celebration cake", random: 0 },
  { type: "photo", src: "/images/bmw/choco-chip-muffins.webp", alt: "Fresh chocolate chip muffins", random: 1 },
  { type: "photo", src: "/images/bmw/wholesome-granola-jar.webp", alt: "Wholesome granola jar", random: 0 },
  { type: "icon", src: "/assets/cake_full.svg", alt: "Cake illustration" },
];

export const TESTIMONIALS = [
  {
    quote:
      "The cake was not only beautifully decorated but also incredibly fresh and flavorful. Every bite felt special, and my guests couldn’t stop appreciating it. Highly recommended for birthdays, weddings, and any special occasion!",
    author: "Aman Srivastava",
    meta: "5.0 ★ Google Review • Lucknow",
  },
  {
    quote:
      "I ordered a chocolate cake from Bake Me A Wish in Lucknow for my friend, and I’m extremely happy with the experience. Rich chocolate flavor, soft moist texture, neat packaging, and right on time.",
    author: "Heena Agrawal",
    meta: "5.0 ★ Google Review • Lucknow",
  },
  {
    quote:
      "Every item I’ve tried has been incredibly fresh, beautifully made, and absolutely delicious. It’s clear that a lot of love and care goes into your baking — already looking forward to ordering again!",
    author: "Swatimishra Mishra",
    meta: "5.0 ★ Google Review • Lucknow",
  },
  {
    quote:
      "Very delicious cake, loved it! Very quick service and on-time delivery with awesome taste and fabulous custom design.",
    author: "Rahul Sapra",
    meta: "5.0 ★ Google Review • Lucknow",
  },
  {
    quote:
      "One stop destination for all your bakery needs — cakes, cookies, hampers and savouries. Any new idea you come up with, Reshu Jindal is always there to turn it into reality!",
    author: "Priya Agarwal",
    meta: "5.0 ★ Google Review • Lucknow",
  },
];

export const ABOUT_TIMELINE = [
  {
    title: "Crafted 100% Eggless in Lucknow",
    image: "/images/bmw/cake_strawberry_wine.jpg",
    icon: "/assets/cookie_full.svg",
    body: "Founded in Vikrant Khand, Gomti Nagar by chef and baker Reshu Jindal, Bake Me A Wish was born from a simple promise: every celebration deserves pure, freshly baked, 100% eggless treats crafted with real butter, Belgian chocolate, and heartfelt care.",
  },
  {
    title: "From Custom Cakes to Festive Hampers",
    image: "/images/bmw/festive-gift-hampers.webp",
    icon: "/assets/cake_full.svg",
    body: "Over the years, Bake Me A Wish has grown into Lucknow's go-to boutique home bakery — crafting bespoke tiered birthday cakes, aromatic pistachio rose tea-time cakes, gluten-free ragi cookies, Tres Leches tubs, Tiramisu, and curated Diwali & celebration hampers.",
  },
  {
    title: "The Bakery & Hands-On Academy",
    // Bakery's Belgian chocolate-orange cake, selected by the owner.
    image: "/images/bmw/belgian-chocolate-orange-cake.webp",
    imageAlt: "Belgian chocolate-orange cake decorated with dried orange slices and cinnamon by Bake Me A Wish, Lucknow",
    icon: "/assets/cake.svg",
    body: "Rated 4.7 stars across 93+ Google reviews, we also share the joy of baking through hands-on workshops at our Lucknow studio — while baking every custom order fresh with a 48-hour advance booking.",
  },
];
