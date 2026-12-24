// SEO for /brands/daikin: meta, JSON-LD and a plain-HTML summary. Free of React (bundled at build).
// This page lists systems, not single models, so it carries no Product or Offer nodes; those
// live on the product pages it links to.
import { DAIKIN_BEYOND, DAIKIN_FAQS, DAIKIN_PROJECTS, DAIKIN_SYSTEMS, DAIKIN_VRV_HP, PRICE_LIST_DATE } from "@/data/daikin";
import { abs, breadcrumbNode, faqNode, graph, projectsNode, serviceNode, webPageNode } from "@/lib/product-jsonld";

export const DAIKIN_PATH = "/brands/daikin";
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const DAIKIN_META = {
  path: DAIKIN_PATH,
  title: "Daikin AC Dealer in Bareilly | Daikin Solution Plaza",
  description: `Authorised Daikin Solution Plaza in Bareilly: split, cassette and ductable ACs, VRV from ${DAIKIN_VRV_HP[0]} to ${DAIKIN_VRV_HP[1]} HP and chillers, with prices, installation and service.`,
  ogImage: "/og/vrv-system.jpg",
};

export const buildDaikinJsonLd = () => {
  const url = abs(DAIKIN_PATH);
  return graph([
    webPageNode({ path: DAIKIN_PATH, name: DAIKIN_META.title, description: DAIKIN_META.description, image: DAIKIN_META.ogImage, mainEntity: `${url}#service` }),
    breadcrumbNode(DAIKIN_PATH, [
      { name: "Home", path: "/" },
      { name: "Products", path: "/products" },
      { name: "Daikin", path: DAIKIN_PATH },
    ]),
    serviceNode({
      path: DAIKIN_PATH,
      name: "Daikin AC supply, installation and service",
      serviceType: "Daikin air conditioning dealer",
      description: "Supply, installation and service of Daikin split, cassette, ductable and floor standing ACs, VRV systems, chillers, ventilation and heat pumps.",
    }),
    {
      "@type": "ItemList",
      "@id": `${url}#systems`,
      name: "Daikin systems we supply",
      numberOfItems: DAIKIN_SYSTEMS.length,
      itemListElement: DAIKIN_SYSTEMS.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `Daikin ${s.name}`, url: abs(s.href) })),
    },
    ...(DAIKIN_PROJECTS.length ? [projectsNode(DAIKIN_PATH, "Daikin projects by Khandelwal Distributors", DAIKIN_PROJECTS)] : []),
    faqNode(DAIKIN_PATH, DAIKIN_FAQS),
  ]);
};

const esc = (s: string | number) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const renderDaikinHtml = () => `<main data-prerender>
<h1>Daikin in Bareilly, from one room to a campus</h1>
<p>${esc(DAIKIN_META.description)}</p>
<h2>Which Daikin system fits</h2>
<table><thead><tr><th>System</th><th>Best for</th><th>Cooling</th><th>Set MRP from</th></tr></thead><tbody>${DAIKIN_SYSTEMS.map(
  (s) => `<tr><td><a href="${s.href}">${esc(s.name)}</a></td><td>${esc(s.use)}</td><td>${s.tr[0]}–${s.tr[1]} TR</td><td>${s.from ? `${inr(s.from)} + GST` : ""}</td></tr>`,
).join("")}</tbody></table>
<p>Set prices are Daikin MRP from ${PRICE_LIST_DATE}, before GST.</p>
<h2>Beyond cooling</h2><ul>${DAIKIN_BEYOND.map((b) => `<li><a href="${b.href}">${esc(b.name)}</a>: ${esc(b.text)}</li>`).join("")}</ul>
<h2>Projects</h2><ul>${DAIKIN_PROJECTS.map((p) => `<li>${esc(p.name)}, ${esc(p.city)}: ${p.hp} ${p.unit ?? "HP"}</li>`).join("")}</ul>
<h2>Questions</h2>${DAIKIN_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
</main>`;
