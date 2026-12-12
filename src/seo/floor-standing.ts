// SEO for /products/floor-standing-ac: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Daikin FVFS sets on the price list carry an Offer at list MRP, marked as excluding GST.
// Haier towers (KD is a Haier dealer) carry an Offer at Haier's MRP, which includes GST. No ratings.
import { projectsUsing } from "@/data/projects";
import {
  FS_FAQS,
  FS_LOWEST_SET_MRP,
  FS_MAX_TR,
  FS_MIN_TR,
  FS_SCOPE,
  HAIER_8TR,
  PLACEMENT,
  PRICE_LIST_DATE,
  SERIES,
  TOWERS,
  towerSetMrp,
  type TowerModel,
} from "@/data/floor-standing";
import { abs, breadcrumbNode, faqNode, graph, offerNode, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const FLOOR_STANDING_PATH = "/products/floor-standing-ac";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const FLOOR_STANDING_META = {
  path: FLOOR_STANDING_PATH,
  title: "Floor Standing AC 2–8 TR: Daikin & Haier 8 Ton | Bareilly",
  description: `Daikin floor standing AC from ${inr(FS_LOWEST_SET_MRP)} + GST, FVRN/FVQN towers and Haier inverter towers up to the 8 TR AP96FS1ERA. Installed across Bareilly & West UP.`,
  image: "/og/floor-standing-ac.jpg",
  ogImage: "/og/floor-standing-ac.jpg",
};

export const FLOOR_STANDING_PROJECTS = projectsUsing(/floor standing|tower ac/i, Infinity);

export const towerHref = (m: TowerModel) => (m.slug ? `/product/${m.slug}` : `${FLOOR_STANDING_PATH}#${m.id}`);

const kind = (m: TowerModel) => `${m.inverter ? "inverter " : ""}floor standing AC${m.heatPump ? " (heat pump)" : ""}`;

export const buildFloorStandingJsonLd = () => {
  const url = abs(FLOOR_STANDING_PATH);
  const products = TOWERS.map((m) => {
    const href = abs(towerHref(m));
    const set = towerSetMrp(m);
    return {
      "@type": "Product",
      "@id": `${url}#${m.id}`,
      name: `${m.brand} ${m.indoor} ${m.tr} TR ${kind(m)}`,
      description: `${m.brand} ${m.series} ${kind(m)}, ${m.tr} TR, ${m.refrigerant}, ${m.phase === 3 ? "three" : "single"} phase. Outdoor unit ${m.outdoor}.${m.note ? ` ${m.note}.` : ""}`,
      brand: { "@type": "Brand", name: m.brand },
      mpn: m.indoor,
      sku: m.id,
      size: `${m.tr} TR`,
      url: href,
      image: abs(m.image),
      additionalProperty: [
        prop("Cooling capacity", m.tr, undefined, "TR"),
        ...(m.kw ? [prop("Cooling capacity", m.kw, "KWT", "kW")] : []),
        ...(m.heatKw ? [prop("Heating capacity", m.heatKw, "KWT", "kW")] : []),
        prop("Compressor", m.inverter ? "Inverter" : "Fixed speed"),
        prop("Mode", m.heatPump ? "Heating and cooling" : "Cooling only"),
        prop("Refrigerant", m.refrigerant),
        prop("Power supply", m.phase === 3 ? "Three phase" : "Single phase"),
        ...(m.iseer ? [prop("ISEER", m.iseer)] : []),
        ...(m.star ? [prop("BEE star rating", m.star)] : []),
        ...(m.airflowCfm ? [prop("Indoor airflow", m.airflowCfm, undefined, "CFM")] : []),
        prop("Indoor unit size (W × D × H)", `${m.indoorDims.w} × ${m.indoorDims.d} × ${m.indoorDims.h} mm`),
        prop("Outdoor unit", m.outdoor),
      ],
      ...(set ? { offers: offerNode(set, href, false) } : m.brandMrp ? { offers: offerNode(m.brandMrp, href, true) } : {}),
    };
  });

  return graph([
    webPageNode({ path: FLOOR_STANDING_PATH, name: FLOOR_STANDING_META.title, description: FLOOR_STANDING_META.description, mainEntity: `${url}#service` }),
    breadcrumbNode(FLOOR_STANDING_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Floor standing ACs", path: FLOOR_STANDING_PATH },
    ]),
    serviceNode({
      path: FLOOR_STANDING_PATH,
      name: "Floor standing AC selection and installation",
      serviceType: "Floor standing air conditioner installation",
      description:
        "Load estimate, placement for air throw, copper piping, drain, single or three-phase cabling, outdoor stand, installation, commissioning and AMC for Daikin and Haier floor standing (tower) ACs.",
    }),
    ...products,
    faqNode(FLOOR_STANDING_PATH, FS_FAQS),
    ...(FLOOR_STANDING_PROJECTS.length
      ? [projectsNode(FLOOR_STANDING_PATH, "Floor standing AC projects by Khandelwal Distributors", FLOOR_STANDING_PROJECTS)]
      : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderFloorStandingHtml = () => {
  const rows = TOWERS.map((m) => {
    const set = towerSetMrp(m);
    const price = set ? `${inr(set)} + GST` : m.brandMrp ? `${inr(m.brandMrp)} MRP incl. GST` : "On request";
    return `<tr id="${m.id}"><td><a href="${towerHref(m)}">${m.brand} ${esc(m.indoor)}</a></td><td>${esc(m.outdoor)}</td><td>${m.tr}</td><td>${m.inverter ? "Inverter" : "Fixed speed"}${m.heatPump ? ", heat pump" : ""}</td><td>${m.refrigerant}</td><td>${m.phase === 3 ? "3 phase" : "1 phase"}</td><td>${m.indoorDims.w} × ${m.indoorDims.d} × ${m.indoorDims.h} mm</td><td>${price}</td></tr>`;
  }).join("");
  const series = SERIES.map((s) => `<li><strong>${s.brand} ${esc(s.name)}</strong>: ${esc(s.line)} ${s.features.map(esc).join("; ")}.</li>`).join("");
  const place = PLACEMENT.map((p) => `<li><strong>${esc(p.title)}</strong>: ${esc(p.text)}</li>`).join("");
  const scope = FS_SCOPE.map((q) => `<li><strong>${esc(q.item)}</strong>: ${esc(q.detail)}</li>`).join("");
  const faqs = FS_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  const h = HAIER_8TR;
  return `<main data-prerender>
<h1>Floor standing ACs: Daikin and Haier tower ACs, ${FS_MIN_TR}–${FS_MAX_TR} TR</h1>
<p>${esc(FLOOR_STANDING_META.description)}</p>
<h2>Haier 8 TR tower AC (${h.indoor})</h2>
<p>Inverter, ${h.airflowCfm} CFM, ${h.refrigerant}, three phase, indoor ${h.indoorDims.w} × ${h.indoorDims.d} × ${h.indoorDims.h} mm, ${h.indoorKg} kg. Outdoor ${esc(h.outdoor)}, works ${esc(h.ambient ?? "")}. Piping up to ${h.pipe?.length} m. MRP ${inr(h.brandMrp!)} incl. GST.</p>
<h2>Series</h2><ul>${series}</ul>
<h2>Models and prices</h2>
<p>Daikin prices are list MRP from ${PRICE_LIST_DATE}, plus GST, for the indoor and outdoor unit. Haier prices are Haier's MRP, GST included; we are Haier dealers.</p>
<table><thead><tr><th>Indoor</th><th>Outdoor</th><th>TR</th><th>Compressor</th><th>Refrigerant</th><th>Supply</th><th>Indoor W × D × H</th><th>Price</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Where to put it</h2><ul>${place}</ul>
<h2>What a quotation includes</h2><ul>${scope}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
