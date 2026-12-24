// SEO for /brands/godrej: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Offers carry our price. Models without a price get no Product markup.
import { GODREJ_FAQS, GODREJ_FEATURES, GODREJ_GROUPS, GODREJ_KINDS, GODREJ_MODELS, GODREJ_PRICED, godrejGroup, godrejImage, godrejName, isFixedSpeed, lowestPrice } from "@/data/godrej";
import { abs, breadcrumbNode, faqNode, graph, offerNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const GODREJ_PATH = "/brands/godrej";
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const GODREJ_META = {
  path: GODREJ_PATH,
  title: "Godrej AC Price List 2026 | Dealer in Bareilly",
  description: `${GODREJ_MODELS.length} Godrej split, window, cassette and tower ACs with star ratings and our prices, from ${inr(lowestPrice())} with GST. Supply and installation in Bareilly.`,
  ogImage: "/og/godrej.jpg",
};

export const buildGodrejJsonLd = () => {
  const url = abs(GODREJ_PATH);
  return graph([
    webPageNode({ path: GODREJ_PATH, name: GODREJ_META.title, description: GODREJ_META.description, image: GODREJ_META.ogImage, mainEntity: `${url}#service` }),
    breadcrumbNode(GODREJ_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Godrej", path: GODREJ_PATH },
    ]),
    serviceNode({
      path: GODREJ_PATH,
      name: "Godrej AC supply and installation",
      serviceType: "Air conditioner supply, installation and service",
      description: "Supply and installation of Godrej split, window, cassette and tower ACs.",
    }),
    {
      "@type": "ItemList",
      "@id": `${url}#range`,
      name: "Godrej AC range",
      numberOfItems: GODREJ_GROUPS.length,
      itemListElement: GODREJ_GROUPS.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: `Godrej ${g.name}`, url: `${url}#${g.id}` })),
    },
    ...GODREJ_PRICED.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${m.id}`,
      name: godrejName(m),
      description: `${godrejGroup(m).name}, ${m.ton} ton. ${godrejGroup(m).note}`,
      brand: { "@type": "Brand", name: "Godrej" },
      mpn: m.model,
      sku: m.id,
      size: `${m.ton} ton`,
      ...(m.image ? { image: abs(godrejImage(m.image)) } : {}),
      url: `${url}#${m.group}`,
      additionalProperty: [
        prop("Compressor", isFixedSpeed(m) ? "Fixed speed" : "Inverter"),
        prop("BEE star rating", m.star),
        ...(m.iseer ? [prop("ISEER", m.iseer)] : []),
        ...(m.watts ? [prop("Rated cooling capacity", m.watts, "WTT", "W")] : []),
      ],
      offers: offerNode(m.price!, `${url}#${m.group}`),
    })),
    faqNode(GODREJ_PATH, GODREJ_FAQS),
  ]);
};

const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const renderGodrejHtml = () => {
  const tables = GODREJ_KINDS.map((k) =>
    `<h3>${k.label} ACs</h3>` +
    GODREJ_GROUPS.filter((g) => g.kind === k.id).map((g) => {
      const rows = GODREJ_MODELS.filter((m) => m.group === g.id)
        .map((m) => `<tr><td>${esc(m.model)}${m.finish ? `, ${esc(m.finish)}` : ""}</td><td>${m.ton} ton</td><td>${m.star} star</td><td>${m.iseer ?? ""}</td><td>${m.units ?? ""}</td><td>${m.mrp ? inr(m.mrp) : ""}</td><td>${m.price ? inr(m.price) : "Ask us"}</td></tr>`)
        .join("");
      return `<h4>${esc(g.name)}</h4><p>${esc(g.note)}</p><table><thead><tr><th>Model</th><th>Size</th><th>Stars</th><th>ISEER</th><th>Units a year</th><th>MRP</th><th>Our price</th></tr></thead><tbody>${rows}</tbody></table>`;
    }).join(""),
  ).join("");
  return `<main data-prerender>
<h1>Godrej ACs in Bareilly</h1>
<p>${esc(GODREJ_META.description)}</p>
<h2>Range and prices</h2><p>Prices include GST. Installation is extra.</p>${tables}
<h2>Features</h2><ul>${GODREJ_FEATURES.map((f) => `<li><strong>${esc(f.name)}</strong> (${esc(f.where)}): ${esc(f.text)}</li>`).join("")}</ul>
<h2>Questions</h2>${GODREJ_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
</main>`;
};
