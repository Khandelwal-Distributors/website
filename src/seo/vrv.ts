// SEO for /products/vrv-system: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
import { minorProjectsUsing, projectsUsing } from "@/data/projects";
import {
  CAPACITY_INDEX,
  INDOOR_MODEL_COUNT,
  INDOOR_UNITS,
  PIPING,
  VRV_FAQS,
  VRV_IMG,
  VRV_MODULES,
  VRV_SYSTEMS,
  type VrvModule,
} from "@/data/vrv";
import {
  abs,
  breadcrumbNode,
  faqNode,
  graph,
  projectsNode,
  prop,
  serviceNode,
  webPageNode,
} from "@/lib/product-jsonld";

export const VRV_PATH = "/products/vrv-system";

export const VRV_META = {
  path: VRV_PATH,
  title: "Daikin VRV Alpha System Design & Installation in Bareilly",
  description:
    "Daikin VRV Alpha, 6–78 HP, up to 64 indoor units on one system. 20,000+ HP of VRV installed by our own teams across Bareilly, Moradabad and West UP.",
  image: `${VRV_IMG}/odu-hero.webp`,
  ogImage: "/og/vrv-system.jpg",
};

/** Every portfolio project with a VRV tag, largest first. */
const VRV_PORTFOLIO = projectsUsing(/vrv/i, Infinity);

/** The six shown as cards at the foot of the page. */
export const VRV_PROJECTS = VRV_PORTFOLIO.slice(0, 6);

/** Sector of a portfolio project, read from its name and "Type · city" meta line. */
const SECTOR_RULES: [string, RegExp][] = [
  ["Healthcare", /hospital|medical|speciality|clinic/i],
  ["Hospitality", /hotel|resort|banquet/i],
  ["Education", /school|university|college/i],
  ["Retail & dining", /retail|jewel|restobar|store|showroom/i],
];
const sectorOf = (p: { name: string; meta?: string }) => {
  const text = `${p.name} ${(p.meta ?? "").split("·")[0]}`;
  return SECTOR_RULES.find(([, re]) => re.test(text))?.[0] ?? "Commercial & industry";
};

/**
 * Track record. installedHp is the company's own figure for all VRV it has
 * installed; everything else is computed from the named portfolio projects.
 */
export const VRV_TRACK_RECORD = (() => {
  const installedHp = 20000;
  // Named portfolio sites plus VRV-tagged one-liners (e.g. Smart City Bareilly).
  const all = [...VRV_PORTFOLIO, ...minorProjectsUsing(/vrv/i)]
    .map((p) => ({ name: p.name, city: p.city ?? "", hp: p.hp, ongoing: p.ongoing, sector: sectorOf(p) }))
    .sort((a, b) => b.hp - a.hp);
  const sectors = new Map<string, { hp: number; count: number }>();
  for (const p of all) {
    const key = p.sector;
    const cur = sectors.get(key) ?? { hp: 0, count: 0 };
    sectors.set(key, { hp: cur.hp + p.hp, count: cur.count + 1 });
  }
  return {
    installedHp,
    /** Nominal VRV capacity is ~2.8 kW per HP (10 HP = 28 kW). */
    installedMw: Math.round((installedHp * 2.8) / 1000),
    sites: all.length,
    portfolioHp: all.reduce((sum, p) => sum + p.hp, 0),
    largest: all[0],
    cities: [...new Set(all.map((p) => p.city).filter(Boolean))],
    ladder: all.slice(0, 10),
    sectors: [...sectors].map(([name, v]) => ({ name, ...v })).sort((a, b) => b.hp - a.hp),
  };
})();

const casingDims = (m: VrvModule) => ({ height: 1660, width: m.casing, depth: 765 });
const mm = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MMT" });
const capLabel = (i: number) => CAPACITY_INDEX.find((c) => c.index === i)!.hp;

