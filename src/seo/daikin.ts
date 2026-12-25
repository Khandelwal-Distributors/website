// SEO for /brands/daikin: meta, JSON-LD and a plain-HTML summary. Free of React (bundled at build).
// Wall splits with our price get Product and Offer nodes. Other systems link to their product pages.
import { DAIKIN_BEYOND, DAIKIN_FAQS, DAIKIN_PROJECTS, DAIKIN_SYSTEMS, DAIKIN_VRV_HP, PRICE_LIST_DATE } from "@/data/daikin";
import {
  DAIKIN_SPLITS, DAIKIN_SPLITS_PRICED, DAIKIN_SPLIT_GROUPS, DAIKIN_SPLIT_LOWEST, DK_IMG, daikinSplitGroup, daikinSplitImage, daikinSplitName, isFixedSpeed,
} from "@/data/daikin-split";
import { abs, breadcrumbNode, faqNode, graph, offerNode, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const DAIKIN_PATH = "/brands/daikin";
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const DAIKIN_META = {
  path: DAIKIN_PATH,
  title: "Daikin AC Price List 2026 | Dealer in Bareilly",
  description: `Daikin Solution Plaza in Bareilly. ${DAIKIN_SPLITS.length} split ACs from ${inr(DAIKIN_SPLIT_LOWEST)} with GST, plus cassette, ductable, VRV from ${DAIKIN_VRV_HP[0]} to ${DAIKIN_VRV_HP[1]} HP and chillers.`,
  ogImage: "/og/vrv-system.jpg",
};

export const buildDaikinJsonLd = () => {
  const url = abs(DAIKIN_PATH);
  return graph([
    webPageNode({ path: DAIKIN_PATH, name: DAIKIN_META.title, description: DAIKIN_META.description, image: DAIKIN_META.ogImage, mainEntity: `${url}#service` }),
    breadcrumbNode(DAIKIN_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Daikin", path: DAIKIN_PATH },
    ]),
    serviceNode({
      path: DAIKIN_PATH,
      name: "Daikin AC supply, installation and service",
      serviceType: "Daikin air conditioning dealer",
      description: "Supply, installation and service of Daikin split, cassette, ductable and floor standing ACs, VRV systems, chillers, ventilation and heat pumps.",
    }),
    {
      "@type": "ItemList",
      "@id": `${url}#systems`,
      name: "Daikin systems we supply",
      numberOfItems: DAIKIN_SYSTEMS.length,
      itemListElement: DAIKIN_SYSTEMS.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `Daikin ${s.name}`, url: abs(s.href) })),
    },
    ...DAIKIN_SPLITS_PRICED.map((m) => {
      const image = daikinSplitImage(m);
      return {
        "@type": "Product",
        "@id": `${url}#${m.id}`,
        name: daikinSplitName(m),
        description: `${daikinSplitGroup(m).name}, ${m.ton} ton, ${m.star} star. Indoor unit ${m.model} with outdoor unit ${m.odu}.`,
        brand: { "@type": "Brand", name: "Daikin" },
        mpn: m.model,
        sku: m.id,
        size: `${m.ton} ton`,
        ...(image ? { image: abs(`${DK_IMG}/${image}-square.webp`) } : {}),
        url: `${url}#split-${m.group}`,
        additionalProperty: [
          prop("Compressor", isFixedSpeed(m) ? "Fixed speed" : "Inverter"),
          prop("BEE star rating", m.star),
          ...(m.iseer ? [prop("ISEER", m.iseer)] : []),
          ...(m.watts ? [prop("Rated cooling capacity", m.watts, "WTT", "W")] : []),
        ],
        offers: offerNode(m.price!, `${url}#split-${m.group}`),
      };
    }),
    ...(DAIKIN_PROJECTS.length ? [projectsNode(DAIKIN_PATH, "Daikin projects by Khandelwal Distributors", DAIKIN_PROJECTS)] : []),
    faqNode(DAIKIN_PATH, DAIKIN_FAQS),
  ]);
};

const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const splitTables = () =>
  DAIKIN_SPLIT_GROUPS.map((g) => {
    const rows = DAIKIN_SPLITS.filter((m) => m.group === g.id)
      .map((m) => `<tr><td>${m.model}</td><td>${m.ton} ton</td><td>${m.star} star</td><td>${m.iseer ?? ""}</td><td>${m.units ?? ""}</td><td>${inr(m.mrp)}</td><td>${m.price ? inr(m.price) : "Ask us"}</td></tr>`)
      .join("");
    return `<h3>${esc(g.name)}</h3><p>${esc(g.note)}</p><table><thead><tr><th>Model</th><th>Size</th><th>Stars</th><th>ISEER</th><th>Units a year</th><th>MRP</th><th>Our price</th></tr></thead><tbody>${rows}</tbody></table>`;
  }).join("");

export const renderDaikinHtml = () => `<main data-prerender>
<h1>Daikin in Bareilly, from one room to a campus</h1>
<p>${esc(DAIKIN_META.description)}</p>
<h2>Which Daikin system fits</h2>
<table><thead><tr><th>System</th><th>Best for</th><th>Cooling</th><th>Price from</th></tr></thead><tbody>${DAIKIN_SYSTEMS.map(
  (s) => `<tr><td><a href="${s.href}">${esc(s.name)}</a></td><td>${esc(s.use)}</td><td>${s.tr[0]}–${s.tr[1]} TR</td><td>${s.from ? `${inr(s.from)} + GST` : s.ourFrom ? `${inr(s.ourFrom)} with GST` : ""}</td></tr>`,
).join("")}</tbody></table>
<p>Prices marked + GST are Daikin MRP from ${PRICE_LIST_DATE}. Wall split prices are ours, with GST.</p>
<h2>Wall splits and prices</h2><p>Prices are for the indoor and outdoor unit, with GST. Installation is extra.</p>${splitTables()}
<h2>Beyond cooling</h2><ul>${DAIKIN_BEYOND.map((b) => `<li><a href="${b.href}">${esc(b.name)}</a>: ${esc(b.text)}</li>`).join("")}</ul>
<h2>Projects</h2><ul>${DAIKIN_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}: ${p.hp} ${p.unit ?? "HP"}</li>`).join("")}</ul>
<h2>Questions</h2>${DAIKIN_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
</main>`;
