/**
 * Post-build script: generates per-route index.html files with baked-in meta tags.
 *
 * WHY: This is a Vite SPA. Social media crawlers (WhatsApp, LinkedIn, Google) don't
 * execute JavaScript, so react-helmet tags are invisible to them. They always read
 * the raw HTML — which for an SPA is always the same index.html.
 *
 * HOW: After `vite build`, this script reads dist/index.html (which already has the
 * correct hashed JS/CSS asset refs) and for each known route writes a copy at
 * dist/{route}/index.html with the correct title, description, and OG tags baked in.
 *
 * Dynamic routes:
 *   /blogs/:slug  — built from hardcoded blog data (no network needed)
 *   /product/:slug — fetched from Supabase REST API at build time
 *
 * Vercel serves existing static files BEFORE applying vercel.json rewrites, so each
 * URL gets its own HTML. Real users still get the full React SPA experience.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

// ── Supabase config (anon/public key — same one already in the client bundle) ─
const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqZndwc3Bid2J5dHhiZmxqbWN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5OTUwMDMsImV4cCI6MjA3MjU3MTAwM30.caeCFkeweNvklgOJMvpoi_3hNf-lL8sTfEP5dJ8RHhU';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const BASE_URL = 'https://www.khandelwaldistributors.com';
const GENERIC_IMAGE = `${BASE_URL}/og/vrv-system.jpg`;

// ── Static routes ──────────────────────────────────────────────────────────────
const staticRoutes = [
  // Main pages
  {
    path: '/products',
    title: 'Complete HVAC Product Catalog | Air Conditioners & Systems in Bareilly',
    description: 'Explore our complete range of HVAC products in Bareilly. From residential split ACs to commercial VRV systems, find the perfect cooling solution.',
    image: `${BASE_URL}/og/products-hero-bg.jpg`,
  },
  {
    path: '/shop',
    title: 'AC Shopping - Best Air Conditioners Online | Khandelwal Distributors',
    description: 'Shop for the best air conditioners online. Wide range of Split, Window, Cassette, Ductable & Tower ACs from top brands with free installation & warranty.',
    image: `${BASE_URL}/og/inverter-split-ac.jpg`,
  },
  {
    path: '/projects',
    title: 'HVAC Projects Portfolio: 500+ Installations in West UP | Khandelwal Distributors',
    description: '500+ HVAC projects and 40,000+ HP installed: hospitals, hotels, universities, industry and retail across Bareilly, Shahjahanpur, Moradabad and West UP. VRV, chillers, AHU and TFA.',
    image: `${BASE_URL}/og/vrv-system.jpg`,
  },
  {
    path: '/blogs',
    title: 'HVAC Blog & Insights | Khandelwal Distributors',
    description: 'Expert insights on VRV systems, heat pumps, cold rooms, and modular OTs for the Indian market. Stay updated with the latest HVAC trends.',
    image: GENERIC_IMAGE,
  },

  // Product category pages
  { path: '/products/cassette-ac', title: 'Best Cassette AC Dealers in Bareilly | Commercial Air Conditioning', description: 'Premium cassette ACs for commercial spaces in Bareilly. 360° airflow, invisible design, expert installation for offices and restaurants.', image: `${BASE_URL}/og/cassette-ac.jpg` },
  { path: '/products/floor-standing-ac', title: 'Best Floor Standing AC Dealers in Bareilly | Large Space Cooling', description: 'Premium floor standing ACs for large spaces in Bareilly. High capacity, powerful airflow, perfect for halls and commercial applications.', image: `${BASE_URL}/og/floor-standing-ac.jpg` },
  { path: '/products/window-ac', title: 'Best Window AC Dealers in Bareilly | Affordable Air Conditioners', description: 'Shop quality window ACs in Bareilly. Best prices, expert installation, reliable service. Perfect for small rooms and budget-conscious buyers.', image: `${BASE_URL}/og/window-ac.jpg` },
  { path: '/products/portable-ac', title: 'Best Portable AC Dealers in Bareilly | Mobile Air Conditioning Solutions', description: 'Premium portable ACs for rental homes and temporary spaces in Bareilly. Easy setup, no installation required, move-anywhere cooling solutions.', image: `${BASE_URL}/og/portable-ac.jpg` },
  { path: '/products/ductable-ac', title: 'Best Ductable AC Dealers in Bareilly | Central Air Conditioning Systems', description: 'Premium ductable ACs for large spaces in Bareilly. Concealed installation, uniform cooling, centralized control for offices and homes.', image: `${BASE_URL}/og/ductable-ac.jpg` },
  { path: '/products/vrv-system', title: 'VRV System Projects in Bareilly, Pilibhit, Shahjahanpur | Authorized Daikin Dealers', description: 'Complete VRV installation for commercial buildings across Bareilly, Pilibhit, Shahjahanpur, Badaun, Rampur & Moradabad. Energy efficient, expert installation.', image: `${BASE_URL}/og/vrv-system.jpg` },
  { path: '/products/chiller-system', title: 'Best Industrial Chiller Dealers in Bareilly | Commercial Cooling Solutions', description: 'Premium industrial chiller systems in Bareilly. Air-cooled, water-cooled, and absorption chillers for manufacturing and commercial applications.', image: `${BASE_URL}/og/chiller-system.jpg` },
  { path: '/products/heat-pump', title: 'Heat Pumps in Bareilly: Residential & Commercial Hot Water', description: 'Residential heat pump water heaters and commercial heat pumps from Daikin, Racold, Sun Stellar and Inter Solar in Bareilly & West UP.', image: `${BASE_URL}/og/heat-pump.jpg` },
  { path: '/products/cold-room', title: 'Best Cold Room Dealers in Bareilly | Commercial Refrigeration Systems', description: 'Premium cold rooms and walk-in freezers in Bareilly. Temperature-controlled storage for food, pharma, and commercial applications.', image: `${BASE_URL}/og/cold-room.jpg` },
  { path: '/products/ahu-system', title: 'Best AHU System Dealers in Bareilly | Air Handling Unit Solutions', description: 'Premium air handling units for commercial and industrial applications in Bareilly. Custom AHU systems with advanced filtration and energy recovery.', image: `${BASE_URL}/og/ahu-system.jpg` },
  { path: '/products/deep-freezers', title: 'Kitchen & Restaurant Equipment Dealers in Bareilly | Commercial Refrigeration Solutions', description: 'Premium kitchen & restaurant equipment — visi coolers, freezers, coffee machines, dishwashers from Elanpro, Trufrost, Rockwell in Bareilly.', image: `${BASE_URL}/og/deep-freezer.jpg` },
  { path: '/products/modular-ot', title: 'Modular Operation Theatre (OT) to NABH 2018 | Bareilly, UP', description: 'Modular OTs for hospitals in Bareilly & West UP: sealed panels and doors, HEPA laminar airflow, dedicated AHU. Type A ISO 5 or Type B ISO 6, +2.5 Pa, 20 ACH.', image: `${BASE_URL}/og/modular-ot.jpg` },
  { path: '/products/water-cooler', title: 'Best Water Cooler Dealers in Bareilly | Premium Cooling Solutions', description: 'Premium water cooling and dispensing solutions for offices, schools, and commercial spaces in Bareilly. Pure, cool water 24/7.', image: `${BASE_URL}/og/water-cooler.jpg` },
  { path: '/products/alkaline-ro', title: 'Best Alkaline RO Dealers in Bareilly | Healthy Water Solutions', description: 'Premium alkaline RO water purifiers in Bareilly. 8-stage purification, health benefits, mineral-rich water with professional installation.', image: `${BASE_URL}/og/alkaline-ro.jpg` },
  { path: '/products/solar-water-heater', title: 'Solar Water Heaters in Bareilly: 100 to 500 L for Hard Water', description: 'Sun Stellar solar water heaters in Bareilly, 100 to 500 L for homes and larger for hotels, with tanks matched to your water.', image: `${BASE_URL}/og/solar.jpg` },
  { path: '/products/central-cold-water-ro', title: 'RO Plants & Central Cold Water Systems in Bareilly', description: 'RO plants from 250 to 50,000 L/h and water chillers from 1 to 100 TR for schools, hospitals, hotels and factories.', image: `${BASE_URL}/og/water-plant.jpg` },
  { path: '/products/ventilation-hrv', title: 'Best Ventilation & HRV System Dealers in Bareilly | Fresh Air Solutions', description: 'Premium ventilation and heat recovery systems in Bareilly. Fresh air solutions with energy recovery for homes and commercial buildings.', image: `${BASE_URL}/og/ventilation-hrv.jpg` },
  { path: '/products/air-purifier', title: 'Best Air Purifier & Water Softener Dealers in Bareilly | Health Solutions', description: 'Premium air purification and water softening systems in Bareilly. HEPA air purifiers, water softeners for complete health protection and wellness.', image: `${BASE_URL}/og/air-purifier.jpg` },
  { path: '/products/stabilizers', title: 'AC Stabilizer & Mainline Stabilizer Dealers in Bareilly | V-Guard, Microtek, Bluebird, Lifebird', description: 'Best AC stabilizers in Bareilly. V-Guard, Seiko, Microtek (aluminium), Bluebird (copper) — 4–5 KVA for ACs. Lifebird mainline up to 10 KVA for whole-home protection.', image: `${BASE_URL}/og/inverter-split-ac.jpg` },

  // Brand pages
  { path: '/brands/daikin', title: 'Daikin AC Dealer Bareilly | VRV Systems & Split AC | Khandelwal Distributors', description: 'Authorized Daikin AC dealer in Bareilly. VRV systems, split ACs, inverter technology. Expert installation and service for all Daikin products.', image: `${BASE_URL}/og/vrv-system.jpg` },
  { path: '/brands/carrier', title: 'Carrier AC Dealer Bareilly | Split & Window AC Units | Khandelwal Distributors', description: 'Authorized Carrier AC dealer in Bareilly. Premium split and window AC units with professional installation and after-sales service.', image: `${BASE_URL}/og/inverter-split-ac.jpg` },
  { path: '/brands/voltas', title: "Voltas AC Dealer Bareilly | India's No.1 AC Brand | Khandelwal Distributors", description: "Authorized Voltas AC dealer in Bareilly. India's No.1 AC brand with split, window, and cassette ACs. Professional installation and service.", image: `${BASE_URL}/og/inverter-split-ac.jpg` },
  { path: '/brands/midea', title: 'Midea AC Dealer Bareilly | Energy Efficient Inverter ACs | Khandelwal Distributors', description: 'Authorized Midea AC dealer in Bareilly. Energy-efficient inverter ACs at competitive prices with expert installation and warranty support.', image: `${BASE_URL}/og/inverter-split-ac.jpg` },
  { path: '/brands/amstrad', title: 'Amstrad AC Dealer Bareilly | Smart Inverter AC | Khandelwal Distributors', description: 'Authorized Amstrad AC dealer in Bareilly. Smart inverter ACs with WiFi connectivity at the best prices in Uttar Pradesh.', image: `${BASE_URL}/og/inverter-split-ac.jpg` },
  { path: '/brands/godrej', title: 'Godrej AC Dealer Bareilly | Split & Cassette AC | Khandelwal Distributors', description: 'Authorized Godrej AC dealer in Bareilly. Reliable split and cassette ACs from a trusted Indian brand with professional installation and service.', image: `${BASE_URL}/og/cassette-ac.jpg` },
  { path: '/brands/cruise', title: 'Cruise AC Dealer Bareilly | Affordable Inverter AC | Khandelwal Distributors', description: 'Authorized Cruise AC dealer in Bareilly. Affordable inverter air conditioners with great performance and warranty support.', image: `${BASE_URL}/og/inverter-split-ac.jpg` },
  { path: '/brands/mitsubishi-heavy', title: 'Mitsubishi Heavy AC Dealer Bareilly | Premium Inverter AC | Khandelwal Distributors', description: 'Authorized Mitsubishi Heavy Industries AC dealer in Bareilly. Premium Japanese technology — cassette ACs, VRF systems, expert installation.', image: `${BASE_URL}/og/cassette-ac.jpg` },
];

// ── Older blog posts (newer ones are prerendered from src/data/blog-posts.ts via src/seo/blog-html.ts) ────────────────────────
const blogs = [
  {
    slug: 'vrv-systems-india-energy-efficiency',
    title: 'VRV Systems in India: The Future of Energy-Efficient Commercial Cooling',
    excerpt: 'Discover how VRV (Variable Refrigerant Volume) systems are revolutionizing commercial HVAC in India with up to 40% energy savings and smart zoning capabilities.',
    image: `${BASE_URL}/og/vrv-system.jpg`,
  },
  {
    slug: 'heat-pumps-water-heating-india',
    title: 'Heat Pumps for Water Heating: A Game-Changer for Indian Hotels and Industries',
    excerpt: 'Learn how heat pump water heaters can reduce your water heating costs by 70% compared to electric geysers, making them ideal for hotels, hospitals, and industries.',
    image: `${BASE_URL}/og/heat-pump.jpg`,
  },
  {
    slug: 'cold-rooms-india-food-safety-business',
    title: 'Cold Rooms in India: Essential Guide for Food Safety and Business Growth',
    excerpt: 'Explore how cold room installations are transforming food preservation for restaurants, hotels, and food businesses across India.',
    image: `${BASE_URL}/og/cold-room.jpg`,
  },
  {
    slug: 'modular-operation-theatre-india-hospitals',
    title: 'Modular Operation Theatres: The Future of Surgical Excellence in Indian Hospitals',
    excerpt: 'Discover how modular OTs are revolutionizing surgical care in India with superior infection control, faster installation, and lower long-term costs.',
    image: `${BASE_URL}/og/ot-hero-bg.jpg`,
  },
  {
    slug: 'alkaline-water-purifier-health-benefits-india',
    title: 'Alkaline Water Purifiers in India: Health Benefits, Technology, and Buying Guide',
    excerpt: 'Explore the science behind alkaline water, its health benefits for Indian families, and how to choose the right alkaline RO purifier.',
    image: `${BASE_URL}/og/alkaline-ro.jpg`,
  },
  {
    slug: 'ahu-tfa-hrv-differences-ventilation-guide',
    title: 'AHU vs TFA vs HRV: Complete Guide to Ventilation Systems for Indian Buildings',
    excerpt: 'Understand the key differences between Air Handling Units (AHU), Treated Fresh Air (TFA) units, and Heat Recovery Ventilation (HRV) systems.',
    image: `${BASE_URL}/og/ahu-system.jpg`,
  },
];

// ── HTML helpers ───────────────────────────────────────────────────────────────

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMeta(html, attrName, attrValue, newContent) {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`<meta\\s[^>]*${attrName}="${escaped}"[\\s\\S]*?/>`, 'u');
  return html.replace(re, `<meta ${attrName}="${attrValue}" content="${esc(newContent)}" />`);
}

function replaceTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
}

function replaceCanonical(html, url) {
  return html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
}

function generateHtml(baseHtml, { path, title, description, image }) {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`;
  let html = baseHtml;

  html = replaceTitle(html, title);
  html = replaceCanonical(html, url);
  html = replaceMeta(html, 'name', 'description', description);
  html = replaceMeta(html, 'property', 'og:title', title);
  html = replaceMeta(html, 'property', 'og:description', description);
  html = replaceMeta(html, 'property', 'og:url', url);
  html = html.replace(
    /<meta\s[^>]*property="og:image"[\s\S]*?\/>/u,
    `<meta property="og:image" content="${image}" />`
  );
  html = replaceMeta(html, 'name', 'twitter:title', title);
  html = replaceMeta(html, 'name', 'twitter:image', image);
  // tolerant of stray whitespace in the attribute name
  html = html.replace(
    /<meta\s[^>]*name="\s*twitter:\s*description"[\s\S]*?\/>/u,
    `<meta name="twitter:description" content="${esc(description)}" />`
  );

  return html;
}

/**
 * Optional extras per route:
 *   headHtml — injected before </head> (e.g. JSON-LD)
 *   bodyHtml — placed inside <div id="root">; React replaces it when the app mounts,
 *              so it only matters to crawlers that don't run JavaScript.
 */
