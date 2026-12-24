// Godrej shop update: adds the priced models from src/data/godrej-models.ts and updates matching rows.
// Models without a photo are skipped. Older Godrej rows are left alone.
//
// Usage (deploy the site first: rows use images from /img/godrej):
//   node scripts/shop-godrej-2026-12.mjs                         # dry run: prints the plan
//   ADMIN_PANEL_CODE=… node scripts/shop-godrej-2026-12.mjs --apply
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
  stdin: { contents: `export * from './src/data/godrej.ts';`, resolveDir: root, loader: 'ts' },
  bundle: true, write: false, format: 'esm', platform: 'node', alias: { '@': join(root, 'src') }, logLevel: 'silent',
});
const d = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);

const res = await fetch(`${SUPABASE_URL}/rest/v1/products?brand=eq.Godrej&select=*`, { headers });
if (!res.ok) throw new Error(`Fetching products failed: ${res.status}`);
const rows = await res.json();

// Photos of the same panel for models that Godrej's website does not show.
const PHOTO = { hic18v3tgwatk4: 'hic18v3tgwatkiot4', hic18z3tggaal: 'hic12z3thgaal' };
// Existing rows with a shortened model name.
const ROW = { cfc36ftc24ya: '36ftc2' };
const NOUN = { split: 'Split AC', window: 'Window AC', cassette: 'Cassette AC', tower: 'Tower AC' };
const pct = (m) => (m.mrp ? Math.round((1 - m.price / m.mrp) * 100) : 0);

function newRow(m, image) {
  const g = d.godrejGroup(m);
  const tech = d.isFixedSpeed(m) ? 'Fixed Speed' : 'Inverter';
  const noun = NOUN[g.kind];
  return {
    name: `Godrej ${m.ton} Ton ${m.star} Star ${tech} ${noun}${m.finish ? `, ${m.finish}` : ''} (${m.model})`,
    model: m.model, series: g.name, brand: 'Godrej', tonnage: m.ton,
    price: m.price, original_price: m.mrp ?? m.price, discount_percent: pct(m), star_rating: 0, review_count: 0,
    features: [`${tech} Technology`, `${m.star} Star`, 'R32 Refrigerant', ...(m.smart ? ['App and voice control'] : []), ...(m.note ? [m.note] : [])],
    description: `${d.godrejName(m)}. ${g.note} ${m.watts ? `Rated cooling ${m.watts} W, ISEER ${m.iseer}. ` : ''}Price includes GST. Supplied and installed by Khandelwal Distributors, Bareilly.`,
    specifications: {
      Technology: tech, Refrigerant: 'R32',
      ...(m.watts ? { 'Rated Cooling Capacity (W)': m.watts } : {}),
      ...(m.iseer ? { ISEER: m.iseer } : {}),
      ...(m.units ? { 'Electricity (units a year, 1600 hours)': m.units } : {}),
      ...(m.quiet ? { 'Quietest Indoor Sound (dB)': m.quiet } : {}),
      ...(m.finish ? { Finish: m.finish } : {}),
    },
    image_urls: [`${SITE}${d.godrejImage(image)}`],
    is_available: true, is_featured: false, in_stock: true,
    energy_rating: String(m.star), warranty_years: 1,
    slug: `godrej-${String(m.ton).replace('.', '-')}-ton-${g.kind}-${m.id}`,
    seo_title: `Godrej ${m.model} ${m.ton} Ton ${m.star} Star ${noun} Price`,
    seo_description: `Godrej ${m.model}, ${m.ton} ton ${m.star} star ${tech.toLowerCase()} ${noun}, at ${inr(m.price)} with GST. Supply and installation in Bareilly.`,
    ac_type: g.kind,
  };
}

const updates = [];
const inserts = [];
const skipped = [];
for (const m of d.GODREJ_PRICED) {
  const row = rows.find((r) => norm(r.model) === (ROW[m.id] ?? norm(m.model)));
  const image = m.image ?? PHOTO[m.id];
  if (row) updates.push({ row, data: { price: m.price, original_price: m.mrp ?? m.price, discount_percent: pct(m) } });
  else if (image) inserts.push(newRow(m, image));
  else skipped.push(m.model);
}

console.log(`${apply ? 'APPLYING' : 'DRY RUN'}: ${rows.length} Godrej rows in the shop\n\nUpdate ${updates.length}:`);
for (const { row, data } of updates) console.log(`  ${row.model.padEnd(18)} ${inr(row.price)} → ${inr(data.price)}`);
console.log(`\nAdd ${inserts.length}:`);
for (const r of inserts) console.log(`  ${r.ac_type.padEnd(9)} ${r.model.padEnd(20)} ${inr(r.price).padStart(10)}   ${r.slug}`);
console.log(`\nNo photo, not added: ${skipped.join(', ') || 'none'}`);
if (new Set(inserts.map((r) => r.slug)).size !== inserts.length) throw new Error('Duplicate slugs');
if (!apply) { console.log('\nNothing written. Add --apply with ADMIN_PANEL_CODE set to write.'); process.exit(0); }

const backup = join(root, 'scripts/backup-godrej-2026-12.json');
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
