// Building blocks for product-page structured data. Each product page composes its own
// @graph from these, so pages stay free to differ while the markup stays consistent.
// Used at runtime (Helmet) and by scripts/generate-meta-html.mjs, which bakes the same
// JSON-LD into the built HTML for crawlers that don't run JavaScript.
import { SITE } from "@/lib/site";
import { formatCapacity, type PortfolioProject } from "@/data/projects";

export const SITE_URL = "https://www.khandelwaldistributors.com";
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

/** Cities in the service area, as on the business entity in index.html. */
export const AREA_SERVED = ["Bareilly", "Shahjahanpur", "Moradabad", "Pilibhit", "Badaun", "Rampur", "Rudrapur", "Haldwani", "Ramnagar"].map(
  (name) => ({ "@type": "City", name }),
);

type Node = Record<string, unknown>;

export const webPageNode = (p: { path: string; name: string; description: string; image?: string; mainEntity?: string }): Node => ({
  "@type": "WebPage",
  "@id": `${abs(p.path)}#webpage`,
  url: abs(p.path),
  name: p.name,
  description: p.description,
  inLanguage: "en-IN",
  isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE.name },
  about: { "@id": BUSINESS_ID },
  breadcrumb: { "@id": `${abs(p.path)}#breadcrumb` },
  ...(p.image ? { primaryImageOfPage: { "@type": "ImageObject", url: abs(p.image) } } : {}),
  ...(p.mainEntity ? { mainEntity: { "@id": p.mainEntity } } : {}),
});

export const breadcrumbNode = (path: string, crumbs: { name: string; path: string }[]): Node => ({
  "@type": "BreadcrumbList",
  "@id": `${abs(path)}#breadcrumb`,
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});

export const faqNode = (path: string, faqs: { q: string; a: string }[]): Node => ({
  "@type": "FAQPage",
  "@id": `${abs(path)}#faq`,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceNode = (p: { path: string; name: string; serviceType: string; description: string; offers?: string }): Node => ({
  "@type": "Service",
  "@id": `${abs(p.path)}#service`,
  name: p.name,
  serviceType: p.serviceType,
  description: p.description,
  provider: { "@id": BUSINESS_ID },
  areaServed: AREA_SERVED,
  url: abs(p.path),
});

/** Spec as a schema.org PropertyValue. unitCode uses UN/CEFACT codes (KWT, KGM, MTR, MMT, 2N = dB). */
export const prop = (name: string, value: string | number, unitCode?: string, unitText?: string): Node => ({
  "@type": "PropertyValue",
  name,
  value,
  ...(unitCode ? { unitCode } : {}),
  ...(unitText ? { unitText } : {}),
});

/** Portfolio projects that use the system, as an ItemList of CreativeWork. */
export const projectsNode = (path: string, name: string, projects: PortfolioProject[]): Node => ({
  "@type": "ItemList",
  "@id": `${abs(path)}#projects`,
  name,
  numberOfItems: projects.length,
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: p.name,
      description: `${p.blurb} ${formatCapacity(p)} installation: ${p.tags.join(", ")}.`,
      creator: { "@id": BUSINESS_ID },
      locationCreated: { "@type": "Place", name: p.city },
      url: `${SITE_URL}/projects`,
    },
  })),
});

/**
 * Shipping and returns, as published on the shop page ("Free Shipping All Over UP") and
 * /refund-policy (returns within 5 days of delivery, unused and in original packaging; pickup
 * arranged by us; delivery charges and a restocking fee may be deducted).
 */
export const merchantPolicies = (): Node => ({
  shippingDetails: {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "INR" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN", addressRegion: "UP" },
  },
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "IN",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 5,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
    itemCondition: "https://schema.org/NewCondition",
    merchantReturnLink: `${SITE_URL}/refund-policy`,
  },
});

/** An in-stock offer. Prices are GST-inclusive unless `vatIncluded` is false (e.g. a list MRP quoted "+ GST"). */
/** `stocked: false` leaves out stock, delivery and return terms, for goods we order in and quote delivery on. */
export const offerNode = (price: number, url: string, vatIncluded = true, stocked = true): Node => ({
  "@type": "Offer",
  price,
  priceCurrency: "INR",
  priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "INR", valueAddedTaxIncluded: vatIncluded },
  ...(stocked ? { availability: "https://schema.org/InStock" } : {}),
  itemCondition: "https://schema.org/NewCondition",
  url,
  seller: { "@id": BUSINESS_ID },
  ...(stocked ? merchantPolicies() : {}),
});

export const graph = (nodes: Node[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** JSON for a <script type="application/ld+json"> body; escapes "<" so it can't close the tag. */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
