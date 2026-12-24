import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

const BASE_URL = "https://ceylonvisittours.com";
const DEFAULT_IMAGE = `${BASE_URL}/image/og-image.webp`;

function setMeta(selector: string, content: string) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");

    if (selector.includes("property=")) {
      const property = selector.match(/property=["']([^"']+)/)?.[1];
      if (property) element.setAttribute("property", property);
    } else {
      const name = selector.match(/name=["']([^"']+)/)?.[1];
      if (name) element.setAttribute("name", name);
    }

    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

export function Seo({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = "website",
}: SeoProps) {
  useEffect(() => {
    const canonicalUrl = `${BASE_URL}${path === "/" ? "" : path}`;

    document.title = title;

    setMeta('meta[name="description"]', description);
    setMeta('meta[name="robots"]', "index, follow");
    setMeta('meta[property="og:type"]', type);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[name="twitter:card"]', "summary_large_image");
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.head.querySelector<HTMLScriptElement>("script#travel-agency-schema");
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.id = "travel-agency-schema";
      structuredData.type = "application/ld+json";
      document.head.appendChild(structuredData);
    }

    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["TravelAgency", "LocalBusiness"],
      name: "Ceylon Visit Tours - Sri Lanka",
      url: BASE_URL,
      logo: `${BASE_URL}/image/Icon%20Logo.webp`,
      image,
      telephone: "+94 76 140 0628",
      email: "ceylonvisittours@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "No 84/2, Havelock Rd",
        addressLocality: "Galle",
        addressCountry: "LK",
      },
      areaServed: "Sri Lanka",
    });
  }, [description, image, path, title, type]);

  return null;
}
