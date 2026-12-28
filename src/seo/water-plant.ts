// SEO for /products/central-cold-water-ro: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// The CP System brochure prints no prices, so Product nodes carry no Offer.
import { BIRLA_CHILLERS, CPX, MILK_COOLERS, PLANT_PUMPS, RO_PLANTS, STP, WATER_FAQS, WATER_IMG } from "@/data/water-plant";
import { rangeNode } from "@/lib/range";
import { projectsUsing } from "@/data/projects";
import { abs, breadcrumbNode, faqNode, graph, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const WATER_PATH = "/products/central-cold-water-ro";

export const WATER_META = {
  path: WATER_PATH,
  title: "RO Plants & Central Cold Water Systems in Bareilly",
  description:
    "RO plants from 250 to 50,000 L/h and water chillers from 1 to 100 TR for schools, hospitals, hotels and factories in Bareilly. Size yours online.",
  image: `${WATER_IMG}/ro-twin.webp`,
  ogImage: "/og/water-plant.jpg",
};

/** Portfolio projects tagged with a central RO plant. */
export const WATER_PROJECTS = projectsUsing(/central ro/i, 6);

const fmt = (n: number) => n.toLocaleString("en-IN");

export const buildWaterJsonLd = () => {
  const url = abs(WATER_PATH);
  const brand = { "@type": "Brand", name: "CP System" };
  const roId = `${url}#ro-plants`;
  const ro = {
    "@type": "ProductGroup",
    "@id": roId,
    name: "CP System reverse osmosis (RO) plants",
    description: "Commercial and industrial RO plants from 250 to 50,000 litres an hour, in FRP or stainless steel.",
    brand,
    productGroupID: "CP-RP",
    variesBy: "https://schema.org/size",
    image: abs(`${WATER_IMG}/ro-twin.webp`),
    url: `${url}#ro`,
    hasVariant: RO_PLANTS.map((r) => ({
      "@type": "Product",
      "@id": `${url}#${r.model.toLowerCase()}`,
      name: `CP System ${r.model} RO plant, ${fmt(r.lph)} L/h`,
      description: `Reverse osmosis plant rated ${fmt(r.lph)} litres an hour.`,
      brand,
      mpn: r.model,
      sku: r.model,
      size: `${r.lph} L/h`,
      inProductGroupWithID: "CP-RP",
      image: abs(`${WATER_IMG}/ro-twin.webp`),
      url: `${url}#ro`,
      additionalProperty: [prop("Capacity", r.lph, undefined, "L/h")],
    })),
  };
  const chillers = {
    "@type": "ProductGroup",
    "@id": `${url}#chillers`,
    name: "CP System CPX circulation water chillers",
    description: "Circulation water chillers from 1 to 100 TR for drinking water and process cooling.",
    brand,
    productGroupID: "CP-CPX",
    variesBy: "https://schema.org/size",
    image: abs(`${WATER_IMG}/chiller-twin.webp`),
    url: `${url}#chillers`,
    hasVariant: CPX.map((c) => ({
      "@type": "Product",
      "@id": `${url}#${c.model.toLowerCase().replace(".", "-")}`,
      name: `CP System ${c.model} water chiller, ${c.tr} TR`,
      description: `${c.tr} TR circulation water chiller with ${fmt(c.flow[0])} to ${fmt(c.flow[1])} L/h flow.`,
      brand,
      mpn: c.model,
      sku: c.model,
      size: `${c.tr} TR`,
      inProductGroupWithID: "CP-CPX",
      image: abs(`${WATER_IMG}/chiller-twin.webp`),
      url: `${url}#chillers`,
      additionalProperty: [prop("Cooling capacity", c.tr, undefined, "TR"), prop("Flow", `${c.flow[0]}–${c.flow[1]} L/h`)],
    })),
  };
  return graph([
    webPageNode({ path: WATER_PATH, name: WATER_META.title, description: WATER_META.description, image: WATER_META.image, mainEntity: roId }),
    breadcrumbNode(WATER_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Central Cold Water & RO", path: WATER_PATH },
    ]),
    serviceNode({
      path: WATER_PATH,
      name: "Central RO and cold water plant design and installation",
      serviceType: "Water treatment and water chilling plant installation",
      description: "Water testing, sizing, supply, installation and AMC of RO plants, softeners, water chillers, insulated tanks and pumps for buildings and factories.",
    }),
    ro,
    chillers,
    rangeNode(
      {
        id: "small-chillers", name: "Birla Aircon small water chillers", category: "Water Chiller", description: "Air-cooled water chillers of 1, 2 and 5 tons on castors, with a digital temperature controller.",
        items: BIRLA_CHILLERS.map((c) => ({ id: c.id, brand: "Birla Aircon", model: `${c.tr} Ton`, name: `Birla Aircon ${c.tr} ton water chiller`, img: `${WATER_IMG}/${c.img}.webp`, size: `${c.tr} ton, ${c.lph} L/h`, specs: [["Water chilled", `${c.lph} L/h`], ["Current", `${c.amps} A`], ["Refrigerant", c.gas]] })),
      },
      WATER_PATH,
    ),
    faqNode(WATER_PATH, WATER_FAQS),
    projectsNode(WATER_PATH, "Central RO projects by Khandelwal Distributors", WATER_PROJECTS),
  ]);
};

const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const renderWaterHtml = () => `<main data-prerender>
<h1>RO Plants and Centrally Cooled Water Systems</h1>
<p>${esc(WATER_META.description)}</p>
<h2>RO plants</h2><ul>${RO_PLANTS.map((r) => `<li>${r.model}: ${fmt(r.lph)} L/h</li>`).join("")}</ul>
<h2>Water chillers</h2><table><thead><tr><th>Model</th><th>TR</th><th>Flow L/h</th></tr></thead><tbody>${CPX.map((c) => `<tr><td>${c.model}</td><td>${c.tr}</td><td>${fmt(c.flow[0])}–${fmt(c.flow[1])}</td></tr>`).join("")}</tbody></table>
<h2>Birla Aircon small water chillers</h2><ul>${BIRLA_CHILLERS.map((c) => `<li>${c.tr} ton: ${c.lph} L/h, ${c.amps} A, ${c.gas}, air cooled, on castors</li>`).join("")}</ul>
<h2>LEO pumps for the plant</h2><ul>${PLANT_PUMPS.map(({ pump, role }) => `<li>${esc(pump.name)}: ${esc(role)}, up to ${pump.flow} m³/h and ${pump.head} m head</li>`).join("")}</ul>
<h2>Sewage treatment plants</h2><ul>${STP.map((s) => `<li>${s.model}: ${fmt(s.litres)} L a day, ${fmt(s.lph)} L/h</li>`).join("")}</ul>
<h2>Bulk milk coolers</h2><p>${MILK_COOLERS.map(fmt).join(", ")} L in stainless steel.</p>
<h2>Central RO projects</h2><ul>${WATER_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}</li>`).join("")}</ul>
<h2>Frequently asked questions</h2>${WATER_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
</main>`;
