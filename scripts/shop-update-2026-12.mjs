// One-off shop update, December 2026:
//   1. Add the priced models the product pages list but the shop lacked:
//      Daikin cassettes (src/data/cassette.ts, list w.e.f. 1 Oct 2026, set MRP × 1.18)
//      and Haier towers (src/data/floor-standing.ts, Haier MRP incl. GST).
//   2. Raise every Midea price (price and original_price) by 10 %.
//   3. Remove all Amstrad products (a backup of the rows is written first).
//   4. Refresh updated_at ("last updated") on every remaining product.
//
// Usage:
//   node scripts/shop-update-2026-12.mjs                         # dry run: prints the plan
//   ADMIN_PANEL_CODE=… node scripts/shop-update-2026-12.mjs --apply
//
// Writes go through the admin-products edge function, which checks ADMIN_PANEL_CODE.
import { join, dirname } from 'path';
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';

const SUPABASE_URL = 'https://jjfwpspbwbytxbfljmcz.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqZndwc3Bid2J5dHhiZmxqbWN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5OTUwMDMsImV4cCI6MjA3MjU3MTAwM30.caeCFkeweNvklgOJMvpoi_3hNf-lL8sTfEP5dJ8RHhU';
const SITE = 'https://www.khandelwaldistributors.com';
const GST = 0.18;
const MIDEA_RAISE = 1.1;

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apply = process.argv.includes('--apply');
const ADMIN = process.env.ADMIN_PANEL_CODE;
if (apply && !ADMIN) throw new Error('Set ADMIN_PANEL_CODE to apply.');

