// SEO for /products/ductable-ac: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Daikin variants carry an Offer at the list MRP, marked as excluding GST. No ratings.
import { projectsUsing } from "@/data/projects";
import {
  AHU_OUTDOORS,
  DUCTABLE_FAQS,
  DUCT_FAMILIES,
  DUCT_MODELS,
  HARDWARE_GROUPS,
  KW_PER_TR,
  LOWEST_SET_MRP,
  MAX_TR,
  PRICE_LIST_DATE,
  QUOTE_SCOPE,
  STATIC_CLASSES,
  familyOf,
  lowestMrp,
  setMrp,
} from "@/data/ductable";
import { abs, breadcrumbNode, faqNode, graph, offerNode, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const DUCTABLE_PATH = "/products/ductable-ac";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const DUCTABLE_META = {
  path: DUCTABLE_PATH,
  title: "Daikin Ductable AC Price List 2026, 1–16.7 TR | Bareilly",
  description: `Daikin ductable AC from ${inr(LOWEST_SET_MRP)} + GST, 1 to ${MAX_TR} TR, low to high static, plus Midea. Ducting, grilles and DX AHUs installed across Bareilly & West UP.`,
  image: "/og/ductable-ac.jpg",
  ogImage: "/og/ductable-ac.jpg",
};

export const DUCTABLE_PROJECTS = projectsUsing(/duct/i, Infinity);

export const modelHref = (slug?: string, id?: string) => (slug ? `/product/${slug}` : `${DUCTABLE_PATH}#${id}`);

export const buildDuctableJsonLd = () => {
  const url = abs(DUCTABLE_PATH);
  const groups = DUCT_FAMILIES.map((f) => {
    const models = DUCT_MODELS.filter((m) => m.family === f.id);
    const st = STATIC_CLASSES[f.static];
    const kind = `${st.label.toLowerCase()} ${f.inverter ? "inverter " : ""}ductable AC`;
    return {
      "@type": "ProductGroup",
      "@id": `${url}#${f.id}`,
      name: `${f.brand} ${f.name} ${kind}`,
      description: `${f.brand} ${kind}${f.heatPump ? " with heating" : ""}, ${models[0].tr}–${models[models.length - 1].tr} TR. ${f.note}.`,
      brand: { "@type": "Brand", name: f.brand },
      productGroupID: f.id.toUpperCase(),
      variesBy: ["https://schema.org/size"],
      url: `${url}#range`,
      ...(f.image ? { image: abs(f.image) } : {}),
      hasVariant: models.map((m) => {
        const price = lowestMrp(m);
        const href = abs(modelHref(m.slug, m.id));
        return {
          "@type": "Product",
          "@id": `${url}#${m.id}`,
          name: `${f.brand} ${m.model}${m.outdoor ? ` / ${m.outdoorCount ? `${m.outdoorCount} × ` : ""}${m.outdoor}` : ""} ${m.tr} TR ${kind}`,
          brand: { "@type": "Brand", name: f.brand },
          mpn: m.model,
          sku: m.id,
          size: `${m.tr} TR`,
          inProductGroupWithID: f.id.toUpperCase(),
          url: href,
          ...(f.image ? { image: abs(f.image) } : {}),
          additionalProperty: [
            prop("Cooling capacity", m.tr, undefined, "TR"),
            prop("Cooling capacity", m.kw ?? Math.round(m.tr * KW_PER_TR * 10) / 10, "KWT", "kW"),
            prop("Static pressure", st.label),
            ...(f.esp ? [prop("External static pressure", f.esp)] : []),
            prop("Compressor", f.inverter ? "Inverter" : "Fixed speed"),
            prop("Mode", f.heatPump ? "Heating and cooling" : "Cooling only"),
            prop("Refrigerant", m.refrigerant),
            prop("Power supply", m.phase === 3 ? "Three phase" : "Single phase"),
            ...(m.outdoor ? [prop("Outdoor unit", `${m.outdoorCount ? `${m.outdoorCount} × ` : ""}${m.outdoor}`)] : []),
            ...(m.twin ? [prop("Refrigerant circuits", 2)] : []),
          ],
          ...(price ? { offers: offerNode(price, href, false) } : {}),
        };
      }),
    };
  });

  return graph([
    webPageNode({ path: DUCTABLE_PATH, name: DUCTABLE_META.title, description: DUCTABLE_META.description, mainEntity: `${url}#service` }),
    breadcrumbNode(DUCTABLE_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Ductable ACs", path: DUCTABLE_PATH },
    ]),
    serviceNode({
      path: DUCTABLE_PATH,
      name: "Ductable AC sizing, ducting and installation",
      serviceType: "Ducted air conditioning installation",
      description:
        "Heat-load estimate, static-pressure selection, factory-fabricated GI ducting with XLPE insulation and acoustic lining, grilles, diffusers and jet nozzles, dampers, refrigerant piping, cabling, installation, commissioning and AMC for Daikin and Midea ductable ACs, and DX AHUs on Daikin outdoor units.",
    }),
    ...groups,
    faqNode(DUCTABLE_PATH, DUCTABLE_FAQS),
    ...(DUCTABLE_PROJECTS.length ? [projectsNode(DUCTABLE_PATH, "Ductable AC projects by Khandelwal Distributors", DUCTABLE_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderDuctableHtml = () => {
  const rows = DUCT_MODELS.map((m) => {
    const f = familyOf(m);
    const prices = f.remotes.length
      ? f.remotes.map((r) => `${r.label}: ${inr(setMrp(m, r)!)} + GST`).join("; ")
      : m.mrp
        ? `${inr(setMrp(m)!)} + GST`
        : "On request";
    return `<tr id="${m.id}"><td><a href="${modelHref(m.slug, m.id)}">${f.brand} ${esc(m.model)}</a></td><td>${m.outdoor ? esc(`${m.outdoorCount ? `${m.outdoorCount} × ` : ""}${m.outdoor}`) : ""}</td><td>${m.tr}</td><td>${STATIC_CLASSES[f.static].label}</td><td>${f.inverter ? "Inverter" : "Fixed speed"}</td><td>${m.phase === 3 ? "3 phase" : "1 phase"}</td><td>${prices}</td></tr>`;
  }).join("");
  const classes = Object.values(STATIC_CLASSES)
    .map((c) => `<li><strong>${c.label}</strong> (${esc(c.reach)}): ${esc(c.text)} For ${esc(c.suits)}.</li>`)
    .join("");
  const hardware = HARDWARE_GROUPS.map(
    (g) => `<h3>${esc(g.label)}</h3><ul>${g.items.map((h) => `<li><strong>${esc(h.name)}</strong>: ${esc(h.text)} Used in ${esc(h.where.toLowerCase())}.</li>`).join("")}</ul>`,
  ).join("");
  const scope = QUOTE_SCOPE.map((q) => `<li><strong>${esc(q.item)}</strong>: ${esc(q.detail)}</li>`).join("");
  const faqs = DUCTABLE_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Ductable ACs: Daikin price list and installation</h1>
<p>${esc(DUCTABLE_META.description)}</p>
<h2>Static pressure</h2><ul>${classes}</ul>
<h2>Price list</h2>
<p>Daikin MRP from ${PRICE_LIST_DATE}, plus GST. A set is the indoor unit, outdoor unit(s) and remote.</p>
<table><thead><tr><th>Indoor</th><th>Outdoor</th><th>TR</th><th>Static</th><th>Compressor</th><th>Supply</th><th>Set MRP</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Grilles, diffusers, nozzles and duct parts</h2>${hardware}
<h2>What a ductable quotation includes</h2><ul>${scope}</ul>
<h2>AHU on a ductable outdoor unit</h2>
<p>For more fresh air, finer filtration or a longer duct than a ductable indoor unit can handle, we fit a Citizen (Daikin group) DX air handling unit and run it on Daikin RR condensing units: ${AHU_OUTDOORS.map((o) => `${o.model} (${o.tr} TR, ${inr(o.mrp)} + GST)`).join(", ")}, one or two per AHU.</p>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
