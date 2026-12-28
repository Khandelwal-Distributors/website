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
import { fileURLToPath, pathToFileURL } from 'url';

// ── Supabase config (anon/public key — same one already in the client bundle) ─
const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqZndwc3Bid2J5dHhiZmxqbWN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5OTUwMDMsImV4cCI6MjA3MjU3MTAwM30.caeCFkeweNvklgOJMvpoi_3hNf-lL8sTfEP5dJ8RHhU';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const BASE_URL = 'https://www.khandelwaldistributors.com';
const GENERIC_IMAGE = `${BASE_URL}/og/vrv-system.jpg`;

// ── Pages whose meta isn't in src/seo or in the page itself ───────────────────
const staticRoutes = [
  {
    path: '/projects',
    title: 'HVAC Projects in West UP: 500+ Installations',
    description: '500+ HVAC projects and 40,000+ HP across Bareilly, Shahjahanpur, Moradabad and West UP: VRV, chillers and AHUs for hospitals, hotels and industry.',
    image: `${BASE_URL}/og/vrv-system.jpg`,
  },
];

/** Every page written, for dist/sitemap.xml: path → last change (YYYY-MM-DD), when known. */
const written = new Map();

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
  if (meta.headHtml) html = html.replace('</head>', () => `${meta.headHtml}\n</head>`);
  if (!meta.bodyHtml) throw new Error(`${routePath} has no content for crawlers`);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${meta.bodyHtml}${meta.fullPage ? '' : footerHtml}</div>`);
  written.set(routePath, meta.lastmod ?? null);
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
  const url = `${SUPABASE_URL}/rest/v1/products?select=*&is_available=eq.true`;
  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  if (!res.ok) {
    // Without this list every /product page would go live as a 404, so stop: the old site stays up.
    throw new Error(`Could not fetch shop products (${res.status}).`);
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

/** Builds src/prerender.tsx for Node with the site's own Vite config, so image URLs match the client build. */
async function loadPrerender() {
  const { build } = await import('vite');
  const root = join(__dirname, '..');
  const outDir = join(root, 'node_modules', '.kd-prerender');
  await build({
    root,
    logLevel: 'warn',
    ssr: { noExternal: true },
    build: { ssr: 'src/prerender.tsx', outDir, emptyOutDir: true, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'prerender.mjs' } } },
  });
  // The Supabase client reads localStorage when it is created.
  const store = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  Object.defineProperty(globalThis, 'localStorage', { value: store, configurable: true });
  return import(pathToFileURL(join(outDir, 'prerender.mjs')).href);
}

/** Product ratings are left out of the baked markup. */
function withoutProductRatings(node) {
  if (Array.isArray(node)) return node.map(withoutProductRatings);
  if (!node || typeof node !== 'object') return node;
  return Object.fromEntries(Object.entries(node).filter(([k]) => k !== 'aggregateRating').map(([k, v]) => [k, withoutProductRatings(v)]));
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

// Pages rendered whole from their React components (src/prerender.tsx)
const pages = await loadPrerender();
const footerHtml = `<div data-prerender>${pages.renderFooter()}</div>`;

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

// 2. Pages rendered from their components: older category and brand pages, blogs, city pages, policies
console.log('\nRendering full pages…');
for (const { path, image } of pages.paths) {
  if (written.has(path)) continue;
  const page = pages.render(path, products);
  const jsonLd = page.jsonLd
    .map((j) => `<script type="application/ld+json" data-prerender>${JSON.stringify(withoutProductRatings(JSON.parse(j))).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  const html = page.html.replace(/<div itemProp="aggregateRating"[\s\S]*?<\/div>/g, '');
  writeRoute(baseHtml, path, {
    title: page.title,
    description: page.description,
    image: image.startsWith('http') ? image : `${BASE_URL}${image}`,
    headHtml: jsonLd,
    bodyHtml: `<div data-prerender>${html}</div>`,
    fullPage: true,
  });
  count++;
}
for (const [path, date] of Object.entries(pages.BLOG_DATES)) if (written.has(path)) written.set(path, date);

// 3. Shop product detail pages (fetched from Supabase at build time)
const shopLd = await bundleTs(`export { buildShopProductJsonLd, formatUpdated } from './src/seo/shop-product.ts';
                           export { shopTitle, shopDescription } from './src/lib/shop-meta.ts';
                           export { jsonLdString } from './src/lib/product-jsonld.ts';`);
if (products.length > 0) {
  console.log(`  Found ${products.length} products. Generating pages…`);
  for (const p of products) {
    const title = shopLd.shopTitle(p);
    const description = shopLd.shopDescription(p);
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
    writeRoute(baseHtml, `/product/${p.slug}`, { title, description, image, lastmod: p.updated_at?.slice(0, 10), ...extras });
    count++;
  }
}

// 3b. Product feed for Google Merchant Center
const feed = await bundleTs(`export { buildMerchantFeed, feedable } from './src/seo/merchant-feed.ts';`);
{
  const rows = products.filter(feed.feedable);
  const ids = rows.map((p) => p.slug.slice(0, 50));
  // Google drops rows that share an id, so a clash must stop the build.
  if (new Set(ids).size !== ids.length) throw new Error('merchant-feed.xml: two products share the first 50 characters of their slug.');
  writeFileSync(join(distDir, 'merchant-feed.xml'), feed.buildMerchantFeed(products), 'utf-8');
  console.log(`Merchant feed: ${rows.length} of ${products.length} products.`);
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

// 5. Shells for addresses without their own HTML. 404.html is served with a 404 status and still
//    runs the app, so a product added since the last build opens normally for visitors.
const shell = (title) =>
  replaceTitle(baseHtml, title)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '<meta name="robots" content="noindex" />');
writeFileSync(join(distDir, '404.html'), shell('Page not found | Khandelwal Distributors'), 'utf-8');
writeFileSync(join(distDir, 'app.html'), shell('Khandelwal Distributors'), 'utf-8');

// 6. Sitemap: exactly the pages written above, plus the homepage
const urls = [['/', null], ...written].map(
  ([path, lastmod]) => `  <url><loc>${BASE_URL}${esc(path)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
);
writeFileSync(
  join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  'utf-8'
);
console.log(`\nSitemap: ${urls.length} pages.`);

console.log(`\nDone. Generated ${count} route HTML files with unique meta tags.`);