async function loadData() {
  const { build } = await import('esbuild');
  const out = await build({
    stdin: {
      contents: `export { CAS_MODELS, casFamilyOf, casSetMrp, SHAPES } from './src/data/cassette.ts';
                 export { TOWERS } from './src/data/floor-standing.ts';`,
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

const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };
async function fetchAll() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*&limit=2000`, { headers });
  if (!res.ok) throw new Error(`Fetching products failed: ${res.status} ${await res.text()}`);
  return res.json();
}
async function admin(action, body) {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/admin-products`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ admin_code: ADMIN, action, ...body }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(`${action} failed: ${res.status} ${json.error ?? ''}`);
  return json;
}

const KW_PER_TR = 3.517;
const kwOf = (tr) => Math.round(tr * KW_PER_TR * 100) / 100;
const fmtTon = (tr) => (Math.round(tr * 10) / 10).toString();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

/* ── Published specs of the nearest AR/AV sibling ─────────────────────────────
 * Daikin India has not published spec sheets for the CV16 cassettes yet. Each one shares its body,
 * panel and (where noted) outdoor unit with an AR/AV model whose table is on daikinindia.com
 * (fetched December 2026); the client approved using those figures. Efficiency figures (ISEER,
 * star, power draw) are left out: they differ between versions, and the price list gives the star.
 */
const ROUND_IN_SMALL = { cfm: '1218/1095/971/848/706', m3: '34.5/31/27.5/24/20', db: '45/41.5/38/35/32.5', dims: '298 × 840 × 840', kg: 25 };
const ROUND_IN_BIG = { cfm: '1288/1165/1024/882/741', m3: '36.5/33/29/25/21', db: '46/43/40/36/32.5', dims: '298 × 840 × 840', kg: 25 };
const ROUND_PANEL_SPEC = { panelDims: '50 × 950 × 950', panelKg: 5.5, drain: 'VP25 (I.D. 25, O.D. 32 mm)' };
const SIBLINGS = {
  fcmf100cv16: { ref: 'FCMF100ARV169 + RZMF100BRV169', cap: '10.51 (5.0~11.2)', indoor: ROUND_IN_SMALL, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 2.8, db: 51, dims: '990 × 940 × 320', kg: 57, range: '21 ~ 52', liquid: '9.52', gas: '15.88', len: 50, lift: 30 } },
  fcmf125cv16: { ref: 'FCMF125ARV169 + RZMF125BRV169', cap: '12.5 (5.7~14.0)', indoor: ROUND_IN_BIG, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 3.1, db: 55, dims: '990 × 940 × 320', kg: 69, range: '21 ~ 52', liquid: '9.52', gas: '15.88', len: 50, lift: 30 } },
  fcmf140cv169: { ref: 'FCMF140ARV169 + RZMF140BRV169', cap: '14.0 (6.2~15.5)', indoor: ROUND_IN_BIG, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 3.1, db: 55, dims: '990 × 940 × 320', kg: 69, range: '21 ~ 52', liquid: '9.52', gas: '15.88', len: 50, lift: 30 } },
  'fcmf125cv16-3ph': { ref: 'FCMF125ARV169 + RZMF125BRY169', cap: '12.5 (5.7~14.0)', indoor: ROUND_IN_BIG, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 3.1, db: 55, dims: '990 × 940 × 320', kg: 69, range: '21 ~ 52', liquid: '9.52', gas: '15.88', len: 50, lift: 30 } },
  'fcmf140cv169-3ph': { ref: 'FCMF140ARV169 + RZMF140BRY169', cap: '14.0 (6.2~15.5)', indoor: ROUND_IN_BIG, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 3.1, db: 55, dims: '990 × 940 × 320', kg: 69, range: '21 ~ 52', liquid: '9.52', gas: '15.88', len: 50, lift: 30 } },
  fcfq100cv16: { ref: 'FCVFQ100AV16 + RZVFQ100AV16', cap: '10.5 (5.0~10.5)',
    indoor: { cfm: '1218/1095/971/848/706', m3: '34.5/31/27.5/24/20', db: '46/43.5/40/37/34.5', dims: '298 × 840 × 840', kg: 25 }, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 1.3, db: 52, dims: '695 × 930 × 350', kg: 48.5, range: '19 ~ 50', liquid: '9.52', gas: '15.88', len: 30, lift: 30 } },
  fcfq125cv16: { ref: 'FCVFQ125AV16 + RZVFQ125AY16', cap: '12.5 (5.7~12.5)',
    indoor: { cfm: '1288/1165/1025/883/742', m3: '36.5/33/29/25/21', db: '47/44/42/39/35.5', dims: '298 × 840 × 840', kg: 25 }, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 2.1, db: 55, dims: '990 × 940 × 320', kg: 66, range: '19 ~ 50', liquid: '9.52', gas: '15.88', len: 30, lift: 30 } },
  fcfq140cv16: { ref: 'FCVFQ140AV16 + RZVFQ140AY16', cap: '14.0 (6.2~14.0)',
    indoor: { cfm: '1288/1165/1025/883/742', m3: '36.5/33/29/25/21', db: '47/44/42/39/35.5', dims: '298 × 840 × 840', kg: 25 }, ...ROUND_PANEL_SPEC,
    out: { comp: 'Hermetically sealed swing', charge: 2.1, db: 55, dims: '990 × 940 × 320', kg: 66, range: '19 ~ 50', liquid: '9.52', gas: '15.88', len: 30, lift: 30 } },
  fcqf18cv16: { ref: 'FCQF18ARV16 + RGVF18ASV16', cap: '5.3',
    indoor: { cfm: '812/742/653/565/477', m3: '23/21/18.5/16/13.5', db: '37/34.5/32/29.5/27.5', dims: '256 × 840 × 840', kg: 22 }, ...ROUND_PANEL_SPEC,
    out: { comp: 'Rotary', charge: 1.09, db: 56, dims: '595 × 845 × 300', kg: 40, range: '19 ~ 48', liquid: '6.35', gas: '12.7', len: 20, lift: 10 } },
  fcqf42cv16: { ref: 'FCQF42ARV16 + RGVF42ASY16', cap: '12.31',
    indoor: { cfm: '1288/1165/1024/882/742', m3: '36.5/33/29/25/21', db: '46/43/40/36/32.5', dims: '298 × 840 × 840', kg: 25 }, ...ROUND_PANEL_SPEC,
    out: { comp: 'Rotary', charge: 2.8, db: 58, dims: '990 × 940 × 320', kg: 74, range: '19 ~ 48', liquid: '9.5', gas: '15.9', len: 30, lift: 15 } },
  fcqf48crv16: { ref: 'FCQF48ARV16 + RGVF48ASY16', cap: '14.0',
    indoor: { cfm: '1288/1165/1024/882/742', m3: '36.5/33/29/25/21', db: '46/43/40/36/32.5', dims: '298 × 840 × 840', kg: 25 }, ...ROUND_PANEL_SPEC,
    out: { comp: 'Rotary', charge: 3.1, db: 60, dims: '990 × 940 × 320', kg: 74, range: '19 ~ 48', liquid: '9.5', gas: '15.9', len: 30, lift: 15 } },
  fkcf71crv16: { ref: 'FKCAQ71AV16 + RZVFQ71ARV16', cap: '7.0 (2.06~7.0)',
    indoor: { cfm: '635/587/540/491/443', m3: '18/16.6/15.3/13.9/12.5', db: '48/46/44/42/40', dims: '145 × 1210 × 523', kg: 20 },
    panelDims: '41 × 1390 × 595', panelKg: 6.6, drain: 'VP25 (I.D. 25, O.D. 32 mm)',
    out: { comp: 'Hermetically sealed swing', charge: 1.04, db: 54, dims: '595 × 845 × 300', kg: 39, range: '21 ~ 50', liquid: '6.35', gas: '15.88', len: 20, lift: 15 } },
  // Heat-pump 1-way units: only the indoor body and panel match the cooling-only FKCAQ.
  fkaq50av16: { ref: 'FKCAQ50AV16 (indoor unit and panel only)',
    indoor: { cfm: '436/410/379/364/348', m3: '12.3/11.6/10.7/10.3/9.8', db: '38/36/35/34/33', dims: '145 × 1210 × 523', kg: 20 },
    panelDims: '41 × 1390 × 595', panelKg: 6.6, drain: 'VP25 (I.D. 25, O.D. 32 mm)' },
  fkca71crv16: { ref: 'FKCAQ71AV16 (indoor unit and panel only)',
    indoor: { cfm: '635/587/540/491/443', m3: '18/16.6/15.3/13.9/12.5', db: '48/46/44/42/40', dims: '145 × 1210 × 523', kg: 20 },
    panelDims: '41 × 1390 × 595', panelKg: 6.6, drain: 'VP25 (I.D. 25, O.D. 32 mm)' },
};

