// Water coolers and dispensers for /products/water-cooler.
// Sources: "Birla Aircon Brochure .pdf" pp. 2-19 and 26-27; Atlantis (Vending Updates India) brochure "atlantis.pdf";
// Elanpro "Water-Coolers-Catalogue.pdf"; Usha model list from our Usha price list, user ranges from ushawatersolutions.com.
// Figures are as printed by each maker. Prices are in src/data/rates.ts.
// The Birla Aircon and Beeco versions, taps and warranty are from the makers' lists of 15 November 2026.
import { RATES } from "@/data/rates";
import type { RangeGroup } from "@/lib/range";

export const WC_IMG = "/img/water-coolers";

export interface BirlaCooler {
  id: string;
  label: string;
  dims: [number, number, number];
  /** Cold tank, L. */
  store: number;
  /** Cooling, L/h. */
  cool: number;
  watts: number;
  /** Glasses an hour, as printed. */
  glasses: number;
  taps: number;
  kg: number;
  img: string;
}

const bc = (label: string, dims: [number, number, number], store: number, cool: number, watts: number, glasses: number, taps: number, kg: number): BirlaCooler => ({
  id: `birla-${label.replace("/", "-")}`, label, dims, store, cool, watts, glasses, taps, kg,
  img: `${WC_IMG}/birla-${taps === 4 ? "four" : cool === 150 ? "150" : taps === 2 ? "double" : "single"}.webp`,
});

/** Cold water only, smallest first. */
export const BIRLA_COLD: BirlaCooler[] = [
  bc("15/30", [430, 460, 1025], 30, 15, 300, 75, 1, 38.55),
  bc("20/10", [340, 340, 885], 10, 20, 300, 100, 1, 26),
  bc("20/20", [340, 340, 1135], 20, 20, 300, 100, 1, 29.3),
  bc("20/40", [430, 460, 1100], 40, 20, 300, 100, 1, 40),
  bc("40/40", [430, 460, 1100], 40, 40, 575, 200, 1, 42),
  bc("40/80", [640, 460, 1220], 80, 40, 575, 200, 2, 54),
  bc("60/80", [640, 460, 1220], 80, 60, 775, 300, 2, 54),
  bc("60/120", [730, 580, 1210], 120, 60, 775, 300, 2, 70),
  bc("80/120", [730, 580, 1210], 120, 80, 950, 400, 2, 70),
  bc("150/150", [730, 550, 1330], 150, 150, 1550, 750, 2, 99),
  bc("150/300", [970, 705, 1310], 300, 150, 1550, 750, 4, 125),
  bc("200/400", [970, 705, 1570], 400, 200, 2200, 1000, 4, 130),
];

/** Each size in the four versions sold today. 15/30 is not on the current list. */
export const BIRLA_LINES = [
  { code: "bafss", brand: "Birla Aircon", steel: "SS 304", body: "Full steel", years: 2 },
  { code: "bapss", brand: "Birla Aircon", steel: "SS 304", body: "Part steel", years: 2 },
  { code: "befss", brand: "Beeco", steel: "SS 202", body: "Full steel", years: 1 },
  { code: "bepss", brand: "Beeco", steel: "SS 202", body: "Part steel", years: 1 },
] as const;
export type BirlaLine = (typeof BIRLA_LINES)[number];
export const lineId = (l: BirlaLine, b: BirlaCooler) => `birla-${l.code}-${b.label.replace("/", "")}`;
export const lineModel = (l: BirlaLine, b: BirlaCooler) => `${l.code.toUpperCase()}-${b.label.replace("/", "")}`;
export const BIRLA_PRICED = BIRLA_COLD.filter((b) => RATES[lineId(BIRLA_LINES[0], b)]);

export interface BirlaHot {
  id: string;
  label: string;
  dims: [number, number, number];
  hotTank: number;
  coldTank: number;
  heat: number;
  cool: number;
  watts: number;
  hotGlasses: number;
  coldGlasses: number;
}

const bh = (label: string, id: string, dims: [number, number, number], hotTank: number, coldTank: number, cool: number, watts: number, coldGlasses: number, hotGlasses: number): BirlaHot => ({
  id: `birla-hot-${id}`, label, dims, hotTank, coldTank, heat: hotTank, cool, watts, hotGlasses, coldGlasses,
});

