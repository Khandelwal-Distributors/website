// Search title and description for a shop product. Used by the product page and by
// scripts/generate-meta-html.mjs, so the built HTML and the live page always agree.
export interface MetaProduct {
  name: string;
  model: string;
  brand: string;
  tonnage: number;
  price: number;
  energy_rating: string | null;
  ac_type: string;
  seo_title?: string | null;
  seo_description?: string | null;
}

export const TITLE_MAX = 60;
export const DESCRIPTION_MIN = 70;
export const DESCRIPTION_MAX = 160;

const TYPE_NAMES: Record<string, string> = {
  split: "Split AC",
  window: "Window AC",
  cassette: "Cassette AC",
  ductable: "Ductable AC",
  tower: "Tower AC",
  portable: "Portable AC",
};

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const has = (text: string, part: string) => squash(text).includes(squash(part));

/** "1.75 ton 3 star Split AC". The name carries the exact tonnage; the column is rounded. */
const facts = (p: MetaProduct) => {
  const ton = p.name.match(/([\d.]+)\s*ton/i)?.[1] ?? (p.tonnage ? String(p.tonnage) : null);
  const star = p.energy_rating?.match(/^[1-5]/)?.[0] ?? null;
  return { ton: ton && String(Number(ton)), star, type: TYPE_NAMES[p.ac_type] ?? "AC" };
};

/** A stored title is kept when it fits and names both the brand and the model. */
export const shopTitle = (p: MetaProduct): string => {
  // Some models come in single and 3-phase versions with the same model number.
  const phase = has(p.name, "3 phase") ? " 3 Phase" : "";
  if (p.seo_title && (!phase || has(p.seo_title, "3 phase")) && p.seo_title.length <= TITLE_MAX && has(p.seo_title, p.brand) && has(p.seo_title, p.model)) return p.seo_title;
  const { ton, star, type } = facts(p);
  const id = has(p.model, p.brand) ? p.model : `${p.brand} ${p.model}`;
  const t = ton ? ` ${ton} Ton` : "";
  const s = star ? ` ${star} Star` : "";
  const options = [`${id}${t}${s} ${type}${phase} Price`, `${id}${t}${s} ${type}${phase}`, `${id}${t} ${type}${phase}`, `${id} ${type}${phase}`];
  return options.find((o) => o.length <= TITLE_MAX) ?? id;
};

export const shopDescription = (p: MetaProduct): string => {
  const d = p.seo_description?.trim();
  if (d && d.length >= DESCRIPTION_MIN && d.length <= DESCRIPTION_MAX) return d;
  const { ton, star, type } = facts(p);
  const spec = [ton && `${ton} ton`, star && `${star} star`, type].filter(Boolean).join(" ");
  const id = has(p.model, p.brand) ? p.model : `${p.brand} ${p.model}`;
  const lead = `${id}, ${spec}, at ₹${Math.round(p.price).toLocaleString("en-IN")} with GST.`;
  const options = [`${lead} Supplied by Khandelwal Distributors, Bareilly. Free shipping across UP.`, `${lead} Free shipping across UP.`];
  return options.find((o) => o.length <= DESCRIPTION_MAX) ?? lead;
};
