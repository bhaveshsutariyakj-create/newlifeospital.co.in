import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App";
import { ROUTE_SEO, CANONICAL_ORIGIN, DEFAULT_OG_IMAGE, type SeoConfig } from "./lib/seo";
import { LOCAL_SEO_LINKS, getLocalSeoConfig } from "./pages/LocalSeoPages";

export const PRERENDER_ROUTES: string[] = [
  "/",
  "/services",
  "/book",
  "/reviews",
  "/awards",
  "/health-check",
  "/about",
  "/treatment-philosophy",
  "/privacy",
  "/terms",
  "/refund-policy",
  ...LOCAL_SEO_LINKS.map((item) => item.path),
];

const getSeoForRoute = (route: string): SeoConfig => {
  const cleanPath = route === "/" ? "/" : `/${route.replace(/^\/+|\/+$/g, "")}`;
  if (ROUTE_SEO[cleanPath]) {
    return ROUTE_SEO[cleanPath];
  }
  const localMatch = LOCAL_SEO_LINKS.find((item) => item.path === cleanPath);
  if (localMatch) {
    return getLocalSeoConfig(localMatch.slug);
  }
  return ROUTE_SEO["/"];
};

export function render(url: string): {
  html: string;
  seo: SeoConfig & { canonicalUrl: string; ogImage: string };
} {
  const seo = getSeoForRoute(url);
  const cleanPath = seo.path === "/" ? "/" : `/${seo.path.replace(/^\/+|\/+$/g, "")}`;
  const canonicalUrl = `${CANONICAL_ORIGIN}${cleanPath}`;
  const ogImage = seo.image || DEFAULT_OG_IMAGE;

  const html = renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </React.StrictMode>
  );

  return {
    html,
    seo: {
      ...seo,
      canonicalUrl,
      ogImage,
    },
  };
}