/** Sold with 2 taps (hot, cold) or 3 (hot, cold, normal). */
export const BIRLA_HOT: BirlaHot[] = [
  bh("20/50 (20C)", "20-50-20c", [640, 460, 1220], 20, 50, 20, 1575, 100, 100),
  bh("20/50 (40C)", "20-50-40c", [640, 460, 1220], 20, 50, 40, 1575, 200, 100),
  bh("40/70 (40C)", "40-70-40c", [730, 580, 1210], 40, 70, 40, 1575, 200, 200),
  bh("40/70 (60C)", "40-70-60c", [730, 580, 1210], 40, 70, 60, 1775, 300, 200),
];

export interface EssCooler {
  label: string;
  cool: number;
  store: number;
  taps: number;
  dims: [number, number, number];
  watts: number;
  kg: number;
}

const es = (label: string, taps: number, dims: [number, number, number], watts: number, kg: number): EssCooler => {
  const [cool, store] = label.split("/").map(Number);
  return { label, cool, store, taps, dims, watts, kg };
};

export const ELANPRO_ESS: EssCooler[] = [
  es("15/30", 1, [370, 370, 940], 300, 26),
  es("40/40", 1, [400, 400, 1140], 575, 28.8),
  es("40/80", 2, [555, 470, 1180], 575, 38.6),
  es("60/80", 2, [555, 470, 1180], 775, 40.35),
  es("60/120", 2, [660, 535, 1230], 775, 50.5),
  es("150/150", 2, [740, 595, 1250], 1550, 75),
];

/** Elanpro WC series, BIS marked. The code is cooling L/h then storage L. */
export const ELANPRO_WC = ([[20, 20], [20, 40], [40, 40], [40, 80], [60, 80], [60, 120], [150, 150]] as const).map(([cool, store]) => ({ id: `elanpro-wc-${cool}${store}`, model: `WC ${cool}${store}`, label: `${cool}/${store}`, cool, store }));

/** Usha storage coolers. The code is cooling L/h then storage L; body SS = stainless, SP = part steel; nc = normal and cold taps. */
export const USHA_COOLERS: { code: string; cool: number; store: number; bodies: string; nc?: boolean; note?: string }[] = [
  { code: "1540", cool: 15, store: 40, bodies: "SS, SP", nc: true },
  { code: "3060", cool: 30, store: 60, bodies: "SS, SP" },
  { code: "4040", cool: 40, store: 40, bodies: "SS, SP" },
  { code: "4080", cool: 40, store: 80, bodies: "SS", nc: true, note: "multi-face tap version" },
  { code: "6080", cool: 60, store: 80, bodies: "SS, SP", nc: true },
  { code: "60120G", cool: 60, store: 120, bodies: "SS, SP" },
  { code: "80120", cool: 80, store: 120, bodies: "SS, SP", nc: true },
  { code: "150150G", cool: 150, store: 150, bodies: "SS, SP", nc: true },
  { code: "150300", cool: 150, store: 300, bodies: "SS, SP", nc: true },
  { code: "150400", cool: 150, store: 400, bodies: "SS, SP", nc: true },
];

export const USHA_DISPENSERS = [
  { name: "Instafresh", forms: ["Floor standing", "With cooling cabinet", "Table top"], note: "also in wine red and jet black" },
  { name: "Laguna Fresh", forms: ["Floor standing", "With cooling cabinet"] },
  { name: "Aquagenie", forms: ["Floor standing", "With cooling cabinet", "Table top"] },
];

/** Storage-cooler sizes that more than one maker offers, by cooling rate. */
export const CLASSES = [15, 20, 30, 40, 60, 80, 150, 200].map((cool) => ({
  cool,
  glasses: cool * 5,
  birla: BIRLA_COLD.filter((b) => b.cool === cool).map((b) => b.label),
  usha: USHA_COOLERS.filter((u) => u.cool === cool).map((u) => u.code),
  elanpro: [...new Set([...ELANPRO_WC, ...ELANPRO_ESS].filter((e) => e.cool === cool).map((e) => e.label))],
}));

export type Form = "Floor standing" | "Cooling cabinet" | "Table top";

