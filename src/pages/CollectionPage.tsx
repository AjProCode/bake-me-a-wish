import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { ProductCard } from "../components/ProductCard";
import { SeoMetadata } from "../components/SeoMetadata";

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
  const seo =
    type === "cookies"
      ? {
          title: "Eggless Cookies & Granola in Lucknow | Bake Me A Wish",
          description:
            "Order fresh-baked cookies, gluten-free ragi cookies and granola in Gomti Nagar, Lucknow. Handmade by Bake Me A Wish with 48-hour advance booking.",
          keywords: "cookies Lucknow, ragi cookies Lucknow, eggless cookies Uttar Pradesh, granola Gomti Nagar",
        }
      : type === "cakes"
      ? {
          title: "Custom Eggless Cakes in Lucknow, UP | Bake Me A Wish",
          description:
            "Order eggless cakes online in Lucknow via WhatsApp: celebration cakes and tea-time loaves, freshly baked in Gomti Nagar with 48-hour advance booking.",
          keywords: "eggless cake Lucknow, custom birthday cake Lucknow, celebration cakes Gomti Nagar, tea cakes Uttar Pradesh",
        }
      : {
          title: "Brownies, Cupcakes & Desserts in Lucknow | Bake Me A Wish",
          description:
            "Browse handmade brownies, cupcakes, muffins, Tres Leches and eggless tiramisu from Bake Me A Wish in Gomti Nagar, Lucknow, Uttar Pradesh.",
          keywords: "brownies Lucknow, cupcakes Gomti Nagar, eggless tiramisu Lucknow, desserts Uttar Pradesh",
        };

  return (
    <section className="Section SectionPadded Collection_Header Parallax_Wrapper">
      <SeoMetadata
        title={seo.title}
        description={seo.description}
        path={`/collections/${type}`}
        keywords={seo.keywords}
      />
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
                  Order 100% eggless cakes online in Lucknow via WhatsApp. Our celebration cakes
                  (½ kg &amp; 1 kg) and tea-time cakes are baked fresh in Gomti Nagar, with custom
                  flavours, fondant themes, and bespoke designs available upon request.
                </p>
                <p>
                  Choose your cake and add it to your cart, then send your order enquiry on WhatsApp.
                  48-hour advance booking • 50% advance at booking and 50% at pickup; delivery at actuals.
                </p>
                <div className="Local_Actions">
                  <Link className="Local_Text_Link" to="/pages/custom-cakes-lucknow">Explore custom birthday &amp; celebration cake designs ↗</Link>
                  <Link className="Local_Text_Link" to="/menu">See the full bakery menu &amp; prices ↗</Link>
                </div>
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
