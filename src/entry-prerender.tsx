import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { LayoutShell } from "./App";
import { StoreProvider } from "./context/StoreContext";
import { ALL_PRODUCTS } from "./data/catalog";
import { SeoCaptureContext, SeoMetadataProps } from "./components/SeoMetadata";

export const publicPaths = [
  "/",
  "/collections/cakes",
  "/collections/cookies",
  "/collections/treats",
  "/pages/about",
  "/pages/contact",
  "/pages/wholesale",
  "/menu",
  "/pages/custom-cakes-lucknow",
  "/pages/baking-workshops-lucknow",
  ...ALL_PRODUCTS.map(({ slug }) => `/products/${slug}`),
];

export function render(path: string) {
  let metadata: SeoMetadataProps | undefined;
  const markup = renderToString(
    <StaticRouter location={path}>
      <StoreProvider>
        <SeoCaptureContext.Provider value={(props) => { metadata = props; }}>
          <LayoutShell />
        </SeoCaptureContext.Provider>
      </StoreProvider>
    </StaticRouter>
  );
  if (!metadata || metadata.path !== path) {
    throw new Error(`Missing or mismatched SEO metadata at ${path}`);
  }
  return { markup, metadata };
}
