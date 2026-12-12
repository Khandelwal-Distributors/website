// Sync shop prices for Daikin ductables, cassettes and floor-standing units with the
// Daikin price list (w.e.f. 1 October 2026) held in src/data/ductable.ts and
// src/data/cassette.ts, so the shop and the product pages quote the same figures.
//
// The shop shows prices "inclusive of all taxes", so each product gets
//   price = original_price = set MRP × 1.18 (rounded), discount_percent = 0.
// The set is indoor + outdoor (+ panel) + the remote the listing describes
// ("with wireless remote" → wireless; otherwise wired).
//
// Usage:
//   node scripts/update-daikin-prices.mjs                    # dry run: prints the changes
//   ADMIN_PANEL_CODE=… node scripts/update-daikin-prices.mjs --apply
//
// Writes go through the admin-products edge function, which checks ADMIN_PANEL_CODE.
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqZndwc3Bid2J5dHhiZmxqbWN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5OTUwMDMsImV4cCI6MjA3MjU3MTAwM30.caeCFkeweNvklgOJMvpoi_3hNf-lL8sTfEP5dJ8RHhU';
const GST = 0.18;

// Floor-standing sets from the same list (FVFS + FGFS outdoor, remote included).
const FLOOR_STANDING = { FVFS24AV16: 54000 + 47600, FVFS36AV16: 54900 + 87700 };

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apply = process.argv.includes('--apply');

async function loadData() {
  const { build } = await import('esbuild');
  const out = await build({
    stdin: {
      contents: `export { DUCT_MODELS, familyOf, setMrp } from './src/data/ductable.ts';
                 export { CAS_MODELS, casFamilyOf, casSetMrp } from './src/data/cassette.ts';`,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    alias: { '@': join(root, 'src') },
    logLevel: 'silent',
  });
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
}

const pickRemote = (remotes, description) => {
  if (!remotes.length) return undefined;
  const wantWireless = /wireless/i.test(description ?? '');
  return remotes.find((r) => r.id === (wantWireless ? 'wireless' : 'wired')) ?? remotes[0];
};

async function main() {
  const d = await loadData();
  const listed = [
    ...d.DUCT_MODELS.filter((m) => m.slug && m.mrp).map((m) => ({ slug: m.slug, remotes: d.familyOf(m).remotes, mrp: (r) => d.setMrp(m, r) })),
    ...d.CAS_MODELS.filter((m) => m.slug).map((m) => ({ slug: m.slug, remotes: d.casFamilyOf(m).remotes, mrp: (r) => d.casSetMrp(m, r) })),
  ];
  const bySlug = new Map(listed.map((x) => [x.slug, x]));

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/products?select=id,slug,model,description,price,original_price,discount_percent&brand=eq.Daikin&ac_type=in.(ductable,cassette,tower)`,
    { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } },
  );
  if (!res.ok) throw new Error(`Fetching products failed: ${res.status} ${await res.text()}`);
  const rows = await res.json();

  const changes = [];
  const skipped = [];
  for (const row of rows) {
    let setMrp;
    let remoteLabel = '';
    const item = bySlug.get(row.slug);
    if (item) {
      const remote = pickRemote(item.remotes, row.description);
      setMrp = item.mrp(remote);
      remoteLabel = remote ? remote.id : 'incl.';
    } else if (FLOOR_STANDING[row.model]) {
      setMrp = FLOOR_STANDING[row.model];
      remoteLabel = 'incl.';
    } else {
      skipped.push(row.model);
      continue;
    }
    const price = Math.round(setMrp * (1 + GST));
    if (Number(row.price) === price && Number(row.original_price) === price && Number(row.discount_percent) === 0) continue;
    changes.push({ row, setMrp, price, remoteLabel });
  }

  const inr = (n) => `₹${Math.round(Number(n)).toLocaleString('en-IN')}`;
  console.log(`${rows.length} Daikin ductable/cassette/floor-standing products in the shop.`);
  console.log(`${changes.length} to update; ${skipped.length} not in the price list (left alone): ${skipped.join(', ') || 'none'}\n`);
  for (const c of changes) {
    console.log(
      `${c.row.model.padEnd(16)} remote ${c.remoteLabel.padEnd(8)} set MRP ${inr(c.setMrp).padStart(10)} → ${inr(c.price).padStart(10)} incl. GST` +
        `   (was ${inr(c.row.price)}, MRP ${inr(c.row.original_price)}, ${c.row.discount_percent}% off)`,
    );
  }

  if (!apply) {
    console.log('\nDry run. Re-run with ADMIN_PANEL_CODE=… and --apply to write these prices.');
    return;
  }
  const code = process.env.ADMIN_PANEL_CODE;
  if (!code) throw new Error('Set ADMIN_PANEL_CODE to apply.');
  let ok = 0;
  for (const c of changes) {
    const r = await fetch(`${SUPABASE_URL}/functions/v1/admin-products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ admin_code: code, action: 'update', id: c.row.id, data: { price: c.price, original_price: c.price, discount_percent: 0 } }),
    });
    if (!r.ok) {
      console.error(`✗ ${c.row.model}: ${r.status} ${await r.text()}`);
      if (r.status === 401) process.exit(1);
      continue;
    }
    ok++;
  }
  console.log(`\nUpdated ${ok} of ${changes.length}.`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
