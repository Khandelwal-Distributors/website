// SEO for /products/heat-pump: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
import { projectsUsing } from "@/data/projects";
import {
  COMMERCIAL_SERIES,
  HEAT_PUMP_FAQS,
  HP_IMG,
  INTER_SOLAR_DOMESTIC,
  RACOLD_COMMERCIAL,
  RACOLD_DOMESTIC,
  RACOLD_DOMESTIC_SPECS,
  STELLAR_DOMESTIC,
  STELLAR_POOL,
  UHA_MAX_UNITS,
  UHA_MODELS,
  UHA_RANGE,
} from "@/data/heat-pump";
import { abs, breadcrumbNode, faqNode, graph, offerNode, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const HEAT_PUMP_PATH = "/products/heat-pump";

export const HEAT_PUMP_META = {
  path: HEAT_PUMP_PATH,
  title: "Heat Pumps in Bareilly: Residential & Commercial Hot Water",
  description:
    "Residential heat pump water heaters (200–500 L) and commercial heat pumps up to 110 kW per unit: Daikin, Racold, Sun Stellar, Inter Solar. Bareilly & West UP.",
  image: `${HP_IMG}/daikin-uha.webp`,
  ogImage: "/og/heat-pump.jpg",
};

/** Projects tagged with a heat pump or Daikin hot water generator. */
export const HEAT_PUMP_PROJECTS = projectsUsing(/heat pump|hwg/i, 6);

const mm = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MMT" });
const kg = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "KGM" });
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const buildHeatPumpJsonLd = () => {
  const url = abs(HEAT_PUMP_PATH);
  const uhaId = `${url}#daikin-uha`;

  const uha = {
    "@type": "ProductGroup",
    "@id": uhaId,
    name: "Daikin UHA modular air source heat pump water heater",
    description: `Modular commercial heat pump water heaters, 30 to 80 kW per unit, up to ${UHA_MAX_UNITS} units on one controller. Runs from ${UHA_RANGE.minC} to ${UHA_RANGE.maxC} °C outdoors on R410A.`,
    brand: { "@type": "Brand", name: "Daikin" },
    productGroupID: "UHA-B5",
    variesBy: "https://schema.org/size",
    image: abs(`${HP_IMG}/daikin-uha.webp`),
    url: `${url}#central-plant`,
    hasVariant: UHA_MODELS.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${m.model.toLowerCase()}`,
      name: `Daikin ${m.model} heat pump water heater, ${m.kw} kW`,
      description: `${m.kw} kW Daikin air source heat pump water heater: ${m.litresPerHour} L/h of 55 °C water at COP ${m.cop}.`,
      brand: { "@type": "Brand", name: "Daikin" },
      mpn: m.model,
      sku: m.model,
      size: `${m.kw} kW`,
      inProductGroupWithID: "UHA-B5",
      image: abs(`${HP_IMG}/daikin-uha.webp`),
      url: `${url}#uha-specs`,
      depth: mm(m.dims[1]),
      width: mm(m.dims[0]),
      height: mm(m.dims[2]),
      weight: kg(m.weightKg),
      additionalProperty: [
        prop("Heating capacity", m.kw, "KWT", "kW"),
        prop("Hot water output (15 → 55 °C)", m.litresPerHour, undefined, "L/h"),
        prop("Power input", m.inputKw, "KWT", "kW"),
        prop("COP", m.cop),
        prop("Sound pressure level", m.soundDb, "2N", "dB(A)"),
        prop("Refrigerant", "R410A"),
        prop("Power supply", "380 V, 3-phase, 50 Hz"),
        prop("Operating range", `${UHA_RANGE.minC} to ${UHA_RANGE.maxC} °C`),
      ],
      ...(m.price ? { offers: offerNode(m.price, `${url}#uha-specs`) } : {}),
    })),
  };

  const racoldCommercial = {
    "@type": "ProductGroup",
    "@id": `${url}#racold-commercial`,
    name: "Racold commercial heat pump water heaters (R HPWH)",
    description: "Commercial heat pump water heaters from 7.5 kW (161 L/h) to 48 kW (1,031 L/h), COP 4.60 to 4.96.",
    brand: { "@type": "Brand", name: "Racold" },
    productGroupID: "R-HPWH",
    variesBy: "https://schema.org/size",
    image: abs(`${HP_IMG}/racold-37kw.webp`),
    url: `${url}#ranges`,
    hasVariant: RACOLD_COMMERCIAL.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${slug(m.model)}`,
      name: `Racold ${m.model} commercial heat pump, ${m.kw} kW`,
      description: `${m.kw} kW Racold commercial heat pump water heater: ${m.litresPerHour} L/h at COP ${m.cop}, up to ${m.maxOutletC} °C.`,
      brand: { "@type": "Brand", name: "Racold" },
      mpn: m.model,
      sku: m.model,
      size: `${m.kw} kW`,
      inProductGroupWithID: "R-HPWH",
      image: abs(`${HP_IMG}/${m.image}.webp`),
      url: `${url}#commercial`,
      width: mm(m.dims[0]),
      depth: mm(m.dims[1]),
      height: mm(m.dims[2]),
      weight: kg(m.weightKg),
      additionalProperty: [
        prop("Heating capacity", m.kw, "KWT", "kW"),
        prop("Hot water output (15 → 55 °C)", m.litresPerHour, undefined, "L/h"),
        prop("Power input", m.inputKw, "KWT", "kW"),
        prop("COP", m.cop),
        prop("Maximum outlet temperature", m.maxOutletC, "CEL", "°C"),
        prop("Operating range", `${m.range[0]} to ${m.range[1]} °C`),
        prop("Refrigerant", m.refrigerant),
      ],
    })),
  };

  const racoldDomestic = {
    "@type": "ProductGroup",
    "@id": `${url}#racold-domestic`,
    name: "Racold domestic heat pump water heater",
    description: `Split heat pump water heater with titanium-enamelled tank in 200, 300 and 500 L. COP up to ${RACOLD_DOMESTIC_SPECS.cop}, ${RACOLD_DOMESTIC_SPECS.warranty.compressor}-year compressor and tank warranty.`,
    brand: { "@type": "Brand", name: "Racold" },
    productGroupID: "RACOLD-HP-DOMESTIC",
    variesBy: "https://schema.org/size",
    image: abs(`${HP_IMG}/racold-domestic.webp`),
    url: `${url}#residential`,
    hasVariant: RACOLD_DOMESTIC.map((t) => ({
      "@type": "Product",
      "@id": `${url}#racold-${t.litres}l`,
      name: `Racold ${t.litres} L heat pump water heater`,
      description: `${t.litres} L Racold domestic heat pump water heater for ${t.family.toLowerCase()}.`,
      brand: { "@type": "Brand", name: "Racold" },
      size: `${t.litres} L`,
      inProductGroupWithID: "RACOLD-HP-DOMESTIC",
      image: abs(`${HP_IMG}/racold-domestic.webp`),
      url: `${url}#residential`,
      ...(t.tank ? { height: mm(t.tank[0]), width: mm(t.tank[1]) } : {}),
      ...(t.price ? { offers: offerNode(t.price, `${url}#residential`) } : {}),
      additionalProperty: [
        prop("Tank capacity", t.litres, "LTR", "L"),
        ...(t.outdoor ? [prop("Outdoor unit (L × H × D)", `${t.outdoor.join(" × ")} mm`)] : []),
        prop("Voltage", RACOLD_DOMESTIC_SPECS.voltage),
        prop("Maximum rated pressure", RACOLD_DOMESTIC_SPECS.maxBar, "BAR", "bar"),
        prop("Warranty", `Product ${RACOLD_DOMESTIC_SPECS.warranty.product} years, compressor ${RACOLD_DOMESTIC_SPECS.warranty.compressor} years, tank ${RACOLD_DOMESTIC_SPECS.warranty.tank} years`),
      ],
    })),
  };

  const stellarDomestic = {
    "@type": "ProductGroup",
    "@id": `${url}#sun-stellar-domestic`,
    name: "Sun Stellar domestic heat pump water heaters",
    description: "Domestic heat pump water heaters with 200, 300 and 500 L glass-enamel tanks. The X models heat and chill water.",
    brand: { "@type": "Brand", name: "Sun Stellar" },
    productGroupID: "ST-HP-DOMESTIC",
    variesBy: "https://schema.org/size",
    image: abs(`${HP_IMG}/stellar-hot-cold.webp`),
    url: `${url}#stellar-home`,
    hasVariant: STELLAR_DOMESTIC.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${slug(m.model)}`,
      name: `Sun Stellar ${m.model} heat pump water heater, ${m.litres} L`,
      description: `${m.kw} kW Sun Stellar heat pump with a ${m.litres} L tank: ${m.lph} L/h of hot water${m.chills ? ", with chilled water in summer" : ""}.`,
      brand: { "@type": "Brand", name: "Sun Stellar" },
      mpn: m.model,
      sku: m.model,
      size: `${m.litres} L`,
      inProductGroupWithID: "ST-HP-DOMESTIC",
      image: abs(`${HP_IMG}/${m.chills ? "stellar-hot-cold" : "stellar-300g"}.webp`),
      url: `${url}#stellar-home`,
      additionalProperty: [
        prop("Tank capacity", m.litres, "LTR", "L"),
        prop("Heating capacity", m.kw, "KWT", "kW"),
        prop("Power input", m.inputKw, "KWT", "kW"),
        prop("COP", m.cop),
        prop("Hot water output", `${m.lph} L/h`),
      ],
    })),
  };

  const ranges = COMMERCIAL_SERIES.map((r) => ({
    "@type": "ProductGroup",
    "@id": `${url}#range-${r.id}`,
    name: `${r.brand} commercial heat pumps: ${r.tab}`,
    description: r.lead,
    brand: { "@type": "Brand", name: r.brand },
    productGroupID: `RANGE-${r.id.toUpperCase()}`,
    variesBy: "https://schema.org/size",
    image: abs(`${HP_IMG}/${r.image}.webp`),
    url: `${url}#ranges`,
    hasVariant: r.models.map((m) => ({
      "@type": "Product",
      "@id": `${url}#${r.id}-${slug(m.model)}`,
      name: `${r.brand} ${m.model === `${m.kw} kW` ? "high-temperature" : m.model} heat pump, ${m.kw} kW`,
      description: `${m.kw} kW ${r.brand} commercial heat pump: ${m.lphText ?? m.lph} L/h at COP ${m.cop}.`,
      brand: { "@type": "Brand", name: r.brand },
      ...(m.model === `${m.kw} kW` ? {} : { mpn: m.model }),
      size: `${m.kw} kW`,
      inProductGroupWithID: `RANGE-${r.id.toUpperCase()}`,
      image: abs(`${HP_IMG}/${r.image}.webp`),
      url: `${url}#ranges`,
      additionalProperty: [
        prop("Heating capacity", m.kw, "KWT", "kW"),
        prop("Hot water output", `${m.lphText ?? m.lph} L/h`),
        prop("COP", m.cop),
      ],
    })),
  }));

  return graph([
    webPageNode({ path: HEAT_PUMP_PATH, name: HEAT_PUMP_META.title, description: HEAT_PUMP_META.description, image: HEAT_PUMP_META.image, mainEntity: uhaId }),
    breadcrumbNode(HEAT_PUMP_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Heat Pumps", path: HEAT_PUMP_PATH },
    ]),
    serviceNode({
      path: HEAT_PUMP_PATH,
      name: "Heat pump hot water system design and installation",
      serviceType: "Heat pump water heater installation",
      description:
        "Hot water demand study, heat pump and storage tank sizing, piping, installation, commissioning and AMC for homes, hotels, hospitals, hostels and pools. Daikin, Racold, Sun Stellar and Inter Solar.",
    }),
    uha,
    racoldCommercial,
    racoldDomestic,
    stellarDomestic,
    ...ranges,
    faqNode(HEAT_PUMP_PATH, HEAT_PUMP_FAQS),
    projectsNode(HEAT_PUMP_PATH, "Heat pump projects by Khandelwal Distributors", HEAT_PUMP_PROJECTS),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderHeatPumpHtml = () => {
  const uha = UHA_MODELS.map(
    (m) =>
      `<tr><td>${m.model}${m.price ? ` (₹${m.price.toLocaleString("en-IN")})` : ""}</td><td>${m.kw}</td><td>${m.litresPerHour}</td><td>${m.inputKw}</td><td>${m.cop}</td><td>${m.soundDb}</td><td>${m.dims.join(" × ")}</td><td>${m.weightKg}</td></tr>`,
  ).join("");
  const racold = RACOLD_COMMERCIAL.map(
    (m) =>
      `<tr><td>${esc(m.model)}</td><td>${m.kw}</td><td>${m.litresPerHour}</td><td>${m.cop}</td><td>${m.maxOutletC}</td><td>${m.range[0]} to ${m.range[1]}</td><td>${m.refrigerant}</td></tr>`,
  ).join("");
  const domestic = RACOLD_DOMESTIC.map((t) => `<li>${t.litres} L: ${t.family}${t.tank ? `, tank ${t.tank[0]} × ${t.tank[1]} mm` : ""}${t.price ? `, ₹${t.price.toLocaleString("en-IN")}` : ""}</li>`).join("");
  const stellar = STELLAR_DOMESTIC.map((m) => `<li>${esc(m.model)}: ${m.litres} L tank, ${m.kw} kW, ${m.lph} L/h, COP ${m.cop}${m.chills ? ", heats and chills" : ""}</li>`).join("");
  const inter = INTER_SOLAR_DOMESTIC.map((m) => `<li>${esc(m.model)}: ${m.kw} kW, ${m.lph} L/h, COP ${m.cop}</li>`).join("");
  const ranges = COMMERCIAL_SERIES.map(
    (r) =>
      `<h3>${esc(r.brand)}: ${esc(r.title)}</h3><p>${esc(r.lead)}</p><ul>${r.models.map((m) => `<li>${esc(m.model)}: ${m.kw} kW, ${m.lphText ?? m.lph} L/h, COP ${m.cop}</li>`).join("")}</ul><p>${esc(r.note)}</p>`,
  ).join("");
  const pool = STELLAR_POOL.map((m) => `<li>Sun Stellar ${esc(m.model)}: pools up to ${m.poolM3} m³, ${m.kw} kW at COP ${m.cop}</li>`).join("");
  const projects = HEAT_PUMP_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}: ${p.hp} ${p.unit ?? "HP"} (${esc(p.tags.join(", "))})</li>`).join("");
  const faqs = HEAT_PUMP_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Heat Pump Water Heaters</h1>
<p>${esc(HEAT_PUMP_META.description)}</p>
<h2>Residential water heating</h2>
<h3>Racold</h3><p>COP up to ${RACOLD_DOMESTIC_SPECS.cop}.</p><ul>${domestic}</ul>
<h3>Sun Stellar</h3><ul>${stellar}</ul>
<h3>Inter Solar</h3><ul>${inter}</ul>
<p><a href="/products/solar-water-heater">Solar water heaters</a> for homes, 100 to 500 L.</p>
<h2>Commercial heat pumps</h2>
<h3>Daikin UHA central hot water plant</h3>
<p>Up to ${UHA_MAX_UNITS} modules on one controller, ${UHA_RANGE.minC} to ${UHA_RANGE.maxC} °C operating range.</p>
<table><thead><tr><th>Model</th><th>kW</th><th>L/h</th><th>Input kW</th><th>COP</th><th>dB(A)</th><th>L × W × H mm</th><th>kg</th></tr></thead><tbody>${uha}</tbody></table>
<h3>Racold commercial heat pumps</h3>
<table><thead><tr><th>Model</th><th>kW</th><th>L/h</th><th>COP</th><th>Max °C</th><th>Range °C</th><th>Refrigerant</th></tr></thead><tbody>${racold}</tbody></table>
${ranges}
<h3>Swimming pool heat pumps</h3><ul>${pool}</ul>
<h2>Heat pump projects</h2><ul>${projects}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
