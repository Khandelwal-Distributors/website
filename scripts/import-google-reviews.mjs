// Import Google reviews into src/data/google-reviews.json for the homepage carousel.
//
// Source: the listing owner's own export, in the Business Profile reviews format, either
//   - Google Takeout → "Google Business Profile" → …/location-…/reviews.json (one per store), or
//   - a saved response from the Business Profile API (accounts.locations.reviews.list).
//
// Usage:
//   node scripts/import-google-reviews.mjs --bareilly path/to/reviews.json [--shahjahanpur path/to/reviews.json]
//
// Each run replaces the file with exactly what the exports contain: reviews are copied as written,
// never edited.
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const STARS = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

const args = process.argv.slice(2);
const inputs = [];
for (let i = 0; i < args.length; i += 2) {
  const store = { '--bareilly': 'Bareilly', '--shahjahanpur': 'Shahjahanpur' }[args[i]];
  if (!store || !args[i + 1]) {
    console.error('Usage: node scripts/import-google-reviews.mjs --bareilly reviews.json [--shahjahanpur reviews.json]');
    process.exit(1);
  }
  inputs.push({ store, path: args[i + 1] });
}
if (!inputs.length) {
  console.error('Usage: node scripts/import-google-reviews.mjs --bareilly reviews.json [--shahjahanpur reviews.json]');
  process.exit(1);
}

/** Google appends a machine translation to some reviews: keep the customer's own words only. */
const original = (text) => {
  const m = text.match(/\(Original\)\s*([\s\S]*)$/);
  if (m) return m[1].trim();
  return text.replace(/\s*\(Translated by Google\)[\s\S]*$/, '').trim();
};

const reviews = [];
for (const { store, path } of inputs) {
  const json = JSON.parse(readFileSync(path, 'utf-8'));
  const list = Array.isArray(json) ? json : json.reviews ?? [];
  let kept = 0;
  for (const r of list) {
    const rating = typeof r.starRating === 'number' ? r.starRating : STARS[r.starRating];
    const text = original(r.comment ?? '');
    if (!rating || !text) continue; // star-only reviews have nothing to show
    reviews.push({
      id: r.name ?? r.reviewId,
      author: (r.reviewer?.displayName ?? 'Google user').trim(),
      rating,
      text,
      date: r.updateTime ?? r.createTime,
      store,
      ...(r.reviewReply?.comment ? { reply: original(r.reviewReply.comment) } : {}),
    });
    kept++;
  }
  console.log(`${store}: ${list.length} reviews in the export, ${kept} with text.`);
}

reviews.sort((a, b) => String(b.date).localeCompare(String(a.date)));
const out = {
  source: 'Google Business Profile export (owner), imported with scripts/import-google-reviews.mjs',
  importedAt: new Date().toISOString(),
  reviews,
};
writeFileSync(join(root, 'src/data/google-reviews.json'), JSON.stringify(out, null, 2) + '\n');
const five = reviews.filter((r) => r.rating === 5 && r.text.length >= 60 && r.text.length <= 420).length;
console.log(`Wrote ${reviews.length} reviews; ${five} qualify for the homepage carousel.`);
