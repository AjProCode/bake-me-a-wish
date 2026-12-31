import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ARCHES_ITEMS, BESTSELLERS, TESTIMONIALS } from "../data/catalog";
import { useStore } from "../context/StoreContext";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { ProductCard } from "../components/ProductCard";
import { GrowText } from "../components/GrowText";
import { SeoMetadata } from "../components/SeoMetadata";
import { spawnCrumbsFromElement } from "../utils/crumbsCanvas";
import { updateRelativeMouse } from "../utils/mouseTracker";

function chunkArray<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

export const HomePage: React.FC = () => {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState<"cookies" | "cakes" | "treats">("cakes");
  const [cookiePage, setCookiePage] = useState(0);
  const [cakePage, setCakePage] = useState(0);
  const [treatPage, setTreatPage] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  useScrollAnimations([]);

  const cookiePages = useMemo(
    () => chunkArray(products.filter((p) => p.category === "cookies"), 6),
    [products]
  );
  const cakePages = useMemo(
    () => chunkArray(products.filter((p) => p.category === "cakes"), 6),
    [products]
  );
  const treatPages = useMemo(
    () => chunkArray(products.filter((p) => p.category === "treats"), 6),
    [products]
  );

  const currentPages =
    activeTab === "cookies" ? cookiePages : activeTab === "cakes" ? cakePages : treatPages;
  const currentPageIndex =
    activeTab === "cookies" ? cookiePage : activeTab === "cakes" ? cakePage : treatPage;
  const setCurrentPageIndex =
    activeTab === "cookies"
      ? setCookiePage
      : activeTab === "cakes"
      ? setCakePage
      : setTreatPage;

  const animatePageSwap = (updateFn: () => void) => {
    const cards = gridRef.current?.querySelectorAll<HTMLElement>(
      ".Collection_Browser_Product form"
    );
    if (!cards || cards.length === 0) {
      updateFn();
      return;
    }
    gsap.to(cards, {
      onStart: () => {
        cards.forEach((p) => {
          p.style.transformOrigin = "top left";
        });
      },
      stagger: { amount: 0.25 },
      duration: 0.35,
      y: "101%",
      rotation: 12,
      ease: "power3.in",
      onComplete: () => {
        updateFn();
        requestAnimationFrame(() => {
          const nextCards = gridRef.current?.querySelectorAll<HTMLElement>(
            ".Collection_Browser_Product form"
          );
          if (!nextCards) return;
          nextCards.forEach((p) => {
            p.style.transformOrigin = "top right";
          });
          gsap.fromTo(
            nextCards,
            { y: "101%", rotation: -12 },
            {
              stagger: { amount: 0.28 },
              duration: 0.45,
              y: "0%",
              rotation: 0,
              ease: "expo.out",
            }
          );
        });
      },
    });
  };

  const handleTabChange = (tab: "cookies" | "cakes" | "treats") => {
    if (tab === activeTab) return;
    animatePageSwap(() => setActiveTab(tab));
  };

  const handlePageChange = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= currentPages.length) return;
    animatePageSwap(() => setCurrentPageIndex(nextIdx));
  };

  const marqueeRepeat = Array.from({ length: 8 }, () => "BESTSELLERS");

  return (
    <>
      <SeoMetadata
        title="Eggless Bakery & Custom Cakes in Lucknow | Bake Me A Wish"
        description="Order 100% eggless custom cakes, cookies, brownies and festive hampers from Bake Me A Wish in Gomti Nagar, Lucknow. Freshly baked to order."
        path="/"
        keywords="eggless cakes Lucknow, custom cake Gomti Nagar, bakery Lucknow Uttar Pradesh, cookies Lucknow, brownies Lucknow, Bake Me A Wish"
      />
      {/* 1. HERO SECTION */}
      <section className="Section Hero_Section Dark_Section">
        <div className="Hero_Wrapper Parallax_Wrapper">
          <div className="Hero_Back_Img Parallax_Back_Hero Fluid">
            <img
              src="/images/bmw/chocolate-strawberry-hero-960.webp"
              srcSet="/images/bmw/chocolate-strawberry-hero-640.webp 640w, /images/bmw/chocolate-strawberry-hero-960.webp 960w, /images/bmw/chocolate-strawberry-hero-1200.webp 1200w"
              sizes="100vw"
              width={1200}
              height={1600}
              alt="Bake Me A Wish Lucknow — Chocolate hazelnut strawberry cake"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="Hero_Joy_Stamp" aria-hidden="true">
            <span className="Hero_Joy_Star">✦</span>
            <span>ZERO EGGS.<br/>ALL JOY.</span>
            <span className="Hero_Joy_Star">✦</span>
          </div>
          <div className="Hero_Content">
            <div className="Hero_Heading_wrapper">
              <p className="Hero_Eyebrow"><span /> Gomti Nagar, Lucknow · 100% eggless</p>
              <h1 className="Hero_Heading">
                <span>Sweet moments.</span>
                <span>Made <em>special.</em></span>
              </h1>
              <p className="Hero_Subtitle">Thoughtfully baked custom cakes, cookies &amp; little indulgences, made just for you.</p>
              <div className="Hero_Float">
                <a
                  href="#hero-anchor"
                  className="Hero_Float_Inner"
                  aria-label="Treat yourself — explore the bakery menu"
                  onMouseEnter={(e) => spawnCrumbsFromElement(e.currentTarget)}
                  onClick={(e) => {
                    e.preventDefault();
                    spawnCrumbsFromElement(e.currentTarget);
                    document.getElementById("hero-anchor")?.scrollIntoView({
                      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                    });
                  }}
                >
                  Treat yourself <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRO TITLE + TEXT + ILLUSTRATION */}
      <section className="Section Title_Text_Section Parallax_Wrapper SectionPadded">
        <div className="Title_Text_Heading">
          <h2 className="SectionTitle Cool_Text_Anim Words">
            {"100% EGGLESS, HANDMADE WITH LOVE IN LUCKNOW."
              .split(" ")
              .map((w, i) => (
                <span key={`${w}-${i}`} className="Word">
                  <span>{w}</span>
                </span>
              ))}
          </h2>
        </div>

        <div className="Title_Text_Content">
          <p>
            Welcome to Bake Me A Wish in Vikrant Khand, Gomti Nagar, Lucknow — a specialized home
            bakery crafting custom celebration cakes, aromatic tea-time loaves, fudgy brownies,
            cookies, cupcakes, and tiramisu fresh to order with 48-hour advance booking.
          </p>
          <div className="Local_Home_Links"><Link to="/pages/custom-cakes-lucknow">Custom birthday cakes ↗</Link><Link to="/menu">See menu &amp; prices ↗</Link></div>
        </div>

        <div
          className="Parallax_Front Absolute_Img Contain_Fluid"
          data-p-displace="-60%"
        >
          <img src="/assets/cake.svg" alt="Cake illustration" aria-hidden="true" loading="lazy" />
        </div>
      </section>

      {/* 3. BESTSELLERS + DIAGONAL MARQUEE */}
      <section
        id="hero-anchor"
        className="Section Collection_Display_Section Parallax_Wrapper SectionPadded"
      >
        <div className="Collection_Display_Back">
          <div className="Marquee">
            <div className="Marquee_Content">
              {marqueeRepeat.map((word, idx) => (
                <div key={`m1-${idx}`}>{word}</div>
              ))}
            </div>
          </div>
          <div className="Marquee">
            <div className="Marquee_Content Reversed">
              {marqueeRepeat.map((word, idx) => (
                <div key={`m2-${idx}`} className="Reversed">
                  {word}
                </div>
              ))}
            </div>
          </div>
          <div className="Marquee">
            <div className="Marquee_Content">
              {marqueeRepeat.map((word, idx) => (
                <div key={`m3-${idx}`}>{word}</div>
              ))}
            </div>
          </div>
          <div className="Marquee">
            <div className="Marquee_Content Reversed">
              {marqueeRepeat.map((word, idx) => (
                <div key={`m4-${idx}`} className="Reversed">
                  {word}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="Collection_Display">
          {BESTSELLERS.map((product) => (
            <div key={product.slug} className="Collection_Display_Item">
              <ProductCard product={product} isSquare={false} />
            </div>
          ))}
        </div>
        <div className="Mobile_All_Products_Action">
          <Link to="/menu" className="Mobile_All_Products_Button">
            View all products <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      {/* 4. ARCHES DISPLAY GALLERY */}
      <section className="Section Arches_Display_Section Parallax_Wrapper SectionPadded">
        <div className="Centered Parallax_Front" data-p-displace="-35%">
          <h2 className="SectionTitle">
            THE BEST THINGS IN LIFE
            <br />
            ARE SWEET
          </h2>
        </div>

        <div className="Arches_Display_Container">
          <div className="Arches_Display_Inner">
            {[...ARCHES_ITEMS, ...ARCHES_ITEMS].map((item, idx) =>
              item.type === "icon" ? (
                <div key={`icon-${idx}`} className="Arches_Display_Icon">
                  <img src={item.src} alt={item.alt} />
                </div>
              ) : (
                <div
                  key={`arch-${idx}`}
                  className="Window_Image No_Anim"
                  style={{ "--random": item.random } as React.CSSProperties}
                >
                  <div className="Window_Image_Limit">
                    <div className="Window_Image_Container Fluid">
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COLLECTIONS BROWSER */}
      <section className="Section Collections_Browser_Section Parallax_Wrapper SectionPadded">
        <div className="Collection_Browser_Tabs">
          <button
            type="button"
            className={`Collection_Browser_Tab_Button ${
              activeTab === "cookies" ? "Selected" : ""
            }`}
            onClick={() => handleTabChange("cookies")}
          >
            <div className="Back" style={{ backgroundColor: "var(--dark)" }} />
            <span style={{ borderColor: "var(--dark)" }}>Cookies</span>
          </button>

          <button
            type="button"
            className={`Collection_Browser_Tab_Button ${
              activeTab === "cakes" ? "Selected" : ""
            }`}
            onClick={() => handleTabChange("cakes")}
          >
            <div className="Back" style={{ backgroundColor: "var(--red)" }} />
            <span style={{ borderColor: "var(--red)" }}>Cakes</span>
          </button>

          <button
            type="button"
            className={`Collection_Browser_Tab_Button ${
              activeTab === "treats" ? "Selected" : ""
            }`}
            onClick={() => handleTabChange("treats")}
          >
            <div className="Back" style={{ backgroundColor: "var(--crust)" }} />
            <span style={{ borderColor: "var(--crust)" }}>Treats &amp; More</span>
          </button>
        </div>

        <div ref={gridRef} className="Collection_Browser_Products_Container Open">
          <div className="Collection_Browser_Product_Page Open">
            {currentPages[currentPageIndex]?.map((product) => (
              <div key={product.slug} className="Collection_Browser_Product">
                <ProductCard product={product} isSquare />
              </div>
            ))}
          </div>

          <div className="Collection_Browser_Bottom">
            <div className="Collection_Browser_Navigation">
              <button
                type="button"
                className={`Collection_Browser_Arrow Left ${
                  currentPageIndex === 0 ? "Disabled" : ""
                }`}
                aria-label="Previous page"
                onClick={() => handlePageChange(currentPageIndex - 1)}
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M19 12H5M5 12L12 19M5 12L12 5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className={`Collection_Browser_Arrow Right ${
                  currentPageIndex >= currentPages.length - 1 ? "Disabled" : ""
                }`}
                aria-label="Next page"
                onClick={() => handlePageChange(currentPageIndex + 1)}
              >
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            <Link
              to={`/collections/${activeTab}`}
              className="Grow_Anim"
            >
              <GrowText text="View All" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. GOOGLE REVIEWS MARQUEE */}
      <section className="Section Testimonials_Section Parallax_Wrapper">
        <div className="Testimonials_Scroller">
          <div className="Testimonials_Container">
            {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map(
              (item, idx) => (
                <div key={`test-${idx}`} className="Testimonial">
                  <h3 className="Citations">‘’</h3>
                  <p>{item.quote}</p>
                  <div style={{ marginTop: "1.5rem" }}>
                    <div
                      style={{
                        fontFamily: "var(--title-font)",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      {item.author}
                    </div>
                    <div style={{ fontSize: "0.9rem", opacity: 0.85, marginTop: "0.3rem" }}>
                      {item.meta}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 7. CELEBRATE WITH CAKE CTA */}
      <section className="Section Collections_CTA_Section Parallax_Wrapper SectionPadded">
        <div className="Collections_CTA_Heading Centered Parallax_Front" data-p-displace="-50%">
          <h2 className="SectionTitle Cool_Text_Anim Lines Hidden">Celebrate with cake</h2>
        </div>

        <div className="Collections_CTA_Image">
          <div className="Window_Image No_Anim" style={{ aspectRatio: "0.75" }}>
            <div className="Window_Image_Limit">
              <div className="Window_Image_Container Fluid">
                <img
                  src="/images/bmw/cake_white_pearl.jpg"
                  alt="Celebrate with cake at Bake Me A Wish Lucknow"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 221.66 283.6"
            className="Collections_CTA_Title_SVG"
            aria-hidden="true"
          >
            <path
              fill="none"
              id="Text_Path"
              d="M 0.5 283.6 V 106 C 0.5 48.7 48.7 5 106 5 H 111.6 C 171.1 5 219.4 48.8 219.4 108.4 V 283.6 H 0.5 Z"
            />
            <text>
              <textPath href="#Text_Path" startOffset="220">
                Celebrate with cake
              </textPath>
            </text>
          </svg>

          <div
            className="Collections_CTA_Button Relative_To_Mouse"
            onMouseEnter={updateRelativeMouse}
            onMouseLeave={updateRelativeMouse}
          >
            <Link to="/collections/cakes">Order</Link>
          </div>
        </div>

        <div className="Collections_CTA_Text">
          <p>
            Ordering a custom cake or dessert hamper at Bake Me A Wish Lucknow is effortless and
            personal. Browse our 100% eggless celebration cakes, tea-time loaves, cookies, and
            treats, then send your order straight to our WhatsApp (+91 77059 82880).
          </p>
          <p>
            Every creation is baked fresh to order with a 48-hour advance notice (50% advance at
            booking and 50% at pickup; delivery at actuals).
          </p>
        </div>
      </section>
    </>
  );
};
