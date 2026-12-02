import React from "react";
import { useStore } from "../context/StoreContext";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { ProductCard } from "../components/ProductCard";

interface CollectionPageProps {
  type: "cookies" | "cakes" | "treats";
}

export const CollectionPage: React.FC<CollectionPageProps> = ({ type }) => {
  const { products } = useStore();
  useScrollAnimations([type]);

  const items = products.filter((p) => p.category === type);
  const heading =
    type === "cookies"
      ? "COOKIES & GRANOLA"
      : type === "cakes"
      ? "CELEBRATION & TEA CAKES"
      : "BROWNIES, CUPCAKES & TREATS";

  return (
    <section className="Section SectionPadded Collection_Header Parallax_Wrapper">
      <div
        className={type === "cookies" ? "Collection_Header Pink_Title" : "Collection_Header"}
        style={{ paddingTop: 0 }}
      >
        <h1 className="SectionTitle Cool_Text_Anim Words">
          {heading.split(" ").map((w, idx) => (
            <span key={`${w}-${idx}`} className="Word">
              <span>{w}</span>
            </span>
          ))}
        </h1>

        <div className="Collection_Intro">
          {type === "cookies" ? (
            <>
              <p>
                Classic favourites baked fresh in Gomti Nagar, Lucknow — from gooey Choco Chip and
                traditional Nankhatai to Gluten-Free Ragi Cookies loaded with almonds, oats, and
                flax seeds.
              </p>
              <p>
                Available in Half kg and 1 kg packs, plus our slow-toasted Wholesome Granola. 48
                hours advance order.
              </p>
            </>
          ) : type === "cakes" ? (
            <>
              <p>
                100% eggless Celebration Cakes (½ kg &amp; 1 kg) and Tea Time Cakes crafted fresh to
                order. Custom flavours, fondant themes, and bespoke designs available upon request.
              </p>
              <p>
                48-hour advance order • 50% advance at booking and 50% at pickup; delivery at
                actuals.
              </p>
            </>
          ) : (
            <>
              <p>
                Rich fudgy Brownies, Cupcakes (minimum 4 per flavour), Muffins (minimum 4 per
                flavour), 200g Tres Leches tubs, and eggless Tiramisu — handmade with love.
              </p>
              <p>
                Add items to your cart and send your order directly to Bake Me A Wish on WhatsApp
                (+91 77059 82880).
              </p>
            </>
          )}
        </div>
      </div>

      <div className="Collection_Grid">
        {items.map((product) => (
          <div key={product.slug} className="Collection_Product">
            <ProductCard product={product} isSquare />
          </div>
        ))}
      </div>
    </section>
  );
};
