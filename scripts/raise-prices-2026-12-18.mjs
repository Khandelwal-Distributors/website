// Raise every AC price in the shop by 10 % (user request, 18 Dec 2026).
// price and original_price both go up 10 %, so discount_percent stays right; updated_at is refreshed.
// A backup of the current prices is written to scripts/backup-prices-2026-12-18.json first.
//
// Usage:
//   node scripts/raise-prices-2026-12-18.mjs                          # dry run: prints the plan
//   ADMIN_PANEL_CODE=… node scripts/raise-prices-2026-12-18.mjs --apply
//
// Writes go through the admin-products edge function, which checks ADMIN_PANEL_CODE.
import { writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqZndwc3Bid2J5dHhiZmxqbWN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5OTUwMDMsImV4cCI6MjA3MjU3MTAwM30.caeCFkeweNvklgOJMvpoi_3hNf-lL8sTfEP5dJ8RHhU';
const RAISE = 1.1;

const backupPath = join(dirname(fileURLToPath(import.meta.url)), 'backup-prices-2026-12-18.json');
const apply = process.argv.includes('--apply');
const ADMIN = process.env.ADMIN_PANEL_CODE;
if (apply && !ADMIN) throw new Error('Set ADMIN_PANEL_CODE to apply.');

const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };
const r2 = (n) => Math.round(n * 100) / 100;

const res = await fetch(`${SUPABASE_URL}/rest/v1/products?select=id,slug,brand,ac_type,price,original_price&limit=2000`, { headers });
if (!res.ok) throw new Error(`Fetching products failed: ${res.status} ${await res.text()}`);
const rows = await res.json();

const plan = rows.map((r) => ({
  row: r,
  data: {
    price: r2(Number(r.price) * RAISE),
    ...(r.original_price ? { original_price: r2(Number(r.original_price) * RAISE) } : {}),
  },
}));

for (const { row, data } of plan.slice(0, 8)) console.log(`${row.slug}: ₹${row.price} → ₹${data.price}`);
console.log(`… ${plan.length} products in all (${[...new Set(rows.map((r) => r.ac_type))].join(', ')}).`);

if (!apply) {
  console.log('\nDry run. Add --apply with ADMIN_PANEL_CODE set to write.');
  process.exit(0);
}

// Never overwrite the first backup: a second run would otherwise save already-raised prices.
if (existsSync(backupPath)) throw new Error(`${backupPath} exists: prices may already be raised. Check before running again.`);
writeFileSync(backupPath, JSON.stringify(rows, null, 2));
console.log(`Backup written to ${backupPath}`);

const now = new Date().toISOString();
let ok = 0;
for (const { row, data } of plan) {
  const r = await fetch(`${SUPABASE_URL}/functions/v1/admin-products`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ admin_code: ADMIN, action: 'update', id: row.id, data: { ...data, updated_at: now } }),
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok || json.error) console.error(`✗ ${row.slug}: ${r.status} ${json.error ?? ''}`);
  else ok++;
}
console.log(`\nRaised ${ok} of ${plan.length} prices by 10 %.`);