function writeRoute(baseHtml, routePath, meta) {
  let html = generateHtml(baseHtml, { path: routePath, ...meta });
  if (meta.headHtml) html = html.replace('</head>', `${meta.headHtml}\n</head>`);
  if (meta.bodyHtml) html = html.replace('<div id="root"></div>', `<div id="root">${meta.bodyHtml}</div>`);
  const dir = join(distDir, routePath);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html, 'utf-8');
  console.log(`  ✓ ${routePath}`);
}

// ── /product/:slug: a plain-HTML summary for crawlers; React replaces it on load ──
function renderShopProductBody(p, formatUpdated) {
  const e = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const price = Math.round(p.price).toLocaleString('en-IN');
  const features = (p.features ?? []).filter((f) => f && !/^https?:/i.test(f)).map((f) => `<li>${e(f)}</li>`).join('');
  const specs = Object.entries(p.specifications ?? {})
    .filter(([k, v]) => !k.startsWith('__') && (typeof v === 'string' || typeof v === 'number'))
    .map(([k, v]) => `<tr><th>${e(k.replace(/_/g, ' '))}</th><td>${e(v)}</td></tr>`)
    .join('');
  return `<main data-prerender><nav><a href="/">Home</a> / <a href="/shop">Shop</a></nav>
<h1>${e(p.name)}</h1>
<p>Model ${e(p.model)} · ${e(p.brand)}${p.tonnage ? ` · ${e(p.tonnage)} ton` : ''}</p>
<p><strong>₹${price}</strong> inclusive of all taxes. Free shipping across UP. Returns within 5 days of delivery (<a href="/refund-policy">refund policy</a>).${p.ac_type === 'split' ? ' Standard installation ₹1,500.' : ''}</p>
${p.updated_at ? `<p>Last updated: <time datetime="${e(p.updated_at)}">${e(formatUpdated(p.updated_at))}</time></p>` : ''}
${p.description ? `<p>${e(p.description)}</p>` : ''}
${features ? `<h2>Key features</h2><ul>${features}</ul>` : ''}
${specs ? `<h2>Specifications</h2><table>${specs}</table>` : ''}
</main>`;
}