export interface Dispenser {
  id: string;
  name: string;
  img: string;
  text: string;
  /** Cold tank, L. */
  tank: number;
  /** Accepts an RO unit mounted inside. */
  ro?: boolean;
  childLock?: boolean;
  forms: { form: Form; cool: number; watts: number; height: number; kg: number }[];
}

export const ATLANTIS: Dispenser[] = [
  { id: "blue", name: "Atlantis Blue", img: "blue", text: "Two taps: hot and cold, or normal and cold with no heating.", tank: 3.5, forms: [{ form: "Floor standing", cool: 3, watts: 110, height: 970, kg: 12.1 }] },
  {
    id: "sky", name: "Atlantis Sky", img: "sky", text: "Three taps for hot, normal and cold.", tank: 3.5,
    forms: [
      { form: "Floor standing", cool: 3, watts: 110, height: 970, kg: 12.2 },
      { form: "Cooling cabinet", cool: 2.5, watts: 150, height: 970, kg: 15.9 },
      { form: "Table top", cool: 2, watts: 125, height: 490, kg: 10.2 },
    ],
  },
  {
    id: "one", name: "Atlantis One", img: "one", text: "One outlet for all three, worked by front push buttons.", tank: 3.5, childLock: true,
    forms: [
      { form: "Floor standing", cool: 3, watts: 110, height: 990, kg: 12.3 },
      { form: "Cooling cabinet", cool: 2.5, watts: 150, height: 990, kg: 16.3 },
      { form: "Table top", cool: 2, watts: 125, height: 530, kg: 10.6 },
    ],
  },
  {
    id: "prime", name: "Atlantis Prime", img: "prime", text: "Push buttons on top. The floor model can take an RO unit.", tank: 3.5, ro: true, childLock: true,
    forms: [
      { form: "Floor standing", cool: 3, watts: 110, height: 1005, kg: 12.5 },
      { form: "Cooling cabinet", cool: 2.5, watts: 150, height: 1005, kg: 16.3 },
      { form: "Table top", cool: 2, watts: 125, height: 525, kg: 10.7 },
    ],
  },
  { id: "airpress", name: "Atlantis Airpress", img: "airpress", text: "Contactless: water pours without touching the machine.", tank: 3.5, childLock: true, forms: [{ form: "Floor standing", cool: 3, watts: 110, height: 1005, kg: 14.2 }] },
  { id: "frosty", name: "Atlantis Frosty Plus", img: "frosty", text: "Cools 5 litres an hour for busier offices.", tank: 3.5, forms: [{ form: "Floor standing", cool: 5, watts: 150, height: 970, kg: 13.6 }] },
  { id: "bigplus", name: "Atlantis Big Plus", img: "bigplus", text: "An 8 litre cold tank, with room for an RO unit.", tank: 8, ro: true, forms: [{ form: "Floor standing", cool: 5, watts: 150, height: 1125, kg: 15.9 }] },
  { id: "jumbo", name: "Atlantis Jumbo Plus", img: "jumbo", text: "Fan-cooled compressor: 10 litres an hour from an 8 litre tank.", tank: 8, forms: [{ form: "Floor standing", cool: 10, watts: 210, height: 1125, kg: 19.5 }] },
  { id: "super", name: "Atlantis Super (S3)", img: "super", text: "The largest: a 15 litre tank, 10 litres an hour, RO inside if you want it.", tank: 15, ro: true, forms: [{ form: "Floor standing", cool: 10, watts: 210, height: 1140, kg: 24.4 }] },
];

/** Same on every Atlantis hot model. */
export const ATLANTIS_HOT = { tank: 0.9, lph: 5, watts: 540, cabinet: 18 };

export const BIRLA_FILTERS = [
  { id: "birla-ba100uv", model: "BA100UV", lph: 100, dims: "419 × 226 × 483", kg: 5 },
  { id: "birla-ba150uv", model: "BA150UV", lph: 150, dims: "495 × 289 × 781", kg: 8 },
];

/* ── Sizing ───────────────────────────────────────────────────────────────── */

