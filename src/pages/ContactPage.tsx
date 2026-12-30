import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { useScrollAnimations } from "../hooks/useScrollAnimations";
import { updateRelativeMouse } from "../utils/mouseTracker";
import { openWhatsAppOrder } from "../utils/whatsapp";
import { SeoMetadata } from "../components/SeoMetadata";
import { MAPS_URL } from "../data/localBusiness";

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  useScrollAnimations([]);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullMessage = [
      "Hi Bake Me A Wish Lucknow!",
      `Name: ${firstName} ${lastName}`.trim(),
      phone ? `Phone: ${phone}` : "",
      email ? `Email: ${email}` : "",
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    openWhatsAppOrder(fullMessage);
    showToast("Opening WhatsApp (+91 77059 82880) with your message!");
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="Section Contact_Form_Section Parallax_Wrapper SectionPadded">
      <SeoMetadata
        title="Contact & Order Cakes in Lucknow | Bake Me A Wish"
        description="Contact Bake Me A Wish to order custom eggless cakes, cookies and desserts in Gomti Nagar, Lucknow. Find our address, phone number and WhatsApp ordering details."
        path="/pages/contact"
        keywords="order cake Lucknow, bakery contact Gomti Nagar, Bake Me A Wish phone, cake delivery Lucknow"
      />
      <div className="Contact_Form_Container">
        <h1 className="Form_Header Cool_Text_Anim Words">
          {"CONTACT US".split(" ").map((w, idx) => (
            <span key={`${w}-${idx}`} className="Word">
              <span>{w}</span>
            </span>
          ))}
        </h1>

        <p style={{ marginBottom: "1.5rem", fontSize: "1.05rem" }}>
          3/131, Vikrant Khand 3, Vikrant Khand, Gomti Nagar, Lucknow • +91 77059 82880
        </p>

        <p style={{ marginBottom: "1.5rem" }}><a className="Local_Text_Link" href={MAPS_URL} target="_blank" rel="noreferrer">Open bakery location &amp; directions on Google Maps ↗</a></p>

        <form className="Contact_Form" onSubmit={handleSubmit}>
          <div className="Form_Field">
            <input
              type="text"
              placeholder="FIRST NAME"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>
          <div className="Form_Field">
            <input
              type="text"
              placeholder="LAST NAME"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>
          <div className="Form_Field">
            <input
              type="tel"
              placeholder="PHONE NUMBER"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="Form_Field">
            <input
              type="email"
              placeholder="EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="Form_Area">
            <textarea
              placeholder="Tell us about your custom cake, hamper, or workshop enquiry..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <div className="Form_Zone">
            <div
              className="Form_Button Form__Submit Relative_To_Mouse"
              onMouseEnter={updateRelativeMouse}
              onMouseLeave={updateRelativeMouse}
            >
              <button type="submit" className="Button Button--primary">
                Send on WhatsApp
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="Contact_Form_Image_Container">
        <div className="Contact_Form_Image Fluid Parallax_Back" data-p-displace="15%">
          <img
            src="/images/bmw/cake_white_pearl.jpg"
            alt="Bake Me A Wish Gomti Nagar Lucknow"
          />
        </div>
      </div>
    </section>
  );
};
