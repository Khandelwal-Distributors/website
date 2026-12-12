// SEO for /products/ahu-system: meta, JSON-LD and a plain-HTML summary.
// Kept free of React so scripts/generate-meta-html.mjs can bundle it at build time.
// No Product nodes: we have no AHU model data to mark up, so the page is described as services.
import { projectsUsing } from "@/data/projects";
import { AHU_FAQS, AHU_IMG, AHU_SECTIONS, NABH_OT, OT_TYPES, VALIDATION_CHECKS, VRV_AHU } from "@/data/ahu";
import { BUSINESS_ID, AREA_SERVED, abs, breadcrumbNode, faqNode, graph, projectsNode, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const AHU_PATH = "/products/ahu-system";

export const AHU_META = {
  path: AHU_PATH,
  title: "AHU & Laminar Airflow for Modular OTs | NABH | Bareilly",
  description: "AHUs on chilled water or Daikin VRV, and HEPA laminar airflow for modular OTs to NABH 2018: 20 air changes, +2.5 Pa, ISO 5. Bareilly & West UP.",
  image: `${AHU_IMG}/daikin-ahu.webp`,
  ogImage: "/og/ahu-system.jpg",
};

export const AHU_PROJECTS = projectsUsing(/\bahu\b/i, Infinity);
/** AHU projects grouped by how the coil is cooled. */
export const AHU_BY_SOURCE = {
  chilledWater: AHU_PROJECTS.filter((p) => p.tags.some((t) => /chiller/i.test(t))),
  dx: AHU_PROJECTS.filter((p) => !p.tags.some((t) => /chiller/i.test(t))),
};

export const buildAhuJsonLd = () => {
  const url = abs(AHU_PATH);
  const a = OT_TYPES.A;

  const otService = {
    "@type": "Service",
    "@id": `${url}#laminar-airflow`,
    name: "Laminar airflow and OT air conditioning for modular operation theatres",
    serviceType: "Operation theatre HVAC",
    description: `Dedicated AHU, terminal HEPA laminar airflow plenum (${NABH_OT.hepa}) at ${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]} FPM, ${NABH_OT.totalAch} air changes per hour with ${NABH_OT.freshAch} fresh, +${NABH_OT.pressurePa} Pa positive pressure and ${a.iso} at the grille, designed to NABH ${NABH_OT.year} and validated every ${NABH_OT.validationMonths} months.`,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
    url: `${url}#laminar`,
    image: abs(`${AHU_IMG}/daikin-ahu.webp`),
  };

  return graph([
    webPageNode({ path: AHU_PATH, name: AHU_META.title, description: AHU_META.description, image: AHU_META.image, mainEntity: `${url}#service` }),
    breadcrumbNode(AHU_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "AHU & Laminar Airflow", path: AHU_PATH },
    ]),
    serviceNode({
      path: AHU_PATH,
      name: "Air handling unit design, supply and installation",
      serviceType: "Air handling unit installation",
      description: `Air handling units for hospitals, hotels, banquets and factories on chilled water or Daikin VRV (${VRV_AHU.hp[0]}–${VRV_AHU.hp[1]} HP): heat load, airflow and filtration design, ducting, controls, commissioning, validation and AMC.`,
    }),
    otService,
    faqNode(AHU_PATH, AHU_FAQS),
    ...(AHU_PROJECTS.length ? [projectsNode(AHU_PATH, "Air handling unit projects by Khandelwal Distributors", AHU_PROJECTS)] : []),
  ]);
};

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain HTML of the page's key content, for crawlers that don't run JavaScript. */
export const renderAhuHtml = () => {
  const sections = AHU_SECTIONS.map((s) => `<li><strong>${esc(s.name)}</strong>: ${esc(s.text)}${s.ot ? ` In an OT: ${esc(s.ot)}` : ""}</li>`).join("");
  const types = (Object.keys(OT_TYPES) as (keyof typeof OT_TYPES)[])
    .map((k) => `<li>${OT_TYPES[k].label} (${esc(OT_TYPES[k].covers)}): HEPA ${OT_TYPES[k].hepa.toLowerCase()}, ${OT_TYPES[k].iso} at rest.</li>`)
    .join("");
  const projects = AHU_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}: ${esc(p.tags.join(", "))}</li>`).join("");
  const faqs = AHU_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return `<main data-prerender>
<h1>Air handling units and laminar airflow for modular OTs</h1>
<p>${esc(AHU_META.description)}</p>
<h2>Inside an air handling unit</h2><ol>${sections}</ol>
<h2>Laminar airflow for operation theatres (NABH ${NABH_OT.year})</h2>
<ul>
<li>${NABH_OT.totalAch} air changes per hour, at least ${NABH_OT.freshAch} of them fresh air</li>
<li>Unidirectional downflow over the table at ${NABH_OT.faceFpm[0]}–${NABH_OT.faceFpm[1]} FPM; filter area at least one foot beyond the table on every side</li>
<li>At least ${NABH_OT.pressurePa} Pa positive pressure to adjoining areas, at all times</li>
<li>HEPA ${NABH_OT.hepa}; 21 ± 3 °C (18 ± 2 °C for joint replacement), ${NABH_OT.rh[0]}–${NABH_OT.rh[1]}% RH</li>
</ul>
<ul>${types}</ul>
<h3>Six-monthly validation</h3><ul>${VALIDATION_CHECKS.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
<h2>AHUs on Daikin VRV</h2><ul>${VRV_AHU.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
<h2>AHU projects</h2><ul>${projects}</ul>
<h2>Frequently asked questions</h2>${faqs}
</main>`;
};
