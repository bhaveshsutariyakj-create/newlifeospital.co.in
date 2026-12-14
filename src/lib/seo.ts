import { useEffect } from "react";

export const CANONICAL_ORIGIN = "https://www.newlifehospital.co.in";
export const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/doctor.jpg`;

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogType?: string;
  jsonLd?: Record<string, unknown> | null;
}

const upsertMeta = (
  selector: string,
  attrName: "name" | "property",
  attrValue: string,
  content: string
) => {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

export const applySeo = (config: SeoConfig): (() => void) => {
  const cleanPath =
    config.path === "/" ? "/" : `/${config.path.replace(/^\/+|\/+$/g, "")}`;
  const canonicalUrl = `${CANONICAL_ORIGIN}${cleanPath}`;
  const ogImage = config.image || DEFAULT_OG_IMAGE;

  document.title = config.title;

  upsertMeta('meta[name="description"]', "name", "description", config.description);
  upsertMeta('meta[property="og:type"]', "property", "og:type", config.ogType || "website");
  upsertMeta('meta[property="og:site_name"]', "property", "og:site_name", "New Life Hospital");
  upsertMeta('meta[property="og:title"]', "property", "og:title", config.title);
  upsertMeta('meta[property="og:description"]', "property", "og:description", config.description);
  upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
  upsertMeta('meta[property="og:image"]', "property", "og:image", ogImage);
  upsertMeta('meta[property="og:locale"]', "property", "og:locale", "en_IN");
  upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
  upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", config.title);
  upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", config.description);
  upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  const existing = document.querySelector('script[data-page-seo-ld="true"]');
  if (existing) {
    existing.remove();
  }

  let injectedScript: HTMLScriptElement | null = null;
  if (config.jsonLd) {
    injectedScript = document.createElement("script");
    injectedScript.type = "application/ld+json";
    injectedScript.setAttribute("data-page-seo-ld", "true");
    injectedScript.textContent = JSON.stringify(config.jsonLd);
    document.head.appendChild(injectedScript);
  }

  return () => {
    if (injectedScript) {
      injectedScript.remove();
    }
  };
};

export const useSeo = (config: SeoConfig | null): void => {
  const title = config?.title;
  const description = config?.description;
  const path = config?.path;
  const image = config?.image;
  const ogType = config?.ogType;
  const jsonLdString = config?.jsonLd ? JSON.stringify(config.jsonLd) : "";

  useEffect(() => {
    if (!title || !description || !path) return;
    return applySeo({
      title,
      description,
      path,
      image,
      ogType,
      jsonLd: jsonLdString ? JSON.parse(jsonLdString) : null,
    });
  }, [title, description, path, image, ogType, jsonLdString]);
};

export const ROUTE_SEO: Record<string, SeoConfig> = {
  "/": {
    path: "/",
    title: "New Life Hospital Surat | Dr. Shilpa B. Sutariya",
    description:
      "Consult Dr. Shilpa B. Sutariya at New Life Hospital, Sarthana Jakat Naka, Varachha, Surat for diabetes, obesity, metabolic health, general medicine, and 24x7 emergency care.",
  },
  "/services": {
    path: "/services",
    title: "Medical Services – New Life Hospital, Varachha, Surat",
    description:
      "Explore medical services at New Life Hospital, Sarthana Jakat Naka, Varachha, Surat: diabetes care, thyroid & BP treatment, fever management, 24-bed IPD, ECG, lab, and cashless hospitalization.",
  },
  "/book": {
    path: "/book",
    title: "Book Appointment & Online Consultation – New Life Hospital, Surat",
    description:
      "Book an in-clinic OPD appointment or online video consultation with Dr. Shilpa B. Sutariya at New Life Hospital, Varachha, Surat. Call +91 81400 38191.",
  },
  "/reviews": {
    path: "/reviews",
    title: "Patient Reviews – New Life Hospital, Varachha, Surat",
    description:
      "Read patient experiences and feedback for Dr. Shilpa B. Sutariya and New Life Hospital in Sarthana Jakat Naka, Varachha, Surat.",
  },
  "/awards": {
    path: "/awards",
    title: "Awards & Recognition – New Life Hospital, Surat",
    description:
      "Academic fellowships, certifications, and medical recognition of Dr. Shilpa B. Sutariya, MD (Medicine) at New Life Hospital, Surat.",
  },
  "/health-check": {
    path: "/health-check",
    title: "1-Minute Health Check – New Life Hospital, Surat",
    description:
      "Take a quick 1-minute general wellness and metabolic risk self-check from New Life Hospital, Varachha, Surat, and schedule a physician evaluation if needed.",
  },
  "/about": {
    path: "/about",
    title: "About Dr. Shilpa B. Sutariya | MD Physician in Varachha, Surat",
    description:
      "Learn about Dr. Shilpa B. Sutariya — MD (Medicine), PG Diploma in Advanced Diabetes Care (UK), SCOPE Certified Obesity Specialist, FDI – Fellowship of Diabetes India, Fellow – Lionel Opie at New Life Hospital, Sarthana Jakat Naka, Varachha, Surat.",
  },
  "/treatment-philosophy": {
    path: "/treatment-philosophy",
    title: "Treatment Philosophy – New Life Hospital, Varachha, Surat",
    description:
      "Discover New Life Hospital's evidence-based, patient-centered medical philosophy for diabetes, metabolic health, and internal medicine in Surat.",
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Policy – New Life Hospital, Surat",
    description:
      "Read how New Life Hospital, Varachha, Surat collects, uses, and protects patient contact, appointment, and medical information.",
  },
  "/terms": {
    path: "/terms",
    title: "Terms of Service – New Life Hospital, Surat",
    description:
      "Terms and conditions for in-clinic appointments and online video consultations at New Life Hospital, Sarthana Jakat Naka, Varachha, Surat.",
  },
  "/refund-policy": {
    path: "/refund-policy",
    title: "Refund & Cancellation Policy – New Life Hospital, Surat",
    description:
      "Cancellation, rescheduling, and refund guidelines for online video consultations booked at New Life Hospital, Surat.",
  },
};
