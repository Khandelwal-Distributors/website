// Split ACs for /products/split-ac. Every model and price comes from the shop's products table
// (ac_type = split, is_available = true): the page reads it live, and the build bakes the same
// rows into the static HTML and JSON-LD. Prices there are our selling prices, GST included.
// Installation charge: ₹1,500 (user, 2026-12-17). Nothing here is a rating or review: the shop's
// star_rating / review_count columns are not real customer reviews and are deliberately not read.

/** Columns read from the products table. */
export const SPLIT_COLUMNS =
  "slug,name,model,brand,series,tonnage,price,energy_rating,image_urls,in_stock,specifications,features,updated_at";

export interface SplitRow {
  slug: string;
  name: string;
  model: string;
  brand: string;
  series?: string | null;
  tonnage?: number | null;
  price: number;
  energy_rating?: string | null;
  image_urls?: string[] | null;
  in_stock?: boolean | null;
  specifications?: Record<string, unknown> | null;
  features?: string[] | null;
  updated_at?: string | null;
}

export type Tech = "inverter" | "fixed";

export interface SplitAc {
  slug: string;
  name: string;
  model: string;
  brand: string;
  series: string | null;
  ton: number;
  price: number;
  star: number | null;
  tech: Tech | null;
  iseer: number | null;
  capacityW: number | null;
  refrigerant: string | null;
  heatCool: boolean;
  image: string | null;
  inStock: boolean;
  features: string[];
}

export const INSTALL_PRICE = 1500;
export const SPLIT_PATH = "/products/split-ac";
export const productPath = (slug: string) => `/product/${slug}`;

