import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { imageNoteText } from "./PhotoNote";
import { updateRelativeMouse } from "../utils/mouseTracker";

export const SearchPopup: React.FC = () => {
  const { products, searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.label.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [products, query]);

  const q = query.trim().toLowerCase();
  const intentLinks = [
    { match: /\b(birthday|custom|designer|personalised|personalized|celebration|anniversary|wedding)\b/, url: "/pages/custom-cakes-lucknow", title: "Custom & celebration cakes", description: "Cake design, flavours and ordering" },
    { match: /\b(hamper|hampers|gifting|gift|gifts|wholesale|bulk)\b/, url: "/pages/wholesale", title: "Gift hampers & bulk orders", description: "Explore options for special occasions" },
    { match: /\b(workshop|workshops|class|classes|academy|baking course|baking lessons)\b/, url: "/pages/baking-workshops-lucknow", title: "Baking workshops", description: "Explore baking and cake-decorating workshops" },
  ].filter((item) => item.match.test(q));

  return (
    <>
      <div
        className={`overlay-menu ${searchOpen ? "open" : ""}`}
        onClick={() => setSearchOpen(false)}
      />
      <div className={`Search_Popup ${searchOpen ? "open" : ""}`} aria-hidden={!searchOpen} role="dialog" aria-modal={searchOpen || undefined} aria-label="Search products">
        <div className="Search_Popup_Inner">
          <h2>Search</h2>

          <form
            className="Search"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <input
              type="search"
              className="Form__Input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cakes, cookies, brownies, tiramisu..."
              aria-label="Search products"
            />
            <div
              className="Form_Button Form__Submit Relative_To_Mouse"
              onMouseEnter={updateRelativeMouse}
              onMouseLeave={updateRelativeMouse}
            >
              <button type="submit">Search</button>
            </div>
          </form>

          <button
            type="button"
            className="Search_Close"
            data-action="close-search"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          >
            <svg className="Icon" viewBox="0 0 16 14" fill="none">
              <path d="M15 0L1 14m14 0L1 0" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>

          {query.trim().length > 0 && (
            <div className="Search_Live_Results">
              {intentLinks.map((item) => (
                <Link key={item.url} className="Search_Live_Item Search_Intent_Item" to={item.url} onClick={() => setSearchOpen(false)}>
                  <div>
                    <div className="Search_Live_Title">{item.title}</div>
                    <span className="Search_Live_Price">{item.description}</span>
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
              {results.length === 0 && intentLinks.length === 0 ? (
                <div>
                  <p style={{ color: "var(--blue)", margin: 0 }}>
                    No treats found matching "{query}"
                  </p>
                  <Link className="Search_All_Products_Link" to="/menu" onClick={() => setSearchOpen(false)}>View all products ↗</Link>
                </div>
              ) : (
                results.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/products/${item.slug}`}
                    className="Search_Live_Item"
                    onClick={() => setSearchOpen(false)}
                  >
                    <img src={item.images[0]} alt={imageNoteText(item.imageNote) || item.title} />
                    <div>
                      <div className="Search_Live_Title">{item.title}</div>
                      <span className="Search_Live_Price">
                        {item.priceLabel || `₹${item.price}`}
                      </span>
                      {item.imageNote && !item.images[0]?.includes("photo-coming-soon") && (
                        <small className="Search_Live_Photo_Note">Example presentation</small>
                      )}
                    </div>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
