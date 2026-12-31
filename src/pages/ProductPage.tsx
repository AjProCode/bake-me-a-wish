import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ALL_PRODUCTS, Product } from "../data/catalog";
import { useStore } from "../context/StoreContext";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { ProductCard } from "../components/ProductCard";
import { StockPhotoCredit } from "../components/StockPhotoCredit";
import { spawnCrumbsFromElement } from "../utils/crumbsCanvas";
import { updateRelativeMouse } from "../utils/mouseTracker";
import { SeoMetadata, SITE_URL } from "../components/SeoMetadata";

const DEFAULT_FLAVOURS: Record<"cakes" | "cookies" | "treats", string[]> = {
  cakes: [
    "Pineapple",
    "Chocolate",
    "Belgian Truffle",
    "Butterscotch",
    "Black Forest",
    "Lemon Blueberry",
    "Choco Mocha",
    "Salted Caramel Almond",
    "Pistachio Rose",
  ],
  cookies: ["Choco Chip", "Ragi Gluten Free", "Nankhatai", "Coconut", "Nutty Mocha", "Karachi Biscuits"],
  treats: ["Dark Chocolate", "Biscoff", "Mocha", "Classic Vanilla", "Fruit Overload", "Lemon Blueberry"],
};

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useStore();
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return (
      <section className="Section SectionPadded">
        <SeoMetadata
          title="Product not found | Bake Me A Wish"
          description="Explore our eggless cakes, cookies and treats."
          path={`/products/${encodeURIComponent(slug ?? "")}`}
          keywords=""
          robots="noindex,follow"
        />
        <h1>Product not found</h1>
        <p>This item is not in the current catalogue.</p>
        <p><Link to="/collections/cakes">Browse our cakes</Link> or <Link to="/collections/cookies">cookies</Link>.</p>
      </section>
    );
  }
  return <ProductDetails key={product.slug} product={product} />;
};