/** Smallest cooler (or how many of the largest) that fills `glasses` 200 ml glasses in the busiest hour. */
export const pickCooler = (glasses: number, hot: boolean): { unit: BirlaCooler | BirlaHot; count: number } => {
  if (hot) {
    const max = BIRLA_HOT[BIRLA_HOT.length - 1];
    // A quarter of the glasses are taken as hot water.
    const fit = BIRLA_HOT.find((b) => b.coldGlasses >= glasses * 0.75 && b.hotGlasses >= glasses * 0.25);
    return fit ? { unit: fit, count: 1 } : { unit: max, count: Math.ceil((glasses * 0.75) / max.coldGlasses) };
  }
  const max = BIRLA_COLD[BIRLA_COLD.length - 1];
  // Among equal cooling rates, take the one that stores at least half the hour's water.
  const able = BIRLA_PRICED.filter((b) => b.glasses >= glasses);
  if (!able.length) return { unit: max, count: Math.ceil(glasses / max.glasses) };
  const rate = able[0].glasses;
  const same = able.filter((b) => b.glasses === rate);
  return { unit: same.find((b) => b.store >= glasses * 0.1) ?? same[same.length - 1], count: 1 };
};

const mm = (d: [number, number, number]) => d.join(" × ");

const lineItems = (brand: BirlaLine["brand"]): RangeGroup["items"] =>
  BIRLA_LINES.filter((l) => l.brand === brand).flatMap((l) =>
    BIRLA_PRICED.map((b) => ({
      id: lineId(l, b), brand, model: lineModel(l, b), name: `${brand} ${b.label} water cooler, ${l.body.toLowerCase()} body`, size: `${b.cool} L/h cooling, ${b.store} L storage`,
      // Measurements and photos are of the Birla Aircon models.
      ...(brand === "Birla Aircon" ? { img: b.img, dims: b.dims, kg: b.kg } : {}),
      specs: [["Steel", l.steel], ["Body", l.body], ["Taps", b.taps], ["Warranty", `${l.years * 12} months`]] as [string, string | number][],
    })),
  );

export const WC_GROUPS: RangeGroup[] = [
  {
    id: "storage", name: "Birla Aircon SS 304 water coolers", category: "Water Cooler",
    description: "ISI-marked SS 304 storage water coolers with a 2-year warranty, from 20 to 200 litres of cooling an hour, with a full or part stainless steel body.",
    items: lineItems("Birla Aircon"),
  },
  {
    id: "beeco", name: "Beeco SS 202 water coolers", category: "Water Cooler",
    description: "ISI-marked SS 202 storage water coolers by Birla Aircon with a 1-year warranty, from 20 to 200 litres of cooling an hour.",
    items: lineItems("Beeco"),
  },
  {
    id: "hot-cold", name: "Birla Aircon hot and cold water coolers", category: "Water Cooler",
    description: "Hot and cold storage coolers with separate tanks, with 2 taps, or 3 with normal water.",
    items: BIRLA_HOT.map((b) => ({
      id: b.id, brand: "Birla Aircon", model: b.label, name: `Birla Aircon ${b.label} hot and cold water cooler`, img: `${WC_IMG}/birla-hotcold.webp`, size: `${b.hotTank} L hot, ${b.coldTank} L cold`, dims: b.dims,
      specs: [["Cooling", `${b.cool} L/h`], ["Heating", `${b.heat} L/h`], ["Power", `${b.watts} W`]],
    })),
  },
  {
    id: "elanpro-wc", name: "Elanpro WC water coolers", category: "Water Cooler", description: "BIS-marked storage water coolers from 20 to 150 litres an hour.",
    items: ELANPRO_WC.map((e) => ({ id: e.id, brand: "Elanpro", model: e.model, name: `Elanpro ${e.model} water cooler`, size: `${e.cool} L/h cooling, ${e.store} L storage`, specs: [["Mark", "BIS"]] as [string, string][] })),
  },
  {
    id: "elanpro-ess", name: "Elanpro ESS water coolers", category: "Water Cooler", description: "ISI-marked SS 304 storage water coolers from 15 to 150 litres an hour.",
    items: ELANPRO_ESS.map((e) => ({
      id: `elanpro-ess-${e.label.replace("/", "-")}`, brand: "Elanpro", model: `ESS ${e.label}`, name: `Elanpro ESS ${e.label} water cooler`, img: `${WC_IMG}/elanpro-ess.webp`, size: `${e.cool} L/h cooling, ${e.store} L storage`, dims: e.dims, kg: e.kg,
      specs: [["Taps", e.taps], ["Power", `${e.watts} W`], ["Refrigerant", "R134a"]],
    })),
  },
  {
    id: "dispensers", name: "Atlantis water dispensers", category: "Water Dispenser", description: "Hot, normal and cold bottled-water dispensers in floor-standing, cooling-cabinet and table-top forms.",
    items: ATLANTIS.flatMap((a) =>
      a.forms.map((f) => ({
        id: `atlantis-${a.id}-${f.form.toLowerCase().replace(" ", "-")}`, brand: "Atlantis", model: a.name.replace("Atlantis ", ""), name: `${a.name} water dispenser, ${f.form.toLowerCase()}`, img: `${WC_IMG}/atlantis-${a.img}.webp`,
        size: `${f.form}, ${a.tank} L cold tank`, kg: f.kg, specs: [["Cooling", `${f.cool} L/h`], ["Height", `${f.height} mm`], ["Cooling power", `${f.watts} W`]] as [string, string][],
      })),
    ),
  },
];

