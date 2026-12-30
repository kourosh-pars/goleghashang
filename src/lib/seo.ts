import type { Metadata } from "next";
import { SEO_KEYWORDS, SITE } from "@/lib/constants";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?.trim()
  .replace(/\/+$/, "");
const isLocalSiteUrl = configuredSiteUrl
  ? /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(
      configuredSiteUrl,
    )
  : false;

/**
 * Canonical production origin.
 *
 * Localhost values are ignored in production builds: Docker build args and
 * local `.env` files often default `NEXT_PUBLIC_SITE_URL` to localhost, which
 * would otherwise leak into canonical tags, Open Graph URLs, robots.txt and
 * sitemap.xml. Non-local overrides (e.g. a staging domain) are still honored.
 */
export const SITE_URL =
  configuredSiteUrl &&
  !(process.env.NODE_ENV === "production" && isLocalSiteUrl)
    ? configuredSiteUrl
    : "https://goleghashang.ir";

/** The generated brand OG image (src/app/opengraph-image.tsx). */
export const DEFAULT_OG_IMAGE = "/opengraph-image";

export const DEFAULT_OG_ALT = `${SITE.name} — ${SITE.tagline}`;

/** Build an absolute URL from an internal path or pass through an absolute URL. */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Merge default keyword clusters with page-specific ones (deduplicated). */
export function seoKeywords(extra: (string | null | undefined)[] = []) {
  return Array.from(
    new Set([
      ...SEO_KEYWORDS,
      ...extra.filter((k): k is string => Boolean(k && k.trim())),
    ]),
  );
}

export interface SeoMetadataInput {
  /** Page title — string (gets the brand template) or `{ absolute }`. */
  title: Metadata["title"];
  description: string;
  /** Internal path used for canonical + og:url, e.g. `/products/slug`. */
  path: string;
  keywords?: (string | null | undefined)[];
  /** Image path/URL for Open Graph; defaults to the brand OG image. */
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  robots?: Metadata["robots"];
  /** Skip the canonical tag (e.g. for filtered catalogue views). */
  noCanonical?: boolean;
}

/**
 * Single source of truth for page metadata: canonical URL, Open Graph, Twitter
 * card and keywords. Use this on every indexable page so nothing drifts.
 */
export function buildMetadata(input: SeoMetadataInput): Metadata {
  const url = absoluteUrl(input.path);
  const titleText =
    typeof input.title === "string"
      ? input.title
      : input.title && typeof input.title === "object" && "absolute" in input.title
        ? (input.title.absolute ?? undefined)
        : undefined;
  const image = absoluteUrl(input.image || DEFAULT_OG_IMAGE);

  return {
    title: input.title,
    description: input.description,
    keywords: seoKeywords(input.keywords),
    alternates: input.noCanonical ? undefined : { canonical: url },
    openGraph: {
      type: input.type ?? "website",
      locale: "fa_IR",
      siteName: SITE.name,
      url,
      title: titleText,
      description: input.description,
      images: [{ url: image, alt: input.imageAlt ?? titleText }],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: titleText,
      description: input.description,
      images: [image],
    },
    ...(input.robots ? { robots: input.robots } : {}),
  };
}

/** Convert a local Iranian mobile number to international format for schema. */
export function toIntlPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) return `+98${digits.slice(1)}`;
  if (digits.startsWith("98")) return `+${digits}`;
  return `+98${digits}`;
}

/** Structured data for the Shiraz storefront (also referenced by @id elsewhere). */
export function floristSchema() {
  const sameAs = [SITE.instagram, SITE.whatsapp, SITE.telegram].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Florist",
    "@id": `${SITE_URL}/#florist`,
    name: SITE.name,
    alternateName: ["گل قشنگ شیراز", "Goleghashang", "گل فروشی گل قشنگ"],
    url: SITE_URL,
    logo: absoluteUrl("/logo/logo.png"),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    description: SITE.description,
    telephone: toIntlPhone(SITE.phone),
    address: {
      "@type": "PostalAddress",
      streetAddress: "خیابان قصردشت، تقاطع عفیف‌آباد",
      addressLocality: SITE.city,
      addressRegion: SITE.province,
      addressCountry: SITE.country,
    },
    areaServed: [
      { "@type": "City", name: "شیراز" },
      { "@type": "AdministrativeArea", name: "استان فارس" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "23:00",
      },
    ],
    priceRange: "$$",
    currenciesAccepted: "IRR",
    paymentAccepted: "پرداخت آنلاین، کارت بانکی",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات گل قشنگ در شیراز",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "خرید و ارسال گل در شیراز",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "گل اشتراکی هفتگی برای دفتر کار و خانه",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "طراحی دسته‌گل و باکس گل اختصاصی",
          },
        },
      ],
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** WebSite entity with the internal product-search action. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "fa-IR",
    publisher: { "@id": `${SITE_URL}/#florist` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  /** Internal path or absolute URL. */
  url?: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: absoluteUrl(item.url) } : {}),
    })),
  };
}

/** Service schema for local delivery / subscription landing pages. */
export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: { name: string; priceToman?: number; url?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: { "@id": `${SITE_URL}/#florist` },
    areaServed: { "@type": "City", name: "شیراز" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: absoluteUrl(path),
      servicePhone: toIntlPhone(SITE.phone),
    },
    ...(offers && offers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name,
            itemListElement: offers.map((offer) => ({
              "@type": "Offer",
              name: offer.name,
              url: absoluteUrl(offer.url ?? path),
              ...(offer.priceToman
                ? {
                    price: String(offer.priceToman * 10),
                    priceCurrency: "IRR",
                    availability: "https://schema.org/InStock",
                  }
                : {}),
            })),
          },
        }
      : {}),
  };
}

/** Escape JSON-LD before injecting it into a script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}