export const buildVrvJsonLd = () => {
  const url = abs(VRV_PATH);
  const groupId = `${url}#outdoor`;
  const indoorId = `${url}#indoor`;

  const outdoor = {
    "@type": "ProductGroup",
    "@id": groupId,
    name: "Daikin VRV Alpha outdoor units (RX(Y)Q-BRY16)",
    description:
      "Daikin VRV Alpha heat pump and cooling-only outdoor units: single modules from 6 to 26 HP, combined up to 78 HP (219 kW) on one refrigerant system.",
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "RXYQ-BRY16",
    variesBy: "https://schema.org/size",
    image: abs(`${VRV_IMG}/odu-hero.webp`),
    url,
    hasVariant: VRV_MODULES.map((m) => {
      const d = casingDims(m);
      return {
        "@type": "Product",
        "@id": `${url}#${m.model.toLowerCase()}`,
        name: `Daikin VRV Alpha ${m.model}, ${m.hp} HP outdoor unit`,
        description: `${m.hp} HP Daikin VRV Alpha outdoor unit: ${m.coolingKw} kW cooling, ${m.heatingKw} kW heating, ${m.soundDb} dB(A).`,
        brand: { "@type": "Brand", name: "Daikin" },
        mpn: m.model,
        sku: m.model,
        size: `${m.hp} HP`,
        inProductGroupWithID: "RXYQ-BRY16",
        image: abs(`${VRV_IMG}/odu-${m.casing}.webp`),
        url: `${url}#specs`,
        height: mm(d.height),
        width: mm(d.width),
        depth: mm(d.depth),
        weight: { "@type": "QuantitativeValue", value: m.weightKg, unitCode: "KGM" },
        additionalProperty: [
          prop("Cooling capacity", m.coolingKw, "KWT", "kW"),
          prop("Heating capacity", m.heatingKw, "KWT", "kW"),
          prop("ISEER (cooling-only model)", m.iseer),
          prop("Sound pressure level", m.soundDb, "2N", "dB(A)"),
          prop("Airflow", m.airflow, undefined, "m³/min"),
          prop("Refrigerant", "R410A"),
          prop("Power supply", "3-phase, 50 Hz, 380–415 V"),
          prop("Cooling operating range", "10 to 55 °C DB"),
        ],
      };
    }),
  };

  const indoor = {
    "@type": "ProductGroup",
    "@id": indoorId,
    name: "Daikin VRV indoor units",
    description: `${INDOOR_UNITS.length} types and ${INDOOR_MODEL_COUNT} models of Daikin VRV indoor units: cassettes, concealed ducted, wall, floor-standing and ceiling-suspended.`,
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "VRV-INDOOR",
    url: `${url}#indoor-units`,
    hasVariant: INDOOR_UNITS.map((u) => ({
      "@type": "Product",
      name: `Daikin VRV ${u.type} (${u.model})`,
      brand: { "@type": "Brand", name: "Daikin" },
      model: u.model,
      mpn: u.model,
      category: "Air conditioner indoor unit",
      ...(u.image ? { image: abs(`${VRV_IMG}/${u.image}`) } : {}),
      inProductGroupWithID: "VRV-INDOOR",
      additionalProperty: [
        prop("Capacity range", `${capLabel(u.sizes[0])}–${capLabel(u.sizes[u.sizes.length - 1])} HP`),
        prop("Models in range", u.sizes.length),
      ],
    })),
  };

  return graph([
    webPageNode({ path: VRV_PATH, name: VRV_META.title, description: VRV_META.description, image: VRV_META.image, mainEntity: groupId }),
    breadcrumbNode(VRV_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "VRV Systems", path: VRV_PATH },
    ]),
    serviceNode({
      path: VRV_PATH,
      name: "Daikin VRV system design, installation and maintenance",
      serviceType: "VRV / VRF air conditioning installation",
      description:
        "Heat-load study, VRV system and refrigerant piping design, installation, commissioning and AMC for commercial, hospitality, healthcare and residential buildings. Over 20,000 HP of Daikin VRV installed across Bareilly and West UP.",
    }),
    outdoor,
    indoor,
    faqNode(VRV_PATH, VRV_FAQS),
    projectsNode(VRV_PATH, "VRV projects by Khandelwal Distributors", VRV_PROJECTS),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderVrvHtml = () => {
  const rows = VRV_MODULES.map(
    (m) =>
      `<tr><td>${m.hp} HP</td><td>${m.model}</td><td>${m.coolingKw}</td><td>${m.heatingKw}</td><td>${m.iseer}</td><td>${m.soundDb}</td><td>1660 × ${m.casing} × 765</td><td>${m.weightKg}</td></tr>`,
  ).join("");
  const systems = VRV_SYSTEMS.filter((s) => s.modules.length > 1)
    .map((s) => `<li>${s.hp} HP: ${s.modules.join(" + ")} HP modules, ${s.coolingKw} kW cooling, up to ${s.maxIndoor} indoor units</li>`)
    .join("");
  const indoor = INDOOR_UNITS.map(
    (u) => `<li><strong>${esc(u.type)}</strong> (${esc(u.model)}): ${capLabel(u.sizes[0])}–${capLabel(u.sizes[u.sizes.length - 1])} HP. ${esc(u.bestFor)}.</li>`,
  ).join("");
  const projects = VRV_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}: ${p.hp} ${p.unit ?? "HP"} (${esc(p.tags.join(", "))})</li>`).join("");
  const faqs = VRV_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Daikin VRV Alpha Systems</h1>
<p>${esc(VRV_META.description)}</p>
<h2>VRV Alpha outdoor units</h2>
<table><thead><tr><th>Size</th><th>Model</th><th>Cooling kW</th><th>Heating kW</th><th>ISEER</th><th>dB(A)</th><th>H × W × D mm</th><th>kg</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Multi-module systems up to 78 HP</h2><ul>${systems}</ul>
<h2>Piping reach</h2><p>${PIPING.totalLength} m total piping, ${PIPING.actualLength} m actual (${PIPING.equivalentLength} m equivalent) to the farthest indoor unit, ${PIPING.heightOduIdu} m height between outdoor and indoor units.</p>
<h2>${INDOOR_UNITS.length} indoor unit types, ${INDOOR_MODEL_COUNT} models</h2><ul>${indoor}</ul>
<h2>Track record: ${VRV_TRACK_RECORD.installedHp.toLocaleString("en-IN")}+ HP of VRV installed</h2>
<p>Over ${VRV_TRACK_RECORD.installedHp.toLocaleString("en-IN")} HP (about ${VRV_TRACK_RECORD.installedMw} MW) of Daikin VRV installed across Bareilly and West UP, including ${VRV_TRACK_RECORD.sites} flagship sites in ${VRV_TRACK_RECORD.cities.length} cities. Largest single site: ${esc(VRV_TRACK_RECORD.largest.name)}, ${VRV_TRACK_RECORD.largest.hp.toLocaleString("en-IN")} HP${VRV_TRACK_RECORD.largest.ongoing ? " (under way)" : ""}.</p>
<h2>VRV projects</h2><ul>${projects}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
