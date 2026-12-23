// SEO for /shop: meta, JSON-LD and a plain-HTML catalogue, built from the products table.
// React-free so scripts/generate-meta-html.mjs can bake it at build time.
import { abs, breadcrumbNode, graph } from "@/lib/product-jsonld";
import { AC_TYPES } from "@/lib/shop";

export const SHOP_PATH = "/shop";

export const SHOP_META = {
  path: SHOP_PATH,
  title: "Buy ACs Online in UP: Daikin, Godrej, Haier & More",
  description:
    "Split, cassette, ductable, floor standing, window and portable ACs at our prices incl. GST. Free shipping across UP, 5-day returns, split AC installation ₹1,500.",
  ogImage: "/og/inverter-split-ac.jpg",
};

/** The fields the shop's SEO needs. */
export interface ShopListItem {
  slug: string;
  name: string;
  model: string;
  brand: string;
  price: number;
  tonnage?: number | null;
  ac_type?: string | null;
}

const LIST_ID = `${abs(SHOP_PATH)}#products`;

export const buildShopJsonLd = (items: ShopListItem[]) =>
  graph([
    {
      "@type": "CollectionPage",
      "@id": `${abs(SHOP_PATH)}#webpage`,
      url: abs(SHOP_PATH),
      name: SHOP_META.title,
      description: SHOP_META.description,
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${abs(SHOP_PATH)}#breadcrumb` },
      mainEntity: { "@id": LIST_ID },
    },
    breadcrumbNode(SHOP_PATH, [
      { name: "Home", path: "/" },
      { name: "Shop", path: SHOP_PATH },
    ]),
    {
      "@type": "ItemList",
      "@id": LIST_ID,
      name: "Air conditioners",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/product/${p.slug}`) })),
    },
  ]);

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the catalogue, grouped by AC type, for crawlers that don't run JavaScript. */
export const renderShopHtml = (items: ShopListItem[]) => {
  const groups = AC_TYPES.map((t) => {
    const rows = items.filter((p) => p.ac_type === t.id).sort((a, b) => a.price - b.price);
    if (!rows.length) return "";
    return `<h2>${esc(t.plural)} (${rows.length})</h2><p><a href="${t.page}">${esc(t.plural)}: how to choose</a></p><ul>${rows
      .map((p) => `<li><a href="/product/${esc(p.slug)}">${esc(p.name)}</a> (${esc(p.model)})${p.tonnage ? `, ${esc(p.tonnage)} ton` : ""}: ₹${Math.round(p.price).toLocaleString("en-IN")}</li>`)
      .join("")}</ul>`;
  }).join("");
  return `<main data-prerender>
<h1>Air conditioners: shop online</h1>
<p>${esc(SHOP_META.description)}</p>
${groups}
</main>`;
};
