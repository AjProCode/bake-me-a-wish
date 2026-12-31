import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { imageNoteText } from "./StockPhotoCredit";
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
  }, [query]);

  return (
    <>
      <div
        className={`overlay-menu ${searchOpen ? "open" : ""}`}
        onClick={() => setSearchOpen(false)}
      />
      <div className={`Search_Popup ${searchOpen ? "open" : ""}`} aria-hidden={!searchOpen}>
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
              {results.length === 0 ? (
                <p style={{ color: "var(--blue)", margin: 0 }}>
                  No treats found matching "{query}"
                </p>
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
                        <small className="Search_Live_Photo_Note">Reference photo</small>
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
