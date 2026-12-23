// SEO for /products/pumps: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// The LEO catalogue prints no prices, so Product nodes carry no Offer (no invented prices).
import { ACCESSORIES, HVAC_GROUPS, LEO_FACTS, PUMPS, PUMP_FAQS, PUMP_IMG, SECTIONS, pumpById, type Pump } from "@/data/pumps";
import { abs, breadcrumbNode, faqNode, graph, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const PUMPS_PATH = "/products/pumps";

export const PUMPS_META = {
  path: PUMPS_PATH,
  title: "Authorised LEO Pump Dealer in Bareilly: Booster to Borehole",
  description: `Authorised LEO pump dealer in Bareilly: ${PUMPS.length} models from circulation and booster sets to borehole, sewage, solar and split-case, with specs and a pump finder.`,
  image: `${PUMP_IMG}/lpp.jpg`,
  ogImage: "/og/pumps.jpg",
};

const fmtNum = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const sectionLabel = (id: string) => SECTIONS.find((s) => s.id === id)?.label ?? id;

const productNode = (p: Pump, url: string) => ({
  "@type": "Product",
  "@id": `${url}#${p.id}`,
  name: `LEO ${p.name} ${p.type.toLowerCase()}`,
  description: `${p.type} from LEO's ${sectionLabel(p.section).toLowerCase()} range.${p.uses.length ? ` For: ${p.uses.join("; ").toLowerCase()}.` : ""}${p.features.length ? ` ${p.features.join(". ")}.` : ""}`,
  brand: { "@type": "Brand", name: "LEO" },
  mpn: p.name,
  category: "Pump",
  ...(p.img ? { image: abs(`${PUMP_IMG}/${p.img}.jpg`) } : {}),
  url: `${url}#catalogue`,
  additionalProperty: [
    ...(p.flow !== undefined ? [prop("Maximum flow", fmtNum(p.flow), "MQH", "m³/h")] : []),
    ...(p.head !== undefined ? [prop("Maximum head", p.head, "MTR", "m")] : []),
    ...(p.power ? [prop("Motor power", p.power)] : []),
    ...(p.size ? [prop("Connection", p.size)] : []),
  ],
});

export const buildPumpsJsonLd = () => {
  const url = abs(PUMPS_PATH);
  const listId = `${url}#catalogue`;
  // Photographed models only: the full list is in the page and its plain-HTML summary.
  const featured = PUMPS.filter((p) => p.img && p.section !== "solar");
  const list = {
    "@type": "ItemList",
    "@id": listId,
    name: "LEO pumps",
    numberOfItems: featured.length,
    itemListElement: featured.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: productNode(p, url) })),
  };
  return graph([
    webPageNode({ path: PUMPS_PATH, name: PUMPS_META.title, description: PUMPS_META.description, image: PUMPS_META.image, mainEntity: listId }),
    breadcrumbNode(PUMPS_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Pumps", path: PUMPS_PATH },
    ]),
    serviceNode({
      path: PUMPS_PATH,
      name: "Pump supply and selection",
      serviceType: "Pump supply",
      description: "Authorised LEO dealer: supply of domestic, commercial, solar and industrial pumps, with sizing from flow and head and from the pump curve.",
    }),
    list,
    faqNode(PUMPS_PATH, PUMP_FAQS),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderPumpsHtml = () => {
  const hvac = HVAC_GROUPS.map(
    (g) =>
      `<h3>${esc(g.title)}</h3><p>${esc(g.lead)}</p><ul>${g.ids
        .map(pumpById)
        .filter((p): p is Pump => !!p)
        .map((p) => `<li>${esc(p.name)}, ${esc(p.type)}${p.flow ? `, up to ${fmtNum(p.flow)} m³/h` : ""}${p.head ? ` and ${p.head} m head` : ""}${p.size ? `, ${esc(p.size)}` : ""}: ${esc(p.uses.join("; "))}.</li>`)
        .join("")}</ul>`,
  ).join("");
  const tables = SECTIONS.map((s) => {
    const rows = PUMPS.filter((p) => p.section === s.id)
      .map(
        (p) =>
          `<tr><td>${esc(p.name)}</td><td>${esc(p.type)}</td><td>${p.flow !== undefined ? fmtNum(p.flow) : ""}</td><td>${p.head ?? ""}</td><td>${esc(p.power ?? "")}</td><td>${esc(p.size ?? "")}</td></tr>`,
      )
      .join("");
    return `<h3>${esc(s.label)} pumps</h3><p>${esc(s.blurb)}</p><table><thead><tr><th>Model</th><th>Type</th><th>Max flow m³/h</th><th>Max head m</th><th>Power</th><th>Size</th></tr></thead><tbody>${rows}</tbody></table>`;
  }).join("");
  const acc = `<ul>${ACCESSORIES.map((a) => `<li>${esc(a.name)}: ${esc(a.specs.join("; "))}</li>`).join("")}</ul>`;
  const faqs = PUMP_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>LEO Pumps: Domestic, Commercial, Solar and Industrial</h1>
<p>${esc(PUMPS_META.description)}</p>
<p>Khandelwal Distributors is an authorised LEO dealer. LEO has made pumps since ${LEO_FACTS.founded}, sells in ${LEO_FACTS.countries} countries and regions and builds ${LEO_FACTS.perYear} pumps a year (LEO general catalogue 2026). Prices are on request.</p>
<h2>Pumps for air conditioning and building services</h2>${hvac}
<h2>Full range with maximum flow and head</h2>${tables}
<h2>Accessories</h2>${acc}
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
