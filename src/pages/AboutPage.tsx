import React from "react";
import { Link } from "react-router-dom";
import { ABOUT_TIMELINE } from "../data/catalog";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { SeoMetadata } from "../components/SeoMetadata";

export const AboutPage: React.FC = () => {
  useScrollAnimations([]);

  return (
    <>
      <SeoMetadata
        title="About Bake Me A Wish | Home Bakery in Lucknow, UP"
        description="Meet Bake Me A Wish, a women-owned home bakery and baking academy founded by chef Reshu Jindal in Gomti Nagar, Lucknow, Uttar Pradesh."
        path="/pages/about"
        keywords="Bake Me A Wish Lucknow, women-owned bakery Uttar Pradesh, baking academy Lucknow, home baker Gomti Nagar"
      />
      <section className="Section Page_Section SectionPadded Parallax_Wrapper">
        <h1 className="SectionTitle Cool_Text_Anim Words">
          {"ABOUT US".split(" ").map((w, i) => (
            <span key={`${w}-${i}`} className="Word">
              <span>{w}</span>
            </span>
          ))}
        </h1>

        <div className="Page_Content About_Content Cool_Anim Fade">
          <p>
            Bake Me A Wish is a women-owned specialized home bakery and baking academy in Vikrant
            Khand, Gomti Nagar, Lucknow, founded by chef and baker Reshu Jindal. Explore our
            {" "}<Link className="Local_Text_Link" to="/pages/baking-workshops-lucknow">baking classes and workshops in Lucknow</Link>.
          </p>
          <p>
            Known across Lucknow for 100% eggless custom celebration cakes, aromatic tea-time
            loaves, fudgy brownies, gluten-free ragi cookies, Tres Leches tubs, Tiramisu, and
            curated festive hampers — every order is baked fresh with pure ingredients and
            attention to detail. For our products and prices, browse the <Link className="Local_Text_Link" to="/menu">full bakery menu</Link>.
          </p>
        </div>
      </section>

      <section className="Section Timeline_Section Parallax_Wrapper SectionPadded">
        <div className="Timeline_Container">
          {ABOUT_TIMELINE.map((item, idx) => (
            <div key={`tl-${idx}`} className="Timeline_Element Cool_Anim Fade">
              <div className="Timeline_Image Fluid">
                <img src={item.image} alt={item.imageAlt ?? item.title} className="Parallax_Image" />
              </div>

              <div className="Timeline_Content">
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </div>
            </div>
          ))}

          <div className="Timeline_Line Cool_Anim Fade">
            <div className="Timeline_Inner" />
            {ABOUT_TIMELINE.map((item, idx) => (
              <div key={`anchor-${idx}`} className="Timeline_Anchor">
                <div className="Contain_Fluid">
                  <img src={item.icon} alt="" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