export { mm };

const price = (l: BirlaLine, label: string) => `₹${RATES[lineId(l, BIRLA_COLD.find((b) => b.label === label)!)].toLocaleString("en-IN")}`;
const [FULL, PART, , BEECO_PART] = BIRLA_LINES;

export const WC_FAQS = [
  { q: "What is the price of a water cooler in Bareilly?", a: `With GST, our Birla Aircon prices run from ${price(PART, "20/10")} for a 20/10 to ${price(FULL, "200/400")} for a 200/400 in full SS 304. The popular 40/80 is ${price(FULL, "40/80")} in full SS 304, ${price(PART, "40/80")} in part steel, and ${price(BEECO_PART, "40/80")} as a Beeco SS 202 with part steel body.` },
  { q: "What is the difference between Birla Aircon and Beeco?", a: "Both are ISI marked with copper refrigeration, in the same sizes. Birla Aircon coolers are SS 304 with a 24-month warranty. Beeco is Birla Aircon's lower-priced line in SS 202 with a 12-month warranty. SS 304 resists rust better, so choose it for hard water or a cooler kept outdoors." },
  { q: "What does 40/80 mean on a water cooler?", a: "The first number is how many litres it cools in an hour and the second is how many litres its tank holds. A 40/80 cools 40 L/h and stores 80 L. The larger tank helps when everyone drinks at once, such as a school break." },
  { q: "What size water cooler does a school need?", a: "Count the glasses poured in the busiest hour. 300 students drinking one 200 ml glass each at break is 60 L, which is a 60 L/h cooler with an 80 or 120 L tank. Two smaller coolers on different floors often work better than one large one, because the queue is shorter." },
  { q: "Water cooler or water dispenser?", a: "A dispenser takes a 20 litre bottle and suits a home or an office of up to about 20 people. A storage cooler is plumbed to your water line and suits schools, factories, hospitals and shops, where people fill glasses all day." },
  { q: "Does a water cooler purify the water?", a: "No, it only chills it. Fit a filter before the cooler. Birla Aircon's 100 and 150 L/h units have five stages with UF and UV. If your borewell or tank water has a high TDS, you need an RO before the cooler. We can test it." },
  { q: "Do I need a stabilizer?", a: "Yes, if your voltage swings. Birla Aircon makes 0.5 to 5 kVA stabilizers for its coolers that work from 140 to 280 V." },
  { q: "Full stainless steel or part steel body?", a: "Both have a stainless steel tank. A full steel body lasts longer in the open or where the floor is washed daily. A part steel body, with coated sheet sides, costs less and is fine indoors." },
  { q: "Which cities do you deliver to?", a: "Bareilly, Shahjahanpur, Pilibhit, Badaun, Rampur, Moradabad, Rudrapur and Haldwani, and other towns in Rohilkhand and West UP. Call us for a delivery date." },
  { q: "One cooler per floor or one central plant?", a: "For a building with several floors and more than about 500 people, one RO plant and chiller feeding taps on every floor is easier to maintain. See our central cold water page for a sizing tool." },
];
