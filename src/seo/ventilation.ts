// SEO for /products/ventilation-hrv: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
import { projectsUsing } from "@/data/projects";
import { OA_COMMON, OA_UNITS, VAM_MODELS, VENTILATION_FAQS, VENT_IMG, VKM_MODELS } from "@/data/ventilation";
import { ERV_FAMILIES, ERV_GROUPS, FRESH_AIR } from "@/data/astberg-erv";
import { rangeNode } from "@/lib/range";
import { abs, breadcrumbNode, faqNode, graph, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const VENTILATION_PATH = "/products/ventilation-hrv";

export const VENTILATION_META = {
  path: VENTILATION_PATH,
  title: "HRV, ERV & Fresh Air Systems in Bareilly | Daikin",
  description: "Daikin VAM and VKM heat recovery ventilators and Astberg ERVs from one room to 10,000 m³/h, sized to ASHRAE 62.1 and installed in Bareilly and West UP.",
  image: `${VENT_IMG}/vam.webp`,
  ogImage: "/og/ventilation-hrv.jpg",
};

/** HRV/TFA projects, biggest first; industrial sites only when they have an HRV. */
export const VENTILATION_PROJECTS = projectsUsing(/\bhrv\b|\btfa\b/i, Infinity)
  .filter((p) => !/industrial/i.test(p.meta ?? "") || p.tags.some((t) => /\bhrv\b/i.test(t)))
  .slice(0, 6);

const mm = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MMT" });
const kg = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "KGM" });
const range = (r: [number, number]) => (r[0] === r[1] ? `${r[0]}` : `${r[0]}–${r[1]}`);

