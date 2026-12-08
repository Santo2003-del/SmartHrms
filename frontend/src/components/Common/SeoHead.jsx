import { useEffect } from "react";
import ASSET_MANIFEST from "../../config/assetManifest";

const SITE_URL = "https://smarthrms.cloud";

const upsertMeta = (attrName, attrValue, content) => {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Sets per-route document title, meta description, canonical link, OG/Twitter tags, and JSON-LD schema.
 */
const SeoHead = ({ title, description, path = "/", jsonLd = null, noIndex = false }) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | SmartHrms`
      : "SmartHrms — People Operations & Enterprise HRMS Software";
    const canonical = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

    document.title = fullTitle;
    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }

    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", `${SITE_URL}${ASSET_MANIFEST.homeHero.src}`);
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:image", `${SITE_URL}${ASSET_MANIFEST.homeHero.src}`);
    upsertMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonical);

    const scriptId = "sh-route-jsonld";
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    if (jsonLd) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, [title, description, path, jsonLd, noIndex]);

  return null;
};

export default SeoHead;