// ── Fetch all products from Supabase REST API ──────────────────────────────────
async function fetchProducts() {
  const url = `${SUPABASE_URL}/rest/v1/products?select=slug,name,model,brand,series,tonnage,price,energy_rating,description,seo_title,seo_description,image_urls,in_stock,warranty_years,star_rating,review_count,specifications,ac_type,updated_at,features&is_available=eq.true`;
  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  if (!res.ok) {
    console.warn(`  ⚠ Supabase fetch failed (${res.status}). Skipping product pages.`);
    return [];
  }
  return res.json();
}

// ── /projects: bake the full project list into the static HTML ─────────────────
// The project data lives in TypeScript (src/data/projects.ts) and the JSON-LD
// builder in src/lib/projects-jsonld.ts. Bundle both with esbuild (ships with Vite)
// so this script uses exactly the same data and JSON-LD as the page. Images are
// stubbed out: they aren't needed for the text list.
async function loadProjectData() {
  return bundleTs(`export { buildProjectsJsonLd } from './src/lib/projects-jsonld.ts';
                   export { FEATURED, SECTORS, formatCapacity } from './src/data/projects.ts';
                   export { PRERENDERED_PAGES } from './src/seo/index.ts';
                   export { buildJobsFeedXml } from './src/seo/jobs.ts';`);
}