const num = (v: unknown) => {
  const n = parseFloat(String(v ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};

function techOf(r: SplitRow, spec: Record<string, unknown>): Tech | null {
  const t = String(spec["Technology"] ?? "");
  if (/non|fixed/i.test(t)) return "fixed";
  if (/inverter/i.test(t)) return "inverter";
  if (/non-inverter|fixed speed/i.test(r.name)) return "fixed";
  if (/inverter/i.test(r.name)) return "inverter";
  const f = (r.features ?? []).join(" ");
  if (/capillary/i.test(f)) return "fixed"; // capillary expansion: a fixed-speed design
  if (/inverter/i.test(f)) return "inverter";
  return null;
}

export function toSplitAc(r: SplitRow): SplitAc {
  const spec = r.specifications ?? {};
  const star = /^\d/.test(r.energy_rating ?? "") ? parseInt(r.energy_rating!, 10) : null;
  const ref = spec["Refrigerant"] ?? spec["refrigerant"];
  return {
    slug: r.slug,
    name: r.name,
    model: r.model.trim(),
    brand: r.brand,
    series: r.series?.trim() || null,
    ton: Number(r.tonnage) || 0,
    price: Math.round(Number(r.price)),
    star,
    tech: techOf(r, spec),
    iseer: num(spec["ISEER"] ?? spec["Rated ISEER (Wh/Wh)"]),
    capacityW: num(spec["Cooling Capacity (W)"] ?? spec["Rated Cooling Capacity (W)"] ?? spec["Cooling Capacity W"]),
    refrigerant: ref ? String(ref).replace(/^R(\d)/, "R-$1") : null,
    heatCool: /hot|heat/i.test(String(spec["Operation"] ?? "")) || /hot\s*&\s*cold|heating/i.test(r.name),
    image: (r.image_urls ?? []).find(Boolean) ?? null,
    inStock: r.in_stock !== false,
    features: (r.features ?? []).filter((f) => f && !/^https?:/i.test(f)),
  };
}

export const toSplitAcs = (rows: SplitRow[]) =>
  rows
    .map(toSplitAc)
    .filter((a) => a.ton > 0 && a.price > 0)
    .sort((a, b) => a.ton - b.ton || a.price - b.price);

export const tonLabel = (t: number) => `${t % 1 === 0 ? t.toFixed(1) : t} ton`;

/* ── Room sizer (rule of thumb, checked on site before fitting) ───────────── */

export const SIZER = {
  /** BTU/h per sq ft at a 10 ft ceiling: hot-climate rule of thumb. */
  btuPerSqft: 100,
  topFloor: 1.15,
  sunny: 1.1,
  /** BTU/h per person beyond two. */
  perPerson: 600,
  btuPerTon: 12000,
};

export interface Room {
  area: number;
  ceiling: number;
  topFloor: boolean;
  sunny: boolean;
  people: number;
}

export const roomTons = (r: Room) => {
  const btu =
    r.area * SIZER.btuPerSqft * (r.ceiling / 10) * (r.topFloor ? SIZER.topFloor : 1) * (r.sunny ? SIZER.sunny : 1) +
    Math.max(0, r.people - 2) * SIZER.perPerson;
  return btu / SIZER.btuPerTon;
};

/** Tonnages with a real choice of models (3 or more): the sizer only suggests these. */
export const commonTons = (acs: { ton: number }[]) => {
  const n = new Map<number, number>();
  acs.forEach((a) => n.set(a.ton, (n.get(a.ton) ?? 0) + 1));
  return [...n].filter(([, c]) => c >= 3).map(([t]) => t).sort((a, b) => a - b);
};

/** Smallest tonnage on offer that meets the load (5% tolerance). */
export const pickTon = (need: number, tons: number[]) => tons.find((t) => t >= need * 0.95) ?? tons[tons.length - 1];

/* ── Running cost ─────────────────────────────────────────────────────────── */

export const W_PER_TON = 3517;

/** Yearly units: rated cooling (kW) × hours ÷ ISEER. An estimate, not a bill. */
export const yearlyUnits = (a: SplitAc, hoursPerDay: number, days: number) =>
  a.iseer ? (((a.capacityW ?? a.ton * W_PER_TON) / 1000) * hoursPerDay * days) / a.iseer : null;

/* ── FAQs ─────────────────────────────────────────────────────────────────── */

export const SPLIT_FAQS = [
  {
    q: "What size AC do I need for my room?",
    a: "As a rule of thumb for our summers, about 1 ton for a 120 sq ft room and 1.5 ton for 150 to 180 sq ft, more on a top floor, with a sun-facing wall or with more people in the room. The room sizer on this page does the sum. We check the room before we fit.",
  },
  {
    q: "Inverter or non-inverter: which should I buy?",
    a: "An inverter AC changes its compressor speed to hold the temperature instead of switching on and off, so it uses fewer units when it runs for long hours. A fixed-speed (non-inverter) AC costs less to buy. The running cost calculator on this page compares the two using each model's ISEER.",
  },
  {
    q: "What do the star rating and ISEER mean?",
    a: "The star rating is the BEE energy label. ISEER is the seasonal efficiency behind it: cooling delivered per unit of electricity over an Indian cooling season. A higher ISEER means fewer units for the same cooling.",
  },
  {
    q: "How much does installation cost?",
    a: `Standard installation of a split AC is ₹${INSTALL_PRICE.toLocaleString("en-IN")}. Send us a photo of the wall and where the outdoor unit will go on WhatsApp, and we'll tell you before we come if your site needs anything more.`,
  },
  {
    q: "Do I need a voltage stabilizer with my split AC?",
    a: "Many inverter ACs work across a wide voltage band without one. If your supply drops below the AC's range, a stabilizer that works from 130 V protects it: 4 kVA for an AC up to 1.5 ton, 5 kVA up to 2 ton. Our prices are on the stabilizers page.",
  },
  {
    q: "Are the prices on this page final?",
    a: "They are our shop prices, GST included, and they update when the shop does. Shipping is free across UP and returns are accepted within 5 days of delivery under our refund policy. Installation is extra.",
  },
];