const ProductDetails: React.FC<{ product: Product }> = ({ product }) => {
  const { products, addToCart } = useStore();
  const slug = product.slug;
  const isPublished = ALL_PRODUCTS.some((item) => item.slug === slug);
  const minQty = product.minQty ?? 1;
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(minQty);
  const [selectedFlavours, setSelectedFlavours] = useState<string[]>([]);
  const [customFlavour, setCustomFlavour] = useState("");
  const [refPhoto, setRefPhoto] = useState<string | undefined>(undefined);
  const [refPhotoName, setRefPhotoName] = useState<string | undefined>(undefined);

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedVariantIdx(0);
    setQty(product.minQty ?? 1);
    setSelectedFlavours([]);
    setCustomFlavour("");
    setRefPhoto(undefined);
    setRefPhotoName(undefined);
    window.scrollTo(0, 0);
  }, [slug, product.minQty]);

  useScrollAnimations([slug]);

  const activeVariant = product.variants?.[selectedVariantIdx]?.available !== false ? product.variants?.[selectedVariantIdx] : product.variants?.find((v) => v.available !== false);
  const unavailable = !!product.variants?.length && !activeVariant;
  const displayPrice = activeVariant ? activeVariant.price : product.price;
  const snippetSuffix = " Order fresh in Gomti Nagar, Lucknow.";
  const maxDescription = 155 - snippetSuffix.length;
  const snippetBody = product.description.length <= maxDescription
    ? product.description
    : product.description.slice(0, maxDescription - 1).replace(/\s+\S*$/, "") + "…";
  const productSchema = useMemo<Record<string, unknown>>(() => {
    const offers: Record<string, unknown> = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: unavailable ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      url: `${SITE_URL}/products/${product.slug}`,
      seller: { "@id": `${SITE_URL}/#bakery` },
    };
    const availableVariants =
      product.variants?.filter((variant) => variant.available !== false) ?? [];
    if (availableVariants.length > 1) {
      offers["@type"] = "AggregateOffer";
      offers.lowPrice = Math.min(...availableVariants.map((variant) => variant.price));
      offers.highPrice = Math.max(...availableVariants.map((variant) => variant.price));
      offers.offerCount = availableVariants.length;
      delete offers.price;
    } else if (availableVariants.length === 1) {
      offers.price = availableVariants[0].price;
    }

    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.description,
      ...(!product.imageNote ? { image: product.images.map((image) => new URL(image, SITE_URL).toString()) } : {}),
      sku: product.slug,
      brand: { "@type": "Brand", name: "Bake Me A Wish" },
      offers,
    };
  }, [product, unavailable]);

  const availableFlavours = useMemo(() => {
    if (product.flavours && product.flavours.length > 0) return product.flavours;
    return DEFAULT_FLAVOURS[product.category];
  }, [product]);

  const toggleFlavour = (flavour: string) => {
    setSelectedFlavours((prev) =>
      prev.includes(flavour) ? prev.filter((f) => f !== flavour) : [...prev, flavour]
    );
  };

  const addCustomFlavour = () => {
    const trimmed = customFlavour.trim();
    if (!trimmed) return;
    if (!selectedFlavours.includes(trimmed)) {
      setSelectedFlavours((prev) => [...prev, trimmed]);
    }
    setCustomFlavour("");
  };

  const handleRefPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRefPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setRefPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const related = useMemo(() => {
    const pool = products.filter((p) => p.category === product.category);
    return pool.filter((p) => p.slug !== product.slug).slice(0, 3);
  }, [products, product]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (unavailable) return;
    addToCart(
      product,
      qty,
      activeVariant?.label,
      displayPrice,
      selectedFlavours,
      refPhoto,
      refPhotoName
    );
    setQty(minQty);
  };

  return (
    <section className="Section SectionPadded Product_Page_Section Parallax_Wrapper">
      <SeoMetadata
        title={`${product.title} in Lucknow | Bake Me A Wish`}
        description={snippetBody + snippetSuffix}
        path={`/products/${product.slug}`}
        keywords={`${product.title} Lucknow, ${product.title} Uttar Pradesh, ${product.category} Gomti Nagar, Bake Me A Wish`}
        image={product.imageNote ? "/assets/logo.png" : product.images[0]}
        ogType="product"
        structuredData={productSchema}
        robots={isPublished ? "index,follow" : "noindex,follow"}
      />
      <div className="Product_Hero_Grid">
        {/* LEFT: IMAGE + THUMBNAILS */}
        <div className="Product_Media">
          <div className={`Product_Main_Frame ${product.images[0]?.includes("photo-coming-soon") ? "Product_Photo_Pending" : ""}`}>
            <img
              src={product.images[activeImgIdx] || product.images[0]}
              alt={product.imageNote || product.title}
              fetchPriority="high"
              decoding="async"
            />
            {product.images[0]?.includes("photo-coming-soon") && <span className="Pending_Product_Title" aria-hidden="true">{product.title}</span>}
            {product.imageNote && !product.images[0]?.includes("photo-coming-soon") && (
              <span className="Product_Photo_Note">{product.imageNote}</span>
            )}
          </div>
          <StockPhotoCredit slug={product.slug} image={product.images[activeImgIdx] || product.images[0]} />

          {product.images.length > 1 && (
            <div className="Product_Thumbnails">
              {product.images.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  className={`Additional_Image ${activeImgIdx === idx ? "Active" : ""}`}
                  onClick={() => setActiveImgIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: DETAILS */}
        <div className="Product_Details_Col">
          <h1 className="Product_Details_Title">{product.title}</h1>

          <div className="Product_Meta_Line">
            {product.format && (
              <>
                <span>{product.format}</span>
                <span className="Separator_Dot" />
              </>
            )}
            {product.weight && (
              <>
                <span>{product.weight}</span>
                <span className="Separator_Dot" />
              </>
            )}
            <span>₹{displayPrice.toLocaleString("en-IN")}</span>
          </div>

          {product.ingredients.length > 0 && (
            <div className="Product_Pills">
              {product.ingredients.map((ing, i) => (
                <span key={`${ing.label}-${i}`} className="Product_Pill">
                  {ing.label}
                </span>
              ))}
            </div>
          )}

          <p className="Product_Description">{product.description}</p>

          {product.variants && product.variants.length > 0 && (
            <div className="bernice-variant-selector">
              <span className="bvs-option-label">Weight / Size:</span>
              <div className="bvs-option-buttons">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    className={`bvs-option-btn ${
                      activeVariant?.id === v.id ? "is-selected" : ""
                    }`}
                    disabled={v.available === false}
                    onClick={() => setSelectedVariantIdx(idx)}
                  >
                    <span className="bvs-btn-value">{v.id}</span>
                    <span className="bvs-btn-price">₹{v.price.toLocaleString("en-IN")}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* MULTI-FLAVOUR CLUBBING */}
          <div style={{ margin: "1.25rem 0" }}>
            <span className="bvs-option-label">
              Club Multiple Flavours (Optional):
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {availableFlavours.map((flav) => {
                const active = selectedFlavours.includes(flav);
                return (
                  <button
                    key={flav}
                    type="button"
                    onClick={() => toggleFlavour(flav)}
                    style={{
                      padding: "0.45rem 0.9rem",
                      borderRadius: "999px",
                      border: `1.5px solid ${active ? "var(--charcoal)" : "var(--taupe)"}`,
                      backgroundColor: active ? "var(--blush)" : "var(--white)",
                      color: "var(--charcoal)",
                      fontSize: "0.88rem",
                      fontWeight: active ? 700 : 500,
                      cursor: "pointer",
                    }}
                  >
                    {active ? `✓ ${flav}` : flav}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.65rem", flexWrap: "wrap" }}>
              <input
                type="text"
                placeholder="Add custom flavour to club..."
                value={customFlavour}
                onChange={(e) => setCustomFlavour(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomFlavour();
                  }
                }}
                style={{
                  flex: 1,
                  minWidth: "180px",
                  padding: "0.55rem 0.9rem",
                  borderRadius: "999px",
                  border: "1.5px solid var(--taupe)",
                  backgroundColor: "var(--sand)",
                  color: "var(--charcoal)",
                  fontSize: "0.9rem",
                  outline: "none",
                }}
              />
              <button
                type="button"
                onClick={addCustomFlavour}
                style={{
                  padding: "0.55rem 1rem",
                  borderRadius: "999px",
                  border: "1.5px solid var(--charcoal)",
                  backgroundColor: "var(--white)",
                  color: "var(--charcoal)",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                + Club Flavour
              </button>
            </div>
            {selectedFlavours.length > 0 && (
              <div style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "var(--crust)", fontWeight: 600 }}>
                Clubbed: {selectedFlavours.join(" + ")}
              </div>
            )}
          </div>

          {/* CELEBRATION CAKE REFERENCE PHOTO UPLOAD */}
          {product.subcategory === "Celebration Cakes" && (
            <div
              style={{
                margin: "1.25rem 0",
                padding: "1rem",
                borderRadius: "1rem",
                backgroundColor: "var(--sand)",
                border: "1.5px solid var(--taupe)",
              }}
            >
              <div style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.5rem" }}>
                Have a Celebration Cake Design in Mind? (Optional)
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
                <label
                  style={{
                    padding: "0.55rem 1.1rem",
                    borderRadius: "999px",
                    backgroundColor: "var(--white)",
                    border: "1.5px solid var(--charcoal)",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                  }}
                >
                  Upload Cake Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleRefPhotoUpload}
                    style={{ display: "none" }}
                  />
                </label>

                {refPhoto && (
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <img
                      src={refPhoto}
                      alt="Reference cake"
                      style={{
                        width: "48px",
                        height: "48px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "1.5px solid var(--taupe)",
                      }}
                    />
                    <span style={{ fontSize: "0.85rem" }}>{refPhotoName}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setRefPhoto(undefined);
                        setRefPhotoName(undefined);
                      }}
                      style={{
                        border: "none",
                        background: "var(--red)",
                        color: "#fff",
                        borderRadius: "50%",
                        width: "22px",
                        height: "22px",
                        cursor: "pointer",
                      }}
                      aria-label="Remove reference photo"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="disclaimer">
            <span className="disclaimer_icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3C7.5 3 4 7 4 12C4 16.5 7.5 21 12 21C16.5 21 20 16.5 20 12C20 7 16.5 3 12 3Z"
                  strokeWidth="1.8"
                />
                <path d="M8 9C10.5 7 13.5 7 16 9" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <span>{product.allergyNote}</span>
          </div>

          <div className="disclaimer">
            <span>{product.pickupNote}</span>
          </div>

          <form onSubmit={handleAdd}>
            <div className="Product_Qty_Row">
              <span className="Product_Qty_Label">Quantity :</span>
              <div className="Quantity_Selector">
                <div
                  className="Minus_Button Quantity_Selector_Button"
                  onMouseEnter={(e) => spawnCrumbsFromElement(e.currentTarget)}
                  onClick={(e) => {
                    spawnCrumbsFromElement(e.currentTarget);
                    setQty((q) => Math.max(minQty, q - 1));
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label="Decrease quantity"
                >
                  <span>-</span>
                </div>
                <input type="number" value={qty} readOnly aria-label="Quantity" />
                <div
                  className="Plus_Button Quantity_Selector_Button"
                  onMouseEnter={(e) => spawnCrumbsFromElement(e.currentTarget)}
                  onClick={(e) => {
                    spawnCrumbsFromElement(e.currentTarget);
                    setQty((q) => Math.min(999, q + 1));
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label="Increase quantity"
                >
                  <span>+</span>
                </div>
              </div>
            </div>

            <div
              className="Product_Item_Submit_Container Relative_To_Mouse"
              onMouseEnter={updateRelativeMouse}
              onMouseLeave={updateRelativeMouse}
            >
              <button type="submit" className="Product_Item_Submit Product_Hero_Add_Button" disabled={unavailable}>
                {unavailable ? "Unavailable" : "Add to cart"}
              </button>
            </div>
          </form>

          {/* Value Badges */}
          <div className="Product_Value_Badges">
            <div className="Product_Value_Badge">
              <svg viewBox="0 0 96 64" fill="none" stroke="var(--dark)" strokeWidth="2">
                <path d="M18 30C18 22 25 18 38 18H66C76 18 82 22 82 32V42H74V54H68V42H54V54H48V42H34V54H28V42H20V30Z" />
                <circle cx="15" cy="24" r="5" />
                <circle cx="42" cy="28" r="3" fill="var(--dark)" />
                <circle cx="58" cy="31" r="4" fill="var(--dark)" />
              </svg>
              <span>100% Eggless &amp; Pure Butter</span>
            </div>

            <div className="Product_Value_Badge">
              <svg viewBox="0 0 96 64" fill="none" stroke="var(--dark)" strokeWidth="2">
                <path d="M16 14L40 28L32 42L10 26L16 14Z" fill="#f2f2ea" />
                <path d="M36 34L82 54" strokeWidth="5" strokeLinecap="round" />
              </svg>
              <span>Baked Fresh to Order</span>
            </div>

            <div className="Product_Value_Badge">
              <img src="/assets/cookie_full.svg" alt="" />
              <span>48h Advance Booking</span>
            </div>
          </div>
        </div>
      </div>

      {/* YOU MAY ALSO LIKE */}
      <div className="Related_Products_Section">
        <h2 className="Related_Heading">You may also like:</h2>
        <div className="Collection_Grid">
          {related.map((item) => (
            <div key={item.slug} className="Collection_Product">
              <ProductCard product={item} isSquare />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
