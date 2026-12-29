// Plain-HTML homepage for crawlers that don't run JavaScript. scripts/generate-meta-html.mjs
// bakes it into dist/index.html; main.tsx removes it ([data-prerender]) when React mounts.
// Text follows the homepage sections in src/components/home; keep the two in step.
import { DISCIPLINES, BRANDS } from "@/components/kd/disciplines";
import { FEATURED, SECTORS, formatCapacity } from "@/data/projects";
import { SITE } from "@/lib/site";

const esc = (s: string | number) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const SUMMARY: Record<string, string> = {
  cooling: "VRV / VRF, water- and air-cooled chillers, concealed ductables, cassettes, towers, splits and industrial cooling for factories.",
  heating: "Heat pump water heaters up to 7× more efficient than geysers, Daikin hot water generators and solar heaters.",
  air: "Air handling units, heat recovery ventilation, exhaust fans, air curtains and turnkey modular operation theatres.",
  "cold-water": "Walk-in cold rooms, deep freezers, visi coolers, commercial kitchen refrigeration, water coolers, dispensers, RO plants and pumps.",
};

const STEPS = [
  ["Free Site Visit & Consultation", "Complimentary site survey and heat-load calculation for every residential and commercial project."],
  ["Expert Installation", "Certified technicians and proper commissioning of every system."],
  ["Maintenance & AMC", "Regular servicing, repairs and annual maintenance contracts keep systems efficient."],
  ["24/7 Emergency Service", "Round-the-clock support for critical commercial installations and urgent repairs."],
];

export function renderHomeHtml(): string {
  const disciplines = DISCIPLINES.map(
    (d) => `<section><h3>${esc(d.name)}</h3><p>${esc(SUMMARY[d.id] ?? d.short)}</p><ul>${d.categories
      .map((c) => `<li><a href="${c.path}">${esc(c.name)}</a></li>`)
      .join("")}</ul></section>`,
  ).join("\n");
  const projects = FEATURED.map(
    (p) => `<li><b>${esc(p.name)}</b>, ${esc(p.city)}: ${esc(p.blurb)} ${esc(formatCapacity(p))} (${esc(p.tags.join(", "))}).</li>`,
  ).join("");
  const sectors = SECTORS.map((s) => `<li><a href="/projects?sector=${s.id}">${esc(s.name)}</a>: ${s.projects} projects, ${esc(s.hp)} HP</li>`).join("");
  const offices = SITE.offices
    .map((o) => `<li><b>${esc(o.city)}</b>: ${esc(o.address)}, ${esc(o.postal)}. Phone <a href="tel:${o.phone.tel}">${esc(o.phone.display)}</a></li>`)
    .join("");

  return `<main data-prerender>
<h1>Engineered Climate for Every Building</h1>
<p>${esc(SITE.name)} is an HVAC contractor in Bareilly and West Uttar Pradesh: design, supply, installation and maintenance of VRV, chiller, AHU, ventilation and heating systems for commercial, healthcare, hospitality and institutional projects. Authorised Daikin Solution Plaza, listed on GeM, the Government e-Marketplace.</p>
<p><a href="/projects">See our projects</a> · <a href="/shop">Shop ACs online</a> · <a href="tel:${SITE.phone.tel}">Call ${esc(SITE.phone.display)}</a></p>

<h2>Your HVAC Project Partner in West Uttar Pradesh</h2>
<p>An HVAC contractor and authorised dealer delivering climate control for commercial buildings, hospitals, hotels, institutions and homes. For more than 25 years we have taken projects end to end, from free site survey and heat-load calculation through system design, installation, commissioning and long-term maintenance.</p>
<ul><li>25+ years of HVAC experience</li><li>1,000+ projects completed</li><li>50,000+ installations</li><li>24/7 emergency support</li></ul>
<h3>Daikin Solution Plaza</h3>
<p>As an official Daikin Solution Plaza we supply, install and service everything from home splits to VRV and chiller systems, with certified technicians on every job. <a href="/brands/daikin">Explore the Daikin range</a>.</p>
<p>Brands: ${BRANDS.map((b) => `<a href="${b.path}">${esc(b.name)}</a>`).join(", ")}.</p>

<h2>Complete HVAC Solutions in Four Disciplines</h2>
${disciplines}

<h2>Landmark Installations</h2>
<p>500+ projects and 40,000+ HP of installed capacity across Bareilly, Shahjahanpur, Moradabad and West UP.</p>
<ul>${projects}</ul>
<ul>${sectors}</ul>
<p><a href="/projects">View all projects</a></p>

<h2>From Site Survey to 24/7 Support</h2>
<ol>${STEPS.map(([t, x]) => `<li><b>${esc(t)}</b>: ${esc(x)}</li>`).join("")}</ol>

<h2>Contact</h2>
<p>Projects and VRV: <a href="tel:${SITE.phone.tel}">${esc(SITE.phone.display)}</a>, <a href="tel:${SITE.phoneAlt.tel}">${esc(SITE.phoneAlt.display)}</a>. Service and AMC: <a href="tel:${SITE.service.tel}">${esc(SITE.service.display)}</a>. Email <a href="mailto:${SITE.email}">${esc(SITE.email)}</a>. ${esc(SITE.hours)}.</p>
<ul>${offices}</ul>
</main>`;
}