function siblingSpecs(id) {
  const s = SIBLINGS[id];
  if (!s) return {};
  return {
    ...(s.cap ? { 'Cooling Capacity Rated (min~max) (kW)': s.cap } : {}),
    'Indoor Airflow H/HM/M/ML/L (cfm)': s.indoor.cfm,
    'Indoor Airflow H/HM/M/ML/L (m³/min)': s.indoor.m3,
    'Indoor Sound H/HM/M/ML/L (dB(A))': s.indoor.db,
    'Indoor Unit Dimensions H × W × D (mm)': s.indoor.dims,
    'Indoor Unit Weight (kg)': s.indoor.kg,
    'Panel Dimensions H × W × D (mm)': s.panelDims,
    'Panel Weight (kg)': s.panelKg,
    'Drain Connection': s.drain,
    ...(s.out
      ? {
          'Outdoor Compressor': s.out.comp,
          'Refrigerant Charge (kg)': s.out.charge,
          'Outdoor Sound (dB(A))': s.out.db,
          'Outdoor Unit Dimensions H × W × D (mm)': s.out.dims,
          'Outdoor Unit Weight (kg)': s.out.kg,
          'Operating Range (°C DB)': s.out.range,
          'Liquid Pipe (mm)': s.out.liquid,
          'Gas Pipe (mm)': s.out.gas,
          'Max Piping Length (m)': s.out.len,
          'Max Height Difference (m)': s.out.lift,
        }
      : {}),
    'Spec Reference': `Daikin India published data for ${s.ref}, which shares this model's body. Daikin has not yet published this model's own sheet`,
  };
}

