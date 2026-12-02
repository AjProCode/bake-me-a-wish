import React, { useEffect, useRef } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
import { AdminPage } from "./pages/AdminPage";

gsap.registerPlugin(ScrollTrigger);

const LayoutShell: React.FC = () => {
  const location = useLocation();
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const pageLoadPathRef = useRef<SVGPathElement>(null);

  // Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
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
    window.scrollTo(0, 0);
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

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections/cookies" element={<CollectionPage type="cookies" />} />
          <Route path="/collections/cakes" element={<CollectionPage type="cakes" />} />
          <Route path="/collections/treats" element={<CollectionPage type="treats" />} />
          <Route path="/products/:slug" element={<ProductPage />} />
          <Route path="/pages/about" element={<AboutPage />} />
          <Route path="/pages/wholesale" element={<WholesalePage />} />
          <Route path="/pages/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <StoreProvider>
        <LayoutShell />
      </StoreProvider>
    </BrowserRouter>
  );
};

export default App;