async function bundleTs(contents) {
  const { build } = await import('esbuild');
  const root = join(__dirname, '..');
  const out = await build({
    stdin: {
      contents,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    alias: { '@': join(root, 'src') },
    loader: { '.jpg': 'empty', '.jpeg': 'empty', '.png': 'empty', '.webp': 'empty', '.svg': 'empty' },
    define: { 'import.meta.glob': '__kdGlob' },
    banner: { js: 'const __kdGlob = () => ({});' },
    logLevel: 'silent',
  });
  const code = out.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

async function fetchDbProjects() {
  const url = `${SUPABASE_URL}/rest/v1/projects?select=id,title,description,project_type,capacity,completion_year,client,location,image_url,project_url&order=created_at.desc`;
  const res = await fetch(url, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } });
  if (!res.ok) {
    console.warn(`  ⚠ Supabase projects fetch failed (${res.status}). Static list will omit recent installations.`);
    return [];
  }
  return res.json();
}

const t = (s) => esc(String(s ?? ''));

function renderProjectsBody({ FEATURED, SECTORS, formatCapacity }, dbProjects) {
  const card = (p) =>
    `<li><h4>${t(p.name)}</h4><p><strong>${t(formatCapacity(p))}</strong> · ${t(p.meta)}</p><p>${t(p.blurb)}</p><p>Systems: ${t(p.tags.join(', '))}</p></li>`;
  const sectors = SECTORS.map((s) => {
    const groups = s.groups
      .map((g) => `<h3>${t(g.title)}${g.summary ? ` (${t(g.summary)})` : ''}</h3><ul>${g.projects.map(card).join('')}</ul>`)
      .join('');
    const more = s.more
      .map((m) => `<li>${t(m.name)}${m.city ? `, ${t(m.city)}` : ''}: ${t(formatCapacity(m))}${m.ongoing ? ' (ongoing)' : ''}</li>`)
      .join('');
    return `<section id="${t(s.id)}"><h2>${t(s.name)}: ${t(s.title)}</h2><p>${t(s.projects)} projects · ${t(s.hp)} HP installed</p>${groups}<h3>${t(s.moreTitle)}</h3><ul>${more}</ul></section>`;
  }).join('');
  const recent = dbProjects.length
    ? `<section><h2>Recent installations</h2><ul>${dbProjects
        .map((p) => {
          const meta = [p.capacity, p.project_type, p.location, p.completion_year].filter(Boolean).map(t).join(' · ');
          return `<li><h3>${t(p.title)}</h3>${meta ? `<p>${meta}</p>` : ''}${p.description ? `<p>${t(p.description)}</p>` : ''}${p.client ? `<p>Client: ${t(p.client)}</p>` : ''}</li>`;
        })
        .join('')}</ul></section>`
    : '';
  return `<main class="container mx-auto px-4 py-10" data-prerender>
<h1>Landmark HVAC Installations Across West UP</h1>
<p>500+ projects and 40,000+ HP of VRV, chiller, AHU and fresh-air systems for hospitals, hotels, campuses, factories and showrooms, designed, installed and maintained by Khandelwal Distributors.</p>
<section><h2>Featured projects</h2><ul>${FEATURED.map(card).join('')}</ul></section>
${sectors}
${recent}
<p>Discuss your project: <a href="tel:+919897595000">+91 98975 95000</a> · Free site visit: <a href="tel:+917017497935">+91 70174 97935</a></p>
</main>`;
}

