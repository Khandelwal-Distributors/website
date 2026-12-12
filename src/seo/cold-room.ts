// SEO for /products/cold-room: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
import { projectsUsing } from "@/data/projects";
import {
  AC_TD,
  AC_TE,
  AIR_COOLERS,
  COLD_IMG,
  COLD_ROOM_FAQS,
  CONDENSING_UNITS,
  CU_TE,
  DUTY_LABEL,
  STORAGE_PRESETS,
  coolerImage,
} from "@/data/cold-room";
import { abs, breadcrumbNode, faqNode, graph, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const COLD_ROOM_PATH = "/products/cold-room";

export const COLD_ROOM_META = {
  path: COLD_ROOM_PATH,
  title: "Cold Rooms & Walk-in Freezers in Bareilly | Daikin",
  description:
    "Cold rooms and walk-in freezers from +15 to −25 °C on Daikin condensing units (1.5–10 HP), designed and installed across Bareilly & West UP.",
  image: `${COLD_IMG}/ac-3fan.webp`,
  ogImage: "/og/cold-room.jpg",
};

/** Portfolio projects tagged with a cold room. None yet: the section hides until one is tagged. */
export const COLD_ROOM_PROJECTS = projectsUsing(/cold room|freezer/i, 6);

/** Air coolers shown and marked up: the single-circuit R404A models. */
export const MAIN_COOLERS = AIR_COOLERS.filter((c) => !c.twinOf && c.duty !== "high-medium");

const mm = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MMT" });
const kg = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "KGM" });
const kw = (w: number) => Math.round(w / 100) / 10;

