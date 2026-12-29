// Deep freezers, visi coolers and retail refrigeration for /products/deep-freezers.
// Prices are in src/data/rates.ts. The models in MORE_* are on Elanpro's October 2026 list without measurements.
// Sources: elanpro.net retail products + "Retail-Catalogue-2025.pdf"; "Birla Aircon Brochure .pdf" pp. 22-31.
// Figures as printed. Left out: the Birla BAVC1000 sizes, whose printed dimensions contradict the photos.
// Elanpro publishes one photo for some neighbouring sizes; `img` points to that same photo.
import { RATES } from "@/data/rates";
import type { RangeGroup, RangeItem } from "@/lib/range";

export const FZ_IMG = "/img/freezers";

export interface Unit {
  id: string;
  brand: "Elanpro" | "Birla Aircon";
  model: string;
  litres: number;
  dims?: [number, number, number];
  img?: string;
  doors?: number;
  shelves?: string;
  watts?: number;
  /** Electricity, kWh a year, as on the energy label. */
  kwh?: number;
  stars?: number;
  cans?: number;
  note?: string;
}

const id = (brand: string, model: string) => `${brand}-${model}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const el = (model: string, litres: number, dims: [number, number, number], img: string | undefined, rest: Partial<Unit> = {}): Unit => ({ id: id("elanpro", model), brand: "Elanpro", model, litres, dims, img: img && `${FZ_IMG}/elanpro-${img}.webp`, ...rest });
const bi = (model: string, litres: number, dims: [number, number, number] | undefined, img: string, rest: Partial<Unit> = {}): Unit => ({ id: id("birla", model), brand: "Birla Aircon", model, litres, dims, img: `${FZ_IMG}/birla-${img}.webp`, ...rest });

/* ── Chillers, above 0 °C ─────────────────────────────────────────────────── */

export const VISI: Unit[] = [
  el("ECG 205", 200, [500, 578, 1520], "ecg-205", { doors: 1, shelves: "3", watts: 124 }),
  el("ECG 305", 300, [560, 618, 1674], "ecg-305", { doors: 1, shelves: "4", watts: 164 }),
  el("ECG 405", 400, [645, 618, 1914], "ecg-305", { doors: 1, shelves: "4", watts: 256 }),
  el("ECG 515", 515, [680, 660, 1970], "ecg-515", { doors: 1, shelves: "4", watts: 260 }),
  el("ECG 606", 600, [850, 720, 2205], "ecg-606", { doors: 1, shelves: "5", watts: 325 }),
  el("ECG 775", 730, [1050, 640, 2020], "ecg-775", { doors: 2, shelves: "8", watts: 360 }),
  el("ECG 1075", 1023, [1215, 730, 2020], undefined, { doors: 2, shelves: "8", watts: 420 }),
  el("ECG 1506", 1500, [1800, 590, 2015], "ecg-1506", { doors: 3, shelves: "12", watts: 600 }),
];

export const VISI_BIRLA: Unit[] = [
  bi("BAVC200-GL", 200, [515, 565, 1470], "visi-500", { doors: 1, shelves: "3" }),
  bi("BAVC300-GL", 293, [575, 624, 1590], "visi-500", { doors: 1, shelves: "4" }),
  bi("BAVC400-GL", 381, [585, 670, 1800], "visi-500", { doors: 1, shelves: "5" }),
  bi("BAVC500-GL", 485, [625, 670, 2040], "visi-500", { doors: 1, shelves: "6" }),
  bi("BAVC800-GL", 798, [1022, 655, 2075], "visi-800", { doors: 2, shelves: "5 + 5" }),
  bi("BAVC1000-GL", 1000, undefined, "visi-1000", { doors: 2, shelves: "5 + 5" }),
  bi("BAVC225-GLC", 200, [515, 565, 1470], "visic-225", { doors: 1, shelves: "3", note: "Canopy" }),
  bi("BAVC325-GLC", 293, [575, 624, 1590], "visic-225", { doors: 1, shelves: "4", note: "Canopy" }),
  bi("BAVC425-GLC", 381, [585, 670, 1800], "visic-525", { doors: 1, shelves: "5", note: "Canopy" }),
  bi("BAVC525-GLC", 485, [625, 670, 2040], "visic-525", { doors: 1, shelves: "6", note: "Canopy" }),
  bi("BAVC800-GLC", 798, [1022, 655, 2075], "visic-1000", { doors: 2, shelves: "5 + 5", note: "Canopy" }),
  bi("BAVC1000-GLC", 1000, undefined, "visic-1000", { doors: 2, shelves: "5 + 5", note: "Canopy" }),
];

export const COUNTER: Unit[] = [
  el("ECG 26", 26, [330, 415, 610], undefined, { watts: 76, cans: 24 }),
  el("ECG 60", 60, [435, 455, 700], undefined, { watts: 120, cans: 78 }),
  el("CC 61", 60, [451, 451, 925], undefined, { watts: 129, cans: 88, note: "Round can cooler" }),
  el("ECG 85", 85, [480, 510, 805], undefined, { watts: 120, cans: 105 }),
  el("ECG 105", 102, [470, 535, 812], "ecg-105", { watts: 120, cans: 90 }),
];

export const MILK: Unit[] = [
  el("BC9CN", 9, [220, 452, 456], "bc9cn", { watts: 76, note: "Barista fridge, 2 to 5 °C" }),
  el("MC 76", 76, [404, 610, 830], "mc-76"),
  el("MC 105G", 98, [550, 475, 848], "mc-105g", { kwh: 310 }),
  el("MC 205G", 197, [820, 554, 848], "mc-205g", { kwh: 493 }),
];

/* ── Freezers ─────────────────────────────────────────────────────────────── */

export const FLAT: Unit[] = [
  el("EKG 205 AG", 197, [934, 574, 825], "ekg-205-ag", { stars: 5, kwh: 970 }),
  el("EKG 305 AG", 285, [1014, 694, 844], "ekg-205-ag", { stars: 5, kwh: 1113 }),
  el("EKG 405 AG", 363, [1224, 694, 844], "ekg-405-ag", { stars: 5, kwh: 1278 }),
  el("EKG 505 AG", 439, [1434, 694, 844], "ekg-505-ag", { stars: 5, kwh: 1672 }),
  el("EKG 650 G", 566, [1800, 694, 850], "ekg-650-g", { stars: 5, kwh: 2007 }),
];

export const CURVED: Unit[] = [
  el("EKG 215 DPG", 169, [785, 656, 839], "ekg-215-dpg", { stars: 4, kwh: 920 }),
  el("EKG 310 DLG", 255, [1000, 649, 850], "ekg-310-dlg", { stars: 3, kwh: 1460 }),
  el("EKG 410 DLG", 330, [1224, 649, 850], "ekg-410-dlg", { stars: 4, kwh: 1552 }),
  el("EKG 415 DLG", 333, [1225, 695, 918], "ekg-410-dlg", { stars: 4, kwh: 1321 }),
  el("EKG 626 DLG", 574, [1844, 694, 850], "ekg-626-dlg", { stars: 4, kwh: 2336 }),
];

export const HARD: Unit[] = [
  el("EF 305 GDD", 283, [1100, 662, 886], "ef-305-gdd", { stars: 4, kwh: 767, doors: 2 }),
  el("EF 455 G", 375, [1309, 693, 838], "ef-455-g", { stars: 5, kwh: 785, doors: 2 }),
  el("EF 555 G", 465, [1653, 695, 842], "ef-555-g", { stars: 5, kwh: 803, doors: 2 }),
  el("EF 825 G", 757, [2415, 695, 842], undefined, { stars: 5, kwh: 1442, doors: 3 }),
  el("EF 875", 805, [1848, 857, 960], "ef-875", { stars: 5, kwh: 1311, doors: 3 }),
];

export const COMBI: Unit[] = [
  el("EF 290", 287, [1200, 602, 866], undefined, { note: "189 L freezer, 98 L cooler" }),
  el("EF 390", 361, [1309, 692, 924], undefined, { note: "160 L freezer, 201 L cooler" }),
];

export const UPRIGHT: Unit[] = [
  el("EFGV 175", 144, [460, 610, 1390], undefined, { doors: 1, shelves: "3", watts: 320 }),
  el("EFGV 275", 213, [460, 610, 1820], undefined, { doors: 1, shelves: "4", watts: 380 }),
  el("EFGV 375", 375, [600, 610, 1750], "efgv-375", { doors: 1, shelves: "4", watts: 760 }),
  el("EFGV 500", 500, [680, 700, 2020], "efgv-375", { doors: 1, shelves: "4", watts: 760 }),
  el("EFGV 1000", 1000, [1370, 700, 1985], "efgv-1000", { doors: 2, shelves: "10", watts: 1011 }),
  el("EFGV 1500", 1500, [2057, 700, 1985], undefined, { doors: 3, shelves: "15", watts: 1300 }),
];

export const SCOOP: Unit[] = [
  el("SD 59 H", 40, [670, 735, 360], "sd-59-h", { note: "Buffet freezer, 3 pans, −16 to −18 °C" }),
  el("SD 51 C", 50, [550, 533, 660], "sd-51-c", { watts: 197, note: "Countertop display, −18 to −20 °C" }),
  el("SD 415 S2", 400, [1350, 838, 1270], "sd-415-s2", { note: "9 pans" }),
  el("SD 575 S2", 535, [1720, 838, 1270], "sd-575-s2", { note: "12 pans" }),
];

export interface Glycol extends Unit {
  temp: string;
  stabilizer: string;
  cft: number;
  amps: number;
}
export const GLYCOL: Glycol[] = [
  { ...bi("Glycol 400 L", 400, [1740, 640, 880], "gly-400", { watts: 350, doors: 3 }), temp: "−18 to −30 °C", stabilizer: "1 kW", cft: 14.3, amps: 2.2 },
  { ...bi("Glycol 600 L", 600, [2415, 660, 915], "gly-600", { watts: 650, doors: 5 }), temp: "−18 to −36 °C", stabilizer: "2 kW", cft: 21.4, amps: 3 },
];

export const WHEELS: (Unit & { temp: string })[] = [
  { ...bi("Freezer on wheels 110 L", 110, [935, 640, 730], "fow-205", { watts: 170, doors: 1 }), temp: "−18 to −25 °C" },
  { ...bi("Freezer on wheels 205 L", 205, [990, 640, 730], "fow-205", { watts: 250, doors: 2 }), temp: "−25 to −30 °C" },
  { ...el("PCF 110", 110, [980, 645, 825], "pcf-110", { doors: 1 }), temp: "−18 to −28 °C" },
  { ...el("PCF 200", 200, [1035, 645, 905], "pcf-200", { doors: 2 }), temp: "−18 to −28 °C" },
];

/* ── Temperature chart ────────────────────────────────────────────────────── */

export const GOODS = ["Cold drinks", "Milk and curd", "Ice cream", "Frozen food and meat"] as const;
export type Good = (typeof GOODS)[number];

/** Each kind of cabinet, with the temperatures its maker prints. Coldest number first. */
export const KINDS: { name: string; href: string; range: [number, number]; goods: Good[]; img: string }[] = [
  { name: "Visi cooler", href: "#visi", range: [2, 10], goods: ["Cold drinks", "Milk and curd"], img: "elanpro-ecg-775" },
  { name: "Milk cooler", href: "#milk", range: [2, 8], goods: ["Milk and curd"], img: "elanpro-mc-205g" },
  { name: "Scooping parlour", href: "#ice-cream", range: [-22, -16], goods: ["Ice cream"], img: "elanpro-sd-575-s2" },
  { name: "Visi freezer", href: "#visi-freezers", range: [-20, -16], goods: ["Ice cream", "Frozen food and meat"], img: "elanpro-efgv-1000" },
  { name: "Glass top freezer", href: "#glass-top", range: [-24, -16], goods: ["Ice cream", "Frozen food and meat"], img: "elanpro-ekg-505-ag" },
  { name: "Hard top freezer", href: "#hard-top", range: [-25, -18], goods: ["Ice cream", "Frozen food and meat"], img: "elanpro-ef-555-g" },
  { name: "Freezer on wheels", href: "#wheels", range: [-30, -18], goods: ["Ice cream"], img: "birla-fow-205" },
  { name: "Glycol freezer", href: "#glycol", range: [-36, -18], goods: ["Ice cream", "Frozen food and meat"], img: "birla-gly-600" },
];

/* ── Priced models without published measurements ── */

export interface More { id: string; model: string; type: string }
const more = (type: string, ...models: string[]): More[] => models.map((model) => ({ id: id("elanpro", model), model, type }));

export const MORE_VISI = [...more("Single glass door visi cooler", "ECG 335", "ECG 435", "ECG 535"), ...more("Double glass door visi cooler", "ECG 735", "ECG 1035")];
export const MORE_CURVED = more("Curved glass chest freezer", "EKG 325", "EKG 425", "EKG 525");
export const MORE_HARD = [...more("Single door chest freezer", "EF 125SD", "EF 225SD"), ...more("Double door chest freezer", "EF 315DD", "EF 325DD", "EF 325DD SS", "EF 425DD", "EF 525DD", "EF 525DD SS", "EF 625DD", "EF 335DDG", "EF 435DDG", "EF 535DDG")];
export const MORE_COMBI = more("Double door combi freezer and cooler", "EF 315 combi", "EF 415 combi", "EF 515 combi");

export const mm = (d?: [number, number, number]) => (d ? d.join(" × ") : "On request");

/* ── Structured data ──────────────────────────────────────────────────────── */

const item = (kind: string, temp: string) => (u: Unit & { temp?: string }): RangeItem => ({
  id: u.id, brand: u.brand, model: u.model, name: `${u.brand} ${u.model}${/freezer/i.test(u.model) ? "" : ` ${kind}`}${/ L$/.test(u.model) ? "" : `, ${u.litres} L`}`,
  img: u.img, size: `${u.litres} L`, dims: u.dims,
  specs: [
    ["Capacity", `${u.litres} L`], ["Temperature", u.temp ?? temp],
    ...(u.stars ? [["Star rating", `${u.stars} star`]] : []), ...(u.kwh ? [["Electricity", `${u.kwh} kWh a year`]] : []), ...(u.watts ? [["Power", `${u.watts} W`]] : []),
    ...(u.doors ? [["Doors", `${u.doors}`]] : []), ...(u.shelves ? [["Shelves", u.shelves]] : []), ...(u.cans ? [["Holds", `${u.cans} cans`]] : []),
  ] as [string, string][],
});

const group = (gid: string, name: string, category: string, kind: string, temp: string, description: string, units: (Unit & { temp?: string })[]): RangeGroup => ({ id: gid, name, category, description, items: units.map(item(kind, temp)) });

const moreGroup = (gid: string, name: string, category: string, description: string, list: More[]): RangeGroup => ({
  id: gid, name, category, description, items: list.map((u) => ({ id: u.id, brand: "Elanpro", model: u.model, name: `Elanpro ${u.model.replace(" combi", "")} ${u.type.toLowerCase()}`, size: u.model, specs: [["Type", u.type]] })),
});

export const FZ_GROUPS: RangeGroup[] = [
  group("visi", "Elanpro ECG visi coolers", "Visi Cooler", "visi cooler", "2 to 10 °C", "Glass-door display coolers from 200 to 1,500 litres, tested for a 40 °C room.", VISI),
  group("visi-birla", "Birla Aircon visi coolers", "Visi Cooler", "visi cooler", "Chiller", "Glass-door visi coolers from 200 to 1,000 litres, with or without a branding canopy.", VISI_BIRLA),
  group("countertop", "Elanpro countertop coolers", "Visi Cooler", "countertop cooler", "Chiller", "Small glass-door coolers from 26 to 102 litres for counters.", COUNTER),
  group("milk", "Elanpro milk coolers", "Milk Cooler", "milk cooler", "2 to 8 °C", "Chest milk coolers and a barista fridge.", MILK),
  group("glass-top", "Elanpro glass top freezers", "Deep Freezer", "glass top deep freezer", "−16 to −24 °C", "Flat and curved glass top deep freezers from 169 to 574 litres.", [...FLAT, ...CURVED]),
  group("hard-top", "Elanpro hard top deep freezers", "Deep Freezer", "hard top deep freezer", "2 to 8 °C or −18 to −25 °C", "Convertible hard top chest freezers from 283 to 805 litres.", HARD),
  group("combi", "Elanpro combi freezers", "Deep Freezer", "combi freezer cooler", "−16 to −25 °C freezer side", "Freezer and cooler in one chest.", COMBI),
  group("glycol", "Birla Aircon glycol deep freezers", "Deep Freezer", "deep freezer", "−18 to −36 °C", "Glycol freezers that hold their cold through long power cuts, 400 and 600 litres.", GLYCOL),
  group("visi-freezers", "Elanpro EFGV visi freezers", "Display Freezer", "glass door visi freezer", "−16 to −20 °C", "Upright frost-free glass-door freezers from 144 to 1,500 litres.", UPRIGHT),
  group("ice-cream", "Elanpro ice cream displays", "Display Freezer", "ice cream display freezer", "−16 to −22 °C", "Scooping parlours and a countertop display freezer.", SCOOP),
  moreGroup("more-visi", "More Elanpro ECG visi coolers", "Visi Cooler", "Single and double glass door visi coolers.", MORE_VISI),
  moreGroup("more-chest", "More Elanpro chest freezers", "Deep Freezer", "Hard top, curved glass and combi chest freezers.", [...MORE_HARD, ...MORE_CURVED, ...MORE_COMBI]),
  group("wheels", "Freezers on wheels", "Mobile Freezer", "freezer on wheels", "−18 to −30 °C", "Mobile freezers for ice cream carts and events.", WHEELS),
];

export const UNIT_COUNT = FZ_GROUPS.reduce((n, g) => n + g.items.length, 0);

const price = (model: string) => `₹${RATES[id("elanpro", model)].toLocaleString("en-IN")}`;

export const FZ_FAQS = [
  { q: "How much does a deep freezer or visi cooler cost?", a: `Our Elanpro prices, with GST: a single door chest freezer starts at ${price("EF 125SD")}, the 283 litre hard top is ${price("EF 305 GDD")} and the 363 litre glass top is ${price("EKG 405 AG")}. Visi coolers start at ${price("ECG 105")} for the 102 litre countertop model, and the 400 litre ECG 405 is ${price("ECG 405")}.` },
  { q: "What is the difference between a deep freezer and a visi cooler?", a: "A visi cooler keeps food and drinks cold at about 2 to 10 °C behind a glass door, so customers can see them. A deep freezer holds −18 °C or colder and keeps ice cream, meat and frozen food solid." },
  { q: "What is a glycol freezer?", a: "Its walls hold a glycol solution that freezes while the power is on and then keeps the box cold when it goes off. That helps ice cream and frozen food through long power cuts. How long it lasts depends on the load, the room and how often you open it." },
  { q: "Which freezer is best for an ice cream shop?", a: "Use a glass top freezer where customers choose packed cups and bars. The curved glass models show more from a distance. For loose scoops, use a scooping parlour with 9 or 12 pans. Keep the reserve stock in a hard top freezer, which uses less power." },
  { q: "How much electricity does a deep freezer use?", a: "Elanpro's 375 litre 5-star hard top is labelled at 785 kWh a year, and its 363 litre 5-star glass top at 1,278 kWh. At ₹8 a unit that is about ₹6,300 and ₹10,200 a year. Use the calculator on this page with your own tariff." },
  { q: "Can one freezer work as a cooler too?", a: "Yes. Elanpro's hard top EF models switch between 2 to 8 °C and −18 to −25 °C, so one box can hold drinks in summer and frozen food later. Combi models keep a freezer side and a cooler side at the same time." },
  { q: "Will it cope with a Bareilly summer?", a: "Elanpro rates its visi coolers for a 40 °C room and its hard top freezers for 43 °C. Its upright visi freezers are rated for 32 °C, so they need an air-conditioned shop. Leave a gap around any unit so that its hot air can escape." },
  { q: "Do I need a stabilizer?", a: "Yes where the voltage swings. Birla Aircon asks for a 1 kW stabilizer with its 400 litre glycol freezer and 2 kW with the 600 litre. We supply the stabilizer with the freezer." },
  { q: "Where do you deliver?", a: "Bareilly, Shahjahanpur, Pilibhit, Badaun, Rampur, Moradabad, Rudrapur and Haldwani, and other towns in Rohilkhand and West UP. For storage above about 1,500 litres, a walk-in cold room is usually better value." },
];
