import React from "react";
import { Link } from "react-router-dom";
import { SeoMetadata } from "../components/SeoMetadata";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { MAPS_URL } from "../data/localBusiness";

export const BakingWorkshopsLucknowPage: React.FC = () => (
  <section className="Section SectionPadded Local_Search_Page">
    <SeoMetadata title="Baking Classes & Workshops in Lucknow | Bake Me A Wish"
      description="Enquire about eggless baking classes and hands-on workshops at Bake Me A Wish, a home bakery and baking academy in Gomti Nagar, Lucknow."
      path="/pages/baking-workshops-lucknow" keywords="baking classes Lucknow, cake baking workshop Gomti Nagar, eggless baking workshop"
      image="/images/bmw/lemon-blueberry-tea-cake.webp"/>
    <div className="Local_Cake_Hero">
      <div className="Local_Page_Intro">
        <p className="Local_Eyebrow">FROM OUR KITCHEN TO YOURS</p>
        <h1>Baking classes &amp; workshops in Lucknow</h1>
        <p>At Bake Me A Wish's bakery and baking academy in Gomti Nagar, we share our love for eggless baking through hands-on workshops. If you're looking to learn, tell us what you'd love to bake and enquire about upcoming sessions.</p>
        <div className="Local_Actions"><a className="Local_Button" href={buildWhatsAppUrl("Hi Bake Me A Wish! I'd like to enquire about your upcoming baking classes and workshops in Lucknow.")} target="_blank" rel="noreferrer">Ask about workshops ↗</a></div>
      </div>
      <img src="/images/bmw/lemon-blueberry-tea-cake.webp" alt="Fresh blueberry tea cake baked by Bake Me A Wish" width="550" height="690" fetchPriority="high"/>
    </div>
    <div className="Local_Info_Box">
      <h2>Planning your baking session</h2>
      <p>Share your experience level, whether you're interested in cakes, cookies, tea-time bakes or another topic, and your preferred dates. Ask about current session topics, fees, duration, materials and availability before booking.</p>
      <p>Our studio is at 3/131, Vikrant Khand 3, Gomti Nagar, Lucknow 226010. Contact us to confirm workshop dates and the venue.</p>
      <a href={MAPS_URL} target="_blank" rel="noreferrer" className="Local_Text_Link">Find the bakery on Google Maps ↗</a>
    </div>
    <div className="Local_Actions"><Link to="/menu" className="Local_Text_Link">Explore our eggless bakery menu ↗</Link><Link to="/pages/about" className="Local_Text_Link">Meet Bake Me A Wish ↗</Link></div>
  </section>
);
