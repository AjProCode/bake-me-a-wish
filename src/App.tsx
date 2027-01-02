import React, { useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Analytics } from "@vercel/analytics/react";
import { StoreProvider } from "./context/StoreContext";
import { mountCrumbCanvas } from "./utils/crumbsCanvas";
import { Header } from "./components/Header";
import { MobileMenuDrawer } from "./components/MobileMenuDrawer";
import { SearchPopup } from "./components/SearchPopup";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { CollectionPage } from "./pages/CollectionPage";
import { ProductPage } from "./pages/ProductPage";
import { AboutPage } from "./pages/AboutPage";
import { WholesalePage } from "./pages/WholesalePage";
import { ContactPage } from "./pages/ContactPage";
import { LocalMenuPage } from "./pages/LocalMenuPage";
import { CustomCakesLucknowPage } from "./pages/CustomCakesLucknowPage";
import { BakingWorkshopsLucknowPage } from "./pages/BakingWorkshopsLucknowPage";
import { AdminPage } from "./pages/AdminPage";
import { buildWhatsAppUrl } from "./utils/whatsapp";

gsap.registerPlugin(ScrollTrigger);

export const LayoutShell: React.FC = () => {
  const location = useLocation();
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const pageLoadPathRef = useRef<SVGPathElement>(null);
  const lastPath = useRef(location.pathname);

  // Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    if (window.matchMedia("(max-width: 768px), (prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Mount cookie-crumb canvas
  useEffect(() => {
    if (!frontCanvasRef.current) return;
    return mountCrumbCanvas(frontCanvasRef.current);
  }, []);

  // Curved white SVG pageload wipe on route change
  useEffect(() => {
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;
    window.scrollTo(0, 0);
    if (window.matchMedia("(max-width: 768px), (prefers-reduced-motion: reduce)").matches) return;
    const path = pageLoadPathRef.current;
    if (!path) return;
    gsap.fromTo(
      path,
      { attr: { d: "M 0 0 h 342 v 277 S 111 535 0 277 V 0 Z" } },
      {
        duration: 0.9,
        attr: { d: "M 0 0 h 342 v 0 S 272 -116 0 0 V 0 Z" },
        ease: "power2.inOut",
      }
    );
  }, [location.pathname]);

  return (
    <>
      <a href="#main-content" className="Skip_Link">Skip to main content</a>
      <svg
        className="pageload"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 342 277"
        aria-hidden="true"
      >
        <path
          ref={pageLoadPathRef}
          className="anim-path"
          d="M 0 0 h 342 v 0 S 272 -116 0 0 V 0 Z"
        />
      </svg>

      <canvas ref={frontCanvasRef} id="js-front-canvas" />
      <canvas id="js-back-canvas" />

      <Header />
      <MobileMenuDrawer />
      <SearchPopup />
      <CartDrawer />

      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/cookies" element={<CollectionPage type="cookies" />} />
          <Route path="/collections/cakes" element={<CollectionPage type="cakes" />} />
          <Route path="/collections/treats" element={<CollectionPage type="treats" />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/pages/about" element={<AboutPage />} />
          <Route path="/pages/wholesale" element={<WholesalePage />} />
          <Route path="/pages/contact" element={<ContactPage />} />
          <Route path="/menu" element={<LocalMenuPage />} />
          <Route path="/pages/custom-cakes-lucknow" element={<CustomCakesLucknowPage />} />
          <Route path="/pages/baking-workshops-lucknow" element={<BakingWorkshopsLucknowPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      {location.pathname.replace(/\/+$/, "").toLowerCase() !== "/pages/contact" && <a
        href={buildWhatsAppUrl("Hi Bake Me A Wish! I'd like to place an order.")}
        target="_blank"
        rel="noreferrer"
        className="WhatsApp_Float_Btn"
        aria-label="Order on WhatsApp"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.11 19.76 7.84 19.01L7.54 18.83L4.42 19.65L5.25 16.61L5.05 16.3C4.23 14.99 3.79 13.47 3.79 11.91C3.79 7.37 7.49 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09C19.42 7.64 20.28 9.71 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16Z" />
        </svg>
        <span>WhatsApp Order</span>
      </a>}
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <StoreProvider>
        <LayoutShell />
        <Analytics />
      </StoreProvider>
    </BrowserRouter>
  );
};

export default App;
