import React from "react";
import { ABOUT_TIMELINE } from "../data/catalog";
import { useScrollAnimations } from "../hooks/useScrollAnimations";

export const AboutPage: React.FC = () => {
  useScrollAnimations([]);

  return (
    <>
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
            Khand, Gomti Nagar, Lucknow, founded by chef and baker Reshu Jindal.
          </p>
          <p>
            Known across Lucknow for 100% eggless custom celebration cakes, aromatic tea-time
            loaves, fudgy brownies, gluten-free ragi cookies, Tres Leches tubs, Tiramisu, and
            curated festive hampers — every order is baked fresh with pure ingredients and
            attention to detail.
          </p>
        </div>
      </section>

      <section className="Section Timeline_Section Parallax_Wrapper SectionPadded">
        <div className="Timeline_Container">
          {ABOUT_TIMELINE.map((item, idx) => (
            <div key={`tl-${idx}`} className="Timeline_Element Cool_Anim Fade">
              <div className="Timeline_Image Fluid">
                <img src={item.image} alt={item.title} className="Parallax_Image" />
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
