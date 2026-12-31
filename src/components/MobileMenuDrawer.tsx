import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export const MobileMenuDrawer: React.FC = () => {
  const { mobileMenuOpen, setMobileMenuOpen } = useStore();
  const close = () => setMobileMenuOpen(false);

  return (
    <div className={`Menu_Drawer ${mobileMenuOpen ? "open" : ""}`} aria-hidden={!mobileMenuOpen} role="dialog" aria-modal={mobileMenuOpen || undefined} aria-label="Navigation menu">
      <div className="Drawer_Top Flex">
        <Link to="/" className="Logo Flex" onClick={close} style={{ gap: "0.75rem" }}>
          <img src="/assets/logo.png" alt="Bake Me A Wish" className="Site_Logo_Badge" />
          <span className="Wordmark_Text Light">BAKE ME A WISH</span>
        </Link>
        <button
          type="button"
          className="Drawer_Close"
          data-action="close-side-menu"
          aria-label="Close navigation menu"
          onClick={close}
        >
          <svg className="Icon" viewBox="0 0 16 14" fill="none">
            <path d="M15 0L1 14m14 0L1 0" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <div className="Menu_Drawer_Content">
        <ul className="Menu_Drawer_Links">
          <li>
            <Link to="/menu" className="Menu_Drawer_Link" onClick={close}>
              All products
            </Link>
          </li>
          <li>
            <Link to="/collections/cookies" className="Menu_Drawer_Link" onClick={close}>
              Cookies
            </Link>
          </li>
          <li>
            <Link to="/collections/cakes" className="Menu_Drawer_Link" onClick={close}>
              Cakes
            </Link>
          </li>
          <li>
            <Link to="/collections/treats" className="Menu_Drawer_Link" onClick={close}>
              Treats
            </Link>
          </li>
          <li>
            <Link to="/pages/about" className="Menu_Drawer_Link" onClick={close}>
              About
            </Link>
          </li>
          <li>
            <Link to="/pages/wholesale" className="Menu_Drawer_Link" onClick={close}>
              Hampers
            </Link>
          </li>
          <li>
            <Link to="/pages/contact" className="Menu_Drawer_Link" onClick={close}>
              Contact
            </Link>
          </li>
        </ul>
      </div>

      <div className="Menu_Drawer_Socials">
        <ul className="list-social">
          <li className="list-social__item">
            <a
              href="https://www.instagram.com/bakemeawish_reshu"
              target="_blank"
              rel="noreferrer"
              className="list-social__link"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </li>
        </ul>
      </div>

      <div className="Drawer_Bottom">
        <div className="Drawer_Changing_Images">
          <div className="Fluid">
            <img src="/images/bmw/cake_white_pearl.jpg" alt="Bake Me A Wish celebration cake" />
          </div>
          <div className="Fluid">
            <img src="/images/bmw/cookie_choc_chip.jpg" alt="Bake Me A Wish choco chip cookies" />
          </div>
          <div className="Fluid">
            <img src="/images/bmw/dish_15.jpg" alt="Bake Me A Wish Tres Leches" />
          </div>
        </div>
      </div>
    </div>
  );
};
