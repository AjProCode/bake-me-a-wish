import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Product } from "../data/catalog";
import { StockPhotoCredit } from "./StockPhotoCredit";
import { useStore } from "../context/StoreContext";
import { spawnCrumbsFromElement } from "../utils/crumbsCanvas";
import { updateRelativeMouse } from "../utils/mouseTracker";

interface ProductCardProps {
  product: Product;
  isSquare?: boolean;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSquare = true,
  className = "",
}) => {
  const { addToCart } = useStore();
  const minQty = product.minQty ?? 1;
  const [qty, setQty] = useState(minQty);

  const cardRef = useRef<HTMLFormElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const photoPending = product.images[0]?.includes("photo-coming-soon");
  const hasSecond = product.images.length > 1;
  const defaultVariant = product.variants?.find((v) => v.available !== false);
  const unavailable = !!product.variants?.length && !defaultVariant;
  const priceDisplay = product.priceLabel || `₹${product.price}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (unavailable) return;
    addToCart(product, qty, defaultVariant?.label, defaultVariant?.price);
    setQty(minQty);
  };

  return (
    <form ref={cardRef} className={`Product_Item ${shown ? "Product_Item_Entered" : ""} ${className}`} onSubmit={handleSubmit}>
      <Link
        to={`/products/${product.slug}`}
        className={`Product_Item_Image Fluid ${isSquare ? "Square" : ""} ${
          hasSecond ? "Has_Second" : ""
        } ${photoPending ? "Product_Photo_Pending" : ""}`}
      >
        <img src={product.images[0]} alt={product.imageNote ? product.imageNote : product.title} loading="lazy" />

        {photoPending && <span className="Pending_Product_Title" aria-hidden="true">{product.title}</span>}

        {hasSecond && (
          <div className="Product_Item_Second_Image Fluid">
            <img src={product.images[1]} alt={product.imageNote ? product.imageNote : product.title} loading="lazy" />
          </div>
        )}

        {product.imageNote && !product.images[0]?.includes("photo-coming-soon") && (
          <span className="Product_Photo_Note">{product.imageNote}</span>
        )}

        {!product.images[0]?.includes("photo-coming-soon") && !product.images[0]?.startsWith("/images/stock/") && product.ingredients.map((ing, idx) => (
          <div
            key={`${ing.label}-${idx}`}
            className="Product_Item_Ingredient"
            style={
              {
                "--top": ing.top,
                "--left": ing.left,
                "--rotation": ing.rotation,
              } as React.CSSProperties
            }
          >
            <span>{ing.label}</span>
          </div>
        ))}
      </Link>
      <StockPhotoCredit slug={product.slug} image={product.images[0]} />

      <div>
        <Link to={`/products/${product.slug}`}>
          <h3 className="Product_Item_Title">{product.title}</h3>
          {product.format && (
            <>
              <span className="Format">{product.format}</span>
              {product.weight && (
                <>
                  <span className="Separator_Dot" />
                  <span className="Weight">{product.weight}</span>
                </>
              )}
            </>
          )}
        </Link>
      </div>

      <div className="Product_Item_Content">
        <div className="Infos">
          <span className="Price">{priceDisplay}</span>
        </div>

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

          <input
            type="number"
            name="quantity"
            value={qty}
            readOnly
            aria-label="Quantity"
          />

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
        <button type="submit" className="Product_Item_Submit" disabled={unavailable}>
          {unavailable ? "Unavailable" : defaultVariant ? `Add ${defaultVariant.label}` : "Add to cart"}
        </button>
      </div>
    </form>
  );
};
