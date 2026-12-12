// Structured data for a shop product page (/product/:slug). React-free: ProductDetail renders it
// through Helmet, and scripts/generate-meta-html.mjs bakes the same JSON into each product's
// static HTML so Google's merchant-listing crawl sees it without running JavaScript.
import { SITE_URL, BUSINESS_ID, abs, breadcrumbNode, graph, merchantPolicies, prop } from "@/lib/product-jsonld";

/** The product fields the JSON-LD needs (a subset of the products table). */
export interface ShopProductLd {
  slug: string;
  name: string;
  model: string;
  brand: string;
  series?: string | null;
  tonnage?: number | null;
  price: number;
  description?: string | null;
  seo_description?: string | null;
  image_urls?: string[] | null;
  in_stock?: boolean | null;
  energy_rating?: string | null;
  warranty_years?: number | null;
  star_rating?: number | null;
  review_count?: number | null;
  specifications?: Record<string, unknown> | null;
  ac_type?: string | null;
  updated_at?: string | null;
}

export const shopProductPath = (slug: string) => `/product/${slug}`;

const AC_TYPE_NAME: Record<string, string> = {
  split: "Split Air Conditioner",
  window: "Window Air Conditioner",
  cassette: "Cassette Air Conditioner",
  ductable: "Ductable Air Conditioner",
  tower: "Floor Standing Air Conditioner",
  portable: "Portable Air Conditioner",
};

/** Plain spec values become PropertyValues; internal keys and price-list notes are left out. */
const SKIP_SPEC = /^(__|type$|brand$|model$|series$)|MRP|Price|Reference/i;
function specProps(spec: Record<string, unknown> | null | undefined) {
  if (!spec) return [];
  return Object.entries(spec)
    .filter(([k, v]) => !SKIP_SPEC.test(k) && (typeof v === "string" || typeof v === "number") && String(v).trim() !== "")
    .slice(0, 40)
    .map(([k, v]) => prop(k.replace(/_/g, " "), v as string | number));
}

export function buildShopProductJsonLd(p: ShopProductLd) {
  const path = shopProductPath(p.slug);
  const url = abs(path);
  const productId = `${url}#product`;
  const description = p.description || p.seo_description || p.name;
  const images = (p.image_urls ?? []).filter(Boolean).map(abs);
  const rated = (p.review_count ?? 0) > 0 && (p.star_rating ?? 0) > 0;

  const product = {
    "@type": "Product",
    "@id": productId,
    name: p.name,
    description,
    ...(images.length ? { image: images } : {}),
    sku: p.slug,
    mpn: p.model,
    model: p.model,
    brand: { "@type": "Brand", name: p.brand },
    ...(p.ac_type && AC_TYPE_NAME[p.ac_type] ? { category: AC_TYPE_NAME[p.ac_type] } : {}),
    additionalProperty: [
      ...(p.tonnage ? [prop("Capacity", p.tonnage, undefined, "TR")] : []),
      ...(p.energy_rating && /^\d/.test(p.energy_rating) ? [prop("BEE star rating", `${p.energy_rating} star`)] : []),
      ...(p.warranty_years ? [prop("Warranty", p.warranty_years, "ANN", "years")] : []),
      ...specProps(p.specifications),
    ],
    offers: {
      "@type": "Offer",
      url,
      price: p.price,
      priceCurrency: "INR",
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "INR", valueAddedTaxIncluded: true },
      availability: p.in_stock === false ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": BUSINESS_ID },
      ...merchantPolicies(),
    },
    ...(rated
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: p.star_rating, reviewCount: p.review_count, bestRating: 5 } }
      : {}),
  };

  const page = {
    "@type": "ItemPage",
    "@id": `${url}#webpage`,
    url,
    name: p.name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
    mainEntity: { "@id": productId },
    ...(p.updated_at ? { dateModified: p.updated_at } : {}),
  };

  return graph([
    page,
    product,
    breadcrumbNode(path, [
      { name: "Home", path: "/" },
      { name: "Shop", path: "/shop" },
      { name: p.name, path },
    ]),
  ]);
}

/** "11 December 2026" from an ISO timestamp, in India time. */
export const formatUpdated = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
