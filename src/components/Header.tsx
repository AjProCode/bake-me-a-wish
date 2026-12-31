import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { GrowText } from "./GrowText";

export const Header: React.FC = () => {
  const {
    cartCount,
    setCartOpen,
    cartOpen,
    mobileMenuOpen,
    searchOpen,
    setSearchOpen,
    setMobileMenuOpen,
    toastMessage,
  } = useStore();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [scrolledPastHero, setScrolledPastHero] = useState(!isHome);

  useEffect(() => {
    if (!isHome) {
      setScrolledPastHero(true);
      document.documentElement.style.setProperty("--menu-text-color", "var(--dark)");
      return;
    }

    const handleScroll = () => {
      const hero = document.querySelector(".Dark_Section");
      const threshold = hero ? hero.getBoundingClientRect().bottom - 40 : 600;
      const filled = threshold <= 0;
      setScrolledPastHero(filled);
      document.documentElement.style.setProperty(
        "--menu-text-color",
        filled ? "var(--dark)" : "var(--white)"
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, location.pathname]);

  const filled = scrolledPastHero;

  return (
    <>
      <div className={`Popup ${toastMessage ? "Active" : ""}`} role="status">
        <span>{toastMessage}</span>
      </div>

      <header
        id="section-header"
        className={`${filled ? "Filled" : ""} ${searchOpen ? "FilledSearch" : ""}`}
      >
        <Link to="/" className="site_logo" aria-label="Bake Me A Wish Home">
          <img
            src="/assets/logo.png"
            alt="Bake Me A Wish Logo"
            className="Site_Logo_Badge"
          />
          <div className="Site_Logo_Text_Wrap">
            <div className={`Logo_Dark ${filled ? "Shown" : ""}`}>
              <span className="Wordmark_Text Dark">BAKE ME A WISH</span>
            </div>
            <div className={`Logo_Light ${!filled ? "Shown" : ""}`}>
              <span className="Wordmark_Text Light">BAKE ME A WISH</span>
            </div>
          </div>
        </Link>

        <nav aria-label="Primary">
          <ul className="main-menu">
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
            <li>
              <Link to="/pages/about" className="Grow_Anim">
                <GrowText text="About" />
              </Link>
            </li>
            <li>
              <Link to="/pages/wholesale" className="Grow_Anim">
                <GrowText text="Hampers" />
              </Link>
            </li>
            <li>
              <Link to="/pages/contact" className="Grow_Anim">
                <GrowText text="Contact" />
              </Link>
            </li>
          </ul>

          <div className="main-menu_right">
            <button
              type="button"
              className="menu_icon"
              data-action="open-cart"
              aria-label="Open cart"
              aria-expanded={cartOpen}
              onClick={() => setCartOpen(true)}
            >
              <svg
                className="Icon"
                viewBox="0 0 17 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 20V4.995l1 .006v.015l4-.002V4c0-2.484 1.274-4 3.5-4C10.518 0 12 1.48 12 4v1.012l5-.003v.985H1V19h15V6.005h1V20H0zM11 4.49C11 2.267 10.507 1 8.5 1 6.5 1 6 2.27 6 4.49V5l5-.002V4.49z"
                  fill="currentColor"
                />
              </svg>
              <span className={`Header_CartDot ${cartCount > 0 ? "is-visible" : ""}`} />
            </button>

            <button
              type="button"
              className="menu_icon"
              data-action="toggle-search"
              aria-label="Toggle search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <svg
                className="Icon"
                viewBox="0 0 18 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  transform="translate(1 1)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  fillRule="evenodd"
                  strokeLinecap="square"
                >
                  <path d="M16 16l-5.0752-5.0752" />
                  <circle cx="6.4" cy="6.4" r="6.4" />
                </g>
              </svg>
            </button>

            <button
              type="button"
              className="menu_icon burger"
              data-action="open-side-menu"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              <svg viewBox="0 0 24 24" className="Icon" fill="none">
                <line x1="2" y1="6" x2="22" y2="6" stroke="var(--blush)" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="2" y1="12" x2="22" y2="12" stroke="var(--blush)" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="2" y1="18" x2="22" y2="18" stroke="var(--blush)" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};
