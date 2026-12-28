// Google Merchant Center product feed, written to /merchant-feed.xml at build time from the shop's products.
// One row per product page, with the same price, stock and photos the page shows.
import { SITE_URL } from "@/lib/product-jsonld";
import { shopTitle, type MetaProduct } from "@/lib/shop-meta";

export interface FeedProduct extends MetaProduct {
  slug: string;
  description?: string | null;
  image_urls?: string[] | null;
  in_stock?: boolean | null;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const tag = (name: string, value: string) => `<g:${name}>${esc(value)}</g:${name}>`;
const full = (u: string) => encodeURI(decodeURI(u.startsWith("http") ? u : `${SITE_URL}${u}`));

/** Google needs a price and a photo, so rows without either are left out. */
export const feedable = (p: FeedProduct) => p.price > 0 && !!p.image_urls?.some(Boolean);

export const buildMerchantFeed = (products: FeedProduct[]) => {
  const items = products.filter(feedable).map((p) => {
    const [first, ...more] = p.image_urls!.filter(Boolean);
    return `<item>${[
      tag("id", p.slug.slice(0, 50)),
      tag("title", p.name.slice(0, 150)),
      tag("description", (p.description || shopTitle(p)).slice(0, 5000)),
      tag("link", `${SITE_URL}/product/${p.slug}`),
      tag("image_link", full(first)),
      ...more.slice(0, 10).map((u) => tag("additional_image_link", full(u))),
      tag("availability", p.in_stock === false ? "out_of_stock" : "in_stock"),
      tag("price", `${p.price.toFixed(2)} INR`),
      tag("condition", "new"),
      tag("brand", p.brand),
      tag("mpn", p.model),
      tag("google_product_category", "Home & Garden > Household Appliances > Climate Control Appliances > Air Conditioners"),
      tag("product_type", `Air Conditioners > ${p.ac_type}`),
    ].join("")}</item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>Khandelwal Distributors</title><link>${SITE_URL}</link><description>Air conditioners from Khandelwal Distributors, Bareilly</description>
${items.join("\n")}
</channel></rss>
`;
};