/* ── New cassette rows ───────────────────────────────────────────────────── */
function cassetteRow(d, m, takenSlugs) {
  const f = d.casFamilyOf(m);
  const shape = d.SHAPES[f.shape];
  const remote = f.remotes.find((r) => r.id === 'wireless') ?? f.remotes[0];
  const setMrp = d.casSetMrp(m, remote);
  const price = Math.round(setMrp * (1 + GST));
  const ton = fmtTon(m.tr);
  const tech = f.inverter ? 'Inverter' : 'Fixed Speed';
  const mode = f.heatPump ? 'Heat Pump' : 'Cooling Only';
  const remoteText = remote ? `${remote.label} (${remote.parts})` : 'Wireless remote included';
  const phaseText = m.phase === 3 ? '3 Phase' : 'Single Phase';
  // The slug is fixed in src/data/cassette.ts so the cassette page links to the new listing.
  const slug = m.slug;
  if (!slug || takenSlugs.has(slug)) throw new Error(`No free slug for ${m.model} in src/data/cassette.ts`);
  const series = f.name.replace(' · ', ' ');
  const NICE = { round: 'Round Flow', compact: 'Compact Multi-Flow', oneway: '1-Way', surround: 'Surround Flow' };
  const name = `Daikin ${ton} Ton ${m.star} Star ${tech} ${NICE[f.shape]} Cassette AC${f.heatPump ? ' (Hot & Cold)' : ''}${m.phase === 3 ? ' 3 Phase' : ''} (${m.model})`;
  const features = [
    `${tech} Technology`,
    `${m.star} Star Energy Rating`,
    f.heatPump ? 'Cooling and Heating (Heat Pump)' : 'Cooling Only',
    `${shape.flow}`,
    remote ? `${remote.label} included in this set` : 'Wireless Remote Included',
    `Decoration panel ${f.panel.model} (${f.panel.size}) included`,
    'R32 Refrigerant',
    phaseText,
  ];
  return {
    name,
    model: m.model,
    series,
    brand: 'Daikin',
    tonnage: Math.round(m.tr * 100) / 100,
    price,
    original_price: price,
    discount_percent: 0,
    star_rating: 0,
    review_count: 0,
    features,
    description:
      `Daikin ${f.name} ${shape.label.toLowerCase()} cassette, ${ton} TR (about ${kwOf(m.tr)} kW), ${m.star}-star ${tech.toLowerCase()}, ${mode.toLowerCase()}, ${phaseText.toLowerCase()} outdoor unit. ` +
      `${f.note}. The set is indoor unit ${m.model}, outdoor unit ${m.outdoor}, panel ${f.panel.model}` +
      (remote ? ` and ${remote.label.toLowerCase()} ${remote.parts}` : ', remote included') +
      `. Price is Daikin list MRP (w.e.f. 1 October 2026) of ${inr(setMrp)} plus 18% GST.`,
    specifications: {
      type: 'cassette',
      brand: 'Daikin',
      model: m.model,
      series,
      tonnage: Math.round(m.tr * 100) / 100,
      'Cooling Capacity (kW, nominal)': kwOf(m.tr),
      'Cooling / Heating': mode,
      Compressor: tech,
      'BEE Star Rating': `${m.star} Star`,
      refrigerant: 'R32',
      phase: phaseText,
      indoor_model: m.model,
      outdoor_model: m.outdoor,
      'Panel Model': f.panel.model,
      'Panel Size': f.panel.size,
      'Panel Type': shape.label,
      'Airflow Pattern': shape.flow,
      'Body Size': shape.body,
      'Ceiling Void Needed': `${shape.void} mm`,
      ...siblingSpecs(m.id),
      Remote: remoteText,
      'Indoor Unit MRP (₹, excl. GST)': m.mrp.indoor,
      'Outdoor Unit MRP (₹, excl. GST)': m.mrp.outdoor,
      'Panel MRP (₹, excl. GST)': f.panel.mrp,
      ...(remote ? { 'Remote MRP (₹, excl. GST)': remote.mrp } : {}),
      'Price List': 'Daikin India, w.e.f. 1 October 2026',
    },
    image_urls: [`${SITE}${f.image}`],
    is_available: true,
    is_featured: false,
    energy_rating: String(m.star),
    warranty_years: 1,
    slug,
    seo_title: `Daikin ${f.name} ${ton} Ton ${m.star} Star Cassette AC - ${m.model}`.slice(0, 70),
    seo_description: `Buy Daikin ${m.model} ${ton} ton ${m.star} star ${tech.toLowerCase()} ${shape.label.toLowerCase()} cassette AC in Bareilly. Set with panel${remote ? ' and ' + remote.label.toLowerCase() : ''} at ${inr(price)} incl. GST. Installation by Khandelwal Distributors.`,
    ac_type: 'cassette',
    in_stock: true,
  };
}

