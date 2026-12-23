// SEO for /products/solar-water-heater: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// The brochures print no prices, so Product nodes carry no Offer.
import { COMPARE, ETC_SIZES, FPC_SPECS, SERIES, SOLAR_FAQS, SOLAR_IMG } from "@/data/solar-water-heater";
import { abs, breadcrumbNode, faqNode, graph, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const SOLAR_PATH = "/products/solar-water-heater";

export const SOLAR_META = {
  path: SOLAR_PATH,
  title: "Solar Water Heaters in Bareilly: 100 to 500 L for Hard Water",
  description:
    "Sun Stellar solar water heaters in Bareilly: ETC and FPC systems from 100 to 500 L for homes and larger for hotels. Tanks matched to soft or hard water, with backup.",
  image: `${SOLAR_IMG}/etc-roof.webp`,
  ogImage: "/og/solar.jpg",
};

export const buildSolarJsonLd = () => {
  const url = abs(SOLAR_PATH);
  const groupId = `${url}#etc`;
  const brand = { "@type": "Brand", name: "Sun Stellar" };
  const etc = {
    "@type": "ProductGroup",
    "@id": groupId,
    name: "Sun Stellar evacuated tube solar water heaters",
    description: "ETC solar water heaters from 100 to 500 L with 58 mm vacuum tubes and tanks for soft, hard and very hard water.",
    brand,
    productGroupID: "STELLAR-ETC",
    variesBy: "https://schema.org/size",
    image: abs(`${SOLAR_IMG}/etc-roof.webp`),
    url: `${url}#sizes`,
    hasVariant: ETC_SIZES.map((s, i) => ({
      "@type": "Product",
      "@id": `${url}#etc-${s.litres}-${i}`,
      name: `Sun Stellar ${s.litres} L ETC solar water heater${s.variant ? ` (${s.variant})` : ""}`,
      description: `${s.litres} L solar water heater with ${s.tubes} vacuum tubes of ${s.tube} mm. Needs about ${s.roof.join(" × ")} feet of roof.`,
      brand,
      size: `${s.litres} L`,
      inProductGroupWithID: "STELLAR-ETC",
      image: abs(`${SOLAR_IMG}/etc-roof.webp`),
      url: `${url}#sizes`,
      additionalProperty: [prop("Capacity", s.litres, "LTR", "L"), prop("Vacuum tubes", s.tubes), prop("Tube size", `${s.tube} mm`), prop("Roof area", `${s.roof.join(" × ")} ft`)],
    })),
  };
  const fpc = {
    "@type": "Product",
    "@id": `${url}#fpc`,
    name: "Sun Stellar flat plate (FPC) solar water heater",
    description: "Flat plate solar water heater with copper-aluminium absorber and 4 mm toughened glass, pressurised to 6 bar or non-pressurised.",
    brand,
    image: abs(`${SOLAR_IMG}/fpc.webp`),
    url: `${url}#compare`,
    additionalProperty: FPC_SPECS.map(([n, v]) => prop(n, v)),
  };
  return graph([
    webPageNode({ path: SOLAR_PATH, name: SOLAR_META.title, description: SOLAR_META.description, image: SOLAR_META.image, mainEntity: groupId }),
    breadcrumbNode(SOLAR_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Solar Water Heaters", path: SOLAR_PATH },
    ]),
    serviceNode({
      path: SOLAR_PATH,
      name: "Solar water heater supply and installation",
      serviceType: "Solar water heater installation",
      description: "Water test, roof check, sizing, installation and service of solar water heaters and solar + heat pump hybrids for homes, hotels and hostels.",
    }),
    etc,
    fpc,
    faqNode(SOLAR_PATH, SOLAR_FAQS),
  ]);
};

const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const renderSolarHtml = () => `<main data-prerender>
<h1>Solar Water Heaters in Bareilly</h1>
<p>${esc(SOLAR_META.description)}</p>
<h2>Sizes and roof space</h2>
<table><thead><tr><th>Litres</th><th>Tubes</th><th>Tube mm</th><th>Roof ft</th></tr></thead><tbody>${ETC_SIZES.map((s) => `<tr><td>${s.litres}${s.variant ? ` (${esc(s.variant)})` : ""}</td><td>${s.tubes}</td><td>${s.tube}</td><td>${s.roof.join(" × ")}</td></tr>`).join("")}</tbody></table>
<h2>Which tank for your water</h2><ul>${SERIES.map((s) => `<li>${esc(s.waterLabel)} water: ${esc(s.name)}, ${esc(s.tank)}. ${esc(s.points.join(". "))}.</li>`).join("")}</ul>
<h2>ETC and FPC compared</h2><table><thead><tr><th></th><th>ETC</th><th>FPC</th></tr></thead><tbody>${COMPARE.map((c) => `<tr><td>${esc(c.label)}</td><td>${esc(c.etc)}</td><td>${esc(c.fpc)}</td></tr>`).join("")}</tbody></table>
<h2>Solar with a heat pump</h2><p>Solar heats on clear days; a <a href="/products/heat-pump">heat pump</a> covers cloudy days and peak demand.</p>
<h2>Frequently asked questions</h2>${SOLAR_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
</main>`;
