import React, { createContext, useContext, useEffect } from "react";

export const SITE_URL = "https://www.bakemeawish.store";

export interface SeoMetadataProps {
  title: string;
  description: string;
  path: string;
  keywords: string;
  image?: string;
  ogType?: "website" | "product";
  structuredData?: Record<string, unknown>;
  robots?: string;
}

// Build-time renderer collects the exact metadata used by the client.
export const SeoCaptureContext = createContext<((props: SeoMetadataProps) => void) | null>(null);

function setMeta(attribute: "name" | "property", key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export const SeoMetadata: React.FC<SeoMetadataProps> = ({
  title,
  description,
  path,
  keywords,
  image = "/images/bmw/cake_white_pearl.jpg",
  ogType = "website",
  structuredData,
  robots = "index,follow",
}) => {
  const capture = useContext(SeoCaptureContext);
  if (capture) capture({ title, description, path, keywords, image, ogType, structuredData, robots });
  useEffect(() => {
    const url = new URL(path, SITE_URL).toString();
    const imageUrl = new URL(image, SITE_URL).toString();
    document.title = title;

    setMeta("name", "description", description);
    setMeta("name", "keywords", keywords);
    setMeta("name", "robots", robots);
    setMeta("name", "googlebot", robots);
    setMeta("name", "bingbot", robots);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:locale", "en_IN");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    let schema = document.head.querySelector<HTMLScriptElement>("#page-structured-data");
    if (structuredData) {
      if (!schema) {
        schema = document.createElement("script");
        schema.id = "page-structured-data";
        schema.type = "application/ld+json";
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify(structuredData);
    } else {
      schema?.remove();
    }
  }, [description, image, keywords, ogType, path, robots, structuredData, title]);

  return null;
};
