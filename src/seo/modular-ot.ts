// SEO for /products/modular-ot: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// Service nodes only: no prices or models to mark up as products.
import { ALL_PROJECTS } from "@/data/projects";
import { MODULAR_VS_CIVIL, NABH_NOTES, NABH_OT, OT_FAQS, OT_IMG, OT_PARTS, OT_STEPS, OT_TYPES, VALIDATION_CHECKS } from "@/data/modular-ot";
import { BUSINESS_ID, AREA_SERVED, abs, breadcrumbNode, faqNode, graph, projectsNode, webPageNode } from "@/lib/product-jsonld";

export const MODULAR_OT_PATH = "/products/modular-ot";

export const MODULAR_OT_META = {
  path: MODULAR_OT_PATH,
  title: "Modular Operation Theatre (OT) to NABH 2018 | Bareilly, UP",
  description: "Modular OTs for hospitals in Bareilly & West UP: sealed panels and doors, HEPA laminar airflow, dedicated AHU. Type A ISO 5 or Type B ISO 6, +2.5 Pa, 20 ACH.",
  image: `${OT_IMG}/hero-bg.jpg`,
  ogImage: "/og/modular-ot.jpg",
};

/** Hospitals and medical colleges on our HVAC, largest first. */
export const HOSPITAL_PROJECTS = ALL_PROJECTS.filter((p) => /hospital|medical|eye/i.test(`${p.name} ${p.meta}`)).sort((a, b) => b.hp - a.hp);

export const buildModularOtJsonLd = () => {
  const url = abs(MODULAR_OT_PATH);
  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Modular operation theatre design and installation",
    serviceType: "Modular operation theatre",
    description: `Turnkey modular OTs: wall and ceiling panels, hermetically sealed doors, pass boxes, antistatic flooring, control panel and pendants, with a dedicated AHU and terminal HEPA laminar airflow (${NABH_OT.hepa}) designed to NABH ${NABH_OT.year}: ${NABH_OT.totalAch} air changes per hour, +${NABH_OT.pressurePa} Pa, ${OT_TYPES.A.iso} for Type A and ${OT_TYPES.B.iso} for Type B theatres, validated every ${NABH_OT.validationMonths} months.`,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
    url,
    image: abs(MODULAR_OT_META.image),
  };

  return graph([
    webPageNode({ path: MODULAR_OT_PATH, name: MODULAR_OT_META.title, description: MODULAR_OT_META.description, image: MODULAR_OT_META.image, mainEntity: `${url}#service` }),
    breadcrumbNode(MODULAR_OT_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Modular OT", path: MODULAR_OT_PATH },
    ]),
    service,
    faqNode(MODULAR_OT_PATH, OT_FAQS),
    ...(HOSPITAL_PROJECTS.length ? [projectsNode(MODULAR_OT_PATH, "Hospitals on Khandelwal Distributors HVAC", HOSPITAL_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderModularOtHtml = () => {
  const parts = OT_PARTS.map((p) => `<li><strong>${esc(p.name)}</strong>: ${esc(p.text)}${p.nabh ? ` NABH: ${esc(p.nabh)}` : ""}</li>`).join("");
  const types = (Object.keys(OT_TYPES) as (keyof typeof OT_TYPES)[])
    .map((k) => `<li>${OT_TYPES[k].label} (${esc(OT_TYPES[k].covers)}): HEPA ${OT_TYPES[k].hepa.toLowerCase()}, ${OT_TYPES[k].iso} at the grille, at rest.</li>`)
    .join("");
  const compare = MODULAR_VS_CIVIL.map((r) => `<tr><th>${esc(r.aspect)}</th><td>${esc(r.modular)}</td><td>${esc(r.civil)}</td></tr>`).join("");
  const steps = OT_STEPS.map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.text)}</li>`).join("");
  const projects = HOSPITAL_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}: ${esc(p.tags.join(", "))}</li>`).join("");
  const faqs = OT_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Modular operation theatres</h1>
<p>${esc(MODULAR_OT_META.description)}</p>
<h2>Inside a modular OT</h2><ul>${parts}</ul>
<h2>What NABH ${NABH_OT.year} asks of the air</h2>
<ul>
<li>${NABH_OT.totalAch} air changes per hour, at least ${NABH_OT.freshAch} fresh</li>
<li>Unidirectional downflow over the table at ${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]} FPM; HEPA area one foot beyond the table on every side</li>
<li>At least ${NABH_OT.pressurePa} Pa positive pressure to adjoining areas, at all times</li>
<li>21 ± 3 °C (18 ± 2 °C for joint replacement), ${NABH_OT.rh[0]}–${NABH_OT.rh[1]}% RH</li>
</ul>
<ul>${types}</ul>
<p>${esc(NABH_NOTES.modularOptional)}</p>
<h2>Modular or conventional</h2><table><tr><th></th><th>Modular</th><th>Conventional</th></tr>${compare}</table>
<h2>How a project runs</h2><ol>${steps}</ol>
<h3>Six-monthly validation</h3><ul>${VALIDATION_CHECKS.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
<h2>Hospitals on our HVAC</h2><ul>${projects}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