/* ── New Haier tower rows ────────────────────────────────────────────────── */
function haierRow(t) {
  const tech = t.inverter ? 'Inverter' : 'Fixed Speed';
  const mode = t.heatPump ? 'Heat Pump' : 'Cooling Only';
  const dims = (x) => `${x.w} × ${x.d} × ${x.h} mm (W × D × H)`;
  const name = `Haier ${t.tr} Ton ${tech} Tower AC${t.heatPump ? ' (Hot & Cold)' : ''} (${t.indoor})`;
  const spec = {
    type: 'tower',
    brand: 'Haier',
    model: t.indoor,
    series: t.series,
    tonnage: t.tr,
    'Cooling Capacity (kW, nominal)': kwOf(t.tr),
    'Cooling / Heating': mode,
    Compressor: tech,
    ...(t.iseer ? { ISEER: t.iseer } : {}),
    refrigerant: t.refrigerant.replace('-', ''),
    phase: t.phase === 3 ? '3 Phase' : 'Single Phase',
    indoor_model: t.indoor,
    outdoor_model: t.outdoor,
    ...(t.airflowCfm ? { 'Indoor Airflow (CFM)': t.airflowCfm } : {}),
    ...(t.indoorDb ? { 'Indoor Sound (H/M/L, dB(A))': t.indoorDb } : {}),
    ...(t.outdoorDb ? { 'Outdoor Sound (dB(A))': t.outdoorDb } : {}),
    'Indoor Dimensions': dims(t.indoorDims),
    ...(t.indoorKg ? { 'Indoor Weight (kg)': t.indoorKg } : {}),
    ...(t.outdoorDims ? { 'Outdoor Dimensions': dims(t.outdoorDims) } : {}),
    ...(t.outdoorKg ? { 'Outdoor Weight (kg)': t.outdoorKg } : {}),
    ...(t.pipe ? { 'Max Pipe Length (m)': t.pipe.length, 'Max Height Difference (m)': t.pipe.lift } : {}),
    ...(t.ambient ? { 'Operating Ambient': t.ambient } : {}),
    'Price Basis': "Haier MRP as listed on haier.com/in (inclusive of taxes), December 2026",
  };
  const features = [
    `${tech} Technology`,
    t.heatPump ? 'Cooling and Heating (Heat Pump)' : 'Cooling Only',
    `${t.tr} TR from one floor-standing unit`,
    `${t.refrigerant} Refrigerant`,
    t.phase === 3 ? '3 Phase Outdoor Unit' : 'Single Phase',
    ...(t.airflowCfm ? [`${t.airflowCfm.toLocaleString('en-IN')} CFM Airflow`] : []),
    ...(t.pipe ? [`Up to ${t.pipe.length} m Pipe Run`] : []),
    ...(t.ambient ? [`Operating range ${t.ambient}`] : []),
  ];
  return {
    name,
    model: t.indoor,
    series: t.series,
    brand: 'Haier',
    tonnage: t.tr,
    price: t.brandMrp,
    original_price: t.brandMrp,
    discount_percent: 0,
    star_rating: 0,
    review_count: 0,
    features,
    description:
      `Haier ${t.series}: ${t.tr} TR (about ${kwOf(t.tr)} kW) ${tech.toLowerCase()} floor-standing tower AC, ${mode.toLowerCase()}, ${t.refrigerant}, ` +
      `${t.phase === 3 ? 'three-phase' : 'single-phase'} outdoor unit ${t.outdoor}. For halls, showrooms, banquet spaces and lobbies where a ceiling unit is not practical. ` +
      `Price is Haier's MRP including GST. Supplied and installed by Khandelwal Distributors, Haier dealers in Bareilly.`,
    specifications: spec,
    image_urls: [`${SITE}${t.image}`],
    is_available: true,
    is_featured: t.tr === 8,
    energy_rating: 'N/A',
    warranty_years: 1,
    slug: t.slug ?? `haier-${t.tr}-ton-tower-ac-${slugify(t.indoor)}`,
    seo_title: `Haier ${t.tr} Ton ${tech} Tower AC - ${t.indoor}`,
    seo_description: `Buy Haier ${t.indoor} ${t.tr} ton ${tech.toLowerCase()} tower AC${t.heatPump ? ' with heating' : ''} in Bareilly at ${inr(t.brandMrp)} MRP incl. GST. Supply and installation by Haier dealers Khandelwal Distributors.`,
    ac_type: 'tower',
    in_stock: true,
  };
}

