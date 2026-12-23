// SEO for /products/split-ac: meta, JSON-LD and a plain-HTML summary, all built from the shop's
// split AC rows. React-free so scripts/generate-meta-html.mjs can bake it at build time.
import { INSTALL_PRICE, SPLIT_FAQS, SPLIT_PATH, productPath, tonLabel, type SplitAc } from "@/data/split-ac";
import { abs, breadcrumbNode, faqNode, graph, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const SPLIT_META = {
  path: SPLIT_PATH,
  title: "Split AC Price in Bareilly: Inverter & Non-Inverter",
  description:
    "Daikin, Godrej, Mitsubishi Heavy, Carrier & Midea split ACs at our shop prices incl. GST. Room sizer, running cost calculator, installation ₹1,500.",
  ogImage: "/og/inverter-split-ac.jpg",
};

const LIST_ID = `${abs(SPLIT_PATH)}#models`;

export const buildSplitAcJsonLd = (acs: SplitAc[]) =>
  graph([
    webPageNode({ path: SPLIT_PATH, name: SPLIT_META.title, description: SPLIT_META.description, image: SPLIT_META.ogImage, mainEntity: LIST_ID }),
    breadcrumbNode(SPLIT_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Split AC", path: SPLIT_PATH },
    ]),
    {
      ...serviceNode({
        path: SPLIT_PATH,
        name: "Split AC installation",
        serviceType: "Air conditioner installation",
        description: "Standard installation of a wall-mounted split AC, indoor and outdoor unit.",
      }),
      offers: {
        "@type": "Offer",
        price: INSTALL_PRICE,
        priceCurrency: "INR",
        priceSpecification: { "@type": "UnitPriceSpecification", price: INSTALL_PRICE, priceCurrency: "INR", valueAddedTaxIncluded: true },
      },
    },
    // Summary-page list: each item points at the shop product page, where the full Product lives.
    {
      "@type": "ItemList",
      "@id": LIST_ID,
      name: "Split air conditioners",
      numberOfItems: acs.length,
      itemListElement: acs.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs(productPath(a.slug)) })),
    },
    faqNode(SPLIT_PATH, SPLIT_FAQS),
  ]);

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const techLabel = (a: SplitAc) => (a.tech === "inverter" ? "Inverter" : a.tech === "fixed" ? "Non-inverter" : "");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderSplitAcHtml = (acs: SplitAc[]) => {
  const rows = acs
    .map(
      (a) =>
        `<tr><td><a href="${productPath(a.slug)}">${esc(a.brand)} ${esc(a.model)}</a></td><td>${esc(a.series ?? "")}</td><td>${esc(tonLabel(a.ton))}</td><td>${esc(techLabel(a))}</td><td>${a.star ? `${a.star} star` : ""}</td><td>${a.iseer ?? ""}</td><td>${rupees(a.price)}</td></tr>`,
    )
    .join("");
  const faqs = SPLIT_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Split ACs in Bareilly: inverter and non-inverter</h1>
<p>${esc(SPLIT_META.description)}</p>
<h2>Split AC prices (incl. GST)</h2>
<p>Standard installation: ${rupees(INSTALL_PRICE)}. Free shipping across UP.</p>
<table><thead><tr><th>Model</th><th>Series</th><th>Capacity</th><th>Type</th><th>BEE rating</th><th>ISEER</th><th>Price</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