export const buildColdRoomJsonLd = () => {
  const url = abs(COLD_ROOM_PATH);
  const cuId = `${url}#condensing-units`;

  const condensing = {
    "@type": "ProductGroup",
    "@id": cuId,
    name: "Daikin commercial condensing units for cold rooms",
    description:
      "Factory-assembled scroll and reciprocating condensing units, 1.5 to 10 HP, for medium-, high-medium- and low-temperature cold rooms. IP54 control panel, receiver, HP/LP switches, sight glass, filter drier and phase preventer fitted.",
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "DAIKIN-CC",
    variesBy: ["https://schema.org/size"],
    image: abs(`${COLD_IMG}/cu-single.webp`),
    url: `${url}#condensing`,
    hasVariant: CONDENSING_UNITS.map((u) => {
      const te = CU_TE[u.duty];
      return {
        "@type": "Product",
        "@id": `${url}#${u.model.toLowerCase()}`,
        name: `Daikin ${u.model} ${u.hp} HP ${u.compressorType.toLowerCase()} condensing unit, ${DUTY_LABEL[u.duty].toLowerCase()}`,
        description: `${u.hp} HP Daikin ${DUTY_LABEL[u.duty].toLowerCase()} condensing unit: ${kw(u.capacityW[0])}–${kw(u.capacityW[u.capacityW.length - 1])} kW at ${te[0]} to ${te[te.length - 1]} °C evaporating, 38 °C ambient.`,
        brand: { "@type": "Brand", name: "Daikin" },
        mpn: u.model,
        sku: u.model,
        size: `${u.hp} HP`,
        inProductGroupWithID: "DAIKIN-CC",
        image: abs(`${COLD_IMG}/cu-single.webp`),
        url: `${url}#condensing`,
        height: mm(u.dims[0]),
        width: mm(u.dims[1]),
        depth: mm(u.dims[2]),
        weight: kg(u.weightKg),
        additionalProperty: [
          prop("Duty", DUTY_LABEL[u.duty]),
          prop("Compressor", `${u.compressorType}, ${u.compressor}`),
          ...te.map((t, i) => prop(`Cooling capacity at ${t} °C evaporating`, kw(u.capacityW[i]), "KWT", "kW")),
          prop("Power supply", u.power),
          prop("Refrigerant", "R404A"),
          prop("Sound pressure at 1 m", u.soundDb, "2N", "dB(A)"),
        ],
      };
    }),
  };

  const coolers = {
    "@type": "ProductGroup",
    "@id": `${url}#air-cooling-units`,
    name: "Daikin air cooling units (unit coolers) for cold rooms",
    description:
      "Ceiling-mounted DX evaporators in GI and SS 304 casings with IP44 fans, for rooms from 15 °C down to −25 °C. Low-temperature models have built-in electric defrost heaters.",
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "DAIKIN-CRE",
    variesBy: ["https://schema.org/size"],
    image: abs(`${COLD_IMG}/ac-3fan.webp`),
    url: `${url}#air-coolers`,
    hasVariant: MAIN_COOLERS.map((c) => {
      const te = AC_TE[c.duty];
      return {
        "@type": "Product",
        "@id": `${url}#${c.model.toLowerCase()}`,
        name: `Daikin ${c.model} air cooling unit, ${DUTY_LABEL[c.duty].toLowerCase()}`,
        description: `${c.fans}-fan Daikin cold room air cooler: ${c.capacityKw[0]}–${c.capacityKw[c.capacityKw.length - 1]} kW at ${te[0]} to ${te[te.length - 1]} °C evaporating (TD ${AC_TD[c.duty]} K).`,
        brand: { "@type": "Brand", name: "Daikin" },
        mpn: c.model,
        sku: c.model,
        inProductGroupWithID: "DAIKIN-CRE",
        image: abs(coolerImage(c.fans)),
        url: `${url}#air-coolers`,
        width: mm(c.dims[0]),
        depth: mm(c.dims[1]),
        height: mm(c.dims[2]),
        weight: kg(c.weightKg),
        additionalProperty: [
          prop("Duty", DUTY_LABEL[c.duty]),
          ...te.map((t, i) => prop(`Cooling capacity at ${t} °C evaporating`, c.capacityKw[i], "KWT", "kW")),
          prop("Fans", `${c.fans} × ${c.fanMm} mm`),
          prop("Airflow", c.airflowM3h, undefined, "m³/h"),
          prop("Air throw", c.throwM, "MTR", "m"),
          ...(c.heaterW ? [prop("Defrost heaters", c.heaterW / 1000, "KWT", "kW")] : []),
          prop("Power supply", c.power),
          prop("Refrigerant", c.refrigerant),
        ],
      };
    }),
  };

  return graph([
    webPageNode({ path: COLD_ROOM_PATH, name: COLD_ROOM_META.title, description: COLD_ROOM_META.description, image: COLD_ROOM_META.image, mainEntity: cuId }),
    breadcrumbNode(COLD_ROOM_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Cold Rooms", path: COLD_ROOM_PATH },
    ]),
    serviceNode({
      path: COLD_ROOM_PATH,
      name: "Cold room and walk-in freezer design and installation",
      serviceType: "Cold room installation",
      description:
        "Heat-load calculation, insulated panel room, Daikin condensing unit and air cooler selection, piping, controls, installation, commissioning and AMC for food, dairy, pharma and agri cold storage.",
    }),
    condensing,
    coolers,
    faqNode(COLD_ROOM_PATH, COLD_ROOM_FAQS),
    ...(COLD_ROOM_PROJECTS.length ? [projectsNode(COLD_ROOM_PATH, "Cold room projects by Khandelwal Distributors", COLD_ROOM_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderColdRoomHtml = () => {
  const presets = STORAGE_PRESETS.map((p) => `<li>${esc(p.label)}: ${p.band[0]} to ${p.band[1]} °C. ${esc(p.note)}</li>`).join("");
  const cus = CONDENSING_UNITS.map(
    (u) =>
      `<tr><td>${u.model}</td><td>${u.hp}</td><td>${DUTY_LABEL[u.duty]}</td><td>${u.compressorType}</td><td>${CU_TE[u.duty]
        .map((t, i) => `${kw(u.capacityW[i])} kW @ ${t} °C`)
        .join(", ")}</td><td>${u.dims.join(" × ")}</td><td>${u.weightKg}</td></tr>`,
  ).join("");
  const acs = MAIN_COOLERS.map(
    (c) =>
      `<tr><td>${c.model}</td><td>${DUTY_LABEL[c.duty]}</td><td>${c.fans} × ${c.fanMm} mm</td><td>${AC_TE[c.duty]
        .map((t, i) => `${c.capacityKw[i]} kW @ ${t} °C`)
        .join(", ")}</td><td>${c.heaterW ? `${c.heaterW / 1000} kW` : "–"}</td><td>${c.dims.join(" × ")}</td></tr>`,
  ).join("");
  const faqs = COLD_ROOM_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Daikin Cold Rooms and Walk-in Freezers</h1>
<p>${esc(COLD_ROOM_META.description)}</p>
<h2>Storage temperatures</h2><ul>${presets}</ul>
<h2>Daikin condensing units</h2>
<table><thead><tr><th>Model</th><th>HP</th><th>Duty</th><th>Compressor</th><th>Capacity (38 °C ambient)</th><th>H × W × D mm</th><th>kg</th></tr></thead><tbody>${cus}</tbody></table>
<h2>Daikin air cooling units</h2>
<table><thead><tr><th>Model</th><th>Duty</th><th>Fans</th><th>Capacity</th><th>Defrost</th><th>L × W × H mm</th></tr></thead><tbody>${acs}</tbody></table>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
