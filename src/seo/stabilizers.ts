// SEO for /products/stabilizers: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
import { MICROTEK, MICROTEK_SERIES, OUR_PRICES, SERIES, STAB_FAQS, STAB_IMG, USES, type MicrotekModel } from "@/data/stabilizers";
import { abs, breadcrumbNode, faqNode, graph, offerNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const STABILIZERS_PATH = "/products/stabilizers";

export const STABILIZERS_META = {
  path: STABILIZERS_PATH,
  title: "Voltage Stabilizers in Bareilly: AC, Mainline & TV",
  description:
    "Microtek, V-Guard, Servokon & Bluebird stabilizers for ACs, fridges, TVs and homes. 130 V AC units from ₹4,200, Microtek MRP list and a mainline sizer.",
  image: `${STAB_IMG}/microtek-range.jpg`,
  ogImage: "/og/stabilizers.jpg",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const useLabel = (u: string) => USES.find((x) => x.id === u)?.label ?? u;

const microtekProduct = (m: MicrotekModel, url: string) => ({
  "@type": "Product",
  "@id": `${url}#${slug(m.model)}`,
  name: `Microtek ${m.model} voltage stabilizer`,
  description: `${m.amps} A Microtek ${m.series} stabilizer for ${m.fits.toLowerCase()}, working from ${m.range[0]} V to ${m.range[1]} V. ${m.warranty} warranty.`,
  brand: { "@type": "Brand", name: "Microtek" },
  mpn: m.model,
  sku: m.model,
  category: "Voltage stabilizer",
  image: abs(`${STAB_IMG}/${MICROTEK_SERIES[m.series].img}.jpg`),
  url: `${url}#price-list`,
  additionalProperty: [
    prop("Working range", `${m.range[0]}–${m.range[1]} V`),
    prop("Capacity", m.amps, "AMP", "A"),
    prop("Application", m.fits),
    prop("Warranty", m.warranty),
  ],
  offers: offerNode(m.mrp, `${url}#price-list`),
});

export const buildStabilizersJsonLd = () => {
  const url = abs(STABILIZERS_PATH);
  const listId = `${url}#price-list`;

  const microtek = {
    "@type": "ItemList",
    "@id": listId,
    name: "Microtek voltage stabilizers with MRP",
    numberOfItems: MICROTEK.length,
    itemListElement: MICROTEK.map((m, i) => ({ "@type": "ListItem", position: i + 1, item: microtekProduct(m, url) })),
  };

  const others = SERIES.map((s) => ({
    "@type": "Product",
    "@id": `${url}#${s.id}`,
    name: s.name,
    description: `${s.features.join(". ")}. For ${s.uses.map(useLabel).join(" and ").toLowerCase()}. ${s.warranty === "Ask us" ? "" : `${s.warranty} warranty.`}`.trim(),
    brand: { "@type": "Brand", name: s.brand },
    category: "Voltage stabilizer",
    image: abs(`${STAB_IMG}/${s.img}.jpg`),
    url: `${url}#by-appliance`,
    additionalProperty: [
      ...(s.models.length ? [prop(s.brand === "Bluebird" ? "Input ranges" : "Models", s.models.join(", "))] : []),
      ...(s.range ? [prop("Working range", `${s.range[0]}–${s.range[1]} V`)] : []),
      ...(s.lowestV ? [prop("Lowest working input", s.lowestV, "VLT", "V")] : []),
      ...(s.capacity ? [prop("Capacity", s.capacity)] : []),
      ...(s.warranty !== "Ask us" ? [prop("Warranty", s.warranty)] : []),
    ],
  }));

  const ours = {
    "@type": "ItemList",
    "@id": `${url}#our-prices`,
    name: "AC stabilizers from 130 V: our prices",
    numberOfItems: OUR_PRICES.length,
    itemListElement: OUR_PRICES.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        "@id": `${url}#${slug(p.brand)}-${p.kva}kva-130v`,
        name: `${p.brand} ${p.kva} kVA AC voltage stabilizer, ${p.range ? `${p.range[0]}–${p.range[1]}` : `from ${p.lowV}`} V`,
        description: `${p.brand} ${p.kva} kVA stabilizer for ACs up to ${p.ton} ton, working from ${p.lowV} V. ${p.note}.`,
        brand: { "@type": "Brand", name: p.brand },
        category: "Voltage stabilizer",
        image: abs(`${STAB_IMG}/${p.img}.jpg`),
        url: `${url}#our-prices`,
        additionalProperty: [
          prop("Capacity", p.kva, "KVA", "kVA"),
          prop("Working range", p.range ? `${p.range[0]}–${p.range[1]} V` : `from ${p.lowV} V`),
          prop("AC size", `up to ${p.ton} ton`),
        ],
        offers: offerNode(p.price, `${url}#our-prices`),
      },
    })),
  };

  return graph([
    webPageNode({ path: STABILIZERS_PATH, name: STABILIZERS_META.title, description: STABILIZERS_META.description, image: STABILIZERS_META.image, mainEntity: listId }),
    breadcrumbNode(STABILIZERS_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Stabilizers", path: STABILIZERS_PATH },
    ]),
    serviceNode({
      path: STABILIZERS_PATH,
      name: "Voltage stabilizer supply and installation",
      serviceType: "Voltage stabilizer installation",
      description:
        "Supply and fitting of AC, appliance and mainline voltage stabilizers from Microtek, V-Guard, Servokon and Bluebird, with load and supply checks for mainline units.",
    }),
    ours,
    microtek,
    ...others,
    faqNode(STABILIZERS_PATH, STAB_FAQS),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderStabilizersHtml = () => {
  const rows = MICROTEK.map(
    (m) =>
      `<tr><td>${esc(m.model)}</td><td>${esc(m.series)}</td><td>${m.range[0]}–${m.range[1]} V</td><td>${m.amps} A</td><td>${esc(m.fits)}</td><td>${esc(m.warranty)}</td><td>₹${m.mrp.toLocaleString("en-IN")}</td></tr>`,
  ).join("");
  const byUse = USES.map((u) => {
    const s = SERIES.filter((x) => x.uses.includes(u.id));
    return `<h3>${esc(u.label)}</h3><p>${esc(u.blurb)}</p><ul>${s
      .map((x) => `<li>${esc(x.name)}${x.models.length ? ` (${esc(x.models.join(", "))})` : ""}: ${esc(x.features.join("; "))}. Warranty: ${esc(x.warranty)}.</li>`)
      .join("")}</ul>`;
  }).join("");
  const faqs = STAB_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Voltage Stabilizers for ACs, Appliances and Whole Homes</h1>
<p>${esc(STABILIZERS_META.description)}</p>
<h2>AC stabilizers from 130 V: our prices (incl. GST)</h2><ul>${OUR_PRICES.map((p) => `<li>${esc(p.brand)} ${p.kva} kVA (AC up to ${p.ton} ton), ${p.range ? `${p.range[0]}–${p.range[1]}` : `from ${p.lowV}`} V: ₹${p.price.toLocaleString("en-IN")}</li>`).join("")}</ul>
<h2>Stabilizers by appliance</h2>${byUse}
<h2>Microtek stabilizer price list (MRP incl. GST)</h2>
<table><thead><tr><th>Model</th><th>Series</th><th>Working range</th><th>Capacity</th><th>For</th><th>Warranty</th><th>MRP</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
