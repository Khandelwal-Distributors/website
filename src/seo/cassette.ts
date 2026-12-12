// SEO for /products/cassette-ac: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Every variant carries an Offer at the list MRP, marked as excluding GST. No ratings.
import { projectsUsing } from "@/data/projects";
import {
  CASSETTE_FAQS,
  CASSETTE_QUOTE_SCOPE,
  CAS_FAMILIES,
  CAS_LOWEST_SET_MRP,
  CAS_MAX_TR,
  CAS_MIN_TR,
  CAS_MODELS,
  CEILING_LIMITS,
  FLOWS,
  PANEL_PARTS,
  PRICE_LIST_DATE,
  SHAPES,
  casFamilyOf,
  casKw,
  casLowestMrp,
  casSetMrp,
} from "@/data/cassette";
import { abs, breadcrumbNode, faqNode, graph, offerNode, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const CASSETTE_PATH = "/products/cassette-ac";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const CASSETTE_META = {
  path: CASSETTE_PATH,
  title: "Daikin Cassette AC Price List 2026, 1.5–4 TR | Bareilly",
  description: `Daikin cassette AC sets from ${inr(CAS_LOWEST_SET_MRP)} + GST: 5 and 3-star inverter round flow, heat pump, 600×600 and 1-way. Installed across Bareilly & West UP.`,
  image: "/og/cassette-ac.jpg",
  ogImage: "/og/cassette-ac.jpg",
};

export const CASSETTE_PROJECTS = projectsUsing(/cassette/i, Infinity);

export const casModelHref = (slug: string | undefined, id: string) => (slug ? `/product/${slug}` : `${CASSETTE_PATH}#${id}`);

export const buildCassetteJsonLd = () => {
  const url = abs(CASSETTE_PATH);
  const groups = CAS_FAMILIES.map((f) => {
    const models = CAS_MODELS.filter((m) => m.family === f.id);
    const shape = SHAPES[f.shape];
    const kind = `${shape.label.toLowerCase()} ${f.inverter ? "inverter " : ""}cassette AC`;
    return {
      "@type": "ProductGroup",
      "@id": `${url}#${f.id}`,
      name: `Daikin ${f.name} ${kind}`,
      description: `Daikin ${kind}${f.heatPump ? " with heating" : ""}, ${models[0].tr}–${models[models.length - 1].tr} TR. ${f.note}.`,
      brand: { "@type": "Brand", name: "Daikin" },
      productGroupID: f.id.toUpperCase(),
      variesBy: ["https://schema.org/size"],
      url: `${url}#range`,
      image: abs(f.image),
      hasVariant: models.map((m) => {
        const href = abs(casModelHref(m.slug, m.id));
        return {
          "@type": "Product",
          "@id": `${url}#${m.id}`,
          name: `Daikin ${m.model} / ${m.outdoor} ${m.tr} TR ${kind}`,
          brand: { "@type": "Brand", name: "Daikin" },
          mpn: m.model,
          sku: m.id,
          size: `${m.tr} TR`,
          inProductGroupWithID: f.id.toUpperCase(),
          url: href,
          image: abs(f.image),
          additionalProperty: [
            prop("Cooling capacity", m.tr, undefined, "TR"),
            prop("Cooling capacity", casKw(m), "KWT", "kW"),
            prop("Airflow", shape.flow),
            prop("BEE star rating", m.star),
            prop("Compressor", f.inverter ? "Inverter" : "Fixed speed"),
            prop("Mode", f.heatPump ? "Heating and cooling" : "Cooling only"),
            prop("Refrigerant", "R32"),
            prop("Power supply", m.phase === 3 ? "Three phase" : "Single phase"),
            prop("Outdoor unit", m.outdoor),
            prop("Decoration panel", `${f.panel.model}, ${f.panel.size}`),
          ],
          offers: offerNode(casLowestMrp(m), href, false),
        };
      }),
    };
  });

  return graph([
    webPageNode({ path: CASSETTE_PATH, name: CASSETTE_META.title, description: CASSETTE_META.description, mainEntity: `${url}#service` }),
    breadcrumbNode(CASSETTE_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Cassette ACs", path: CASSETTE_PATH },
    ]),
    serviceNode({
      path: CASSETTE_PATH,
      name: "Cassette AC selection and installation",
      serviceType: "Ceiling cassette air conditioner installation",
      description:
        "Heat-load estimate, cassette layout on the false ceiling, flow-pattern and high-ceiling settings, copper piping, drain, cabling, outdoor stand, installation, commissioning and AMC for Daikin cassette ACs.",
    }),
    ...groups,
    faqNode(CASSETTE_PATH, CASSETTE_FAQS),
    ...(CASSETTE_PROJECTS.length ? [projectsNode(CASSETTE_PATH, "Cassette AC projects by Khandelwal Distributors", CASSETTE_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderCassetteHtml = () => {
  const rows = CAS_MODELS.map((m) => {
    const f = casFamilyOf(m);
    const prices = f.remotes.length
      ? f.remotes.map((r) => `${r.label}: ${inr(casSetMrp(m, r))} + GST`).join("; ")
      : `${inr(casSetMrp(m))} + GST (remote included)`;
    return `<tr id="${m.id}"><td><a href="${casModelHref(m.slug, m.id)}">Daikin ${esc(m.model)}</a></td><td>${esc(m.outdoor)}</td><td>${m.tr}</td><td>${SHAPES[f.shape].label}</td><td>${f.inverter ? "Inverter" : "Fixed speed"}${f.heatPump ? ", heat pump" : ""}</td><td>${m.star} star</td><td>${m.phase === 3 ? "3 phase" : "1 phase"}</td><td>${prices}</td></tr>`;
  }).join("");
  const shapes = Object.values(SHAPES)
    .map((s) => `<li><strong>${s.label}</strong>: ${esc(s.text)} Body ${esc(s.body)}; panel ${esc(s.panel)}; ${esc(s.flow)}.</li>`)
    .join("");
  const limits = FLOWS.map(
    (fl) =>
      `<tr><td>${fl.label}</td>${(["small", "large"] as const).map((c) => `<td>${CEILING_LIMITS[c][fl.id].map((v) => (v ? `${v} m` : "–")).join(" / ")}</td>`).join("")}</tr>`,
  ).join("");
  const parts = PANEL_PARTS.map((p) => `<li><strong>${esc(p.title)}</strong>: ${esc(p.text)}</li>`).join("");
  const scope = CASSETTE_QUOTE_SCOPE.map((q) => `<li><strong>${esc(q.item)}</strong>: ${esc(q.detail)}</li>`).join("");
  const faqs = CASSETTE_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Cassette ACs: Daikin price list and installation</h1>
<p>${esc(CASSETTE_META.description)}</p>
<h2>Four cassette shapes</h2><ul>${shapes}</ul>
<h2>Ceiling height by flow pattern (round flow)</h2>
<table><thead><tr><th>Pattern</th><th>Up to 2 TR: standard / high 1 / high 2</th><th>2.5–4 TR: standard / high 1 / high 2</th></tr></thead><tbody>${limits}</tbody></table>
<h2>Price list</h2>
<p>Daikin MRP from ${PRICE_LIST_DATE}, plus GST. A set is the indoor unit, outdoor unit, decoration panel and remote; ${CAS_MIN_TR}–${CAS_MAX_TR} TR.</p>
<table><thead><tr><th>Indoor</th><th>Outdoor</th><th>TR</th><th>Shape</th><th>Compressor</th><th>Stars</th><th>Supply</th><th>Set MRP</th></tr></thead><tbody>${rows}</tbody></table>
<h2>Under the panel</h2><ul>${parts}</ul>
<h2>What a cassette quotation includes</h2><ul>${scope}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