// ── Main ───────────────────────────────────────────────────────────────────────
let baseHtml;
try {
  baseHtml = readFileSync(join(distDir, 'index.html'), 'utf-8');
} catch {
  console.error('ERROR: dist/index.html not found. Run `vite build` first.');
  process.exit(1);
}

let count = 0;

// Full project list + JSON-LD for /projects (falls back to meta-only on failure)
let projectsExtras = {};
// Redesigned product pages (src/seo/index.ts): meta, JSON-LD and body summary per path
const pageExtras = new Map();
try {
  const data = await loadProjectData();
  for (const page of data.PRERENDERED_PAGES) {
    pageExtras.set(page.path, {
      title: page.title,
      description: page.description,
      image: `${BASE_URL}${page.ogImage}`,
      headHtml: `<script type="application/ld+json" data-prerender>${page.jsonLd()}</script>`,
      bodyHtml: page.html(),
    });
  }
  console.log(`\nProduct pages: baked JSON-LD and content for ${pageExtras.size} page(s).`);
  writeFileSync(join(distDir, 'jobs.xml'), data.buildJobsFeedXml(), 'utf-8');
  console.log('Jobs: wrote /jobs.xml feed for job boards.');
  const dbProjects = await fetchDbProjects();
  const jsonLd = JSON.stringify(data.buildProjectsJsonLd(dbProjects)).replace(/</g, '\\u003c');
  projectsExtras = {
    headHtml: `<script type="application/ld+json" data-prerender>${jsonLd}</script>`,
    bodyHtml: renderProjectsBody(data, dbProjects),
  };
  console.log(`\nProjects page: baked ${data.SECTORS.length} sectors and ${dbProjects.length} recent installations into HTML.`);
} catch (err) {
  console.warn(`  ⚠ Could not bake project list into /projects HTML: ${err.message}`);
}

