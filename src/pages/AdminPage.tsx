import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "../data/catalog";
import { useStore } from "../context/StoreContext";
import { SeoMetadata } from "../components/SeoMetadata";

const BMW_GALLERY = [
  "/images/bmw/chocolate-celebration-cake.webp",
  "/images/bmw/floral-celebration-cake.webp",
  "/images/bmw/strawberry-birthday-cake.webp",
  "/images/bmw/quirky-fortieth-birthday-cake.webp",
  "/images/bmw/red-velvet-cake.webp",
  "/images/bmw/chocolate-drip-cake.webp",
  "/images/bmw/pistachio-rose-loaf-cakes.webp",
  "/images/bmw/lemon-blueberry-tea-cake.webp",
  "/images/bmw/choco-chip-muffins.webp",
  "/images/bmw/double-chocolate-muffin.webp",
  "/images/bmw/nankhatai-ghee-shortbread.webp",
  "/images/bmw/citrus-tea-cake-example.webp",
  "/images/bmw/chocolate-chip-cookies-coffee.webp",
  "/images/bmw/chocolate-chip-cookies-tray.webp",
  "/images/bmw/wholesome-granola-jar.webp",
  "/images/bmw/custom-theme-cake.webp",
  "/images/bmw/festive-gift-hampers.webp",
  "/images/bmw/cake_white_pearl.jpg",
  "/images/bmw/cake_ganache_ferrero.jpg",
  "/images/bmw/cake_strawberry_wine.jpg",
  "/images/bmw/cake_striped_18.jpg",
  "/images/bmw/cake_60th.jpg",
  "/images/bmw/cake_wood_box.jpg",
  "/images/bmw/cake_tropical_2025.jpg",
  "/images/bmw/gallery_10.jpg",
  "/images/bmw/dish_17.jpg",
  "/images/bmw/dish_15.jpg",
  "/images/bmw/cupcakes_choc.jpg",
  "/images/bmw/cookie_choc_chip.jpg",
  "/images/bmw/cookie_oats_raisin.jpg",
  "/images/bmw/cookie_ragi_gf.jpg",
  "/images/bmw/tartlets_pistachio_rose.jpg",
  "/images/bmw/hamper_diwali_2.jpg",
  "/images/bmw/hamper_diwali_4.jpg",
  "/images/bmw/hamper_diwali_5.jpg",
  "/images/bmw/hamper_diwali_8.jpg",
  "/images/bmw/hamper_diwali_9.jpg",
  "/images/bmw/hamper_diwali_10.jpg",
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

const emptyDraft = (): Product => ({
  slug: "",
  title: "",
  category: "cakes",
  subcategory: "Celebration Cakes",
  format: "½ kg / 1 kg",
  weight: "100% Eggless",
  price: 700,
  priceLabel: "₹700",
  images: ["/images/bmw/cake_white_pearl.jpg"],
  ingredients: [],
  description: "",
  allergyNote: "100% Eggless • Contains dairy & wheat",
  pickupNote: "48 hours advance order • 50% booking advance",
});

export const AdminPage: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts, showToast } =
    useStore();

  const [filterCat, setFilterCat] = useState<"all" | "cakes" | "cookies" | "treats">("all");
  const [search, setSearch] = useState("");
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [draft, setDraft] = useState<Product>(emptyDraft());
  const [newImageUrl, setNewImageUrl] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (filterCat !== "all" && p.category !== filterCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    });
  }, [products, filterCat, search]);

  const openAdd = () => {
    setIsAdding(true);
    setEditingSlug(null);
    setDraft(emptyDraft());
    setNewImageUrl("");
  };

  const openEdit = (p: Product) => {
    setIsAdding(false);
    setEditingSlug(p.slug);
    setDraft({ ...p, images: [...p.images] });
    setNewImageUrl("");
  };

  const closeEditor = () => {
    setIsAdding(false);
    setEditingSlug(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((prev) => ({
          ...prev,
          images: [...prev.images, reader.result as string],
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleAddImageUrl = () => {
    const url = newImageUrl.trim();
    if (!url) return;
    setDraft((prev) => ({
      ...prev,
      images: [...prev.images, url],
    }));
    setNewImageUrl("");
  };

  const handleRemoveImage = (idx: number) => {
    setDraft((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    const finalImages =
      draft.images.length > 0 ? draft.images : ["/assets/product-photo-coming-soon.svg"];
    const finalPriceLabel = draft.priceLabel?.trim() || `₹${draft.price.toLocaleString("en-IN")}`;

    if (isAdding) {
      const baseSlug = slugify(draft.title) || `product-${Date.now()}`;
      const uniqueSlug = products.some((p) => p.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString().slice(-4)}`
        : baseSlug;
      addProduct({
        ...draft,
        slug: uniqueSlug,
        images: finalImages,
        imageNote: finalImages.includes("/assets/product-photo-coming-soon.svg") ? "Product photo coming soon." : (JSON.stringify(finalImages) === JSON.stringify(products.find((p) => p.slug === draft.slug)?.images) ? draft.imageNote : undefined),
        priceLabel: finalPriceLabel,
      });
      showToast(`Added "${draft.title}" to the menu!`);
    } else if (editingSlug) {
      updateProduct(editingSlug, {
        ...draft,
        images: finalImages,
        imageNote: finalImages.includes("/assets/product-photo-coming-soon.svg") ? "Product photo coming soon." : (JSON.stringify(finalImages) === JSON.stringify(products.find((p) => p.slug === draft.slug)?.images) ? draft.imageNote : undefined),
        priceLabel: finalPriceLabel,
      });
      showToast(`Updated "${draft.title}"!`);
    }
    closeEditor();
  };

  return (
    <section
      className="Section SectionPadded"
      style={{ paddingTop: "140px", minHeight: "85vh" }}
    >
      <SeoMetadata
        title="Product Admin | Bake Me A Wish"
        description="Product administration for Bake Me A Wish."
        path="/admin"
        keywords="Bake Me A Wish admin"
        robots="noindex,nofollow"
      />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div>
          <h1 className="SectionTitle" style={{ marginBottom: "0.5rem" }}>
            Product Admin
          </h1>
          <p style={{ margin: 0, color: "var(--crust)" }}>
            Add, edit, rename, change photos, or remove products across the Bake Me A Wish store.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={openAdd}
            style={{
              backgroundColor: "var(--red)",
              color: "var(--white)",
              border: "none",
              borderRadius: "999px",
              padding: "0.9rem 1.6rem",
              fontFamily: "var(--title-font)",
              fontSize: "1.05rem",
              fontWeight: 600,
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            + Add Product
          </button>
          <button
            type="button"
            onClick={() => {
              resetProducts();
              showToast("Menu reset to default Bake Me A Wish items.");
            }}
            style={{
              backgroundColor: "var(--sand)",
              color: "var(--charcoal)",
              border: "1.5px solid var(--taupe)",
              borderRadius: "999px",
              padding: "0.9rem 1.4rem",
              fontFamily: "var(--title-font)",
              fontSize: "1rem",
              fontWeight: 600,
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "2rem",
          padding: "1rem 1.25rem",
          backgroundColor: "var(--sand)",
          borderRadius: "1.25rem",
          border: "1.5px solid var(--taupe)",
        }}
      >
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {(["all", "cakes", "cookies", "treats"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              style={{
                padding: "0.6rem 1.15rem",
                borderRadius: "999px",
                border: "1.5px solid var(--charcoal)",
                backgroundColor: filterCat === cat ? "var(--charcoal)" : "var(--white)",
                color: filterCat === cat ? "var(--white)" : "var(--charcoal)",
                fontFamily: "var(--title-font)",
                textTransform: "uppercase",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {cat} ({cat === "all" ? products.length : products.filter((p) => p.category === cat).length})
            </button>
          ))}
        </div>

        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.7rem 1.1rem",
            borderRadius: "999px",
            border: "1.5px solid var(--taupe)",
            backgroundColor: "var(--white)",
            color: "var(--charcoal)",
            minWidth: "240px",
            outline: "none",
          }}
        />
      </div>

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filtered.map((p) => (
          <div
            key={p.slug}
            style={{
              backgroundColor: "var(--white)",
              border: "1.5px solid var(--taupe)",
              borderRadius: "1.25rem",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ aspectRatio: "16/10", overflow: "hidden", background: "var(--sand)" }}>
              <img
                src={p.images[0]}
                alt={p.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ padding: "1.1rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.45rem" }}>
              <div style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "var(--crust)", fontWeight: 600 }}>
                {p.category} • {p.subcategory}
              </div>
              <h3 style={{ margin: 0, fontFamily: "var(--title-font)", fontSize: "1.25rem", textTransform: "uppercase" }}>
                {p.title}
              </h3>
              <div style={{ fontWeight: 600, color: "var(--charcoal)" }}>
                {p.priceLabel || `₹${p.price}`}
              </div>

              <div style={{ display: "flex", gap: "0.6rem", marginTop: "auto", paddingTop: "0.75rem" }}>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  style={{
                    flex: 1,
                    padding: "0.65rem",
                    borderRadius: "999px",
                    border: "1.5px solid var(--charcoal)",
                    backgroundColor: "var(--blush)",
                    color: "var(--charcoal)",
                    fontFamily: "var(--title-font)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteProduct(p.slug);
                    showToast(`Removed "${p.title}".`);
                  }}
                  style={{
                    padding: "0.65rem 1rem",
                    borderRadius: "999px",
                    border: "1.5px solid var(--red)",
                    backgroundColor: "var(--white)",
                    color: "var(--red)",
                    fontFamily: "var(--title-font)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {(isAdding || editingSlug) && (
        <div
          className="Date_Picker_Popup Open"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEditor();
          }}
        >
          <div className="Date_Picker_Popup_Content" style={{ maxWidth: "680px" }}>
            <div className="Drawer_Top" style={{ marginBottom: "0.5rem", paddingBottom: "1rem" }}>
              <h2>{isAdding ? "Add New Product" : "Edit Product"}</h2>
              <button type="button" className="Drawer_Close" onClick={closeEditor} aria-label="Close">
                <svg className="Icon" viewBox="0 0 16 14" fill="none">
                  <path d="M15 0L1 14m14 0L1 0" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                Product Name
                <input
                  type="text"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  required
                  placeholder="e.g. Pistachio Rose Cake"
                  style={{ marginTop: "0.35rem" }}
                />
              </label>

              <div className="Admin_Form_Grid_2">
                <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                  Category
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value as Product["category"],
                      })
                    }
                    style={{
                      marginTop: "0.35rem",
                      width: "100%",
                      padding: "0.9rem",
                      borderRadius: "15px",
                      border: "2px solid var(--taupe)",
                      fontFamily: "var(--text-font)",
                    }}
                  >
                    <option value="cakes">Cakes</option>
                    <option value="cookies">Cookies</option>
                    <option value="treats">Treats &amp; More</option>
                  </select>
                </label>

                <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                  Base Price (₹)
                  <input
                    type="number"
                    value={draft.price}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        price: Number(e.target.value) || 0,
                        priceLabel: `₹${Number(e.target.value) || 0}`,
                      })
                    }
                    required
                    style={{ marginTop: "0.35rem" }}
                  />
                </label>
              </div>

              <div className="Admin_Form_Grid_2">
                <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                  Subcategory
                  <input
                    type="text"
                    value={draft.subcategory}
                    onChange={(e) => setDraft({ ...draft, subcategory: e.target.value })}
                    placeholder="e.g. Celebration Cakes"
                    style={{ marginTop: "0.35rem" }}
                  />
                </label>

                <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                  Display Price Label
                  <input
                    type="text"
                    value={draft.priceLabel || ""}
                    onChange={(e) => setDraft({ ...draft, priceLabel: e.target.value })}
                    placeholder="e.g. ₹650 / ₹1,200"
                    style={{ marginTop: "0.35rem" }}
                  />
                </label>
              </div>

              <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                Available Flavours to Club (comma-separated, optional)
                <input
                  type="text"
                  value={(draft.flavours || []).join(", ")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      flavours: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="e.g. Belgian Chocolate, Salted Caramel, Hazelnut"
                  style={{ marginTop: "0.35rem" }}
                />
              </label>

              <label style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                Description
                <textarea
                  rows={2}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  style={{ marginTop: "0.35rem" }}
                />
              </label>

              {/* Image Manager */}
              <div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  Product Images ({draft.images.length})
                </div>
                <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                  {draft.images.map((src, i) => (
                    <div
                      key={`${src.slice(0, 24)}-${i}`}
                      style={{ position: "relative", width: "68px", height: "68px" }}
                    >
                      <img
                        src={src}
                        alt=""
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "10px",
                          border: "1.5px solid var(--taupe)",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        style={{
                          position: "absolute",
                          top: "-6px",
                          right: "-6px",
                          width: "22px",
                          height: "22px",
                          borderRadius: "50%",
                          border: "none",
                          background: "var(--red)",
                          color: "#fff",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                        aria-label="Remove image"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
                  <input
                    type="url"
                    placeholder="Paste image URL..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    style={{ flex: 1, minWidth: "160px", padding: "0.65rem 0.9rem" }}
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    style={{
                      padding: "0.65rem 1rem",
                      borderRadius: "999px",
                      border: "1.5px solid var(--charcoal)",
                      background: "var(--sand)",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Add URL
                  </button>
                  <label
                    style={{
                      padding: "0.65rem 1rem",
                      borderRadius: "999px",
                      border: "1.5px solid var(--charcoal)",
                      background: "var(--blush)",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Upload File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      style={{ display: "none" }}
                    />
                  </label>
                </div>

                <div style={{ marginTop: "0.6rem" }}>
                  <div style={{ fontSize: "0.8rem", color: "var(--crust)", marginBottom: "0.35rem" }}>
                    Or pick from Bake Me A Wish gallery:
                  </div>
                  <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto", paddingBottom: "0.3rem" }}>
                    {BMW_GALLERY.map((g) => (
                      <img
                        key={g}
                        src={g}
                        alt=""
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            images: prev.images.includes(g) ? prev.images : [...prev.images, g],
                          }))
                        }
                        style={{
                          width: "44px",
                          height: "44px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          cursor: "pointer",
                          border: draft.images.includes(g)
                            ? "2px solid var(--red)"
                            : "1px solid var(--taupe)",
                          flexShrink: 0,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                style={{
                  marginTop: "0.5rem",
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "999px",
                  border: "none",
                  backgroundColor: "var(--red)",
                  color: "var(--white)",
                  fontFamily: "var(--title-font)",
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {isAdding ? "Create Product" : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}

      <div style={{ marginTop: "2.5rem" }}>
        <Link to="/" style={{ textDecoration: "underline", fontWeight: 600 }}>
          ← Back to Storefront
        </Link>
      </div>
    </section>
  );
};
