import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { updateRelativeMouse } from "../utils/mouseTracker";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "../utils/whatsapp";
import { GrowText } from "./GrowText";
import { MAPS_URL } from "../data/localBusiness";

export const Footer: React.FC = () => {
  const { showToast } = useStore();
  const [emailTop, setEmailTop] = useState("");
  const [emailBottom, setEmailBottom] = useState("");
  const footerRef = useRef<HTMLElement>(null);
  const spaceRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateFooterSpace = () => {
      if (!footerRef.current || !spaceRef.current || !wrapperRef.current) return;
      const h = footerRef.current.offsetHeight;
      if (h < window.innerHeight) {
        spaceRef.current.style.height = `${h}px`;
        wrapperRef.current.classList.add("Fixed");
      } else {
        spaceRef.current.style.height = "0px";
        wrapperRef.current.classList.remove("Fixed");
      }
    };

    updateFooterSpace();
    window.addEventListener("resize", updateFooterSpace);
    const timer = window.setTimeout(updateFooterSpace, 300);
    return () => {
      window.removeEventListener("resize", updateFooterSpace);
      window.clearTimeout(timer);
    };
  }, []);

  const handleSubscribe = async (e: React.FormEvent, value: string, reset: () => void) => {
    e.preventDefault();
    const email = value.trim();
    if (!email) return;
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        reset();
        showToast(`Welcome email sent to ${email}!`);
      } else {
        showToast("Could not subscribe right now. Please try again.");
      }
    } catch {
      showToast("Newsletter service unavailable. Please try again shortly.");
    }
  };

  return (
    <>
      <section className="Section Newsletter_Section SectionPadded Parallax_Wrapper">
        <div className="Newsletter_Container">
          <div className="Newsletter_Floating_Img Left Parallax_Front" data-p-displace="-35%">
            <img src="/assets/cake_full.svg" alt="Cake illustration" aria-hidden="true" loading="lazy" />
          </div>
          <div className="Newsletter_Floating_Img Right Parallax_Front" data-p-displace="-35%">
            <img src="/assets/cookie_full.svg" alt="Cookie illustration" aria-hidden="true" loading="lazy" />
          </div>

          <h2 className="Cool_Text_Anim Lines">Join Our Newsletter</h2>
          <p>Stay informed about festive hampers, seasonal cakes &amp; baking workshops in Lucknow.</p>

          <form
            className="Newsletter Form"
            onSubmit={(e) => handleSubscribe(e, emailTop, () => setEmailTop(""))}
          >
            <div className="Newsletter__Inner">
              <input
                type="email"
                className="Form__Input"
                aria-label="Email"
                placeholder="email"
                value={emailTop}
                onChange={(e) => setEmailTop(e.target.value)}
                required
              />
              <div
                className="Form_Button Form__Submit Relative_To_Mouse"
                onMouseEnter={updateRelativeMouse}
                onMouseLeave={updateRelativeMouse}
              >
                <button type="submit" className="Button Button--primary">
                  Join
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <div id="shopify-section-footer">
        <div ref={spaceRef} className="Footer_Space" />
        <div ref={wrapperRef} className="Footer_Wrapper Fixed">
          <footer ref={footerRef} className="Section SectionPadded">
            <div className="Footer_Top">
              <div className="Footer_Infos">
                <img src="/assets/logo.png" alt="Bake Me A Wish" className="Footer_Logo_Badge" />
                <h3>Bake Me A Wish</h3>
                <p>
                  3/131, Vikrant Khand 3, Vikrant Khand,
                  <br />
                  Gomti Nagar, Lucknow, UP 226010
                </p>
                <p style={{ fontSize: "0.95rem", opacity: 0.9 }}>
                  Mon–Sun: 9 AM – 8 PM (Thu 8 AM – 8 PM)
                </p>
                <a
                  href={buildWhatsAppUrl("Hi Bake Me A Wish! I'd like to place an order.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
                <a href="tel:+917705982880">Call: {WHATSAPP_DISPLAY}</a>
                <a href={MAPS_URL} target="_blank" rel="noreferrer">Find us on Google Maps ↗</a>
                <Link to="/menu">Full bakery menu &amp; prices</Link>
                <Link to="/pages/custom-cakes-lucknow">Custom birthday cakes in Lucknow</Link>
                <Link to="/pages/baking-workshops-lucknow">Baking classes in Lucknow</Link>

                <div className="Footer_Socials" style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
                  <a
                    href={buildWhatsAppUrl("Hi Bake Me A Wish! I'd like to order from your menu.")}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.45rem",
                      backgroundColor: "var(--red)",
                      color: "var(--white)",
                      padding: "0.55rem 1rem",
                      borderRadius: "999px",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                    }}
                  >
                    Order on WhatsApp
                  </a>
                  <a
                    href="https://www.instagram.com/bakemeawish_reshu"
                    target="_blank"
                    rel="noreferrer"
                    style={{ alignSelf: "center" }}
                  >
                    Instagram @bakemeawish_reshu
                  </a>
                </div>
              </div>

              <ul className="Footer_Menu">
                <li>
                  <Link to="/collections/cookies" className="Grow_Anim">
                    <GrowText text="Cookies" />
                  </Link>
                </li>
                <li>
                  <Link to="/collections/cakes" className="Grow_Anim">
                    <GrowText text="Cakes" />
                  </Link>
                </li>
                <li>
                  <Link to="/collections/treats" className="Grow_Anim">
                    <GrowText text="Treats" />
                  </Link>
                </li>
              </ul>

              <ul className="Footer_Menu">
                <li>
                  <Link to="/pages/about" className="Grow_Anim">
                    <GrowText text="About" />
                  </Link>
                </li>
                <li>
                  <Link to="/pages/contact" className="Grow_Anim">
                    <GrowText text="Contact" />
                  </Link>
                </li>
                <li>
                  <Link to="/pages/wholesale" className="Grow_Anim">
                    <GrowText text="Hampers" />
                  </Link>
                </li>
              </ul>

              <div className="Footer_Newsletter">
                <h3>Join Our Newsletter</h3>
                <form
                  className="Newsletter Form"
                  onSubmit={(e) => handleSubscribe(e, emailBottom, () => setEmailBottom(""))}
                >
                  <div className="Newsletter__Inner">
                    <input
                      type="email"
                      className="Form__Input"
                      aria-label="Email"
                      placeholder="email"
                      value={emailBottom}
                      onChange={(e) => setEmailBottom(e.target.value)}
                      required
                    />
                    <div
                      className="Form_Button Form__Submit Relative_To_Mouse"
                      onMouseEnter={updateRelativeMouse}
                      onMouseLeave={updateRelativeMouse}
                    >
                      <button type="submit" className="Button Button--primary">
                        Join
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="Footer_Middle">
              <div className="Footer_Big_Logo">
                <span className="Footer_Big_Logo_Text">BAKE ME A WISH</span>
              </div>
            </div>

            <div className="Footer_Bottom">
              <div className="Footer_Copy">
                <span>Copyright 2026 | Bake Me A Wish Lucknow</span>
              </div>
              <div className="Footer_Terms">
                <span>48h Advance Order • 50% Booking Advance</span>
              </div>
              <div className="Footer_Casa">
                <Link to="/admin" style={{ textDecoration: "underline" }}>
                  Product Admin
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};
