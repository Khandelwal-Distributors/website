// Daikin wall split shop update: adds the 2026 (XV16) models from src/data/daikin-split-models.ts.
// Models without a photo are skipped. Existing rows are left alone, unless --retire-uv is given:
// that marks the older UV16 splits out of stock (needed only when that stock is finished).
//
// Usage (deploy the site first: rows use images from /img/daikin):
//   node scripts/shop-daikin-split-2026-12.mjs                         # dry run: prints the plan
//   ADMIN_PANEL_CODE=… node scripts/shop-daikin-split-2026-12.mjs --apply [--retire-uv]
import { join, dirname } from 'path';
import { writeFileSync, existsSync, readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { build } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
const ANON = readFileSync(join(root, 'scripts/shop-update-2026-12.mjs'), 'utf-8').match(/eyJ[\w.-]+/)[0];
const SITE = 'https://www.khandelwaldistributors.com';
const apply = process.argv.includes('--apply');
const ADMIN = process.env.ADMIN_PANEL_CODE;
if (apply && !ADMIN) throw new Error('Set ADMIN_PANEL_CODE to apply.');
const headers = { apikey: ANON, Authorization: `Bearer ${ANON}` };
const inr = (n) => (n ? `₹${Number(n).toLocaleString('en-IN')}` : '-');
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const out = await build({
  stdin: { contents: `export * from './src/data/daikin-split.ts';`, resolveDir: root, loader: 'ts' },
  bundle: true, write: false, format: 'esm', platform: 'node', alias: { '@': join(root, 'src') }, logLevel: 'silent',
});
const d = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);

const res = await fetch(`${SUPABASE_URL}/rest/v1/products?brand=eq.Daikin&select=*`, { headers });
if (!res.ok) throw new Error(`Fetching products failed: ${res.status}`);
const rows = await res.json();

const pct = (m) => Math.round((1 - m.price / m.mrp) * 100);

function newRow(m, image) {
  const g = d.daikinSplitGroup(m);
  const tech = d.isFixedSpeed(m) ? 'Fixed Speed' : 'Inverter';
  const mode = d.isHeatPump(m) ? 'Cooling and Heating' : 'Cooling Only';
  const photos = [`${image}-square`, ...(m.label ? [`label-${m.label}`] : []), ...(m.oduDim ? [`odu-${m.oduDim.split(' ')[0]}`] : [])];
  return {
    name: `Daikin ${m.ton} Ton ${m.star} Star ${tech} ${d.isHeatPump(m) ? 'Hot & Cold ' : ''}Split AC (${m.model})`,
    model: m.model, series: m.model.slice(0, 4).replace(/\d/g, ''), brand: 'Daikin', tonnage: m.ton,
    price: m.price, original_price: m.mrp, discount_percent: pct(m), star_rating: 0, review_count: 0,
    features: [`${tech} Technology`, `${m.star} Star`, mode, ...(m.quiet ? [`Quiet from ${m.quiet} dB`] : []), ...(m.maxC ? [`Cools up to ${m.maxC} °C outside`] : [])],
    description: `${d.daikinSplitName(m)}. ${g.note} ${m.watts ? `Rated cooling ${m.watts} W, ISEER ${m.iseer}. ` : ''}Price includes GST. Supplied and installed by Khandelwal Distributors, Daikin Solution Plaza in Bareilly.`,
    specifications: { Technology: tech, Operation: mode, ...Object.fromEntries(d.daikinSpecs(m)) },
    image_urls: photos.map((p) => `${SITE}${d.DK_IMG}/${p}.webp`),
    is_available: true, is_featured: false, in_stock: true,
    energy_rating: String(m.star), warranty_years: 1,
    slug: `daikin-${m.id}`,
    seo_title: `Daikin ${m.model} ${m.ton} Ton ${m.star} Star Split AC Price`,
    seo_description: `Daikin ${m.model}, ${m.ton} ton ${m.star} star ${tech.toLowerCase()} split AC, at ${inr(m.price)} with GST. Supply and installation in Bareilly.`,
    ac_type: 'split',
  };
}

const updates = [];
const inserts = [];
const skipped = [];
for (const m of d.DAIKIN_SPLITS_PRICED) {
  const row = rows.find((r) => norm(r.model) === m.id);
  const image = d.daikinSplitImage(m);
  if (row) updates.push({ row, data: { price: m.price, original_price: m.mrp, discount_percent: pct(m) } });
  else if (image) inserts.push(newRow(m, image));
  else skipped.push(m.model);
}
const old = rows.filter((r) => r.ac_type === 'split' && /UV/.test(r.model) && r.in_stock);
const retire = process.argv.includes('--retire-uv') ? old : [];

console.log(`${apply ? 'APPLYING' : 'DRY RUN'}: ${rows.length} Daikin rows in the shop\n\nUpdate ${updates.length}:`);
for (const { row, data } of updates) console.log(`  ${row.model.padEnd(18)} ${inr(row.price)} → ${inr(data.price)}`);
console.log(`\nAdd ${inserts.length}:`);
for (const r of inserts) console.log(`  ${r.model.padEnd(16)} ${String(r.tonnage).padEnd(4)} ton  ${inr(r.price).padStart(10)}   ${r.slug}`);
console.log(`\nNo photo, not added (${skipped.length}): ${skipped.join(', ') || 'none'}`);
console.log(`\nOlder UV16 splits in stock: ${old.length}. ${retire.length ? 'They will be marked out of stock.' : 'Not touched.'}`);
const slugs = [...rows, ...inserts].map((r) => r.slug);
if (new Set(slugs).size !== slugs.length) throw new Error('Duplicate slugs');
if (!apply) { console.log('\nNothing written. Add --apply with ADMIN_PANEL_CODE set to write.'); process.exit(0); }

const backup = join(root, 'scripts/backup-daikin-split-2026-12.json');
if (!existsSync(backup)) writeFileSync(backup, JSON.stringify(rows, null, 2));
let ok = 0;
const fail = [];
const send = async (label, action, body) => {
  const r = await fetch(`${SUPABASE_URL}/functions/v1/admin-products`, { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ admin_code: ADMIN, action, ...body }) });
  const json = await r.json().catch(() => ({}));
  if (!r.ok || json.error) fail.push(`${label}: ${r.status} ${json.error ?? ''}`);
  else ok++;
};
const now = new Date().toISOString();
for (const { row, data } of updates) await send(row.model, 'update', { id: row.id, data: { ...data, updated_at: now } });
for (const r of retire) await send(r.model, 'update', { id: r.id, data: { in_stock: false, updated_at: now } });
for (const r of inserts) await send(r.model, 'insert', { data: r });
console.log(`\nDone: ${ok} written, ${fail.length} failed.`);
fail.forEach((f) => console.log(`  ✗ ${f}`));
if (fail.length) process.exitCode = 1;
