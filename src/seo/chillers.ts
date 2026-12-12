// SEO for /products/chiller-system: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Chillers are quoted per project, so series carry no Offer. No ratings.
import { projectsUsing } from "@/data/projects";
import { BRANDS, CHILLER_FAQS, CHILLER_SERIES, COMPRESSORS, KW_PER_TR, PFS_B, PLANT_SCOPE, seriesRange } from "@/data/chillers";
import { abs, breadcrumbNode, faqNode, graph, projectsNode, prop, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const CHILLER_PATH = "/products/chiller-system";

export const CHILLER_META = {
  path: CHILLER_PATH,
  title: "Chillers 2–2,700 TR: Daikin, Kirloskar, Blue Star | Bareilly",
  description: "Air- and water-cooled chillers from Daikin, Kirloskar and Blue Star, 2 to 2,700 TR. Plant design, cooling towers, pumps and AMC across Bareilly & West UP.",
  image: "/og/chiller-system.jpg",
  ogImage: "/og/chiller-system.jpg",
};

export const CHILLER_PROJECTS = projectsUsing(/chiller/i, Infinity);

const rangeText = (s: (typeof CHILLER_SERIES)[number]) =>
  (Object.entries(s.range) as [string, [number | null, number]][])
    .map(([c, [min, max]]) => `${s.coolingUnstated ? "" : `${c}-cooled `}${min === null ? `up to ${max}` : `${min}–${max}`} TR`)
    .join("; ");

export const buildChillerJsonLd = () => {
  const url = abs(CHILLER_PATH);
  const products = CHILLER_SERIES.map((s) => {
    const r = seriesRange(s);
    return {
      "@type": "Product",
      "@id": `${url}#${s.id}`,
      name: `${s.brand} ${s.name} ${s.kind.toLowerCase()}`,
      description: `${s.kind}${r ? `, ${rangeText(s)}` : ""}. ${s.points[0]}.`,
      brand: { "@type": "Brand", name: s.brand },
      category: "Chillers",
      url: `${url}#${s.id}`,
      image: abs(s.image),
      additionalProperty: [
        prop("Compressor", COMPRESSORS[s.compressor].label),
        ...(Object.keys(s.range).length && !s.coolingUnstated ? [prop("Condenser", Object.keys(s.range).map((c) => `${c}-cooled`).join(", "))] : []),
        ...(r ? [prop("Cooling capacity", r.max, undefined, "TR"), prop("Cooling capacity", Math.round(r.max * KW_PER_TR), "KWT", "kW")] : []),
        ...(r?.min ? [prop("Minimum cooling capacity", r.min, undefined, "TR")] : []),
        ...(s.refrigerant ? [prop("Refrigerant", s.refrigerant)] : []),
        ...(s.inverter ? [prop("Capacity control", "Variable speed")] : []),
      ],
    };
  });

  return graph([
    webPageNode({ path: CHILLER_PATH, name: CHILLER_META.title, description: CHILLER_META.description, mainEntity: `${url}#service` }),
    breadcrumbNode(CHILLER_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Chillers", path: CHILLER_PATH },
    ]),
    serviceNode({
      path: CHILLER_PATH,
      name: "Chiller plant design, supply and installation",
      serviceType: "Chilled water plant installation",
      description:
        "Heat load, chiller selection and redundancy, pumps and hydronics, cooling towers, chilled-water piping, AHUs, FCUs and TFAs, plant controls, commissioning and AMC, with Daikin, Kirloskar and Blue Star chillers.",
    }),
    ...products,
    faqNode(CHILLER_PATH, CHILLER_FAQS),
    ...(CHILLER_PROJECTS.length ? [projectsNode(CHILLER_PATH, "Chiller plant projects by Khandelwal Distributors", CHILLER_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderChillerHtml = () => {
  const brands = BRANDS.map(
    (b) =>
      `<h3>${b.id}</h3><p>${esc(b.note)}</p><ul>${CHILLER_SERIES.filter((s) => s.brand === b.id)
        .map((s) => `<li id="${s.id}"><strong>${esc(s.name)}</strong>: ${esc(s.kind)}${Object.keys(s.range).length ? `, ${esc(rangeText(s))}` : ""}${s.refrigerant ? `, ${esc(s.refrigerant)}` : ""}. ${esc(s.points.join(". "))}.</li>`)
        .join("")}</ul>`,
  ).join("");
  const comps = Object.values(COMPRESSORS).map((c) => `<li><strong>${c.label}</strong> (${c.band}): ${esc(c.text)}</li>`).join("");
  const pfs = PFS_B.map((m) => `<tr><td>${m.model}</td><td>${m.tr}</td><td>${m.comp}</td><td>${m.l} × ${m.w} × ${m.h}</td><td>${m.op}</td></tr>`).join("");
  const scope = PLANT_SCOPE.map((q) => `<li><strong>${esc(q.item)}</strong>: ${esc(q.detail)}</li>`).join("");
  const faqs = CHILLER_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Chillers and chiller plants: Daikin, Kirloskar and Blue Star</h1>
<p>${esc(CHILLER_META.description)}</p>
<h2>Compressor types</h2><ul>${comps}</ul>
<h2>Chiller ranges by brand</h2>${brands}
<h2>Daikin PFS-B water-cooled screw chillers: physical data</h2>
<table><thead><tr><th>Model</th><th>TR</th><th>Compressors</th><th>L × W × H (mm)</th><th>Operating weight (kg)</th></tr></thead><tbody>${pfs}</tbody></table>
<h2>What a chiller plant quotation covers</h2><ul>${scope}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