async function main() {
  const d = await loadData();
  const rows = await fetchAll();
  const slugs = new Set(rows.map((r) => r.slug));
  const hasModel = (brand, model, outdoor) =>
    rows.some((r) => r.brand === brand && r.model === model && (!outdoor || (r.specifications?.outdoor_model ?? outdoor) === outdoor));

  // 1. Inserts
  const inserts = [];
  for (const m of d.CAS_MODELS) {
    if ((m.slug && slugs.has(m.slug)) || hasModel('Daikin', m.model, m.outdoor)) continue;
    const row = cassetteRow(d, m, slugs);
    slugs.add(row.slug);
    inserts.push(row);
  }
  for (const t of d.TOWERS) {
    if (t.brand !== 'Haier' || !t.brandMrp || hasModel('Haier', t.indoor) || (t.slug && slugs.has(t.slug))) continue;
    inserts.push(haierRow(t));
  }

  // 2. Midea +10 %
  const midea = rows
    .filter((r) => r.brand === 'Midea')
    .map((r) => ({
      row: r,
      data: {
        price: Math.round(r.price * MIDEA_RAISE),
        ...(r.original_price ? { original_price: Math.round(r.original_price * MIDEA_RAISE) } : {}),
      },
    }));

  // 3. Amstrad removal
  const amstrad = rows.filter((r) => /amstrad/i.test(r.brand));

  // 4. Touch the rest
  const now = new Date().toISOString();
  const touch = rows.filter((r) => !/amstrad/i.test(r.brand) && r.brand !== 'Midea');

  console.log(`\n${apply ? 'APPLYING' : 'DRY RUN'}: ${rows.length} products in the shop\n`);
  console.log(`1. Add ${inserts.length} products:`);
  for (const r of inserts) console.log(`   + ${r.slug.padEnd(48)} ${inr(r.price).padStart(11)}  ${r.name}`);
  console.log(`\n2. Midea +10 % on ${midea.length} products:`);
  for (const { row, data } of midea)
    console.log(`   ${row.model.padEnd(18)} ${inr(row.price).padStart(10)} → ${inr(data.price).padStart(10)}   MRP ${inr(row.original_price ?? 0)} → ${inr(data.original_price ?? 0)}`);
  console.log(`\n3. Remove ${amstrad.length} Amstrad products:`);
  for (const r of amstrad) console.log(`   - ${r.slug}`);
  console.log(`\n4. Refresh "last updated" on ${touch.length} other products (Midea rows refresh with their price change).`);

  if (process.argv.includes('--show')) for (const r of inserts.filter((x) => x.slug === process.argv[process.argv.indexOf('--show') + 1])) console.log(JSON.stringify(r, null, 1));
  if (!apply) {
    console.log('\nNothing written. Run with ADMIN_PANEL_CODE=… and --apply to make these changes.');
    return;
  }

  const backup = join(root, `scripts/backup-amstrad-${now.slice(0, 10)}.json`);
  writeFileSync(backup, JSON.stringify(amstrad, null, 2));
  console.log(`\nBacked up Amstrad rows to ${backup}`);

  let ok = 0;
  const fail = [];
  const run = async (label, fn) => {
    try { await fn(); ok++; } catch (e) { fail.push(`${label}: ${e.message}`); }
  };
  for (const r of inserts) await run(`insert ${r.slug}`, () => admin('insert', { data: r }));
  for (const { row, data } of midea) await run(`midea ${row.slug}`, () => admin('update', { id: row.id, data: { ...data, updated_at: now } }));
  for (const r of amstrad)
    await run(`delete ${r.slug}`, async () => {
      try {
        await admin('delete', { id: r.id });
      } catch (e) {
        // Rows referenced by past orders cannot be deleted: hide them from the shop instead.
        await admin('update', { id: r.id, data: { is_available: false, in_stock: false } });
        console.log(`   ${r.slug}: kept (linked to an order) but hidden from the shop`);
      }
    });
  for (const r of touch) await run(`touch ${r.slug}`, () => admin('update', { id: r.id, data: { updated_at: now } }));

  console.log(`\nDone: ${ok} changes made, ${fail.length} failed.`);
  for (const f of fail) console.log(`   ✗ ${f}`);
  if (fail.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
