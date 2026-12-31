import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { spawnCrumbsFromElement } from "../utils/crumbsCanvas";
import { updateRelativeMouse } from "../utils/mouseTracker";
import { openWhatsAppOrder } from "../utils/whatsapp";
import { imageNoteText } from "./PhotoNote";
import { GrowText } from "./GrowText";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartTotal,
    cartOpen,
    setCartOpen,
    updateItemQty,
    removeItem,
    clearCart,
    datePickerOpen,
    setDatePickerOpen,
    showToast,
  } = useStore();

  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("14:00");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");

  const minDate = new Date(Date.now() + 2 * 86400000).toISOString().split("T")[0];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupDate) {
      setFormError("Please select a pickup or delivery date (48-hour advance notice).");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }

    const lines = cart.map((i) => {
      const parts = [
        `• ${i.product.title}${i.variantLabel ? ` (${i.variantLabel})` : ""}`,
        i.clubbedFlavours?.length ? `[Flavours: ${i.clubbedFlavours.join(" + ")}]` : "",
        i.referencePhotoName ? `[Ref Cake Photo: ${i.referencePhotoName} — will attach in chat]` : "",
        `× ${i.quantity} = ₹${(i.unitPrice * i.quantity).toLocaleString("en-IN")}`,
      ].filter(Boolean);
      return parts.join(" ");
    });

    const message = [
      "Hi Bake Me A Wish! I'd like to place an order:",
      "",
      ...lines,
      "",
      `Estimated Total: ₹${cartTotal.toLocaleString("en-IN")}`,
      `Preferred Date: ${pickupDate} at ${pickupTime}`,
      `Customer Phone: ${phone}`,
      notes.trim() ? `Notes / Cake Inscription: ${notes.trim()}` : "",
      "",
      "(48h advance order • 50% booking advance)",
    ]
      .filter(Boolean)
      .join("\n");

    setFormError("");
    openWhatsAppOrder(message);
    setDatePickerOpen(false);
    setCartOpen(false);
    // Opening a chat does not send or confirm the order. Keep the basket so
    // the customer can retry if WhatsApp is unavailable or they close the chat.
    showToast("Finish sending your message in WhatsApp. Your cart is saved if you need to retry.");
  };

  return (
    <>
      <div
        className={`overlay ${cartOpen ? "open" : ""}`}
        onClick={() => setCartOpen(false)}
      />

      <div className={`Cart_Drawer ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen} role="dialog" aria-modal={cartOpen && !datePickerOpen || undefined} aria-label="Cart">
        <div className="Drawer_Top">
          <h2>Cart</h2>
          <button
            type="button"
            className="Drawer_Close"
            data-action="close-cart"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
          >
            <svg className="Icon" viewBox="0 0 16 14" fill="none">
              <path d="M15 0L1 14m14 0L1 0" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (cart.length > 0) setDatePickerOpen(true);
          }}
        >
          <div className="Cart_Drawer_Content">
            {cart.length === 0 ? (
              <div className="Cart_Empty_State">
                <p>
                  Your cart is currently empty. Add our 100% eggless cakes, cookies, brownies, or
                  treats to order on WhatsApp!
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.key} className="Cart_Item">
                  <div className="Cart_Item_Content">
                    <Link
                      to={`/products/${item.product.slug}`}
                      className="Cart_Item_Image Fluid"
                      onClick={() => setCartOpen(false)}
                    >
                      <img src={item.product.images[0]} alt={imageNoteText(item.product.imageNote) || item.product.title} />
                    </Link>

                    <div className="Cart_Item_Infos">
                      <h3 className="Cart_Item_Title">
                        <Link
                          to={`/products/${item.product.slug}`}
                          onClick={() => setCartOpen(false)}
                        >
                          {item.product.title}
                        </Link>
                      </h3>
                      {item.product.imageNote && !item.product.images[0]?.includes("photo-coming-soon") && (
                        <small className="Cart_Photo_Note">Example presentation</small>
                      )}
                      {item.variantLabel && (
                        <span className="Variant-Title">{item.variantLabel}</span>
                      )}
                      {item.clubbedFlavours && item.clubbedFlavours.length > 0 && (
                        <span className="Variant-Title" style={{ fontSize: "0.85rem" }}>
                          Flavours: {item.clubbedFlavours.join(" + ")}
                        </span>
                      )}
                      {item.referencePhoto && (
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.25rem" }}>
                          <img
                            src={item.referencePhoto}
                            alt="Ref cake"
                            style={{ width: "32px", height: "32px", objectFit: "cover", borderRadius: "6px" }}
                          />
                          <span style={{ fontSize: "0.8rem", color: "var(--crust)" }}>
                            Ref: {item.referencePhotoName || "Cake design"}
                          </span>
                        </div>
                      )}
                      <span className="Price">₹{item.unitPrice.toLocaleString("en-IN")}</span>

                      <div className="Cart_Item_Change">
                        <div className="Quantity_Selector">
                          <button type="button" aria-label="Decrease quantity"
                            className="Minus_Button Quantity_Selector_Button"
                            onMouseEnter={(e) => spawnCrumbsFromElement(e.currentTarget)}
                            onClick={(e) => {
                              spawnCrumbsFromElement(e.currentTarget);
                              if (item.quantity > (item.product.minQty ?? 1)) updateItemQty(item.key, item.quantity - 1);
                            }}
                          >
                            <span>-</span>
                          </button>
                          <input
                            type="number"
                            value={item.quantity}
                            readOnly
                            aria-label="Quantity"
                          />
                          <button type="button" aria-label="Increase quantity"
                            className="Plus_Button Quantity_Selector_Button"
                            onMouseEnter={(e) => spawnCrumbsFromElement(e.currentTarget)}
                            onClick={(e) => {
                              spawnCrumbsFromElement(e.currentTarget);
                              updateItemQty(item.key, item.quantity + 1);
                            }}
                          >
                            <span>+</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          className="Cart_Remove_Btn Grow_Anim"
                          onClick={() => removeItem(item.key)}
                        >
                          <GrowText text="Remove" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="Cart_Clear_Row">
              <button
                type="button"
                className="Cart_Clear_Btn"
                onClick={() => {
                  if (window.confirm("Clear all items from your cart?")) clearCart();
                }}
              >
                Clear cart
              </button>
            </div>
          )}

          <div
            className="Form_Button Cart_Checkout_Button_Container Relative_To_Mouse"
            onMouseEnter={updateRelativeMouse}
            onMouseLeave={updateRelativeMouse}
          >
            <button
              type="submit"
              className="Cart_Checkout_Button"
              disabled={cart.length === 0}
            >
              Order on WhatsApp
              <span className="Button_SeparatorDot" />
              <span className="Cart_Checkout_Price">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* 48h Advance Pickup / Delivery Modal -> WhatsApp */}
      <div
        className={`Date_Picker_Popup ${datePickerOpen ? "Open" : ""}`}
        aria-hidden={!datePickerOpen}
        role="dialog"
        aria-modal={datePickerOpen || undefined}
        aria-label="Schedule your order"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDatePickerOpen(false);
        }}
      >
        <div className="Date_Picker_Popup_Content">
          <div className="Drawer_Top" style={{ marginBottom: "0.5rem", paddingBottom: "1rem" }}>
            <h2>Schedule Your Order</h2>
            <button
              type="button"
              className="Drawer_Close"
              aria-label="Close schedule modal"
              onClick={() => setDatePickerOpen(false)}
            >
              <svg className="Icon" viewBox="0 0 16 14" fill="none">
                <path d="M15 0L1 14m14 0L1 0" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--blue)" }}>
            All Bake Me A Wish treats are baked 100% eggless to order (48-hour advance notice). 50%
            advance at booking &amp; 50% at pickup; delivery at actuals.
          </p>
          <p className="Cart_WhatsApp_Help">
            Send your enquiry in WhatsApp; we’ll confirm availability and booking there. If you selected a cake reference
            photo, attach it in the chat. Your cart stays saved until you remove or clear its items.
          </p>

          <form
            onSubmit={handleCheckoutSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              min={minDate}
              aria-label="Preferred date"
            />
            <input
              type="time"
              value={pickupTime}
              min="09:00"
              max="20:00"
              onChange={(e) => setPickupTime(e.target.value)}
              aria-label="Preferred time"
            />
            <input
              type="tel"
              placeholder="Your WhatsApp / Phone (e.g. 98765 43210)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-label="Phone number"
            />
            <textarea
              rows={3}
              placeholder="Cake inscription, custom flavour, or delivery address..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              aria-label="Order notes"
            />
            {formError && <div className="Error">{formError}</div>}

            <div
              className="Form_Button Cart_Checkout_Button_Container Relative_To_Mouse"
              onMouseEnter={updateRelativeMouse}
              onMouseLeave={updateRelativeMouse}
            >
              <button type="submit" className="Cart_Checkout_Button">
                Continue in WhatsApp
                <span className="Button_SeparatorDot" />
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
