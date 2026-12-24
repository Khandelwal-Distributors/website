// Mitsubishi Heavy shop update (user, 2026-12-24): prices follow the current IAPL price lists,
// GST included, at 12% below MRP. Data: src/data/mitsubishi.ts.
//   1. Updates price, MRP and discount on the existing Mitsubishi Heavy rows.
//      SRK71ZR is "coming soon" on the list, so it is also marked out of stock.
//   2. Adds the other models on the lists: wall split, cassette and ductable. The shop has no
//      "ceiling suspended" type, so those stay on the brand page. "Coming soon" models are not added.
//
// Usage (deploy the site first: new rows use images from /img/mitsubishi):
//   node scripts/shop-mitsubishi-2026-12.mjs                         # dry run: prints the plan
//   ADMIN_PANEL_CODE=… node scripts/shop-mitsubishi-2026-12.mjs --apply
import { join, dirname } from 'path';
import { writeFileSync, existsSync, readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { build } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
// The public anon key, shared with the other shop scripts.
const ANON = readFileSync(join(root, 'scripts/shop-update-2026-12.mjs'), 'utf-8').match(/eyJ[\w.-]+/)[0];
const SITE = 'https://www.khandelwaldistributors.com';
const apply = process.argv.includes('--apply');
const ADMIN = process.env.ADMIN_PANEL_CODE;
if (apply && !ADMIN) throw new Error('Set ADMIN_PANEL_CODE to apply.');
const headers = { apikey: ANON, Authorization: `Bearer ${ANON}` };
const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const out = await build({
  stdin: { contents: `export * from './src/data/mitsubishi.ts';`, resolveDir: root, loader: 'ts' },
  bundle: true, write: false, format: 'esm', platform: 'node', alias: { '@': join(root, 'src') }, logLevel: 'silent',
});
const d = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);

const res = await fetch(`${SUPABASE_URL}/rest/v1/products?brand=eq.${encodeURIComponent('Mitsubishi Heavy')}&select=*`, { headers });
if (!res.ok) throw new Error(`Fetching products failed: ${res.status}`);
const rows = await res.json();

const TYPE = { wall: 'split', cassette: 'cassette', ductable: 'ductable' };
const NOUN = { wall: 'Split AC', cassette: 'Cassette AC', ductable: 'Ductable AC' };

