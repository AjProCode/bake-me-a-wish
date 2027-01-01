import React from "react";
import { Link } from "react-router-dom";
import { ALL_PRODUCTS } from "../data/catalog";
import { SeoMetadata, SITE_URL } from "../components/SeoMetadata";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { MAPS_URL, CUSTOM_CAKE_PATH } from "../data/localBusiness";

const sections = [
  { name: "Celebration cakes", intro: "Choose a flavour and share your celebration design.", items: ALL_PRODUCTS.filter(p => p.subcategory === "Celebration Cakes"), link: CUSTOM_CAKE_PATH },
  { name: "Tea-time cakes", intro: "Eggless loaves for gifting, chai and coffee.", items: ALL_PRODUCTS.filter(p => p.subcategory === "Tea Time Cakes"), link: "/collections/cakes" },
  { name: "Cookies, biscuits & granola", intro: "Freshly baked favourites, including gluten-free ragi cookies.", items: ALL_PRODUCTS.filter(p => p.category === "cookies"), link: "/collections/cookies" },
  { name: "Brownies, cupcakes, muffins & desserts", intro: "Individual treats and dessert boxes, made to order.", items: ALL_PRODUCTS.filter(p => p.category === "treats"), link: "/collections/treats" },
];

export const LocalMenuPage: React.FC = () => (
  <section className="Section SectionPadded Local_Search_Page">
    <SeoMetadata title="Bakery Menu & Prices in Lucknow | Bake Me A Wish"
      description="Browse our eggless bakery menu and prices in Lucknow, then order online via WhatsApp: custom cakes, tea cakes, cookies, brownies, cupcakes and desserts."
      path="/menu" keywords="bakery menu Lucknow, cake prices Lucknow, eggless cakes menu Gomti Nagar"
      image="/images/bmw/choco-chip-muffins.webp"
      structuredData={{ "@context": "https://schema.org", "@type": "ItemList", name: "Bake Me A Wish bakery menu", itemListElement: ALL_PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i+1, name: p.title, url: `${SITE_URL}/products/${p.slug}` })) }} />
    <div className="Local_Page_Intro">
      <p className="Local_Eyebrow">THE GOOD STUFF · 100% EGGLESS</p>
      <h1>Our bakery menu in Lucknow</h1>
      <p>Freshly baked to order at Bake Me A Wish in Vikrant Khand, Gomti Nagar. Browse cakes, cookies and desserts, compare sizes and prices, and order online via WhatsApp for pickup or confirmed delivery in Lucknow.</p>
      <div className="Local_Actions">
        <a className="Local_Button" href={buildWhatsAppUrl("Hi Bake Me A Wish! I'd like to order from your bakery menu.")} rel="noreferrer" target="_blank">Order on WhatsApp ↗</a>
        <a className="Local_Text_Link" href={MAPS_URL} target="_blank" rel="noreferrer">Find us on Google Maps ↗</a>
      </div>
    </div>
    <nav className="Local_Menu_Nav" aria-label="Menu categories">
      {sections.map((s,i) => <a key={s.name} href={`#menu-${i}`}>{s.name}</a>)}
    </nav>
    {sections.map((s,i) => <div className="Local_Menu_Section" id={`menu-${i}`} key={s.name}>
      <h2>{s.name}</h2><p>{s.intro}</p>
      <div className="Local_Menu_List">
        {s.items.map(p => <Link to={`/products/${p.slug}`} key={p.slug} className="Local_Menu_Row">
          <span><strong>{p.title}</strong><small>{p.format} · {p.weight}</small></span>
          <span className="Local_Menu_Price">{p.priceLabel || `₹${p.price.toLocaleString("en-IN")}`} <span aria-hidden="true">↗</span></span>
        </Link>)}
      </div>
      <Link className="Local_Text_Link" to={s.link}>Explore {s.name.toLowerCase()} ↗</Link>
    </div>)}
    <div className="Local_Info_Box">
      <h2>Ordering & pickup</h2>
      <p>Order at least 48 hours in advance. We take 50% advance when booking and 50% at pickup; delivery is available at actual charges, subject to confirmation. Custom decoration and hamper quotes are confirmed before booking.</p>
      <p>Find us at 3/131, Vikrant Khand 3, Gomti Nagar, Lucknow 226010. Open 9 AM–8 PM daily (Thursday from 8 AM).</p>
      <Link to="/pages/wholesale" className="Local_Text_Link">Festive hampers and bulk orders ↗</Link>
    </div>
  </section>
);
