import React, { createContext, useContext, useEffect, useState } from "react";
import { ALL_PRODUCTS, Product } from "../data/catalog";
import { refreshCatalogPhotos } from "../data/photoMigration";
import { refreshCatalogAllergens } from "../data/allergenMigration";

const refreshPublishedCatalog = (products: Product[]) => refreshCatalogAllergens(refreshCatalogPhotos(products));

export interface CartItem {
  key: string;
  product: Product;
  variantLabel?: string;
  clubbedFlavours?: string[];
  referencePhoto?: string;
  referencePhotoName?: string;
  unitPrice: number;
  quantity: number;
}

interface StoreContextValue {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (slug: string, updated: Partial<Product>) => void;
  deleteProduct: (slug: string) => void;
  resetProducts: () => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  datePickerOpen: boolean;
  setDatePickerOpen: (open: boolean) => void;
  lang: "en" | "fr";
  toggleLang: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  addToCart: (
    product: Product,
    quantity?: number,
    variantLabel?: string,
    unitPrice?: number,
    clubbedFlavours?: string[],
    referencePhoto?: string,
    referencePhotoName?: string
  ) => void;
  updateItemQty: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem("bm_products_v1");
      return saved ? refreshPublishedCatalog(JSON.parse(saved)) : ALL_PRODUCTS;
    } catch {
      return ALL_PRODUCTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("bm_products_v1", JSON.stringify(products));
    } catch {
      // ignore storage quota errors
    }
  }, [products]);

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (slug: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.slug === slug ? { ...p, ...updated } : p))
    );
  };

  const deleteProduct = (slug: string) => {
    setProducts((prev) => prev.filter((p) => p.slug !== slug));
  };

  const resetProducts = () => {
    setProducts(ALL_PRODUCTS);
  };

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("bm_cart_v2");
      return saved ? (JSON.parse(saved) as CartItem[]).map((item) => ({ ...item, product: refreshPublishedCatalog([item.product])[0] })) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "fr">("en");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem("bm_cart_v2", JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    document.body.style.overflowY = cartOpen || mobileMenuOpen || (mobile && (searchOpen || datePickerOpen)) ? "hidden" : "auto";
    return () => { document.body.style.overflowY = ""; };
  }, [cartOpen, mobileMenuOpen, searchOpen, datePickerOpen]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    const active = datePickerOpen ? ".Date_Picker_Popup.Open" :
      cartOpen ? ".Cart_Drawer.open" :
      mobileMenuOpen ? ".Menu_Drawer.open" :
      searchOpen ? ".Search_Popup.open" : null;
    if (!active) return;
    const dialog = document.querySelector<HTMLElement>(active);
    if (!dialog) return;
    const trigger = document.activeElement as HTMLElement | null;
    const controls = () => Array.from(dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex="0"]'
    )).filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
    const initialControl = dialog.querySelector<HTMLElement>(searchOpen && !datePickerOpen && !cartOpen && !mobileMenuOpen ? 'input[type="search"]' : 'button.Drawer_Close');
    initialControl?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (datePickerOpen) setDatePickerOpen(false);
        else if (cartOpen) setCartOpen(false);
        else if (mobileMenuOpen) setMobileMenuOpen(false);
        else setSearchOpen(false);
      }
      if (e.key === "Tab") {
        const list = controls();
        const first = list[0], last = list[list.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
          e.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      // Restore focus after close, but don't jump the page or focus a detached
      // product link when the customer has navigated.
      if (trigger?.isConnected && !dialog.contains(trigger)) trigger.focus({ preventScroll: true });
    };
  }, [cartOpen, mobileMenuOpen, searchOpen, datePickerOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const addToCart = (
    product: Product,
    quantity = 1,
    variantLabel?: string,
    unitPrice?: number,
    clubbedFlavours?: string[],
    referencePhoto?: string,
    referencePhotoName?: string
  ) => {
    const chosen = product.variants?.find((v) => v.label === variantLabel) ?? product.variants?.find((v) => v.available !== false);
    if (product.variants?.length && (!chosen || chosen.available === false)) return;
    quantity = Math.max(product.minQty ?? 1, quantity);
    const resolvedVariant = chosen?.label ?? variantLabel;
    const resolvedPrice = chosen?.price ?? unitPrice ?? product.price;
    const flavourKey = clubbedFlavours?.length ? clubbedFlavours.join("+") : "";
    const key = `${product.slug}::${resolvedVariant || "default"}::${flavourKey}::${
      referencePhotoName || ""
    }`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          variantLabel: resolvedVariant,
          clubbedFlavours: clubbedFlavours?.length ? clubbedFlavours : undefined,
          referencePhoto,
          referencePhotoName,
          unitPrice: resolvedPrice,
          quantity,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateItemQty = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(key);
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: Math.max(i.product.minQty ?? 1, quantity) } : i)));
  };

  const removeItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setCart([]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "fr" : "en"));

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);
  const cartTotal = cart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProducts,
        cart,
        cartCount,
        cartTotal,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        datePickerOpen,
        setDatePickerOpen,
        lang,
        toggleLang,
        toastMessage,
        showToast,
        addToCart,
        updateItemQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