function newRow(x) {
  const g = d.mhiGroup(x);
  const tech = g.inverter ? 'Inverter' : 'Fixed Speed';
  const mode = g.heat ? 'Cooling and Heating' : 'Cooling Only';
  const price = d.mhiPrice(x);
  const phase = x.phase === 3 ? '3 Phase' : 'Single Phase';
  const star = x.starYear === 2026 ? x.star : null;
  const name = `Mitsubishi Heavy ${x.ton} Ton ${star ? `${star} Star ` : ''}${tech} ${g.id === 'cas-oneway' ? '1-Way ' : ''}${NOUN[g.kind]} (${x.model})`;
  return {
    name, model: x.model, series: g.name, brand: 'Mitsubishi Heavy', tonnage: x.ton,
    price, original_price: x.mrp, discount_percent: d.MHI_DISCOUNT * 100, star_rating: 0, review_count: 0,
    features: [
      `${tech} Technology`, mode, `${x.refrigerant} Refrigerant`, phase,
      ...(x.range ? [`Capacity range ${x.range} ton`] : []),
      ...(x.reach ? [`Air reaches up to ${x.reach} m`] : []),
      ...(x.wifi ? ['Wi-Fi app control'] : []),
      'Wireless remote included',
    ],
    description: `${d.mhiName(x)}. ${g.note} ${x.watts ? `Rated cooling ${x.watts} W, ISEER ${x.iseer}. ` : ''}Priced 12% below the Mitsubishi Heavy MRP of ${inr(x.mrp)}, GST included. Supplied and installed by Khandelwal Distributors, authorised channel partner in Bareilly.`,
    specifications: {
      Technology: tech, Operation: mode, Refrigerant: x.refrigerant, 'Power Supply': phase, 'Indoor Model': x.model,
      ...(x.odu ? { 'Outdoor Model': x.odu } : {}),
      ...(x.range ? { 'Capacity Range (ton)': x.range } : {}),
      ...(x.watts ? { 'Rated Cooling Capacity (W)': x.watts } : {}),
      ...(x.iseer ? { ISEER: x.iseer } : {}),
      ...(x.star ? { [`BEE Star Rating (${x.starYear} label)`]: `${x.star} Star` } : {}),
      ...(x.area ? { 'Area Coverage (sq m)': `${x.area[0]} – ${x.area[1]}` } : {}),
      ...(x.airflow ? { 'Indoor Airflow (m³/h)': x.airflow } : {}),
      ...(x.quiet ? { 'Quietest Indoor Sound (dB)': x.quiet } : {}),
      ...(x.indoor ? { 'Indoor Unit H × W × D (mm)': x.indoor } : {}),
      'Price List': `Mitsubishi Heavy (IAPL Group), ${g.list}`,
    },
    image_urls: [`${SITE}${x.image}`],
    is_available: true, is_featured: false, in_stock: true,
    energy_rating: star ? String(star) : 'N/A',
    warranty_years: 1,
    slug: `mitsubishi-heavy-${String(x.ton).replace('.', '-')}-ton-${TYPE[g.kind]}-${x.id}`,
    seo_title: `Mitsubishi Heavy ${x.model} ${x.ton} Ton ${tech} ${NOUN[g.kind]} Price`,
    seo_description: `Mitsubishi Heavy ${x.model}, ${x.ton} ton ${tech.toLowerCase()} ${NOUN[g.kind]}, at ${inr(price)} with GST (12% below MRP). Supply and installation in Bareilly.`,
    ac_type: TYPE[g.kind],
  };
}

const updates = [];
const inserts = [];
for (const x of d.MHI_MODELS) {
  const row = rows.find((r) => norm(r.model) === norm(x.model));
  if (row) updates.push({ row, data: { price: d.mhiPrice(x), original_price: x.mrp, discount_percent: d.MHI_DISCOUNT * 100, ...(x.soon ? { in_stock: false } : {}) } });
  else if (!x.soon && TYPE[d.mhiGroup(x).kind]) inserts.push(newRow(x));
}
const unmatched = rows.filter((r) => !updates.some((u) => u.row.id === r.id));

console.log(`${apply ? 'APPLYING' : 'DRY RUN'}: ${rows.length} Mitsubishi Heavy rows in the shop\n\nUpdate ${updates.length}:`);
for (const { row, data } of updates) console.log(`  ${row.model.padEnd(18)} ${inr(row.price).padStart(10)} → ${inr(data.price).padStart(10)}   MRP ${inr(row.original_price)} → ${inr(data.original_price)}${data.in_stock === false ? '   out of stock (coming soon)' : ''}`);
console.log(`\nAdd ${inserts.length}:`);
for (const r of inserts) console.log(`  ${r.ac_type.padEnd(9)} ${r.model.padEnd(16)} ${inr(r.price).padStart(10)}   ${r.slug}`);
if (unmatched.length) console.log(`\nNot on any list, left alone: ${unmatched.map((r) => r.model).join(', ')}`);
if (new Set(inserts.map((r) => r.slug)).size !== inserts.length) throw new Error('Duplicate slugs');
if (!apply) { console.log('\nNothing written. Add --apply with ADMIN_PANEL_CODE set to write.'); process.exit(0); }

const backup = join(root, 'scripts/backup-mitsubishi-2026-12.json');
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
for (const r of inserts) await send(r.model, 'insert', { data: r });
console.log(`\nDone: ${ok} written, ${fail.length} failed.`);
fail.forEach((f) => console.log(`  ✗ ${f}`));
if (fail.length) process.exitCode = 1;