export const buildVentilationJsonLd = () => {
  const url = abs(VENTILATION_PATH);
  const vamId = `${url}#vam`;

  const vam = {
    "@type": "ProductGroup",
    "@id": vamId,
    name: "Daikin VAM heat reclaim ventilators",
    description:
      "Ceiling-concealed energy recovery ventilators with a total-heat (sensible + latent) cross-flow paper element. Supply and exhaust fans, automatic bypass, 250 to 2,000 m³/h.",
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "DAIKIN-VAM-HVE",
    variesBy: ["https://schema.org/size"],
    image: abs(`${VENT_IMG}/vam.webp`),
    url: `${url}#vam`,
    hasVariant: VAM_MODELS.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${m.model.toLowerCase()}`,
      name: `Daikin ${m.model} heat reclaim ventilator, ${m.airflow.toLocaleString("en-IN")} m³/h`,
      description: `${m.airflow} m³/h Daikin VAM: ${m.tempEff[0]}% temperature and ${m.enthEff[0]}% enthalpy exchange efficiency in cooling, ${range(m.soundDb)} dBA.`,
      brand: { "@type": "Brand", name: "Daikin" },
      mpn: m.model,
      sku: m.model,
      inProductGroupWithID: "DAIKIN-VAM-HVE",
      image: abs(`${VENT_IMG}/vam.webp`),
      url: `${url}#vam`,
      height: mm(m.dims[0]),
      width: mm(m.dims[1]),
      depth: mm(m.dims[2]),
      weight: kg(m.weightKg),
      additionalProperty: [
        prop("Airflow", m.airflow, "MQH", "m³/h"),
        prop("Temperature exchange efficiency (cooling / heating)", `${m.tempEff[0]}% / ${m.tempEff[1]}%`),
        prop("Enthalpy exchange efficiency (cooling / heating)", `${m.enthEff[0]}% / ${m.enthEff[1]}%`),
        prop("Power input, heat exchange mode", range(m.powerW), "WTT", "W"),
        prop("External static pressure", range(m.espPa), "PAL", "Pa"),
        prop("Sound level", range(m.soundDb), "2N", "dB(A)"),
        prop("Duct connection", m.duct),
        prop("Power supply", "1-phase, 220–240 V, 50 Hz"),
      ],
    })),
  };

  const vkm = {
    "@type": "ProductGroup",
    "@id": `${url}#vkm`,
    name: "Daikin VKM heat reclaim ventilators with DX coil",
    description:
      "Heat reclaim ventilators with a VRV DX coil that cools or heats the fresh air after recovery; GAM models add a natural-evaporating humidifier. 500 to 950 m³/h.",
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "DAIKIN-VKM",
    variesBy: ["https://schema.org/size"],
    image: abs(`${VENT_IMG}/vkm.webp`),
    url: `${url}#vkm`,
    hasVariant: VKM_MODELS.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${m.model.toLowerCase()}`,
      name: `Daikin ${m.model} heat reclaim ventilator with DX coil${m.humidifier ? " and humidifier" : ""}`,
      description: `${m.airflow} m³/h, ${m.dxKw[0]} kW cooling / ${m.dxKw[1]} kW heating DX coil${m.humidKgH ? `, ${m.humidKgH} kg/h humidification` : ""}.`,
      brand: { "@type": "Brand", name: "Daikin" },
      mpn: m.model,
      sku: m.model,
      inProductGroupWithID: "DAIKIN-VKM",
      image: abs(`${VENT_IMG}/vkm.webp`),
      url: `${url}#vkm`,
      height: mm(m.dims[0]),
      width: mm(m.dims[1]),
      depth: mm(m.dims[2]),
      weight: kg(m.weightKg),
      additionalProperty: [
        prop("Airflow", m.airflow, "MQH", "m³/h"),
        prop("Capacity index", m.capacityIndex),
        prop("DX coil cooling capacity", m.dxKw[0], "KWT", "kW"),
        prop("DX coil heating capacity", m.dxKw[1], "KWT", "kW"),
        ...(m.humidKgH ? [prop("Humidification", m.humidKgH, undefined, "kg/h")] : []),
        prop("Temperature exchange efficiency", m.tempEff, "P1", "%"),
        prop("External static pressure", m.espPa, "PAL", "Pa"),
        prop("Power input", m.powerW, "WTT", "W"),
        prop("Refrigerant", "R-410A"),
      ],
    })),
  };

  const oa = {
    "@type": "ProductGroup",
    "@id": `${url}#outdoor-air-unit`,
    name: "Daikin VRV outdoor-air processing units (treated fresh air)",
    description:
      "Ceiling-mounted ducted units that take 100% outdoor air and cool it to an 18 °C discharge on the VRV refrigerant line, with no separate chiller or AHU.",
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "DAIKIN-FXMQ-NF",
    variesBy: ["https://schema.org/size"],
    image: abs(`${VENT_IMG}/fxmq-oa.webp`),
    url: `${url}#tfa`,
    hasVariant: OA_UNITS.map((u) => ({
      "@type": "Product",
      "@id": `${url}#${u.model.toLowerCase()}`,
      name: `Daikin ${u.model} outdoor-air processing unit, ${u.coolKw} kW`,
      description: `${u.airflowM3min * 60} m³/h of outdoor air cooled from 33 °C to 18 °C: ${u.coolKw} kW cooling, ${u.heatKw} kW heating.`,
      brand: { "@type": "Brand", name: "Daikin" },
      mpn: u.model,
      sku: u.model,
      inProductGroupWithID: "DAIKIN-FXMQ-NF",
      image: abs(`${VENT_IMG}/fxmq-oa.webp`),
      url: `${url}#tfa`,
      height: mm(OA_COMMON.dims[0]),
      width: mm(OA_COMMON.dims[1]),
      depth: mm(OA_COMMON.dims[2]),
      weight: kg(OA_COMMON.weightKg),
      additionalProperty: [
        prop("Cooling capacity", u.coolKw, "KWT", "kW"),
        prop("Heating capacity", u.heatKw, "KWT", "kW"),
        prop("Airflow", u.airflowM3min * 60, "MQH", "m³/h"),
        prop("External static pressure with filter", u.espPa, "PAL", "Pa"),
        prop("Sound level", u.soundDb, "2N", "dB(A)"),
        prop("Capacity index", u.capacityIndex),
        prop("Connectable outdoor units", `${u.minOutdoorHp} HP and above`),
      ],
    })),
  };

  return graph([
    webPageNode({ path: VENTILATION_PATH, name: VENTILATION_META.title, description: VENTILATION_META.description, image: VENTILATION_META.image, mainEntity: vamId }),
    breadcrumbNode(VENTILATION_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "HRV & TFA", path: VENTILATION_PATH },
    ]),
    serviceNode({
      path: VENTILATION_PATH,
      name: "Fresh air, heat recovery and TFA system design and installation",
      serviceType: "Ventilation system installation",
      description:
        "Fresh-air calculation to ASHRAE 62.1, selection of Daikin VAM, VKM, outdoor-air processing units or Astberg ERVs, ducting, CO₂ control, installation, commissioning and AMC.",
    }),
    vam,
    vkm,
    oa,
    ...ERV_GROUPS.map((g) => rangeNode(g, VENTILATION_PATH)),
    faqNode(VENTILATION_PATH, VENTILATION_FAQS),
    ...(VENTILATION_PROJECTS.length ? [projectsNode(VENTILATION_PATH, "Fresh air and heat recovery projects by Khandelwal Distributors", VENTILATION_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderVentilationHtml = () => {
  const vams = VAM_MODELS.map(
    (m) =>
      `<tr><td>${m.model}</td><td>${m.airflow}</td><td>${m.tempEff[0]} / ${m.tempEff[1]}</td><td>${m.enthEff[0]} / ${m.enthEff[1]}</td><td>${range(m.powerW)}</td><td>${range(m.soundDb)}</td><td>${m.dims.join(" × ")}</td><td>${m.weightKg}</td></tr>`,
  ).join("");
  const vkms = VKM_MODELS.map(
    (m) =>
      `<tr><td>${m.model}</td><td>${m.airflow}</td><td>${m.dxKw[0]} / ${m.dxKw[1]}</td><td>${m.humidKgH ?? "–"}</td><td>${m.tempEff}</td><td>${m.weightKg}</td></tr>`,
  ).join("");
  const oas = OA_UNITS.map(
    (u) => `<tr><td>${u.model}</td><td>${u.airflowM3min * 60}</td><td>${u.coolKw}</td><td>${u.heatKw}</td><td>${u.soundDb}</td><td>${u.minOutdoorHp} HP+</td></tr>`,
  ).join("");
  const faqs = VENTILATION_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>HRV, ERV and TFA fresh air systems</h1>
<p>${esc(VENTILATION_META.description)}</p>
<h2>VAM heat reclaim ventilators</h2>
<table><thead><tr><th>Model</th><th>m³/h</th><th>Temp. efficiency % (cool / heat)</th><th>Enthalpy efficiency % (cool / heat)</th><th>W</th><th>dBA</th><th>H × W × D mm</th><th>kg</th></tr></thead><tbody>${vams}</tbody></table>
<h2>VKM heat reclaim ventilators with DX coil</h2>
<table><thead><tr><th>Model</th><th>m³/h</th><th>DX coil kW (cool / heat)</th><th>Humidifier kg/h</th><th>Temp. efficiency %</th><th>kg</th></tr></thead><tbody>${vkms}</tbody></table>
<h2>Outdoor-air processing units (TFA on VRV)</h2>
<table><thead><tr><th>Model</th><th>m³/h</th><th>Cooling kW</th><th>Heating kW</th><th>dBA</th><th>Outdoor unit</th></tr></thead><tbody>${oas}</tbody></table>
<h2>Astberg energy recovery ventilators</h2>${ERV_FAMILIES.map(
    (f) => `<h3>${esc(f.name)}</h3><p>${esc(f.text)}</p><table><thead><tr><th>Model</th><th>m³/h</th><th>Heat recovery</th><th>Pa</th><th>W</th><th>dB</th></tr></thead><tbody>${f.units
      .map((u) => `<tr><td>${esc(u.model)}</td><td>${u.flow}</td><td>${esc(u.recovery)}</td><td>${u.pa}</td><td>${u.watts}</td><td>${u.db}</td></tr>`)
      .join("")}</tbody></table>`,
  ).join("")}
<h2>Fresh air for one room</h2><ul>${FRESH_AIR.map((u) => `<li>${esc(u.name)}, ${esc(u.flow)}: ${esc(u.text)}</li>`).join("")}</ul>
<p><a href="/products/exhaust-fans">Exhaust and inline fans</a> · <a href="/products/air-curtains">Air curtains</a></p>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
