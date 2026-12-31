import React from "react";
import { Link } from "react-router-dom";
import { CAKES } from "../data/catalog";
import { SeoMetadata, SITE_URL } from "../components/SeoMetadata";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { MAPS_URL } from "../data/localBusiness";

const cakes = CAKES.filter(p => p.subcategory === "Celebration Cakes");
const designs = [
  { src: "/images/bmw/mba-reunion-chocolate-cake.webp", text: "20-year MBA reunion chocolate cake with figs and orange" },
  { src: "/images/bmw/belgian-chocolate-orange-cake.webp", text: "Belgian chocolate-orange cake with dried orange and cinnamon" },
  { src: "/images/bmw/calendar-choco-mocha-birthday-cake.webp", text: "Choco mocha calendar birthday cake with ribbon bows and roses" },
  { src: "/images/bmw/floral-celebration-cake.webp", text: "Hand-piped peach roses and sage leaves" },
  { src: "/images/bmw/strawberry-birthday-cake.webp", text: "Strawberry-topped ‘aging like fine wine’ birthday cake" },
  { src: "/images/bmw/quirky-fortieth-birthday-cake.webp", text: "Cheeky forty-and-fabulous milestone cake" },
  { src: "/images/bmw/custom-theme-cake.webp", text: "Playful themed celebration cake" },
  { src: "/images/bmw/chocolate-celebration-styled-background.webp", text: "Gold-accented chocolate celebration cake", styled: true },
  { src: "/images/bmw/red-velvet-cake.webp", text: "Red crumb and white frosting celebration cake" },
  { src: "/images/bmw/chess-theme-birthday-cake.webp", text: "Black-and-gold chess-themed birthday cake" },
  { src: "/images/bmw/cake_60th.jpg", text: "Elegant milestone birthday cake" },
];
const questions = [
  { q:"Can I order a custom birthday cake in Lucknow?", a:"Yes. Choose a flavour and size from our celebration cake menu, then share your theme, colour palette or reference photo on WhatsApp. Each design is confirmed individually." },
  { q:"Are the cakes eggless?", a:"Yes, Bake Me A Wish specialises in 100% eggless bakes. Please discuss any additional allergies or dietary needs with us before confirming your order." },
  { q:"How much is an eggless custom cake?", a:"Our listed celebration cake flavours start at ₹600 for half a kilogram. Design complexity, fondant details, special decorations and delivery may change the final quote; we confirm your total before booking." },
  { q:"How early should I book?", a:"Please give us at least 48 hours' advance notice. For elaborate themes and important celebrations, contact us earlier so we can discuss what is possible." },
  { q:"Do you deliver cakes in Lucknow?", a:"Pickup is available from our home bakery in Gomti Nagar. Delivery charges are at actuals and are confirmed according to the address, cake and requested date." },
  { q:"Can I order other desserts with my cake?", a:"Yes. Browse our cookies, brownies, muffins, cupcakes, tea-time cakes, tiramisu, tres leches and gift hampers for a celebration spread." },
];
export const CustomCakesLucknowPage: React.FC = () => (
  <section className="Section SectionPadded Local_Search_Page">
    <SeoMetadata title="Custom Birthday & Eggless Cakes in Lucknow | Bake Me A Wish"
      description="Order a personalised eggless birthday, anniversary or themed cake from Bake Me A Wish in Gomti Nagar, Lucknow. Flavours from ₹600; book 48 hours ahead."
      path="/pages/custom-cakes-lucknow" keywords="custom birthday cakes Lucknow, designer cakes Gomti Nagar, eggless celebration cake Lucknow"
      image="/images/bmw/custom-theme-cake.webp"
      structuredData={{ "@context":"https://schema.org", "@type":"CollectionPage", name:"Custom birthday and celebration cakes in Lucknow", url:`${SITE_URL}/pages/custom-cakes-lucknow`, about:{"@id":`${SITE_URL}/#bakery`} }} />
    <div className="Local_Cake_Hero">
      <div className="Local_Page_Intro">
        <p className="Local_Eyebrow">ZERO EGGS. ALL JOY.</p>
        <h1>Custom birthday &amp; celebration cakes in Lucknow</h1>
        <p>From a little birthday surprise to a milestone anniversary, we bake your cake fresh to order in Gomti Nagar. Choose your flavour, send us your theme or reference photo, and let’s make it yours.</p>
        <div className="Local_Actions"><a className="Local_Button" href={buildWhatsAppUrl("Hi Bake Me A Wish! I'd like a custom celebration cake. My event date is: ")} target="_blank" rel="noreferrer">Design my cake ↗</a><Link className="Local_Text_Link" to="/menu">Browse menu &amp; prices ↗</Link></div>
      </div>
      <img src="/images/bmw/custom-theme-cake.webp" alt="An example of a themed custom celebration cake made by Bake Me A Wish" width="550" height="690" fetchPriority="high" />
    </div>
    <div className="Local_Menu_Section">
      <h2>Pick a flavour. Make it special.</h2>
      <p>Listed celebration cake prices start at ₹600 for ½ kg. Choose a flavour below and share your design brief for a final quote.</p>
      <div className="Local_Menu_List">{cakes.map(p => <Link key={p.slug} to={`/products/${p.slug}`} className="Local_Menu_Row"><span><strong>{p.title}</strong><small>{p.format} · 100% eggless</small></span><span className="Local_Menu_Price">{p.priceLabel} ↗</span></Link>)}</div>
    </div>
    <div className="Local_Menu_Section">
      <h2>A few cakes we’ve made</h2>
      <p>Real cake design examples from our Lucknow bakery. Exact flavour, decoration and size are agreed when you order. One photograph has a digitally styled background, as noted.</p>
      <div className="Local_Design_Gallery">{designs.map(d => <figure key={d.src}><img src={d.src} alt={d.text} loading="lazy" decoding="async"/><figcaption>{d.text}{d.styled && <small className="Local_Image_Disclosure"> · AI-styled background</small>}</figcaption></figure>)}</div>
    </div>
    <div className="Local_Info_Box">
      <h2>How to order your custom cake</h2>
      <ol><li>Choose your flavour and size.</li><li>Send your event date, message, theme or reference photo on WhatsApp.</li><li>Confirm your design, price and pickup or delivery arrangement.</li><li>Book at least 48 hours ahead with a 50% advance.</li></ol>
      <a href={MAPS_URL} className="Local_Text_Link" target="_blank" rel="noreferrer">Map &amp; directions to our Gomti Nagar bakery ↗</a>
    </div>
    <div className="Local_Menu_Section">
      <h2>Frequently asked questions</h2>
      <div className="Local_FAQ">{questions.map(q => <details key={q.q}><summary>{q.q}</summary><p>{q.a}</p></details>)}</div>
      <Link to="/menu" className="Local_Text_Link">See the complete bakery menu ↗</Link>
    </div>
  </section>
);