// 0b. /products/split-ac: built from the shop's split AC rows, so it needs the product fetch.
const products = await fetchProducts();
try {
  const split = await bundleTs(`export { SPLIT_META, buildSplitAcJsonLd, renderSplitAcHtml } from './src/seo/split-ac.ts';
                                export { toSplitAcs } from './src/data/split-ac.ts';
                                export { jsonLdString } from './src/lib/product-jsonld.ts';`);
  const acs = split.toSplitAcs(products.filter((p) => p.ac_type === 'split'));
  const shop = await bundleTs(`export { SHOP_META, buildShopJsonLd, renderShopHtml } from './src/seo/shop.ts';`);
  if (products.length) {
    pageExtras.set(shop.SHOP_META.path, {
      title: shop.SHOP_META.title,
      description: shop.SHOP_META.description,
      image: `${BASE_URL}${shop.SHOP_META.ogImage}`,
      headHtml: `<script type="application/ld+json" data-prerender>${split.jsonLdString(shop.buildShopJsonLd(products))}</script>`,
      bodyHtml: shop.renderShopHtml(products),
    });
    console.log(`Shop page: baked ${products.length} products into HTML.`);
  }
  if (acs.length) {
    pageExtras.set(split.SPLIT_META.path, {
      title: split.SPLIT_META.title,
      description: split.SPLIT_META.description,
      image: `${BASE_URL}${split.SPLIT_META.ogImage}`,
      headHtml: `<script type="application/ld+json" data-prerender>${split.jsonLdString(split.buildSplitAcJsonLd(acs))}</script>`,
      bodyHtml: split.renderSplitAcHtml(acs),
    });
    console.log(`\nSplit AC page: baked ${acs.length} shop models into HTML.`);
  }
} catch (err) {
  console.warn(`  ⚠ Could not bake the split AC page: ${err.message}`);
}

