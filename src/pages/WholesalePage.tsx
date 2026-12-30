import React from "react";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { updateRelativeMouse } from "../utils/mouseTracker";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { SeoMetadata } from "../components/SeoMetadata";

export const WholesalePage: React.FC = () => {
  useScrollAnimations([]);

  return (
    <section className="Section Contact_Form_Section Parallax_Wrapper SectionPadded">
      <SeoMetadata
        title="Corporate Gifting & Festive Hampers in Lucknow | Bake Me A Wish"
        description="Enquire about custom festive hampers, wedding favours, corporate gifting and café bulk orders from Bake Me A Wish in Lucknow, Uttar Pradesh."
        path="/pages/wholesale"
        keywords="corporate gifting Lucknow, festive hampers Uttar Pradesh, wedding favours Lucknow, bakery bulk orders"
      />
      <div className="Contact_Form_Container">
        <h1 className="Form_Header Cool_Text_Anim Words">
          <span className="Word">
            <span>HAMPERS</span>
          </span>
          <span className="Word">
            <span>&amp;</span>
          </span>
          <span className="Word">
            <span>BULK</span>
          </span>
        </h1>

        <p className="ReachOut_Subtitle">
          Custom Diwali hampers, wedding favours, corporate gifting &amp; café bulk orders — starting
          at ₹750.
        </p>

        <div
          className="WS_Email_Link_Container Relative_To_Mouse"
          onMouseEnter={updateRelativeMouse}
          onMouseLeave={updateRelativeMouse}
        >
          <a
            href={buildWhatsAppUrl(
              "Hi Bake Me A Wish! I'd like to enquire about custom gift hampers / bulk orders."
            )}
            target="_blank"
            rel="noreferrer"
            className="WS_Email_Link"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>

      <div className="Contact_Form_Image_Container">
        <div className="Contact_Form_Image Fluid Parallax_Back" data-p-displace="15%">
          <img
            src="/images/bmw/hamper_diwali_4.jpg"
            alt="Bake Me A Wish Lucknow custom festive hampers"
          />
        </div>
      </div>
    </section>
  );
};
