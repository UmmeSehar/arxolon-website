import { useEffect } from "react";

const SITE = "https://www.arxolontechnologies.com";

function setMeta(name, content, attr = "name") {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Har page ka unique title, meta description, canonical, Open Graph aur JSON-LD schema
export default function Seo({ title, description, path = "/", image = "/logo.png", schema, type = "website" }) {
  useEffect(() => {
    const url = SITE + path;
    if (title) document.title = title;
    setMeta("description", description);
    setMeta("robots", "index, follow");
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", type, "property");
    setMeta("og:locale", "en_PK", "property");
    setMeta("geo.region", "PK-PB");
    setMeta("geo.placename", "Lahore");
    setMeta("og:url", url, "property");
    setMeta("og:image", SITE + image, "property");
    setMeta("og:site_name", "Arxolon Technologies", "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", SITE + image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    document
      .querySelectorAll('script[data-seo-schema="page"]')
      .forEach((el) => el.remove());
    if (schema) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoSchema = "page";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, path, image, schema, type]);

  return null;
}