// 1. Static routes
console.log('\nGenerating static routes…');
for (const route of staticRoutes) {
  const extras = route.path === '/projects' ? projectsExtras : pageExtras.get(route.path) ?? {};
  writeRoute(baseHtml, route.path, { ...route, ...extras });
  count++;
}

// 1b. Prerendered pages that have no static route entry (e.g. /jobs and each /jobs/:slug)
const staticPaths = new Set(staticRoutes.map((r) => r.path));
for (const [path, extras] of pageExtras) {
  if (staticPaths.has(path)) continue;
  writeRoute(baseHtml, path, extras);
  count++;
}

// 2. Blog detail pages (hardcoded data — no network needed)
console.log('\nGenerating blog detail pages…');
for (const blog of blogs) {
  writeRoute(baseHtml, `/blogs/${blog.slug}`, {
    title: `${blog.title} | Khandelwal Distributors`,
    description: blog.excerpt,
    image: blog.image,
  });
  count++;
}

// 3. Shop product detail pages (fetched from Supabase at build time)
let shopLd = null;
try {
  shopLd = await bundleTs(`export { buildShopProductJsonLd, formatUpdated } from './src/seo/shop-product.ts';
                           export { jsonLdString } from './src/lib/product-jsonld.ts';`);
} catch (err) {
  console.warn(`  ⚠ Could not load shop product JSON-LD builder: ${err.message}`);
}
if (products.length > 0) {
  console.log(`  Found ${products.length} products. Generating pages…`);
  for (const p of products) {
    const title = p.seo_title || `${p.name} - ${p.model} | Khandelwal Distributors`;
    const description = p.seo_description
      || p.description
      || `${p.name}, model ${p.model}, at ₹${Math.round(p.price).toLocaleString('en-IN')} incl. GST. Free shipping across UP.`;
    const image = Array.isArray(p.image_urls) && p.image_urls[0]
      ? p.image_urls[0]
      : GENERIC_IMAGE;

    let extras = {};
    if (shopLd) {
      const jsonLd = shopLd.jsonLdString(shopLd.buildShopProductJsonLd(p));
      extras = {
        headHtml: `<script type="application/ld+json" data-prerender>${jsonLd}</script>`,
        bodyHtml: renderShopProductBody(p, shopLd.formatUpdated),
      };
    }
    writeRoute(baseHtml, `/product/${p.slug}`, { title, description, image, ...extras });
    count++;
  }
}

// 4. Homepage: bake a plain-HTML summary into dist/index.html. Done last, because every other
//    route above was generated from the untouched base HTML.
try {
  const home = await bundleTs(`export { renderHomeHtml } from './src/seo/home.ts';`);
  const indexPath = join(distDir, 'index.html');
  const html = readFileSync(indexPath, 'utf-8').replace('<div id="root"></div>', `<div id="root">${home.renderHomeHtml()}</div>`);
  writeFileSync(indexPath, html, 'utf-8');
  console.log('\nHomepage: baked content into index.html.');
} catch (err) {
  console.warn(`  ⚠ Could not bake homepage content: ${err.message}`);
}

console.log(`\nDone. Generated ${count} route HTML files with unique meta tags.`);
